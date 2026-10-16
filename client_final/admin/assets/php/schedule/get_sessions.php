<?php
require_once dirname(__DIR__) . '/cors_headers.php';
require_once("../config.php");

try {
    $bdd = new PDO(
        "mysql:host=".DB_SERVER.";dbname=".DB_NAME.";charset=utf8mb4",
        DB_USER, DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    // Fetch all schedules with day info
    $stmt = $bdd->query("
        SELECT 
            s.id,
            s.day_id,
            d.name_fr AS day_name,
            s.time,
            s.type,
            s.location,
            s.speaker_name,
            s.speaker_avatar,
            s.title_fr,
            s.title_en,
            s.title_ar,
            s.description_fr,
            s.description_en,
            s.description_ar,
            s.created_at
        FROM schedule s
        JOIN schedule_days d ON d.id = s.day_id
        ORDER BY d.date ASC, s.time ASC
    ");

    $schedules = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode([
        "status" => "success",
        "data" => $schedules
    ]);

} catch(Exception $e){
    echo json_encode([
        "status" => "error",
        "message" => $e->getMessage()
    ]);
}
