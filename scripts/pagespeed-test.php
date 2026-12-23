<?php
declare(strict_types=1);
require dirname(__DIR__) . '/api/lib/pagespeed.php';
function check(bool $ok, string $message): void {
    if (!$ok) { fwrite(STDERR, $message . PHP_EOL); exit(1); }
}
$input = ['url' => 'https://bizdavar.com/en/', 'strategy' => 'mobile', 'locale' => 'fa'];
check(psi_input($input) !== null, 'valid URL');
foreach (['file:///etc/passwd','https://127.0.0.1/','http://localhost/','https://a.internal/','https://user:pass@bizdavar.com','https://bizdavar.com:1234/','https://bizdavar.com/a#b'] as $bad) {
    check(psi_input(array_replace($input, ['url' => $bad])) === null, 'invalid URL accepted');
}
check(psi_input(array_replace($input, ['strategy' => 'other'])) === null, 'strategy');
check(psi_input(array_replace($input, ['locale' => ['en']])) === null, 'locale');
$dir = sys_get_temp_dir() . '/psi-test-' . bin2hex(random_bytes(12));
mkdir($dir, 0700);
try {
    $db = psi_db($dir);
    $now = 1700000000;
    check(psi_cached($db, 'id', $now) === null, 'cache miss');
    psi_save($db, 'id', '{}', $now);
    check(psi_cached($db, 'id', $now + 10) === '{}', 'cache hit');
    check(psi_cached($db, 'id', $now + 901) === null, 'cache expiry');
    for ($i=0; $i<40; $i++) { psi_save($db, 'entry'.$i, '{}', $now); }
    check((int)$db->query('SELECT COUNT(*) FROM psi_cache')->fetchColumn() === 32, 'cache cap');
    for ($i=0; $i<3; $i++) { check(psi_budget($db, 'client', $now), 'client budget'); }
    check(!psi_budget($db, 'client', $now), 'client limit');
    for ($i=0; $i<21; $i++) { check(psi_budget($db, 'client'.$i, $now), 'global budget'); }
    check(!psi_budget($db, 'other', $now), 'global limit');
    check(psi_budget($db, 'client', $now+3601), 'hour expiry');
    echo "PASS: PageSpeed validation, bounded cache, per-client and global limits\n";
    $db = null;
} finally {
    foreach (glob($dir . '/*') ?: [] as $f) { unlink($f); }
    rmdir($dir);
}
