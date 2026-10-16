<?php
require_once dirname(__DIR__) . '/cors_headers.php';
require_once("../config.php");

try {
    $bdd = new PDO(
        "mysql:host=".DB_SERVER.";dbname=".DB_NAME.";charset=utf8mb4",
        DB_USER, DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    if (empty($_POST['id'])) {
        throw new Exception("ID manquant");
    }

    $id = intval($_POST['id']);

    // Fetch specific session with day info
    $stmt = $bdd->prepare("
        SELECT s.*, 
               d.name_fr AS day_name_fr,
               d.name_en AS day_name_en,
               d.name_ar AS day_name_ar,
               d.date AS day_date
        FROM schedule s
        JOIN schedule_days d ON d.id = s.day_id
        WHERE s.id = ?
    ");
    $stmt->execute([$id]);

    $session = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$session) {
        throw new Exception("Session non trouvée");
    }

    echo json_encode([
        "status" => "success",
        "data" => $session
    ]);

} catch (Exception $e) {
    echo json_encode([
        "status" => "error",
        "message" => $e->getMessage()
    ]);
}
