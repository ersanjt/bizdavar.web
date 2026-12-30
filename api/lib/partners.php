<?php

declare(strict_types=1);

function bizhub_ensure_partner_tables(PDO $pdo): void
{
    static $ready = false;
    if ($ready) {
        return;
    }
    $role = $pdo->query("SHOW COLUMNS FROM users LIKE 'role'")->fetch();
    $type = (string) ($role['Type'] ?? '');
    if ($type !== '' && !str_contains($type, 'partner')) {
        $pdo->exec("ALTER TABLE users MODIFY COLUMN role ENUM('admin','editor','sales','partner') NOT NULL DEFAULT 'admin'");
    }
    $leadCol = $pdo->query("SHOW COLUMNS FROM leads LIKE 'partner_code'")->fetch();
    if (!$leadCol) {
        $pdo->exec("ALTER TABLE leads ADD COLUMN partner_code VARCHAR(32) NULL AFTER source, ADD INDEX idx_leads_partner (partner_code)");
    }
    $pdo->exec(
        "CREATE TABLE IF NOT EXISTS partners (
          user_id INT UNSIGNED NOT NULL PRIMARY KEY,
          code VARCHAR(32) NOT NULL,
          phone VARCHAR(40) NULL,
          company VARCHAR(120) NULL,
          UNIQUE KEY uk_partner_code (code)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci"
    );
    $pdo->exec(
        "CREATE TABLE IF NOT EXISTS price_items (
          id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
          title VARCHAR(180) NOT NULL,
          category VARCHAR(80) NOT NULL DEFAULT 'services',
          summary VARCHAR(500) NOT NULL DEFAULT '',
          price_label VARCHAR(80) NOT NULL,
          amount DECIMAL(12,2) NULL,
          is_active TINYINT(1) NOT NULL DEFAULT 1,
          sort_order INT NOT NULL DEFAULT 0
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci"
    );
    $pdo->exec(
        "CREATE TABLE IF NOT EXISTS partner_orders (
          id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
          partner_id INT UNSIGNED NOT NULL,
          price_item_id INT UNSIGNED NULL,
          client_name VARCHAR(160) NOT NULL,
          client_phone VARCHAR(40) NULL,
          client_email VARCHAR(190) NULL,
          service_title VARCHAR(180) NOT NULL,
          details TEXT NOT NULL,
          status ENUM('new','quoted','accepted','rejected','done') NOT NULL DEFAULT 'new',
          quote_note TEXT NULL,
          created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
          INDEX idx_partner_orders_partner (partner_id),
          INDEX idx_partner_orders_status (status)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci"
    );
    $pdo->exec(
        "CREATE TABLE IF NOT EXISTS tickets (
          id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
          partner_id INT UNSIGNED NOT NULL,
          subject VARCHAR(180) NOT NULL,
          status ENUM('open','answered','closed') NOT NULL DEFAULT 'open',
          created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
          INDEX idx_tickets_partner (partner_id),
          INDEX idx_tickets_status (status)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci"
    );
    $pdo->exec(
        "CREATE TABLE IF NOT EXISTS ticket_messages (
          id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
          ticket_id INT UNSIGNED NOT NULL,
          user_id INT UNSIGNED NOT NULL,
          body TEXT NOT NULL,
          created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
          INDEX idx_ticket_messages_ticket (ticket_id)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci"
    );
    $pdo->exec(
        "CREATE TABLE IF NOT EXISTS order_files (
          id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
          order_id INT UNSIGNED NOT NULL,
          user_id INT UNSIGNED NOT NULL,
          stored_name VARCHAR(80) NOT NULL,
          original_name VARCHAR(180) NOT NULL,
          mime VARCHAR(80) NOT NULL,
          size INT UNSIGNED NOT NULL,
          created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
          INDEX idx_order_files_order (order_id)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci"
    );
    $count = (int) $pdo->query('SELECT COUNT(*) FROM price_items')->fetchColumn();
    if ($count === 0) {
        $seed = $pdo->prepare('INSERT INTO price_items (title, category, summary, price_label, amount, sort_order) VALUES (?, ?, ?, ?, ?, ?)');
        $rows = [
            ['Fast Studio — پلن پایه', 'طراحی سایت', 'سایت معرفی، نسخه موبایل، فرم تماس و واتساپ.', 'از ۲۹۹ دلار', 299, 1],
            ['Fast Studio — فروشگاهی', 'طراحی سایت', 'پلن پایه به‌علاوه فروشگاه و سبد خرید.', 'از ۵۹۹ دلار', 599, 2],
            ['Fast Studio — حرفه‌ای', 'طراحی سایت', 'طراحی اختصاصی‌تر، تا ۱۵ صفحه، درگاه و یک ماه پشتیبانی.', 'از ۸۹۹ دلار', 899, 3],
            ['وب‌اپ اختصاصی', 'نرم‌افزار', 'پنل و منطق اختصاصی. قیمت بعد از بررسی نیاز مشخص می‌شود.', 'استعلام', null, 4],
            ['بازاریابی دیجیتال', 'بازاریابی', 'سئو، محتوا و تبلیغات. قیمت بعد از بررسی بازار.', 'استعلام', null, 5],
            ['تأمین صنعتی', 'تأمین', 'درخواست قیمت کالا. عدد نهایی بعد از استعلام تأمین‌کننده.', 'استعلام', null, 6],
        ];
        foreach ($rows as $row) {
            $seed->execute($row);
        }
    }
    bizhub_ensure_commerce_tables($pdo);
    $ready = true;
}

