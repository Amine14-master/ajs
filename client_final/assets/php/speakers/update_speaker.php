<?php
require_once dirname(__DIR__) . '/cors_headers.php';
require_once("../config.php");

try {
    $bdd = new PDO(
        "mysql:host=".DB_SERVER.";dbname=".DB_NAME.";charset=utf8mb4",
        DB_USER, DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    $id = $_POST['id'] ?? null;
    $name = $_POST['name'] ?? null;
    $company = $_POST['company'] ?? null;
    $title = $_POST['title'] ?? null;
    $topic = $_POST['topic'] ?? null;
    $status = $_POST['status'] ?? 'active';

    if (!$id || !$name) {
        throw new Exception("ID et nom sont obligatoires");
    }

    $sql = "UPDATE speakers SET name=?, company=?, title=?, topic=?, status=? WHERE id=?";
    $params = [$name, $company, $title, $topic, $status, $id];

    if (isset($_FILES['image']) && $_FILES['image']['error'] == 0) {
        $uploadDir = "../../uploads/speakers/";
        if (!is_dir($uploadDir)) {
            mkdir($uploadDir, 0777, true);
        }
        $ext = pathinfo($_FILES['image']['name'], PATHINFO_EXTENSION);
        $filename = uniqid() . "." . $ext;
        move_uploaded_file($_FILES['image']['tmp_name'], $uploadDir . $filename);
        $sql = "UPDATE speakers SET name=?, company=?, title=?, topic=?, status=?, image=? WHERE id=?";
        $params = [$name, $company, $title, $topic, $status, $filename, $id];
    }

    $stmt = $bdd->prepare($sql);
    $stmt->execute($params);

    echo json_encode(["status" => "success", "message" => "Intervenant mis à jour"]);

} catch(Exception $e){
    echo json_encode(["status" => "error", "message" => $e->getMessage()]);
}
