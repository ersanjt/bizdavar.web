<?php

declare(strict_types=1);

require_once __DIR__ . '/totp.php';

class Response
{
    public static function json(mixed $data, int $status = 200): void
    {
        http_response_code($status);
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
        exit;
    }

    public static function error(string $message, int $status = 400, array $extra = []): void
    {
        self::json(array_merge(['ok' => false, 'error' => $message], $extra), $status);
    }
}

class Database
{
    private static ?PDO $pdo = null;

    public static function connect(array $cfg): PDO
    {
        if (self::$pdo) {
            return self::$pdo;
        }

        $db = $cfg['db'];
        if (($db['driver'] ?? 'mysql') === 'sqlite') {
            $path = $db['sqlite_path'] ?? (__DIR__ . '/../storage/bizhub.sqlite');
            $dir = dirname($path);
            if (!is_dir($dir)) {
                mkdir($dir, 0750, true);
            }
            self::$pdo = new PDO('sqlite:' . $path, null, null, [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            ]);
            self::$pdo->exec('PRAGMA foreign_keys = ON');
            return self::$pdo;
        }

        $dsn = sprintf(
            'mysql:host=%s;port=%d;dbname=%s;charset=%s',
            $db['host'],
            $db['port'] ?? 3306,
            $db['database'],
            $db['charset'] ?? 'utf8mb4'
        );
        self::$pdo = new PDO($dsn, $db['username'], $db['password'], [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
        ]);
        return self::$pdo;
    }
}

class Auth
{
    public static function startSession(array $cfg): void
    {
        if (session_status() === PHP_SESSION_ACTIVE) {
            return;
        }
        $s = $cfg['session'] ?? [];
        session_name($s['name'] ?? 'bizhub_session');
        session_set_cookie_params([
            'lifetime' => $s['lifetime'] ?? 604800,
            'path' => '/',
            'secure' => self::isHttps(),
            'httponly' => true,
            'samesite' => 'Lax',
        ]);
        session_start();
    }

    public static function isHttps(): bool
    {
        if (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') {
            return true;
        }
        $fwd = strtolower((string) ($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? ''));
        return $fwd === 'https';
    }

    public static function user(): ?array
    {
        return $_SESSION['user'] ?? null;
    }

    public static function requireUser(): array
    {
        $user = self::user();
        if (!$user) {
            Response::error('Unauthorized', 401);
        }
        return $user;
    }

    public static function requireFreshSession(PDO $pdo): void
    {
        $user = self::requireUser();
        // Loads active users only, so a disabled or deleted account loses access at once.
        $row = self::loadUser($pdo, (int) $user['id']);
        if (!$row) {
            self::logout();
            Response::error('نشست منقضی شد. دوباره وارد شوید.', 401);
        }
        $_SESSION['user']['role'] = (string) $row['role'];
        if (!bizhub_ensure_session_epoch($pdo)) {
            return;
        }
        $current = (int) ($row['session_epoch'] ?? 0);
        $stored = (int) ($_SESSION['session_epoch'] ?? 0);
        if ($current > 0 && $stored !== $current) {
            self::logout();
            Response::error('نشست منقضی شد. دوباره وارد شوید.', 401);
        }
    }

    public static function requireRole(array $roles): array
    {
        $user = self::requireUser();
        $role = (string) ($user['role'] ?? '');
        if (!in_array($role, $roles, true)) {
            Response::error('Forbidden', 403);
        }
        return $user;
    }

    public static function csrfToken(): string
    {
        if (empty($_SESSION['csrf_token']) || !is_string($_SESSION['csrf_token'])) {
            $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
        }
        return $_SESSION['csrf_token'];
    }

    public static function verifyCsrf(): void
    {
        $method = strtoupper((string) ($_SERVER['REQUEST_METHOD'] ?? 'GET'));
        if (in_array($method, ['GET', 'HEAD', 'OPTIONS'], true)) {
            return;
        }
        $header = (string) ($_SERVER['HTTP_X_CSRF_TOKEN'] ?? '');
        $token = (string) ($_SESSION['csrf_token'] ?? '');
        if ($token === '' || $header === '' || !hash_equals($token, $header)) {
            Response::error('Invalid CSRF token', 403);
        }
    }

    public static function publicUser(?array $row): ?array
    {
        if (!$row) {
            return null;
        }
        unset($row['password_hash'], $row['totp_secret'], $row['session_epoch']);
        $row['totp_enabled'] = !empty($row['totp_enabled']);
        return $row;
    }

    public static function loadUser(PDO $pdo, int $id): ?array
    {
        $stmt = $pdo->prepare('SELECT * FROM users WHERE id = ? AND is_active = 1 LIMIT 1');
        $stmt->execute([$id]);
        $row = $stmt->fetch();
        return $row ?: null;
    }

