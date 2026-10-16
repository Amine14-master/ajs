<?php
header('Content-Type: application/json');
require_once dirname(__DIR__) . '/config.php';

try {
    if (!isset($_POST['id']) || empty($_POST['id'])) {
        throw new Exception("ID du pack manquant.");
    }

    $id = intval($_POST['id']);

    $bdd = new PDO(
        "mysql:host=" . DB_SERVER . ";dbname=" . DB_NAME . ";charset=utf8mb4",
        DB_USER, DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    $stmt = $bdd->prepare("SELECT * FROM packs WHERE id = ?");
    $stmt->execute([$id]);
    $pack = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$pack) {
        throw new Exception("Pack non trouvé.");
    }

    echo json_encode($pack);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => $e->getMessage()
    ]);
    exit;
}
?>
