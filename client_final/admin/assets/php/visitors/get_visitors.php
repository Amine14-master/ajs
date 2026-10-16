<?php
header('Content-Type: application/json; charset=utf-8');

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

if (empty($_SESSION['admin_id'])) {
    http_response_code(403);
    echo json_encode(['status' => 'error', 'message' => 'Non autorisé']);
    exit;
}

require_once dirname(__DIR__) . "/config.php";

try {
    $dsn = "mysql:host=" . DB_SERVER . ";dbname=" . DB_NAME . ";charset=utf8mb4";
    $bdd = new PDO($dsn, DB_USER, DB_PASS, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]);

    // Auto-setup visitors table
    $bdd->exec("CREATE TABLE IF NOT EXISTS visitors (
        id INT AUTO_INCREMENT PRIMARY KEY,
        visitor_code VARCHAR(100) NOT NULL DEFAULT '',
        nom VARCHAR(100) NOT NULL,
        prenom VARCHAR(100) NOT NULL,
        email VARCHAR(150) NOT NULL,
        phone VARCHAR(50) NULL,
        fonction VARCHAR(150) NOT NULL,
        wilaya VARCHAR(100) NOT NULL,
        qr_image_png MEDIUMBLOB NULL,
        qr_scanned TINYINT(1) DEFAULT 0,
        qr_scanned_at DATETIME NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;");

    // Add phone column if it doesn't exist (safety)
    try { $bdd->exec("ALTER TABLE visitors ADD COLUMN phone VARCHAR(50) NULL AFTER email"); } catch (Exception $e) {}

    $stmt = $bdd->query("SELECT id, visitor_code, nom, prenom, email, phone, fonction, wilaya, qr_scanned, qr_scanned_at, created_at, updated_at FROM visitors ORDER BY id DESC");
    $data = $stmt->fetchAll(PDO::FETCH_ASSOC);

    foreach ($data as &$row) {
        $row['wilaya_name'] = !empty($row['wilaya']) ? $row['wilaya'] : '—';
    }
    unset($row);

    $json = json_encode($data, JSON_UNESCAPED_UNICODE);
    if ($json === false) {
        throw new RuntimeException('JSON encode failed: ' . json_last_error_msg());
    }
    echo $json;

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => $e->getMessage()]);
}
?>
