<?php
header('Content-Type: application/json');
require_once dirname(__DIR__, 1) . '/config.php';

try {
    if (!isset($_POST['id']) || empty($_POST['id'])) {
        throw new Exception("ID de l'exposant manquant.");
    }

    $id = intval($_POST['id']);

    // Explicitly define DSN to ensure correct connection
    $dsn = "mysql:host=" . DB_SERVER . ";dbname=" . DB_NAME . ";charset=utf8mb4";
    $bdd = new PDO($dsn, DB_USER, DB_PASS, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]);

    if (empty($_POST['id'])) {
        throw new Exception("ID manquant");
    }

    $id = intval($_POST['id']);

    // Direct fetch like get_session.php
    $sql = "
        SELECT 
            e.*, 
            e.id AS id_expo,
            w.name AS wilaya_name,
            p.name AS pack_name
        FROM exposants e
        LEFT JOIN wilayas w ON TRIM(CAST(e.wilaya AS CHAR)) = TRIM(CAST(w.wilaya_code AS CHAR))
        LEFT JOIN packs p ON TRIM(CAST(e.pack AS CHAR)) = TRIM(CAST(p.id AS CHAR))
        WHERE e.id = ?
    ";

    $stmt = $bdd->prepare($sql);
    $stmt->execute([$id]);
    $exposant = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$exposant) {
        throw new Exception("Exposant non trouvé");
    }

    // Resolve wilaya name fallback if JOIN missed
    if (empty($exposant['wilaya_name'])) {
        $exposant['wilaya_name'] = $exposant['wilaya'] ?? '—';
    }
    if (empty($exposant['pack_name'])) {
        $exposant['pack_name'] = $exposant['pack'] ?? '—';
    }

    echo json_encode([
        'status' => 'success',
        'data' => $exposant
    ]);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'status' => 'error',
        'message' => $e->getMessage()
    ]);
    exit;
}
?>
