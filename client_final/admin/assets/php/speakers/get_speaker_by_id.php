<?php
require_once dirname(__DIR__) . '/cors_headers.php';
require_once("../config.php");

try {
    $bdd = new PDO(
        "mysql:host=".DB_SERVER.";dbname=".DB_NAME.";charset=utf8mb4",
        DB_USER, DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    $id = $_POST['id'] ?? null;
    if (!$id) {
        throw new Exception("ID manquant");
    }

    $stmt = $bdd->prepare("SELECT * FROM speakers WHERE id = ?");
    $stmt->execute([$id]);
    $speaker = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$speaker) {
        throw new Exception("Intervenant non trouvé");
    }

    echo json_encode(["status" => "success", "data" => $speaker]);

} catch(Exception $e){
    echo json_encode(["status" => "error", "message" => $e->getMessage()]);
}
