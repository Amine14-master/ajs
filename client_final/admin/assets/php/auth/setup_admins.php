<?php
// CORS headers to prevent CORB issues
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json; charset=utf-8');

// Disable HTML error output
error_reporting(E_ALL);
ini_set('display_errors', 0);
ini_set('log_errors', 1);

// Security Check: Restrict to localhost or CLI
$clientIp = $_SERVER['REMOTE_ADDR'] ?? '';
$isLocal = in_array($clientIp, ['127.0.0.1', '::1'], true) || (php_sapi_name() === 'cli');
if (!$isLocal) {
    http_response_code(403);
    echo json_encode(["status" => "error", "message" => "Accès restreint à l'environnement local."]);
    exit;
}

require_once("../config.php");

try {
    $bdd = new PDO(
        "mysql:host=".DB_SERVER.";dbname=".DB_NAME.";charset=utf8mb4",
        DB_USER, DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    // Create admins table if not exists
    $sql_admins = "CREATE TABLE IF NOT EXISTS admins (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(100) NOT NULL UNIQUE,
        email VARCHAR(100) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;";
    $bdd->exec($sql_admins);

    // Check if any admin exists
    $stmt = $bdd->query("SELECT COUNT(*) FROM admins");
    $count = $stmt->fetchColumn();

    if ($count == 0) {
        $username = 'admin';
        $email = 'admin@summit.dz';
        $password = password_hash('admin123', PASSWORD_DEFAULT);
        
        $insert = $bdd->prepare("INSERT INTO admins (username, email, password) VALUES (?, ?, ?)");
        $insert->execute([$username, $email, $password]);
        
        echo json_encode(["status" => "success", "message" => "Admins table created and default admin added (admin@summit.dz / admin123)."]);
    } else {
        echo json_encode(["status" => "success", "message" => "Admins table exists and contains users."]);
    }

} catch(Exception $e){
    echo json_encode(["status" => "error", "message" => $e->getMessage()]);
}
