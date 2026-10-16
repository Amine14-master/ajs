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

    $stmt = $bdd->prepare("SELECT * FROM events WHERE archive = 0 ORDER BY id ASC");
    $stmt->execute();
    $sponsors = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode($sponsors);

} catch(Exception $e) {
    echo json_encode([]);
}