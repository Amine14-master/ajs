<?php
require_once dirname(__DIR__) . '/cors_headers.php';
require_once("../config.php");

try {
    $bdd = new PDO(
        "mysql:host=".DB_SERVER.";dbname=".DB_NAME.";charset=utf8mb4",
        DB_USER, DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    $required = ['name_fr','name_en','name_ar','date'];
    foreach($required as $f){
        if(empty($_POST[$f])){
            throw new Exception("Champ manquant: ".$f);
        }
    }

    $stmt = $bdd->prepare("
        INSERT INTO schedule_days (name_fr, name_en, name_ar, date)
        VALUES (?, ?, ?, ?)
    ");

    $stmt->execute([
        trim($_POST['name_fr']),
        trim($_POST['name_en']),
        trim($_POST['name_ar']),
        $_POST['date']
    ]);

    echo json_encode([
        "status" => "success",
        "message" => "Jour ajouté avec succès"
    ]);

} catch(Exception $e) {
    http_response_code(500);
    echo json_encode([
        "status" => "error",
        "message" => $e->getMessage()
    ]);
}
?>
