<?php
/**
 * Admin-only: PNG stored in visitors.qr_image_png
 */
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

if (empty($_SESSION['admin_id'])) {
    http_response_code(403);
    exit;
}

require_once dirname(__DIR__, 4) . '/assets/php/config.php';

$id = isset($_GET['id']) ? (int) $_GET['id'] : 0;
if ($id < 1) {
    http_response_code(400);
    exit;
}

try {
    $bdd = new PDO(
        'mysql:host=' . DB_SERVER . ';dbname=' . DB_NAME . ';charset=utf8mb4',
        DB_USER,
        DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );
    $st = $bdd->prepare('SELECT qr_image_png FROM visitors WHERE id = ? LIMIT 1');
    $st->execute([$id]);
    $row = $st->fetch(PDO::FETCH_ASSOC);
    if (!$row || empty($row['qr_image_png'])) {
        http_response_code(404);
        exit;
    }
    header('Content-Type: image/png');
    header('Cache-Control: private, max-age=300');
    echo $row['qr_image_png'];
} catch (Throwable $e) {
    http_response_code(500);
}
