<?php
require_once dirname(__DIR__) . '/cors_headers.php';
require_once("../config.php");
require_once dirname(__DIR__, 4) . '/assets/php/sponsors/logo_helper.php';

try {
    if (!isset($_POST['id']) || empty($_POST['id'])) {
        throw new Exception("ID du sponsor manquant");
    }

    $id = intval($_POST['id']);

    $bdd = new PDO(
        "mysql:host=".DB_SERVER.";dbname=".DB_NAME.";charset=utf8mb4",
        DB_USER, DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );



    // 1️⃣ Récupérer le logo existant avant suppression
    $stmt = $bdd->prepare("SELECT logo FROM sponsors WHERE id = ?");
    $stmt->execute([$id]);
    $sponsor = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($sponsor && !empty($sponsor['logo'])) {
        ajs_sponsor_logo_unlink_files($sponsor['logo']);
    }
    // Supprimer le sponsor
    $stmt = $bdd->prepare("DELETE FROM sponsors WHERE id = ?");
    $stmt->execute([$id]);

    echo json_encode(["status" => "success"]);

} catch (Exception $e) {
    echo json_encode([
        "status" => "error",
        "message" => $e->getMessage()
    ]);
}
