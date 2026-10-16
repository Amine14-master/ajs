<?php
header('Content-Type: application/json');
require_once("../config.php");

try {
    $bdd = new PDO(
        "mysql:host=".DB_SERVER.";dbname=".DB_NAME.";charset=utf8mb4",
        DB_USER,
        DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    $stmt = $bdd->prepare("
        SELECT type, title_fr, title_en, title_ar, start_date, time, location, description_fr, description_en, description_ar, speaker_fr as speaker_fr, role_fr as role, archive, key_words, image
        FROM events
        WHERE archive = 1
        UNION ALL
        SELECT s.type, s.title_fr, s.title_en, s.title_ar, sd.date as start_date, s.time, s.location, s.description_fr, s.description_en, s.description_ar, s.speaker_name as speaker_fr, '' as role, s.archive, '' as key_words, s.speaker_avatar as image
        FROM schedule s
        JOIN schedule_days sd ON s.day_id = sd.id
        WHERE s.archive = 1
        ORDER BY start_date ASC, time ASC
    ");
    $stmt->execute();
    $archived = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode($archived);

} catch(Exception $e) {
    echo json_encode([]);
}