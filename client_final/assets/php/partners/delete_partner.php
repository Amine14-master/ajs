<?php
require_once dirname(__DIR__) . '/cors_headers.php';
require_once("../config.php");

try {
    $bdd = new PDO(
        "mysql:host=".DB_SERVER.";dbname=".DB_NAME.";charset=utf8mb4",
        DB_USER, DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    if (!isset($_POST['id'])) {
        throw new Exception("ID manquant");
    }

    $id = intval($_POST['id']);
    $stmt = $bdd->prepare("DELETE FROM partners WHERE id = ?");
    $stmt->execute([$id]);

    echo json_encode(['status' => 'success', 'message' => 'Supprimé avec succès.']);
} catch(Exception $e){
    http_response_code(500);
    echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
}
