<?php
// JSON-only output — must be the very first thing
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Handle preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

// Kill all HTML error output — only JSON leaves this script
error_reporting(E_ALL);
ini_set('display_errors', '0');
ini_set('log_errors', '1');
ob_start();

// ─── DB CONFIG (same as client — inlined so no path issues on any host) ───
defined('DB_SERVER') || define('DB_SERVER', 'localhost');
defined('DB_USER')   || define('DB_USER',   'sc1xsoi4010_votreuser_admin');
defined('DB_PASS')   || define('DB_PASS',   'votreuser_adminvotreuser_admin');
defined('DB_NAME')   || define('DB_NAME',   'sc1xsoi4010_votreuser_ajs_db');

// Try to load project config (may override the above if constants already defined)
$cfgPaths = [
    __DIR__ . '/../config.php',                       // admin/assets/php/config.php
    dirname(__DIR__, 3) . '/assets/php/config.php',   // client/assets/php/config.php
];
foreach ($cfgPaths as $p) {
    if (file_exists($p)) { @include_once $p; break; }
}

session_start();

// ─── Guard: POST only ───
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    ob_end_clean();
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

$email    = filter_var(trim($_POST['email'] ?? ''), FILTER_SANITIZE_EMAIL);
$password = $_POST['password'] ?? '';

if ($email === '' || $password === '') {
    ob_end_clean();
    echo json_encode(['success' => false, 'message' => 'Veuillez remplir tous les champs']);
    exit;
}

try {
    // ── PDO connection (most reliable on shared hosting) ──
    $dsn = 'mysql:host=' . DB_SERVER . ';dbname=' . DB_NAME . ';charset=utf8mb4';
    $pdo = new PDO($dsn, DB_USER, DB_PASS, [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES   => false,
    ]);

    // ── Ensure admins table ──
    $pdo->exec("CREATE TABLE IF NOT EXISTS admins (
        id         INT AUTO_INCREMENT PRIMARY KEY,
        username   VARCHAR(100) NOT NULL UNIQUE,
        email      VARCHAR(100) NOT NULL UNIQUE,
        password   VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");

    // ── Look up user ──
    $stmt = $pdo->prepare('SELECT id, username, password FROM admins WHERE email = ? LIMIT 1');
    $stmt->execute([$email]);
    $admin = $stmt->fetch();

    // ── Auto-seed default admin if table is empty ──
    if (!$admin && $email === 'admin@summit.dz') {
        $cnt = (int) $pdo->query('SELECT COUNT(*) FROM admins')->fetchColumn();
        if ($cnt === 0) {
            $hash = password_hash('admin123', PASSWORD_DEFAULT);
            $pdo->prepare("INSERT INTO admins (username, email, password) VALUES ('admin', 'admin@summit.dz', ?)")
                ->execute([$hash]);
            $stmt->execute([$email]);
            $admin = $stmt->fetch();
        }
    }

    // ── Verify credentials ──
    if (!$admin || !password_verify($password, $admin['password'])) {
        ob_end_clean();
        echo json_encode(['success' => false, 'message' => 'Email ou mot de passe incorrect']);
        exit;
    }

    // ── Set session ──
    session_regenerate_id(true);
    $_SESSION['admin_id']       = $admin['id'];
    $_SESSION['admin_username'] = $admin['username'];
    $_SESSION['is_admin']       = true;

    // ── Reset failed attempts on success ──
    unset($_SESSION['login_attempts']);

    ob_end_clean();
    echo json_encode(['success' => true]);

} catch (Throwable $e) {
    error_log('Admin login error: ' . $e->getMessage());
    if (ob_get_level()) ob_end_clean();
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Une erreur interne est survenue. Veuillez réessayer plus tard.',
    ]);
}