function bizhub_ensure_commerce_tables(PDO $pdo): void
{
    $pdo->exec(
        "CREATE TABLE IF NOT EXISTS documents (
          id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
          kind ENUM('proforma','invoice') NOT NULL,
          number VARCHAR(32) NOT NULL,
          partner_id INT UNSIGNED NULL,
          order_id INT UNSIGNED NULL,
          source_id INT UNSIGNED NULL,
          client_name VARCHAR(160) NOT NULL,
          client_phone VARCHAR(40) NULL,
          client_email VARCHAR(190) NULL,
          status VARCHAR(20) NOT NULL,
          currency CHAR(3) NOT NULL DEFAULT 'USD',
          notes TEXT NULL,
          valid_until DATE NULL,
          issued_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
          UNIQUE KEY uk_doc_number (number),
          INDEX idx_docs_partner (partner_id),
          INDEX idx_docs_order (order_id),
          INDEX idx_docs_kind (kind, status)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci"
    );
    $pdo->exec(
        "CREATE TABLE IF NOT EXISTS document_lines (
          id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
          document_id INT UNSIGNED NOT NULL,
          title VARCHAR(180) NOT NULL,
          qty DECIMAL(10,2) NOT NULL DEFAULT 1,
          unit_price DECIMAL(12,2) NOT NULL DEFAULT 0,
          INDEX idx_doc_lines (document_id)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci"
    );
    $pdo->exec(
        "CREATE TABLE IF NOT EXISTS purchases (
          id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
          order_id INT UNSIGNED NULL,
          supplier VARCHAR(160) NOT NULL,
          title VARCHAR(180) NOT NULL,
          amount DECIMAL(12,2) NOT NULL DEFAULT 0,
          currency CHAR(3) NOT NULL DEFAULT 'USD',
          status ENUM('planned','ordered','received','cancelled') NOT NULL DEFAULT 'planned',
          notes TEXT NULL,
          created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
          INDEX idx_purchases_status (status)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci"
    );
    $pdo->exec(
        "CREATE TABLE IF NOT EXISTS order_messages (
          id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
          order_id INT UNSIGNED NOT NULL,
          user_id INT UNSIGNED NOT NULL,
          body TEXT NOT NULL,
          created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
          INDEX idx_order_messages (order_id)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci"
    );
    $pdo->exec(
        "CREATE TABLE IF NOT EXISTS notice_reads (
          user_id INT UNSIGNED NOT NULL,
          notice_key VARCHAR(96) NOT NULL,
          seen_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
          PRIMARY KEY (user_id, notice_key)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci"
    );
}

function bizhub_notice_mark(PDO $pdo, int $userId, array $keys): void
{
    if ($userId < 1 || $keys === []) {
        return;
    }
    $insert = $pdo->prepare('INSERT IGNORE INTO notice_reads (user_id, notice_key) VALUES (?, ?)');
    foreach ($keys as $key) {
        $key = (string) $key;
        if ($key !== '' && strlen($key) <= 96) {
            $insert->execute([$userId, $key]);
        }
    }
}

