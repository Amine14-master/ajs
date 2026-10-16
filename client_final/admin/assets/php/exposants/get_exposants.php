<?php
header('Content-Type: application/json; charset=utf-8');

error_reporting(E_ALL);
ini_set('display_errors', 0);
ini_set('log_errors', 1);
ob_start();

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

if (empty($_SESSION['admin_id'])) {
    http_response_code(403);
    if (ob_get_length()) {
        ob_end_clean();
    }
    echo json_encode(['status' => 'error', 'message' => 'Non autorisé']);
    exit;
}

require_once dirname(__DIR__) . "/config.php";

try {
    $dsn = "mysql:host=" . DB_SERVER . ";dbname=" . DB_NAME . ";charset=utf8mb4";
    $bdd = new PDO($dsn, DB_USER, DB_PASS, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]);

    // Match exact O2Switch production columns
    $bdd->exec("CREATE TABLE IF NOT EXISTS exposants (
        id INT AUTO_INCREMENT PRIMARY KEY,
        exposant_code VARCHAR(100),
        denomination VARCHAR(255),
        adress_exposant TEXT,
        nom VARCHAR(100) NOT NULL,
        prenom VARCHAR(100) NOT NULL,
        fonction VARCHAR(150),
        wilaya VARCHAR(100),
        email VARCHAR(150),
        telephone VARCHAR(50),
        entreprise_nom VARCHAR(150),
        logo VARCHAR(255),
        secteur_activite VARCHAR(150),
        taille_entreprise VARCHAR(150),
        pack VARCHAR(50),
        message TEXT,
        status VARCHAR(50) DEFAULT 'pending',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        type VARCHAR(50) DEFAULT 'exposant'
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;");

    $type = isset($_GET['type']) ? $_GET['type'] : 'exposant';
    
    // Avoid SELECT * (can include unexpected/binary data and break JSON)
    $sql = "SELECT
                e.id,
                e.id AS id_expo,
                e.exposant_code,
                e.denomination,
                e.nom,
                e.prenom,
                e.fonction,
                e.wilaya,
                e.email,
                e.telephone,
                e.entreprise_nom,
                e.logo,
                e.secteur_activite,
                e.taille_entreprise,
                e.pack,
                e.status,
                e.created_at,
                e.type
            FROM exposants e";
    $params = [];
    if($type === 'exposant') {
        $sql .= " WHERE (e.type = 'exposant' OR e.type IS NULL OR e.type = '')";
    } else {
        $sql .= " WHERE e.type = ?";
        $params[] = $type;
    }
    $sql .= " ORDER BY e.id DESC";

    $stmt = $bdd->prepare($sql);
    $stmt->execute($params);
    $data = $stmt->fetchAll(PDO::FETCH_ASSOC);

    // Resolve human-readable names
    foreach ($data as &$row) {
        $row['wilaya_name'] = !empty($row['wilaya']) ? $row['wilaya'] : '—';
        $row['pack_name']   = !empty($row['pack'])   ? $row['pack']   : '—';
        // Compatibility with older JS properties if any
        $row['phone'] = $row['telephone'] ?? '';
        $row['secteur'] = $row['secteur_activite'] ?? '';
        $row['entreprise'] = $row['entreprise_nom'] ?? '';
    }
    unset($row);

    $json = json_encode($data, JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE);
    if ($json === false) {
        throw new RuntimeException('JSON encode failed: ' . json_last_error_msg());
    }
    if (ob_get_length()) {
        ob_end_clean();
    }
    echo $json;

} catch (Throwable $e) {
    http_response_code(500);
    error_log('get_exposants: ' . $e->getMessage());
    if (ob_get_length()) {
        ob_end_clean();
    }
    echo json_encode(["status" => "error", "message" => $e->getMessage()]);
}
?>
