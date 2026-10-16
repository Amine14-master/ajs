<?php
header('Content-Type: application/json');
require_once("../config.php");
require_once dirname(__DIR__, 4) . '/assets/php/sponsors/logo_helper.php';

try {
    // Use $conn if possible or ensure PDO is clean
    $dsn = "mysql:host=" . DB_SERVER . ";dbname=" . DB_NAME . ";charset=utf8mb4";
    $bdd = new PDO($dsn, DB_USER, DB_PASS, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]);

    // Auto-setup table
    $bdd->exec("CREATE TABLE IF NOT EXISTS sponsors (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        logo VARCHAR(255),
        website VARCHAR(255),
        is_active TINYINT(1) DEFAULT 1,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;");

    $stmt = $bdd->query("SELECT * FROM sponsors ORDER BY id DESC");
    $sponsors = $stmt->fetchAll(PDO::FETCH_ASSOC);
    foreach ($sponsors as &$row) {
        $row['logo_src'] = ajs_sponsor_logo_admin_src($row['logo'] ?? '');
    }
    unset($row);

    echo json_encode($sponsors);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        "status" => "error",
        "message" => $e->getMessage()
    ]);
}
?>