    public static function requireAdminIp(array $cfg): void
    {
        $allow = $cfg['security']['admin_allow_ips'] ?? [];
        if (!is_array($allow) || $allow === []) {
            return;
        }
        $ip = (string) ($_SERVER['REMOTE_ADDR'] ?? '');
        if (!empty($cfg['security']['trust_cloudflare']) && !empty($_SERVER['HTTP_CF_CONNECTING_IP'])) {
            $candidate = trim((string) $_SERVER['HTTP_CF_CONNECTING_IP']);
            if (filter_var($candidate, FILTER_VALIDATE_IP)) {
                $ip = $candidate;
            }
        }
        foreach ($allow as $ok) {
            if (is_string($ok) && $ok !== '' && hash_equals($ok, $ip)) {
                return;
            }
        }
        Response::error('Forbidden', 403);
    }

    /** Password check only — does not open a full session. */
    public static function verifyPassword(PDO $pdo, string $email, string $password): ?array
    {
        $stmt = $pdo->prepare('SELECT * FROM users WHERE email = ? AND is_active = 1 LIMIT 1');
        $stmt->execute([strtolower(trim($email))]);
        $row = $stmt->fetch();
        if (!$row || !password_verify($password, $row['password_hash'])) {
            return null;
        }
        return $row;
    }

    public static function establishSession(PDO $pdo, array $row, bool $mfaOk): array
    {
        $epoch = (int) ($row['session_epoch'] ?? 1);
        unset($row['password_hash']);
        session_regenerate_id(true);
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
        $_SESSION['user'] = self::publicUser($row);
        $_SESSION['session_epoch'] = $epoch;
        $_SESSION['mfa_ok'] = $mfaOk;
        unset($_SESSION['mfa_pending_uid'], $_SESSION['mfa_enroll_secret']);
        $pdo->prepare('UPDATE users SET last_login_at = NOW() WHERE id = ?')->execute([$row['id']]);
        bizhub_log_login($pdo, (string) ($row['email'] ?? ''), true, (int) $row['id'], (string) ($row['role'] ?? ''));
        return $_SESSION['user'];
    }

    public static function login(PDO $pdo, string $email, string $password): ?array
    {
        $row = self::verifyPassword($pdo, $email, $password);
        if (!$row) {
            return null;
        }
        return self::establishSession($pdo, $row, empty($row['totp_enabled']));
    }

    public static function mfaRequired(array $cfg): bool
    {
        $sec = $cfg['security'] ?? [];
        return array_key_exists('require_mfa', $sec) ? !empty($sec['require_mfa']) : true;
    }

    public static function requireMfaOk(array $cfg): void
    {
        $user = self::requireUser();
        if (($user['role'] ?? '') === 'partner' && empty($user['totp_enabled'])) {
            return;
        }
        $require = self::mfaRequired($cfg);
        $enrolled = !empty($user['totp_enabled']);
        if (!empty($_SESSION['mfa_ok']) && $enrolled) {
            return;
        }
        if (!$require && !$enrolled) {
            return;
        }
        Response::error('MFA required', 403, [
            'mfaRequired' => true,
            'mfaEnroll' => $require && !$enrolled,
        ]);
    }

    public static function logout(): void
    {
        $_SESSION = [];
        if (ini_get('session.use_cookies')) {
            $p = session_get_cookie_params();
            setcookie(session_name(), '', time() - 42000, $p['path'], $p['domain'] ?? '', $p['secure'], $p['httponly']);
        }
        session_destroy();
    }
}

class RateLimit
{
    public static function check(PDO $pdo, string $ip, string $action, int $max, int $windowSec): bool
    {
        $hash = hash('sha256', $ip . '|' . $action);
        $stmt = $pdo->prepare('SELECT * FROM rate_limits WHERE ip_hash = ? AND action = ? LIMIT 1');
        $stmt->execute([$hash, $action]);
        $row = $stmt->fetch();
        $now = time();

        if (!$row) {
            $pdo->prepare('INSERT INTO rate_limits (ip_hash, action, hits, window_start) VALUES (?, ?, 1, NOW())')
                ->execute([$hash, $action]);
            return true;
        }

        $start = strtotime($row['window_start']);
        if ($now - $start > $windowSec) {
            $pdo->prepare('UPDATE rate_limits SET hits = 1, window_start = NOW() WHERE id = ?')
                ->execute([$row['id']]);
            return true;
        }

        if ((int)$row['hits'] >= $max) {
            return false;
        }

        $pdo->prepare('UPDATE rate_limits SET hits = hits + 1 WHERE id = ?')->execute([$row['id']]);
        return true;
    }
}

function bizhub_json_body(): array
{
    $raw = file_get_contents('php://input') ?: '';
    if ($raw === '') {
        return [];
    }
    $data = json_decode($raw, true);
    return is_array($data) ? $data : [];
}

