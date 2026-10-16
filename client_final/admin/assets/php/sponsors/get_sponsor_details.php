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
    if ($id <= 0) {
        echo json_encode(['status' => 'error', 'message' => 'ID invalide']);
        exit;
    }

    $stmt = $bdd->prepare("SELECT * FROM sponsors WHERE id = ?");
    $stmt->execute([$id]);
    $data = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($data) {
        // Map some fields to match frontend expectations
        $data['id_expo'] = $data['id'];
        $data['wilaya_name'] = $data['wilaya'] ?? '—';
        $data['pack_name'] = $data['pack'] ?? '—';
        $data['entreprise_nom'] = $data['name'] ?? ($data['denomination'] ?? '—');
        
        echo json_encode(["status" => "success", "data" => $data], JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE);
    } else {
        echo json_encode(["status" => "error", "message" => "Sponsor introuvable"]);
    }

} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => $e->getMessage()]);
}