function bizhub_notices_for(PDO $pdo, array $actor): array
{
    $userId = (int) ($actor['id'] ?? 0);
    $role = (string) ($actor['role'] ?? '');
    $staff = in_array($role, ['admin', 'sales'], true);
    $partner = $role === 'partner';
    $seenStmt = $pdo->prepare('SELECT notice_key FROM notice_reads WHERE user_id = ?');
    $seenStmt->execute([$userId]);
    $seen = [];
    foreach ($seenStmt->fetchAll(PDO::FETCH_COLUMN) as $key) {
        $seen[(string) $key] = true;
    }
    $items = [];
    $add = static function (string $key, string $kind, int $id, string $title, string $body, string $at) use (&$items, $seen): void {
        if ($key === '' || isset($seen[$key])) {
            return;
        }
        $items[] = [
            'key' => $key,
            'kind' => $kind,
            'id' => $id,
            'title' => $title,
            'body' => $body,
            'at' => $at,
        ];
    };

    $ticketSql = "SELECT t.id, t.subject, t.updated_at, u.name AS partner_name,
            (SELECT m.user_id FROM ticket_messages m WHERE m.ticket_id = t.id ORDER BY m.id DESC LIMIT 1) AS last_user
         FROM tickets t INNER JOIN users u ON u.id = t.partner_id
         WHERE t.status <> 'closed'";
    $ticketParams = [];
    if ($partner) {
        $ticketSql .= ' AND t.partner_id = ?';
        $ticketParams[] = $userId;
    }
    $ticketSql .= ' ORDER BY t.updated_at DESC LIMIT 40';
    $tickets = $pdo->prepare($ticketSql);
    $tickets->execute($ticketParams);
    foreach ($tickets->fetchAll() as $row) {
        if ((int) $row['last_user'] === $userId) {
            continue;
        }
        $add(
            'ticket:' . (int) $row['id'] . ':' . (string) $row['updated_at'],
            'ticket',
            (int) $row['id'],
            (string) $row['subject'],
            $partner ? 'پاسخ جدید' : (string) $row['partner_name'],
            (string) $row['updated_at']
        );
    }

    if ($staff) {
        foreach ($pdo->query("SELECT o.id, o.client_name, o.service_title, o.created_at, u.name AS partner_name FROM partner_orders o INNER JOIN users u ON u.id = o.partner_id WHERE o.status = 'new' AND o.created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY) ORDER BY o.id DESC LIMIT 40") as $row) {
            $add('order:' . (int) $row['id'], 'order', (int) $row['id'], (string) $row['client_name'], (string) $row['partner_name'] . ' — ' . (string) $row['service_title'], (string) $row['created_at']);
        }
        foreach ($pdo->query("SELECT id, supplier, title, created_at FROM purchases WHERE created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY) ORDER BY id DESC LIMIT 40") as $row) {
            $add('purchase:' . (int) $row['id'], 'purchase', (int) $row['id'], (string) $row['title'], (string) $row['supplier'], (string) $row['created_at']);
        }
        foreach ($pdo->query("SELECT id, first_name, last_name, service, created_at FROM leads WHERE status = 'new' AND created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY) ORDER BY id DESC LIMIT 40") as $row) {
            $add('lead:' . (int) $row['id'], 'lead', (int) $row['id'], trim($row['first_name'] . ' ' . $row['last_name']), (string) $row['service'], (string) $row['created_at']);
        }
    }

    if ($partner) {
        $orders = $pdo->prepare("SELECT id, client_name, service_title, status, updated_at FROM partner_orders WHERE partner_id = ? AND status <> 'new' AND updated_at >= DATE_SUB(NOW(), INTERVAL 30 DAY) ORDER BY updated_at DESC LIMIT 40");
        $orders->execute([$userId]);
        foreach ($orders->fetchAll() as $row) {
            $add('order:' . (int) $row['id'] . ':' . (string) $row['status'], 'order', (int) $row['id'], (string) $row['client_name'], (string) $row['service_title'], (string) $row['updated_at']);
        }
        $docs = $pdo->prepare("SELECT id, kind, number, status, client_name, issued_at FROM documents WHERE partner_id = ? AND status IN ('sent','issued','paid') ORDER BY id DESC LIMIT 20");
        $docs->execute([$userId]);
        foreach ($docs->fetchAll() as $row) {
            $label = $row['kind'] === 'invoice' ? 'فاکتور' : 'پیش‌فاکتور';
            $add('doc:' . (int) $row['id'] . ':' . (string) $row['status'], 'doc', (int) $row['id'], $label . ' ' . (string) $row['number'], (string) $row['client_name'], (string) $row['issued_at']);
        }
    }

    $msgSql = "SELECT m.id, m.body, m.created_at, o.id AS order_id, o.client_name
         FROM order_messages m INNER JOIN partner_orders o ON o.id = m.order_id
         WHERE m.user_id <> ? AND m.created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)";
    $msgParams = [$userId];
    if ($partner) {
        $msgSql .= ' AND o.partner_id = ?';
        $msgParams[] = $userId;
    }
    $msgSql .= ' ORDER BY m.id DESC LIMIT 40';
    $msgs = $pdo->prepare($msgSql);
    $msgs->execute($msgParams);
    foreach ($msgs->fetchAll() as $row) {
        $add('omsg:' . (int) $row['id'], 'omsg', (int) $row['order_id'], 'پیام سفارش ' . (string) $row['client_name'], bizhub_clip((string) $row['body'], 140), (string) $row['created_at']);
    }

    usort($items, static function ($a, $b) {
        return strcmp((string) $b['at'], (string) $a['at']);
    });
    $items = array_slice($items, 0, 40);
    $counts = ['tickets' => 0, 'orders' => 0, 'purchases' => 0, 'leads' => 0, 'docs' => 0];
    $views = ['ticket' => 'tickets', 'order' => 'orders', 'omsg' => 'orders', 'purchase' => 'purchases', 'lead' => 'leads', 'doc' => 'docs'];
    foreach ($items as $item) {
        $view = $views[$item['kind']] ?? '';
        if ($view !== '') {
            $counts[$view]++;
        }
    }
    return ['total' => count($items), 'counts' => $counts, 'items' => $items];
}

