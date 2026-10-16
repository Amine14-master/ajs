<?php
// CORS headers to prevent CORB issues
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json; charset=utf-8');

// Disable HTML error output - errors will be logged instead
error_reporting(E_ALL);
ini_set('display_errors', 0);
ini_set('log_errors', 1);

// Start output buffering to catch any stray output
ob_start();

session_start();
require_once dirname(__DIR__, 4) . '/assets/php/config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

$email = filter_var($_POST['email'] ?? '', FILTER_SANITIZE_EMAIL);
$password = $_POST['password'] ?? '';

if (empty($email) || empty($password)) {
    echo json_encode(['success' => false, 'message' => 'Veuillez remplir tous les champs']);
    exit;
}

try {
    // 1. Double check the connection
    if (!isset($conn) || $conn->connect_error) {
        throw new RuntimeException("Erreur de connexion à la base de données : " . ($conn->connect_error ?? "Inconnue"));
    }

    // 2. Prepare the query
    $stmt = $conn->prepare("SELECT id, username, password FROM admins WHERE email = ? LIMIT 1");
    
    // 3. Auto-fix if table is missing
    if (!$stmt && ($conn->errno == 1146)) {
        // Table doesn't exist, create it auto
        $conn->query("CREATE TABLE IF NOT EXISTS admins (
            id INT AUTO_INCREMENT PRIMARY KEY,
            username VARCHAR(100) NOT NULL UNIQUE,
            email VARCHAR(100) NOT NULL UNIQUE,
            password VARCHAR(255) NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;");
        
        // Seed initial admin
        $hash = password_hash('admin123', PASSWORD_DEFAULT);
        $conn->query("INSERT INTO admins (username, email, password) VALUES ('admin', 'admin@summit.dz', '$hash')");
        
        // Retry prepare
        $stmt = $conn->prepare("SELECT id, username, password FROM admins WHERE email = ? LIMIT 1");
    }

    if (!$stmt) {
        throw new RuntimeException("Erreur préparation : " . $conn->error);
    }
    
    $stmt->bind_param("s", $email);
    if (!$stmt->execute()) {
        throw new RuntimeException("Erreur exécution : " . $stmt->error);
    }

    $stmt->store_result();
    $adminId = $adminUsername = $adminPasswordHash = null;
    $stmt->bind_result($adminId, $adminUsername, $adminPasswordHash);
    
    if (!$stmt->fetch()) {
        // Clear buffer before output
        if (ob_get_length()) ob_end_clean();
        echo json_encode(['success' => false, 'message' => 'Email ou mot de passe incorrect']);
        exit;
    }

    if (!password_verify($password, $adminPasswordHash)) {
        if (ob_get_length()) ob_end_clean();
        echo json_encode(['success' => false, 'message' => 'Email ou mot de passe incorrect']);
        exit;
    }

    session_regenerate_id(true);
    $_SESSION['admin_id'] = $adminId;
    $_SESSION['admin_username'] = $adminUsername;
    $_SESSION['is_admin'] = true;

    if (ob_get_length()) ob_end_clean();
    echo json_encode(['success' => true]);
} catch (Throwable $e) {
    error_log('Admin login: ' . $e->getMessage());
    // Clear any output before sending JSON error
    ob_end_clean();
    $hint = '';
    $m = $e->getMessage();
    if (stripos($m, "doesn't exist in engine") !== false || stripos($m, '1932') !== false) {
        $hint = ' La table « admins » est corrompue : ouvrez init_db.php?repair_admins=1 une fois, puis réessayez.';
    }
    echo json_encode([
        'success' => false,
        'message' => 'Une erreur est survenue : ' . $e->getMessage() . $hint,
    ]);
}
?>
