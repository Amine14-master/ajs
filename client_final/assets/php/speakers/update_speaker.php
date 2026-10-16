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

    $id = filter_var($_POST['id'] ?? null, FILTER_VALIDATE_INT);
    $name = trim($_POST['name'] ?? '');
    $company = trim($_POST['company'] ?? '');
    $title = trim($_POST['title'] ?? '');
    $topic = trim($_POST['topic'] ?? '');
    $status = trim($_POST['status'] ?? 'active');

    if (!$id || empty($name)) {
        http_response_code(400);
        echo json_encode(["status" => "error", "message" => "ID valide et nom sont obligatoires"]);
        exit;
    }

    $sql = "UPDATE speakers SET name=?, company=?, title=?, topic=?, status=? WHERE id=?";
    $params = [$name, $company, $title, $topic, $status, $id];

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

        $sql = "UPDATE speakers SET name=?, company=?, title=?, topic=?, status=?, image=? WHERE id=?";
        $params = [$name, $company, $title, $topic, $status, $uploadResult['filename'], $id];
    }

    $stmt = $bdd->prepare($sql);
    $stmt->execute($params);

    echo json_encode(["status" => "success", "message" => "Intervenant mis à jour"]);

} catch(Exception $e){
    error_log("Speaker update error: " . $e->getMessage());
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => "Une erreur interne est survenue."]);
}
