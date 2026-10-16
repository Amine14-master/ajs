<?php
// --- CONFIGURATION BASE DE DONNÉES (o2switch) ---
defined('DB_SERVER') ? NULL : define("DB_SERVER", "localhost");
// O2Switch user pattern: [username]_[user]
defined('DB_USER')   ? NULL : define("DB_USER",   "sc1xsoi4010_votreuser_admin"); 
defined('DB_PASS')   ? NULL : define("DB_PASS",   "votreuser_adminvotreuser_admin");     
defined('DB_NAME')   ? NULL : define("DB_NAME",   "sc1xsoi4010_votreuser_ajs_db"); 

/** Secret for HMAC on visitor badge QR tokens (define before including config to override). */
defined('BADGE_QR_SECRET') ? NULL : define(
    'BADGE_QR_SECRET',
    hash('sha256', DB_NAME . '|ajs-summit-badge-2026')
);

try {
    mysqli_report(MYSQLI_REPORT_OFF); // Disable error reporting for cleaner custom handling
    $conn = new mysqli(DB_SERVER, DB_USER, DB_PASS, DB_NAME);
    $db_connected = ($conn && !$conn->connect_error);
    
    if (!$db_connected) {
        // Fallback to secondary user if first one fails
        $conn = new mysqli(DB_SERVER, "sc1xsoi4010_site", DB_PASS, DB_NAME);
        $db_connected = ($conn && !$conn->connect_error);
    }

    if (!$db_connected) {
        error_log("Database connection failed: " . $conn->connect_error);
    } else {
        $conn->set_charset("utf8mb4");
    }
} catch (Exception $e) {
    $db_connected = false;
    error_log("Database connection exception: " . $e->getMessage());
}
?>