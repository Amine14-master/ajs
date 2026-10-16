<?php
header('Content-Type: application/json');
require_once("../config.php");

/**
 * Fetch patronage entities from the database.
 * Table: patronage (id, name, logo, website, sort_order, is_active)
 */
function ajs_fetch_patronage($bdd) {
    $patronage = [];
    try {
        $stmt = $bdd->query("SELECT name, logo, website FROM patronage WHERE is_active = 1 ORDER BY sort_order ASC, id ASC");
        while ($r = $stmt->fetch(PDO::FETCH_ASSOC)) {
            $logo = trim((string)$r['logo']);
            $logo_url = "";
            
            if ($logo !== "") {
                if (preg_match('#^https?://#i', $logo)) {
                    $logo_url = $logo;
                } else {
                    // Check possible locations
                    $root = dirname(__DIR__, 3);

$search_paths = [
    'client_final/assets/images/patronage/' . $logo,
    'client_final/assets/images/' . $logo,
];
                    ];
                    
                    foreach ($search_paths as $path) {
                        if (is_file($root . '/' . $path)) {
                            $logo_url = $path;
                            break;
                        }
                    }
                    
                    // Fallback
                    if ($logo_url === "") {
                        $logo_url = 'assets/images/' . $logo;
                    }
                }
            }
            
            $patronage[] = [
                'name' => $r['name'],
                'logo_url' => $logo_url,
                'website' => $r['website']
            ];
        }
    } catch (Exception $e) {
        // Table might not exist
    }
    return $patronage;
}

try {
    $bdd = new PDO(
        "mysql:host=" . DB_SERVER . ";dbname=" . DB_NAME . ";charset=utf8mb4",
        DB_USER,
        DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    echo json_encode(ajs_fetch_patronage($bdd));
} catch (Exception $e) {
    echo json_encode([]);
}
?>
