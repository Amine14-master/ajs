<?php
require_once dirname(__DIR__) . '/cors_headers.php';
require_once dirname(__DIR__, 1) . '/config.php';

try {
    if (!isset($_POST['id']) || empty($_POST['id'])) {
        throw new Exception("ID de l'exposant manquant.");
    }

    $id = intval($_POST['id']);

    $bdd = new PDO(
        "mysql:host=" . DB_SERVER . ";dbname=" . DB_NAME . ";charset=utf8mb4",
        DB_USER,
        DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    // 1. Get the logo filename
    $stmt = $bdd->prepare("SELECT logo FROM exposants WHERE id = ?");
    $stmt->execute([$id]);
    $exposant = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($exposant && !empty($exposant['logo'])) {
        // Path adjusted relative to this script
        $logoPath = dirname(__DIR__, 4) . '/assets/php/exposants/uploads/logos/' . $exposant['logo'];
        if (file_exists($logoPath)) {
            unlink($logoPath);
        }
    }

    $sql = "DELETE FROM `exposants` WHERE id = ?";
    $stmt = $bdd->prepare($sql);
    $stmt->execute([$id]);

    echo json_encode([
        'status' => 'success',
        'message' => 'Demande supprimée avec succès'
    ]);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message'  => $e->getMessage()
    ]);
}
?>