function bizhub_next_doc_number(PDO $pdo, string $kind): string
{
    $prefix = $kind === 'invoice' ? 'INV' : 'PF';
    $year = date('Y');
    $stmt = $pdo->prepare('SELECT number FROM documents WHERE number LIKE ? ORDER BY id DESC LIMIT 1');
    $stmt->execute([$prefix . '-' . $year . '-%']);
    $last = (string) $stmt->fetchColumn();
    $n = 1;
    if (preg_match('/(\d+)$/', $last, $m)) {
        $n = (int) $m[1] + 1;
    }
    return sprintf('%s-%s-%04d', $prefix, $year, $n);
}

function bizhub_document_with_lines(PDO $pdo, array $doc): array
{
    $lines = $pdo->prepare('SELECT id, title, qty, unit_price FROM document_lines WHERE document_id = ? ORDER BY id ASC');
    $lines->execute([(int) $doc['id']]);
    $rows = [];
    $total = 0.0;
    foreach ($lines->fetchAll() as $line) {
        $amount = round((float) $line['qty'] * (float) $line['unit_price'], 2);
        $total += $amount;
        $line['amount'] = $amount;
        $rows[] = $line;
    }
    $doc['lines'] = $rows;
    $doc['total'] = round($total, 2);
    return $doc;
}

function bizhub_partner_code(PDO $pdo): string
{
    for ($i = 0; $i < 6; $i++) {
        $code = 'b' . substr(bin2hex(random_bytes(4)), 0, 7);
        $stmt = $pdo->prepare('SELECT user_id FROM partners WHERE code = ?');
        $stmt->execute([$code]);
        if (!$stmt->fetch()) {
            return $code;
        }
    }
    return 'b' . bin2hex(random_bytes(5));
}

function bizhub_order_files_root(): string
{
    return dirname(__DIR__, 2) . '/storage/order-files';
}

function bizhub_upload_kind(string $tmp, string $mime): ?array
{
    $allowed = [
        'application/pdf' => 'pdf',
        'image/jpeg' => 'jpg',
        'image/png' => 'png',
        'image/webp' => 'webp',
        'image/gif' => 'gif',
    ];
    if (isset($allowed[$mime])) {
        return [$mime, $allowed[$mime]];
    }
    $head = (string) file_get_contents($tmp, false, null, 0, 16);
    if (str_starts_with($head, '%PDF-')) {
        return ['application/pdf', 'pdf'];
    }
    if (str_starts_with($head, "\xFF\xD8\xFF")) {
        return ['image/jpeg', 'jpg'];
    }
    if (str_starts_with($head, "\x89PNG\r\n\x1A\n")) {
        return ['image/png', 'png'];
    }
    if (str_starts_with($head, 'GIF87a') || str_starts_with($head, 'GIF89a')) {
        return ['image/gif', 'gif'];
    }
    if (strlen($head) >= 12 && substr($head, 0, 4) === 'RIFF' && substr($head, 8, 4) === 'WEBP') {
        return ['image/webp', 'webp'];
    }
    return null;
}

