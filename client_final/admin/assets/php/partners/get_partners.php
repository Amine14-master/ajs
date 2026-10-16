<?php
require_once '../config.php';
header('Content-Type: application/json');

try {
    $bdd = new PDO("mysql:host=" . DB_SERVER . ";dbname=" . DB_NAME . ";charset=utf8mb4", DB_USER, DB_PASS);
    $st = $bdd->query("SELECT * FROM partners ORDER BY id DESC");
    echo json_encode($st->fetchAll(PDO::FETCH_ASSOC));
} catch (Exception $e) {
    echo json_encode(["status" => "error", "message" => $e->getMessage()]);
}
