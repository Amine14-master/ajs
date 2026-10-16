<?php
require_once dirname(__DIR__) . '/cors_headers.php';
require_once("../config.php");

try {
    $bdd = new PDO(
        "mysql:host=".DB_SERVER.";dbname=".DB_NAME.";charset=utf8mb4",
        DB_USER, DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    $name = $_POST['name'] ?? null;
    $company = $_POST['company'] ?? null;
    $title = $_POST['title'] ?? null;
    $topic = $_POST['topic'] ?? null;
    $status = $_POST['status'] ?? 'active';

    if (!$name) {
        throw new Exception("Le nom est obligatoire");
    }

    $image = null;
    if (isset($_FILES['image']) && $_FILES['image']['error'] == 0) {
        $uploadDir = "../../uploads/speakers/";
        if (!is_dir($uploadDir)) {
            mkdir($uploadDir, 0777, true);
        }
        $ext = pathinfo($_FILES['image']['name'], PATHINFO_EXTENSION);
        $filename = uniqid() . "." . $ext;
        move_uploaded_file($_FILES['image']['tmp_name'], $uploadDir . $filename);
        $image = $filename;
    }

    $stmt = $bdd->prepare("INSERT INTO speakers (name, company, title, topic, status, image) VALUES (?, ?, ?, ?, ?, ?)");
    $stmt->execute([$name, $company, $title, $topic, $status, $image]);

    echo json_encode(["status" => "success", "message" => "Intervenant ajouté avec succès"]);

} catch(Exception $e){
    echo json_encode(["status" => "error", "message" => $e->getMessage()]);
}