function bizhub_ensure_login_events(PDO $pdo): void
{
    static $ready = false;
    if ($ready) {
        return;
    }
    $pdo->exec("CREATE TABLE IF NOT EXISTS login_events (
      id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
      user_id INT UNSIGNED NULL,
      email VARCHAR(190) NOT NULL,
      role VARCHAR(20) NULL,
      ok TINYINT(1) NOT NULL DEFAULT 0,
      ip_address VARCHAR(45) NULL,
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      INDEX idx_login_created (created_at),
      INDEX idx_login_user (user_id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");
    $pdo->exec("INSERT INTO login_events (user_id, email, role, ok, created_at)
      SELECT u.id, u.email, u.role, 1, u.last_login_at
      FROM users u
      WHERE u.last_login_at IS NOT NULL
        AND NOT EXISTS (SELECT 1 FROM login_events e WHERE e.user_id = u.id)");
    $ready = true;
}

function bizhub_log_login(PDO $pdo, string $email, bool $ok, ?int $userId, ?string $role): void
{
    try {
        bizhub_ensure_login_events($pdo);
        $email = bizhub_clip(strtolower(trim($email)), 190);
        if ($email === '') {
            return;
        }
        $ip = substr((string) ($_SERVER['REMOTE_ADDR'] ?? ''), 0, 45);
        $pdo->prepare('INSERT INTO login_events (user_id, email, role, ok, ip_address) VALUES (?, ?, ?, ?, ?)')
            ->execute([
                $userId && $userId > 0 ? $userId : null,
                $email,
                $role !== null && $role !== '' ? substr($role, 0, 20) : null,
                $ok ? 1 : 0,
                $ip !== '' ? $ip : null,
            ]);
    } catch (Throwable $e) {
    }
}

function bizhub_activity_snapshot(PDO $pdo, int $loginLimit): array
{
    bizhub_ensure_login_events($pdo);
    bizhub_ensure_partner_tables($pdo);
    $people = $pdo->query(
        "SELECT u.id, u.name, u.email, u.role, u.is_active, u.last_login_at, u.created_at,
            p.code AS partner_code,
            (SELECT COUNT(*) FROM partner_orders o WHERE o.partner_id = u.id) AS orders,
            (SELECT COUNT(*) FROM tickets t WHERE t.partner_id = u.id) AS tickets
         FROM users u
         LEFT JOIN partners p ON p.user_id = u.id
         ORDER BY (u.last_login_at IS NULL), u.last_login_at DESC, u.id ASC"
    )->fetchAll();
    $limit = max(1, min(200, $loginLimit));
    $logins = $pdo->query(
        'SELECT id, user_id, email, role, ok, ip_address, created_at FROM login_events ORDER BY id DESC LIMIT ' . $limit
    )->fetchAll();
    $partners = 0;
    foreach ($people as $person) {
        if ((string) ($person['role'] ?? '') === 'partner') {
            $partners++;
        }
    }
    return [
        'people' => $people,
        'logins' => $logins,
        'users' => count($people),
        'partners' => $partners,
        'logins_today' => (int) $pdo->query('SELECT COUNT(*) FROM login_events WHERE ok = 1 AND created_at >= CURDATE()')->fetchColumn(),
    ];
}

function bizhub_ensure_session_epoch(PDO $pdo): bool
{
    static $ready = null;
    if ($ready !== null) {
        return $ready;
    }
    try {
        $col = $pdo->query("SHOW COLUMNS FROM users LIKE 'session_epoch'")->fetch();
        if (!$col) {
            $pdo->exec('ALTER TABLE users ADD COLUMN session_epoch INT UNSIGNED NOT NULL DEFAULT 1');
        }
        $ready = true;
    } catch (Throwable $e) {
        $ready = false;
    }
    return $ready;
}

/** Ends every open session of a user by moving the epoch their sessions were issued under. */
function bizhub_revoke_sessions(PDO $pdo, int $userId): void
{
    if (bizhub_ensure_session_epoch($pdo)) {
        $pdo->prepare('UPDATE users SET session_epoch = session_epoch + 1 WHERE id = ?')->execute([$userId]);
    }
}

function bizhub_clip(string $value, int $max): string
{
    if (function_exists('mb_substr')) {
        return mb_substr($value, 0, $max, 'UTF-8');
    }
    return substr($value, 0, $max);
}

function bizhub_locale(?string $locale): ?string
{
    $allowed = ['fa', 'tr', 'en', 'ar', 'ru'];
    $loc = strtolower(trim((string) $locale));
    return in_array($loc, $allowed, true) ? $loc : null;
}

function bizhub_slugify(string $text): string
{
    $text = trim(mb_strtolower($text, 'UTF-8'));
    $text = preg_replace('/[^\p{L}\p{N}\s-]/u', '', $text) ?? '';
    $text = preg_replace('/[\s-]+/', '-', $text) ?? '';
    return trim($text, '-') ?: 'post-' . time();
}

function bizhub_cors(array $cfg): void
{
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    $allowed = $cfg['security']['allowed_origins'] ?? [];
    if ($origin && in_array($origin, $allowed, true)) {
        header('Access-Control-Allow-Origin: ' . $origin);
        header('Access-Control-Allow-Credentials: true');
        header('Vary: Origin');
    }
    header('Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type, X-Requested-With, X-CSRF-Token');
    if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
        http_response_code(204);
        exit;
    }
}
