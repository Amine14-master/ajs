<?php
// CORS headers to prevent CORB issues
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json; charset=utf-8');

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

if (empty($_SESSION['admin_id'])) {
    http_response_code(403);
    echo json_encode(['status' => 'error', 'message' => 'Non autorisé']);
    exit;
}

require_once dirname(__DIR__, 4) . '/assets/php/config.php';
require_once dirname(__DIR__, 4) . '/assets/php/registration_schema.php';

try {
    $bdd = new PDO(
        'mysql:host=' . DB_SERVER . ';dbname=' . DB_NAME . ';charset=utf8mb4',
        DB_USER,
        DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );
    ajs_reg_ensure_visitors_table($bdd);

    $registered = (int) $bdd->query('SELECT COUNT(*) FROM visitors')->fetchColumn();
    $scanned    = (int) $bdd->query('SELECT COUNT(*) FROM visitors WHERE qr_scanned = 1')->fetchColumn();

    echo json_encode([
        'status' => 'success',
        'data'   => [
            'registered' => $registered,
            'scanned'    => $scanned,
            'pending'    => max(0, $registered - $scanned),
        ],
    ]);
} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
}
