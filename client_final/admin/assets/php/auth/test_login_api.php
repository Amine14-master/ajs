<?php
/**
 * Test login API endpoint
 * Access: http://localhost:8001/admin/assets/php/auth/test_login_api.php
 */

// CORS headers
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json; charset=utf-8');

error_reporting(E_ALL);
ini_set('display_errors', 0);

// Security Check: Restrict to localhost or CLI
$clientIp = $_SERVER['REMOTE_ADDR'] ?? '';
$isLocal = in_array($clientIp, ['127.0.0.1', '::1'], true) || (php_sapi_name() === 'cli');
if (!$isLocal) {
    http_response_code(403);
    echo json_encode(["status" => "error", "message" => "Accès refusé."]);
    exit;
}

try {
    require_once dirname(__DIR__, 4) . '/assets/php/config.php';
    
    $response = [
        'test' => 'login_api_check',
        'timestamp' => date('Y-m-d H:i:s'),
        'database_connected' => isset($conn) && !$conn->connect_error,
    ];
    
    if (!$response['database_connected']) {
        throw new Exception('Database connection failed: ' . ($conn->connect_error ?? 'Unknown'));
    }
    
    // Check if admins table exists
    $result = $conn->query("SHOW TABLES LIKE 'admins'");
    $tableExists = $result && $result->num_rows > 0;
    $response['admins_table_exists'] = $tableExists;
    
    if ($tableExists) {
        // Count admins
        $result = $conn->query("SELECT COUNT(*) as count FROM admins");
        $row = $result->fetch_assoc();
        $response['admin_count'] = (int)$row['count'];
        
        // Get first admin (without password)
        $result = $conn->query("SELECT id, username, email FROM admins LIMIT 1");
        if ($result && $result->num_rows > 0) {
            $admin = $result->fetch_assoc();
            $response['sample_admin'] = $admin;
        }
    }
    
    $response['status'] = 'success';
    $response['message'] = 'Login API is ready. Use setup_admins.php to create default admin if needed.';
    
} catch (Exception $e) {
    $response['status'] = 'error';
    $response['message'] = $e->getMessage();
}

echo json_encode($response, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
