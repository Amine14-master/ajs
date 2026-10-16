<?php
require_once dirname(__DIR__) . '/cors_headers.php';
require_once("../config.php");

try {
    $bdd = new PDO(
        "mysql:host=".DB_SERVER.";dbname=".DB_NAME.";charset=utf8mb4",
        DB_USER, DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    $id         = intval($_POST['id'] ?? 0);
    $name       = trim($_POST['name'] ?? '');
    $price      = trim($_POST['price'] ?? '');
    $capacity   = intval($_POST['capacity'] ?? 0);
    $status     = trim($_POST['status'] ?? 'available');
    $recommended = intval($_POST['recommended'] ?? 0);
    $features   = trim($_POST['features'] ?? '');

    if (empty($id)) throw new Exception("ID manquant");
    if (empty($name)) throw new Exception("Nom du ticket obligatoire");

    // Whitelist status values
    $allowedStatuses = ['available', 'sold_out'];
    if (!in_array($status, $allowedStatuses)) {
        $status = 'available';
    }

    $stmt = $bdd->prepare("
        UPDATE tickets SET name = ?, price = ?, capacity = ?, status = ?, recommended = ?, features = ?
        WHERE id = ?
    ");
    $stmt->execute([$name, $price, $capacity, $status, $recommended, $features, $id]);

    echo json_encode(["status" => "success", "message" => "Ticket mis à jour."]);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        "status" => "error",
        "message" => $e->getMessage()
    ]);
}
