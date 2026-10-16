<?php
require_once dirname(__DIR__) . '/cors_headers.php';
require_once dirname(__DIR__, 4) . '/assets/php/config.php';

try {
    if (!isset($_POST['id']) || empty($_POST['id'])) {
        throw new Exception("ID de l'offre d'emploi manquant.");
    }

    $id = intval($_POST['id']);

    $bdd = new PDO(
        "mysql:host=" . DB_SERVER . ";dbname=" . DB_NAME . ";charset=utf8mb4",
        DB_USER, DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    $stmt = $bdd->prepare("DELETE FROM jobs WHERE id = ?");
    $stmt->execute([$id]);

    echo json_encode(['success' => true]);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => $e->getMessage()
    ]);
}
?>
