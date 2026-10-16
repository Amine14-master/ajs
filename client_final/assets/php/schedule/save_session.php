<?php
require_once dirname(__DIR__) . '/cors_headers.php';
require_once("../config.php");

try {
    $bdd = new PDO(
        "mysql:host=".DB_SERVER.";dbname=".DB_NAME.";charset=utf8mb4",
        DB_USER, DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    // ===== REQUIRED FIELDS =====
    $required = ['day_id', 'time', 'title_fr', 'title_en', 'title_ar'];
    foreach($required as $r){
        if(empty($_POST[$r])){
            throw new Exception("Champ manquant: $r");
        }
    }

    // ===== DATA ARRAY =====
    $day_id = intval($_POST['day_id']);
    $time = trim($_POST['time']);
    $type = trim($_POST['type'] ?? '');
    $location = trim($_POST['location'] ?? '');
    $speaker_name = trim($_POST['speaker_name'] ?? '');
    $title_fr = trim($_POST['title_fr']);
    $title_en = trim($_POST['title_en']);
    $title_ar = trim($_POST['title_ar']);
    $description_fr = trim($_POST['description_fr'] ?? '');
    $description_en = trim($_POST['description_en'] ?? '');
    $description_ar = trim($_POST['description_ar'] ?? '');
    $archive = isset($_POST['archive']) ? intval($_POST['archive']) : 0;

    $data = [
        $day_id, $time, $type, $location, $speaker_name,
        $title_fr, $title_en, $title_ar,
        $description_fr, $description_en, $description_ar,
        $archive
    ];

    if(!empty($_POST['id'])){
        // UPDATE
        $id = intval($_POST['id']);
        $data[] = $id;
        $stmt = $bdd->prepare("
            UPDATE schedule SET
            day_id=?, time=?, type=?, location=?, speaker_name=?,
            title_fr=?, title_en=?, title_ar=?,
            description_fr=?, description_en=?, description_ar=?,
            archive=?
            WHERE id=?
        ");
    } else {
        // INSERT
        $stmt = $bdd->prepare("
            INSERT INTO schedule
            (day_id, time, type, location, speaker_name,
             title_fr, title_en, title_ar,
             description_fr, description_en, description_ar, archive)
            VALUES (?,?,?,?,?,?,?,?,?,?,?,?)
        ");
    }

    $stmt->execute($data);

    echo json_encode(["status" => "success"]);

} catch(Exception $e){
    http_response_code(500);
    echo json_encode([
        "status" => "error",
        "message" => $e->getMessage()
    ]);
}
?>
