<?php
require_once dirname(__DIR__) . '/cors_headers.php';
require_once("../config.php");

try {
    $bdd = new PDO(
        "mysql:host=".DB_SERVER.";dbname=".DB_NAME.";charset=utf8mb4",
        DB_USER, DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    // ===== VALIDATE INPUT =====
    $required = ['id','day_id','time','title_fr','title_en','title_ar'];
    foreach($required as $r){
        if(!isset($_POST[$r]) || $_POST[$r] === ''){
            throw new Exception("Champ obligatoire manquant: $r");
        }
    }

    // ===== GET VALUES =====
    $id = intval($_POST['id']);
    $day_id = intval($_POST['day_id']);
    $time = $_POST['time'];
    $type = $_POST['type'] ?? null;
    $location = $_POST['location'] ?? null;
    $speaker_name = $_POST['speaker_name'] ?? null;

    $title_fr = trim($_POST['title_fr']);
    $title_en = trim($_POST['title_en']);
    $title_ar = trim($_POST['title_ar']);

    $description_en = trim($_POST['description_en'] ?? '');
    $description_ar = trim($_POST['description_ar'] ?? '');
    $archive = isset($_POST['archive']) ? intval($_POST['archive']) : 0;

    // ===== UPDATE QUERY =====
    $stmt = $bdd->prepare("
        UPDATE schedule SET
        day_id = ?,
        time = ?,
        type = ?,
        location = ?,
        speaker_name = ?,
        title_fr = ?,
        title_en = ?,
        title_ar = ?,
        description_fr = ?,
        description_en = ?,
        description_ar = ?,
        archive = ?
        WHERE id = ?
    ");

    $stmt->execute([
        $day_id, $time, $type, $location, $speaker_name,
        $title_fr, $title_en, $title_ar,
        $description_fr, $description_en, $description_ar,
        $archive,
        $id
    ]);

    echo json_encode(["status"=>"success"]);

} catch (Exception $e) {
    echo json_encode([
        "status"=>"error",
        "message"=>$e->getMessage()
    ]);
}
