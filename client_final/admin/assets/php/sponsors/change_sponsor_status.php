<?php
header('Content-Type: application/json; charset=utf-8');

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

if (empty($_SESSION['admin_id'])) {
    http_response_code(403);
    echo json_encode(['status' => 'error', 'message' => 'Non autorisé']);
    exit;
}

require_once dirname(__DIR__, 4) . "/assets/php/config.php";

try {
    $dsn = "mysql:host=" . DB_SERVER . ";dbname=" . DB_NAME . ";charset=utf8mb4";
    $bdd = new PDO($dsn, DB_USER, DB_PASS, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]);

    $id = isset($_POST['id']) ? (int)$_POST['id'] : 0;
    $status = isset($_POST['status']) ? $_POST['status'] : '';

    if ($id <= 0 || !in_array($status, ['pending', 'confirmed', 'rejected'])) {
        echo json_encode(['status' => 'error', 'message' => 'Paramètres invalides']);
        exit;
    }

    $stmt = $bdd->prepare("UPDATE sponsors SET status = ? WHERE id = ?");
    $stmt->execute([$status, $id]);
    
    // Also update is_active for frontend display
    if ($status === 'confirmed') {
        $stmt = $bdd->prepare("UPDATE sponsors SET is_active = 1 WHERE id = ?");
        $stmt->execute([$id]);
    } else {
        $stmt = $bdd->prepare("UPDATE sponsors SET is_active = 0 WHERE id = ?");
        $stmt->execute([$id]);
    }

    echo json_encode(["status" => "success", "message" => "Statut mis à jour"]);

} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => $e->getMessage()]);
}
