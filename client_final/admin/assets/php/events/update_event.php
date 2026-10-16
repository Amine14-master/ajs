<?php
require_once dirname(__DIR__) . '/cors_headers.php';
require_once("../config.php");

try {
    // Connect to database
    $bdd = new PDO(
        "mysql:host=".DB_SERVER.";dbname=".DB_NAME.";charset=utf8mb4",
        DB_USER,
        DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    // Collect POST data safely
    $id = isset($_POST['id']) ? intval($_POST['id']) : 0;

    $type = $_POST['type'] ?? '';
    $title_fr = $_POST['title_fr'] ?? '';
    $title_en = $_POST['title_en'] ?? '';
    $title_ar = $_POST['title_ar'] ?? '';

    $start_date = $_POST['start_date'] ?? null;
    $end_date = $_POST['end_date'] ?? null;
    $time = $_POST['time'] ?? '';
    $location = $_POST['location'] ?? '';

    $description_fr = $_POST['description_fr'] ?? '';
    $description_en = $_POST['description_en'] ?? '';
    $description_ar = $_POST['description_ar'] ?? '';

    $speaker_fr = $_POST['speaker_fr'] ?? '';
    $speaker_en = $_POST['speaker_en'] ?? '';
    $speaker_ar = $_POST['speaker_ar'] ?? '';

    $role_fr = $_POST['role_fr'] ?? '';
    $role_en = $_POST['role_en'] ?? '';
    $role_ar = $_POST['role_ar'] ?? '';

    $initials = $_POST['initials'] ?? '';
    $gradient = $_POST['gradient'] ?? '';
    $spots = $_POST['spots'] ?? '';
    $duration = $_POST['duration'] ?? '';
    $all_day = isset($_POST['all_day']) ? intval($_POST['all_day']) : 0;
    $archive = isset($_POST['archive']) ? intval($_POST['archive']) : 0;
    $key_words = $_POST['key_words'] ?? '';

    if($id <= 0){
        echo json_encode(['status'=>'error', 'message'=>'ID invalide']);
        exit;
    }

    // Prepare update statement
    $stmt = $bdd->prepare("
        UPDATE events SET
            type = :type,
            title_fr = :title_fr,
            title_en = :title_en,
            title_ar = :title_ar,
            start_date = :start_date,
            end_date = :end_date,
            time = :time,
            location = :location,
            description_fr = :description_fr,
            description_en = :description_en,
            description_ar = :description_ar,
            speaker_fr = :speaker_fr,
            speaker_en = :speaker_en,
            speaker_ar = :speaker_ar,
            role_fr = :role_fr,
            role_en = :role_en,
            role_ar = :role_ar,
            initials = :initials,
            gradient = :gradient,
            spots = :spots,
            duration = :duration,
            all_day = :all_day,
            archive = :archive,
            key_words = :key_words
        WHERE id = :id
    ");

    $stmt->execute([
        ':type' => $type,
        ':title_fr' => $title_fr,
        ':title_en' => $title_en,
        ':title_ar' => $title_ar,
        ':start_date' => $start_date,
        ':end_date' => $end_date,
        ':time' => $time,
        ':location' => $location,
        ':description_fr' => $description_fr,
        ':description_en' => $description_en,
        ':description_ar' => $description_ar,
        ':speaker_fr' => $speaker_fr,
        ':speaker_en' => $speaker_en,
        ':speaker_ar' => $speaker_ar,
        ':role_fr' => $role_fr,
        ':role_en' => $role_en,
        ':role_ar' => $role_ar,
        ':initials' => $initials,
        ':gradient' => $gradient,
        ':spots' => $spots,
        ':duration' => $duration,
        ':all_day' => $all_day,
        ':archive' => $archive,
        ':key_words' => $key_words,
        ':id' => $id
    ]);

    echo json_encode(['status'=>'success', 'message'=>'Événement mis à jour avec succès']);

} catch(Exception $e){
    echo json_encode(['status'=>'error', 'message'=>$e->getMessage()]);
}
