<?php
require_once dirname(__DIR__) . '/cors_headers.php';
require_once dirname(__DIR__, 1) . '/config.php';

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

    $bdd->beginTransaction();

    // 1. Delete features
    $stmt1 = $bdd->prepare("DELETE FROM pack_features WHERE pack_id = ?");
    $stmt1->execute([$id]);

    // 2. Delete pack
    $stmt2 = $bdd->prepare("DELETE FROM packs WHERE id = ?");
    $stmt2->execute([$id]);

    $bdd->commit();

    echo json_encode(['success' => true]);

} catch (Exception $e) {
    if (isset($bdd) && $bdd->inTransaction()) {
        $bdd->rollBack();
    }
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => $e->getMessage()
    ]);
}
?>
