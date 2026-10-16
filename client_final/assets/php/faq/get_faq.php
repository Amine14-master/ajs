<?php
include_once '../config.php';

try {
    header('Content-Type: application/json; charset=utf-8');
    $bdd = new PDO(
        "mysql:host=" . DB_SERVER . ";dbname=" . DB_NAME . ";charset=utf8mb4",
        DB_USER, DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    $stmt = $bdd->query("SELECT * FROM faq where status='active' ");
    $faq = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode($faq);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => $e->getMessage()
    ]);
}
?>
