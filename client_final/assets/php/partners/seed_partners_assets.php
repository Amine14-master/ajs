<?php
/**
 * One-shot: empty partners + sponsors, insert partner01.png … partner05.png.
 * Run once: php assets/php/partners/seed_partners_assets.php
 * Or open in browser (dev only).
 */
require_once dirname(__DIR__) . '/config.php';

header('Content-Type: text/plain; charset=utf-8');

if (empty($db_connected) || !isset($conn) || $conn->connect_error) {
    die("Database not connected.\n");
}

$conn->select_db(DB_NAME);

$logos = ['partner01.png', 'partner02.png', 'partner03.png', 'partner04.png', 'partner05.png'];

$conn->query('SET FOREIGN_KEY_CHECKS=0');
$conn->query('DELETE FROM `partners`');
$conn->query('DELETE FROM `sponsors`');

$hasSort = false;
$r = $conn->query("SHOW COLUMNS FROM `sponsors` LIKE 'sort_order'");
if ($r && $r->num_rows > 0) {
    $hasSort = true;
}

$n = 1;
foreach ($logos as $logo) {
    $name = 'Partenaire ' . str_pad((string) $n, 2, '0', STR_PAD_LEFT);
    if ($hasSort) {
        $stmt = $conn->prepare('INSERT INTO `sponsors` (`name`, `logo`, `website`, `sort_order`, `is_active`) VALUES (?, ?, NULL, ?, 1)');
        $stmt->bind_param('ssi', $name, $logo, $n);
    } else {
        $stmt = $conn->prepare('INSERT INTO `sponsors` (`name`, `logo`, `website`, `is_active`) VALUES (?, ?, NULL, 1)');
        $stmt->bind_param('ss', $name, $logo);
    }
    if (!$stmt->execute()) {
        die('Insert failed: ' . $stmt->error . "\n");
    }
    $stmt->close();
    $n++;
}

$conn->query('SET FOREIGN_KEY_CHECKS=1');

echo "OK: sponsors cleared and 5 partners inserted (logos: partner01.png … partner05.png).\n";
echo "Front path: assets/images/<filename>\n";
