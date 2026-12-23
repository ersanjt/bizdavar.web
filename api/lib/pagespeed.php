<?php
declare(strict_types=1);

// PageSpeed is called only through Google's fixed HTTPS API. Never fetch user URLs locally.
function psi_input(array $input): ?array
{
    $url = $input['url'] ?? null;
    $strategy = $input['strategy'] ?? null;
    $locale = $input['locale'] ?? 'en';
    if (!is_string($url) || strlen($url) > 2048 || preg_match('/[\\x00-\\x20\\x7f]/', $url)
        || !is_string($strategy) || !in_array($strategy, ['mobile', 'desktop'], true)
        || !is_string($locale) || !in_array($locale, ['en', 'fa', 'tr', 'ru', 'ar', 'de'], true)) {
        return null;
    }
    if (!filter_var($url, FILTER_VALIDATE_URL)) {
        return null;
    }
    $parts = parse_url($url);
    $host = strtolower(rtrim($parts['host'] ?? '', '.'));
    $scheme = strtolower($parts['scheme'] ?? '');
    if (!in_array($scheme, ['http', 'https'], true) || isset($parts['user']) || isset($parts['pass'])
        || isset($parts['fragment']) || (isset($parts['port']) && $parts['port'] !== ($scheme === 'https' ? 443 : 80))
        || !preg_match('/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.)+[a-z][a-z0-9-]{0,62}$/D', $host)
        || preg_match('/\\.(?:localhost|local|internal|invalid|test|onion|example)$/D', $host)) {
        return null;
    }
    return ['url' => $url, 'strategy' => $strategy, 'locale' => $locale, 'category' => 'performance'];
}

function psi_db(string $directory): PDO
{
    $db = new PDO('sqlite:' . $directory . '/cache.sqlite3', null, null, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_TIMEOUT => 2,
    ]);
    $db->exec('PRAGMA journal_mode=WAL');
    $db->exec('CREATE TABLE IF NOT EXISTS psi_cache (id TEXT PRIMARY KEY, expires INTEGER NOT NULL, body TEXT NOT NULL)');
    $db->exec('CREATE TABLE IF NOT EXISTS psi_calls (ip TEXT NOT NULL, time INTEGER NOT NULL)');
    return $db;
}

function psi_cached(PDO $db, string $id, int $now): ?string
{
    $s = $db->prepare('SELECT body FROM psi_cache WHERE id = ? AND expires > ?');
    $s->execute([$id, $now]);
    $body = $s->fetchColumn();
    return is_string($body) ? $body : null;
}

// Called under the single-flight lock, which also prevents a check/increment race.
function psi_budget(PDO $db, string $ip, int $now): bool
{
    $db->beginTransaction();
    try {
        $s = $db->prepare('DELETE FROM psi_calls WHERE time <= ?');
        $s->execute([$now - 86400]);
        $s = $db->prepare('SELECT COUNT(*) FROM psi_calls WHERE time > ?');
        $s->execute([$now - 3600]);
        $hour = (int) $s->fetchColumn();
        $day = (int) $db->query('SELECT COUNT(*) FROM psi_calls')->fetchColumn();
        $s = $db->prepare('SELECT COUNT(*) FROM psi_calls WHERE ip = ? AND time > ?');
        $s->execute([$ip, $now - 600]);
        $allowed = $hour < 24 && $day < 120 && (int) $s->fetchColumn() < 3;
        if ($allowed) {
            $s = $db->prepare('INSERT INTO psi_calls (ip,time) VALUES (?,?)');
            $s->execute([$ip, $now]);
        }
        $db->commit();
        return $allowed;
    } catch (Throwable $e) {
        $db->rollBack();
        throw $e;
    }
}

function psi_save(PDO $db, string $id, string $body, int $now): void
{
    $s = $db->prepare('DELETE FROM psi_cache WHERE expires <= ?');
    $s->execute([$now]);
    $s = $db->prepare('INSERT OR REPLACE INTO psi_cache (id,expires,body) VALUES (?,?,?)');
    $s->execute([$id, $now + 900, $body]);
    $db->exec('DELETE FROM psi_cache WHERE id NOT IN (SELECT id FROM psi_cache ORDER BY expires DESC, id DESC LIMIT 32)');
}

/** @return array{0:int,1:string} */
function psi_google(array $params, string $credential): array
{
    $endpoint = 'https://www.googleapis.com/pagespeedonline/v5/runPagespeed?' . http_build_query($params, '', '&', PHP_QUERY_RFC3986);
    $curl = curl_init($endpoint);
    if ($curl === false) {
        return [503, ''];
    }
    $body = '';
    curl_setopt_array($curl, [
        CURLOPT_HTTPHEADER => ['X-Goog-Api-Key: ' . $credential, 'Accept: application/json'],
        CURLOPT_CONNECTTIMEOUT => 8,
        CURLOPT_TIMEOUT => 70,
        CURLOPT_PROTOCOLS => CURLPROTO_HTTPS,
        CURLOPT_FOLLOWLOCATION => false,
        CURLOPT_SSL_VERIFYPEER => true,
        CURLOPT_SSL_VERIFYHOST => 2,
        CURLOPT_IPRESOLVE => CURL_IPRESOLVE_V4,
        CURLOPT_WRITEFUNCTION => static function ($handle, string $chunk) use (&$body): int {
            if (strlen($body) + strlen($chunk) > 4194304) {
                return 0;
            }
            $body .= $chunk;
            return strlen($chunk);
        },
    ]);
    $ok = curl_exec($curl);
    $status = (int) curl_getinfo($curl, CURLINFO_RESPONSE_CODE);
    curl_close($curl);
    if ($ok === false || $status !== 200) {
        return [$status === 429 ? 429 : 502, ''];
    }
    $data = json_decode($body, true);
    if (!is_array($data) || !isset($data['lighthouseResult']) || isset($data['error'])) {
        return [502, ''];
    }
    return [200, $body];
}
