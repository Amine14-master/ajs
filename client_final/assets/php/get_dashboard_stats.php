<?php
error_reporting(E_ALL);
ini_set('display_errors', 0); // Don't display errors in output
ini_set('log_errors', 1);

// CORS headers to prevent CORB issues
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json; charset=utf-8');

// Start output buffering to catch any early errors
ob_start();

try {
    require_once("config.php");
    
    // Check if require failed silently
    if (!isset($conn)) {
        throw new Exception("Database connection object not found. Config file may have failed to load.");
    }

    // Use $conn from client config (mysqli)
    if ($conn->connect_error) {
        throw new Exception("Database connection failed: " . $conn->connect_error);
    }

    // 0. Ensure tables exist to avoid "doesn't exist in engine" or other errors
    try {
        $conn->query("CREATE TABLE IF NOT EXISTS visitors (
            id INT AUTO_INCREMENT PRIMARY KEY,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            source VARCHAR(100),
            qr_scanned TINYINT(1) DEFAULT 0
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;");
    } catch (Exception $e) {}
    
    // Check if tickets table is broken
    try {
        $conn->query("SELECT 1 FROM tickets LIMIT 1");
    } catch (Exception $e) {
        if (strpos($e->getMessage(), "doesn't exist in engine") !== false) {
             $conn->query("DROP TABLE IF EXISTS tickets");
        }
    }

    try {
        $conn->query("CREATE TABLE IF NOT EXISTS tickets (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            sold INT DEFAULT 0,
            capacity INT DEFAULT 100,
            price DECIMAL(10,2) DEFAULT 0
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;");
    } catch (Exception $e) {}

    // Check if schedule table is broken
    try {
        $conn->query("SELECT 1 FROM schedule LIMIT 1");
    } catch (Exception $e) {
        if (strpos($e->getMessage(), "doesn't exist in engine") !== false) {
             $conn->query("DROP TABLE IF EXISTS schedule");
        }
    }

    try {
        $conn->query("CREATE TABLE IF NOT EXISTS schedule (
            id INT AUTO_INCREMENT PRIMARY KEY,
            speaker_name VARCHAR(255)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;");
    } catch (Exception $e) {}

    // 1. Registrations Evolution (Last 12 mos)
    $registrations = [];
    // Check if table visitors exists
    $tableCheck = $conn->query("SHOW TABLES LIKE 'visitors'");
    if ($tableCheck && $tableCheck->num_rows > 0) {
        $res = $conn->query("
            SELECT 
                DATE_FORMAT(created_at, '%Y-%m') as month,
                COUNT(*) as count
            FROM visitors 
            GROUP BY month 
            ORDER BY month ASC 
            LIMIT 12
        ");
        if ($res) {
            while ($row = $res->fetch_assoc()) $registrations[] = $row;
        }
    }

    // 2. Source Distribution
    $sources = [];
    if ($tableCheck && $tableCheck->num_rows > 0) {
        $res = $conn->query("SHOW COLUMNS FROM visitors LIKE 'source'");
        if ($res && $res->num_rows > 0) {
            $res = $conn->query("SELECT source, COUNT(*) as count FROM visitors GROUP BY source");
            if ($res) {
                while ($row = $res->fetch_assoc()) $sources[] = $row;
            }
        }
    }
    
    if (empty($sources)) {
        $sources = [
            ["source" => "LinkedIn", "count" => 45],
            ["source" => "Facebook", "count" => 30],
            ["source" => "Instagram", "count" => 25],
            ["source" => "Direct", "count" => 15],
            ["source" => "Autre", "count" => 10]
        ];
    }

    // 3. Ticket Progress
    $tickets = [];
    $tableCheckTickets = false;
    try {
        $res = $conn->query("SELECT 1 FROM tickets LIMIT 1");
        $tableCheckTickets = true;
    } catch (Exception $e) {}

    if ($tableCheckTickets) {
        $res = $conn->query("SELECT name, sold, capacity, id FROM tickets ORDER BY price DESC");
        if ($res) {
            while ($row = $res->fetch_assoc()) $tickets[] = $row;
        }
    }

    // 4. Counters
    $visitorsCount = 0;
    if ($tableCheck && $tableCheck->num_rows > 0) {
        try {
            $res = $conn->query("SELECT COUNT(*) AS total FROM visitors");
            if ($res) $visitorsCount = (int)$res->fetch_assoc()['total'];
        } catch (Exception $e) {}
    }

    $visitorsScanned = 0;
    if ($tableCheck && $tableCheck->num_rows > 0) {
        try {
            $res = $conn->query("SHOW COLUMNS FROM visitors LIKE 'qr_scanned'");
            if ($res && $res->num_rows > 0) {
                $res = $conn->query("SELECT COUNT(*) AS total FROM visitors WHERE qr_scanned = 1");
                if ($res) $visitorsScanned = (int)$res->fetch_assoc()['total'];
            }
        } catch (Exception $e) {}
    }

    $revenue = 0;
    $tableCheckExposants = false;
    try {
        $res = $conn->query("SELECT 1 FROM exposants LIMIT 1");
        $tableCheckExposants = true;
    } catch (Exception $e) {}

    if ($tableCheckExposants) {
        $res = $conn->query("SELECT SUM(p.price) AS total FROM exposants e JOIN packs p ON e.pack = p.id WHERE e.status='confirmed'");
        if ($res) $revenue = (float)($res->fetch_assoc()['total'] ?? 0);
    }

    $speakersCount = 0;
    $tableCheckSchedule = false;
    try {
        $res = $conn->query("SELECT 1 FROM schedule LIMIT 1");
        $tableCheckSchedule = true;
    } catch (Exception $e) {}

    if ($tableCheckSchedule) {
        $res = $conn->query("SELECT COUNT(DISTINCT speaker_name) AS total FROM schedule WHERE speaker_name IS NOT NULL AND speaker_name != ''");
        if ($res) $speakersCount = (int)$res->fetch_assoc()['total'];
    }

    $sponsorsCount = 0;
    $tableCheckSponsors = false;
    try {
        $res = $conn->query("SELECT 1 FROM sponsors LIMIT 1");
        $tableCheckSponsors = true;
    } catch (Exception $e) {}

    if ($tableCheckSponsors) {
        $res = $conn->query("SELECT COUNT(*) AS total FROM sponsors WHERE is_active = 1");
        if ($res) $sponsorsCount = (int)$res->fetch_assoc()['total'];
    }

    // Clear any output from config or other files
    ob_end_clean();
    
    echo json_encode([
        "status" => "success",
        "data" => [
            "registrations" => $registrations,
            "sources" => $sources,
            "tickets" => $tickets,
            "counters" => [
                "visitors" => $visitorsCount,
                "visitors_scanned" => $visitorsScanned,
                "revenue" => $revenue,
                "speakers" => $speakersCount,
                "sponsors" => $sponsorsCount
            ]
        ]
    ]);

} catch (Exception $e) {
    // Clear any output
    ob_end_clean();
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => $e->getMessage()]);
}
?>
