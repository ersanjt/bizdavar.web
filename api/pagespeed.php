<?php
declare(strict_types=1);

require __DIR__ . '/lib/pagespeed.php';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: private, no-store, max-age=0');
header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex, nofollow');

function psi_error(int $status, string $message): never
{
    http_response_code($status);
    if ($status === 429) {
        header('Retry-After: 60');
    }
    echo json_encode(['error' => ['message' => $message]]);
    exit;
}

if (($_SERVER['HTTPS'] ?? '') !== 'on' && ($_SERVER['HTTPS'] ?? '') !== '1') {
    psi_error(403, 'HTTPS required');
}
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    psi_error(405, 'POST required');
}
if (!in_array($_SERVER['HTTP_ORIGIN'] ?? '', ['https://bizdavar.com', 'https://www.bizdavar.com'], true)) {
    psi_error(403, 'Origin not allowed');
}
if (strtolower(trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '')[0])) !== 'application/json') {
    psi_error(415, 'JSON required');
}
$raw = file_get_contents('php://input', false, null, 0, 4097);
if (!is_string($raw) || strlen($raw) > 4096) {
    psi_error(413, 'Request too large');
}
$input = json_decode($raw, true);
$params = is_array($input) ? psi_input($input) : null;
if ($params === null) {
    psi_error(400, 'Invalid public website URL or settings');
}
$ip = $_SERVER['REMOTE_ADDR'] ?? '';
if (!filter_var($ip, FILTER_VALIDATE_IP)) {
    psi_error(403, 'Client address unavailable');
}

umask(0077);
$directory = '/home/bizdavar/.pagespeed-data';
if (!is_dir($directory) || is_link($directory) || !is_readable($directory . '/google.key')
    || is_link($directory . '/google.key') || !extension_loaded('curl') || !extension_loaded('pdo_sqlite')) {
    psi_error(503, 'Service temporarily unavailable');
}
$credential = trim((string) file_get_contents($directory . '/google.key', false, null, 0, 128));
if (!preg_match('/^AIza[A-Za-z0-9_-]{35}$/D', $credential)) {
    psi_error(503, 'Service temporarily unavailable');
}
$id = hash('sha256', json_encode($params, JSON_UNESCAPED_SLASHES));
try {
    $db = psi_db($directory);
    $cached = psi_cached($db, $id, time());
    if ($cached !== null) {
        echo $cached;
        exit;
    }
    // One slow upstream operation at a time to preserve shared PHP-FPM capacity.
    $lock = fopen($directory . '/upstream.lock', 'c');
    if ($lock === false || !flock($lock, LOCK_EX | LOCK_NB)) {
        psi_error(429, 'Rate limit: another report is running');
    }
    try {
        $cached = psi_cached($db, $id, time());
        if ($cached !== null) {
            echo $cached;
        } elseif (!psi_budget($db, hash_hmac('sha256', $ip, $credential), time())) {
            psi_error(429, 'Rate limit: try again later');
        } else {
            [$status, $body] = psi_google($params, $credential);
            if ($status !== 200) {
                psi_error($status, $status === 429 ? 'Upstream quota exceeded' : 'Upstream report unavailable');
            }
            psi_save($db, $id, $body, time());
            echo $body;
        }
    } finally {
        flock($lock, LOCK_UN);
        fclose($lock);
    }
} catch (Throwable $e) {
    // Never expose exception text, credential or submitted URL.
    psi_error(503, 'Service temporarily unavailable');
}