function bizhub_store_order_uploads(PDO $pdo, int $orderId, int $userId): array
{
    if (empty($_FILES['files']) || !is_array($_FILES['files'])) {
        return [];
    }
    $bag = $_FILES['files'];
    $names = $bag['name'] ?? [];
    if (!is_array($names)) {
        foreach (['name', 'type', 'tmp_name', 'error', 'size'] as $key) {
            $bag[$key] = [$bag[$key] ?? null];
        }
        $names = $bag['name'];
    }
    $count = count($names);
    if ($count > 5) {
        Response::error('حداکثر ۵ فایل برای هر سفارش', 422);
    }
    $finfo = new finfo(FILEINFO_MIME_TYPE);
    $accepted = [];
    for ($i = 0; $i < $count; $i++) {
        if ((int) ($bag['error'][$i] ?? UPLOAD_ERR_NO_FILE) === UPLOAD_ERR_NO_FILE) {
            continue;
        }
        $uploadError = (int) $bag['error'][$i];
        if ($uploadError === UPLOAD_ERR_INI_SIZE || $uploadError === UPLOAD_ERR_FORM_SIZE) {
            Response::error('فایل از حد سرور بزرگ‌تر است', 422);
        }
        if ($uploadError !== UPLOAD_ERR_OK) {
            Response::error('یکی از فایل‌ها بارگذاری نشد', 422);
        }
        $size = (int) ($bag['size'][$i] ?? 0);
        if ($size < 1 || $size > 8 * 1024 * 1024) {
            Response::error('هر فایل باید کمتر از ۸ مگابایت باشد', 422);
        }
        $tmp = (string) ($bag['tmp_name'][$i] ?? '');
        if ($tmp === '' || !is_uploaded_file($tmp)) {
            Response::error('فایل معتبر نیست', 422);
        }
        $kind = bizhub_upload_kind($tmp, (string) $finfo->file($tmp));
        if ($kind === null) {
            Response::error('فقط تصویر و PDF پذیرفته می‌شود', 422);
        }
        [$mime, $ext] = $kind;
        $original = bizhub_clip(trim((string) ($names[$i] ?? 'file')), 180);
        $original = str_replace(["\r", "\n", "\0"], '', $original);
        if ($original === '') {
            $original = 'file.' . $ext;
        }
        $accepted[] = [$tmp, $mime, $ext, $original, $size];
    }
    if ($accepted === []) {
        return [];
    }
    $dir = bizhub_order_files_root() . '/' . $orderId;
    if (!is_dir($dir) && !mkdir($dir, 0750, true) && !is_dir($dir)) {
        Response::error('پوشه فایل ساخته نشد', 500);
    }
    $saved = [];
    $insert = $pdo->prepare('INSERT INTO order_files (order_id, user_id, stored_name, original_name, mime, size) VALUES (?, ?, ?, ?, ?, ?)');
    foreach ($accepted as [$tmp, $mime, $ext, $original, $size]) {
        $stored = bin2hex(random_bytes(16)) . '.' . $ext;
        if (!move_uploaded_file($tmp, $dir . '/' . $stored)) {
            Response::error('ذخیره فایل ناموفق بود', 500);
        }
        $insert->execute([$orderId, $userId, $stored, $original, $mime, $size]);
        $saved[] = [
            'id' => (int) $pdo->lastInsertId(),
            'original_name' => $original,
            'mime' => $mime,
            'size' => $size,
        ];
    }
    return $saved;
}

function bizhub_order_file_rows(PDO $pdo, int $orderId): array
{
    $stmt = $pdo->prepare('SELECT id, original_name, mime, size, created_at FROM order_files WHERE order_id = ? ORDER BY id ASC');
    $stmt->execute([$orderId]);
    return $stmt->fetchAll();
}

function bizhub_app_origin(array $cfg): string
{
    $url = rtrim((string) ($cfg['app_url'] ?? 'https://bizdavar.com'), '/');
    return $url !== '' ? $url : 'https://bizdavar.com';
}

function bizhub_active_partner_id(PDO $pdo, string $code): ?int
{
    $code = strtolower(preg_replace('/[^a-z0-9]/', '', $code) ?? '');
    if ($code === '' || strlen($code) > 32) {
        return null;
    }
    $stmt = $pdo->prepare(
        "SELECT p.user_id FROM partners p
         INNER JOIN users u ON u.id = p.user_id
         WHERE p.code = ? AND u.is_active = 1 AND u.role = 'partner'
         LIMIT 1"
    );
    $stmt->execute([$code]);
    $id = $stmt->fetchColumn();
    return $id ? (int) $id : null;
}
