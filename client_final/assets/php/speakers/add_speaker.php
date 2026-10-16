<?php
require_once dirname(__DIR__) . '/cors_headers.php';
require_once("../config.php");
require_once dirname(__DIR__) . '/upload_security_helper.php';

try {
    $bdd = new PDO(
        "mysql:host=".DB_SERVER.";dbname=".DB_NAME.";charset=utf8mb4",
        DB_USER, DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    $name = trim($_POST['name'] ?? '');
    $company = trim($_POST['company'] ?? '');
    $title = trim($_POST['title'] ?? '');
    $topic = trim($_POST['topic'] ?? '');
    $status = trim($_POST['status'] ?? 'active');

    if (empty($name)) {
        http_response_code(400);
        echo json_encode(["status" => "error", "message" => "Le nom est obligatoire"]);
        exit;
    }

    $image = null;
    if (isset($_FILES['image']) && $_FILES['image']['error'] !== UPLOAD_ERR_NO_FILE) {
        $uploadDir = dirname(__DIR__, 2) . "/uploads/speakers/";
        $uploadResult = secure_validate_and_upload_file(
            $_FILES['image'],
            $uploadDir,
            ['jpg', 'jpeg', 'png', 'webp'],
            ['image/jpeg', 'image/png', 'image/webp'],
            5242880,
            'speaker_'
        );

        if (!$uploadResult['success']) {
            http_response_code(400);
            echo json_encode(["status" => "error", "message" => $uploadResult['error']]);
            exit;
        }
        $image = $uploadResult['filename'];
    }

    $stmt = $bdd->prepare("INSERT INTO speakers (name, company, title, topic, status, image) VALUES (?, ?, ?, ?, ?, ?)");
    $stmt->execute([$name, $company, $title, $topic, $status, $image]);

    echo json_encode(["status" => "success", "message" => "Intervenant ajouté avec succès"]);

} catch(Exception $e){
    error_log("Speaker add error: " . $e->getMessage());
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => "Une erreur interne est survenue."]);
}
