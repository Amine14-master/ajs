<?php
include_once '../config.php';
// We'll use a version of the logos helper or similar logic
require_once '../sponsors/logo_helper.php';

try {
    $bdd = new PDO(
        "mysql:host=" . DB_SERVER . ";dbname=" . DB_NAME . ";charset=utf8mb4",
        DB_USER, DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    // Fetch confirmed/pending exhibitors
    $stmt = $bdd->prepare("SELECT entreprise_nom as name, logo, status FROM exposants WHERE status = 'confirmed' AND (type IS NULL OR type = 'exposant') ORDER BY id DESC");
    $stmt->execute();
    $exposants = $stmt->fetchAll(PDO::FETCH_ASSOC);

    // Enhance with absolute/correct paths
    $root = dirname(__DIR__, 3); // Project root (client_final/)
    $client_root = $root;
    $admin_root = $root . '/admin';

    foreach ($exposants as &$expo) {
        $logo = trim((string)$expo['logo']);
        if ($logo === '') {
            $expo['logo_url'] = '';
            continue;
        }

        if (preg_match('#^https?://#i', $logo)) {
            $expo['logo_url'] = $logo;
        } else {
            $expo['logo_url'] = '';
            
            // Try multiple possible locations
            $search_paths = [
                // 0. Check assets images exposant folder (Direct from folder sync)
                [
                    'web' => 'assets/images/exposant/' . $logo,
                    'fs' => $client_root . '/assets/images/exposant/' . $logo
                ],
                // 1. Check client exposant uploads folder
                [
                    'web' => 'assets/php/exposants/uploads/logos/' . $logo,
                    'fs' => $client_root . '/assets/php/exposants/uploads/logos/' . $logo
                ],
                // 2. Check admin exposant uploads folder  
                [
                    'web' => '../admin/assets/php/exposants/uploads/logos/' . $logo,
                    'fs' => $admin_root . '/assets/php/exposants/uploads/logos/' . $logo
                ],
                // 3. Check admin assets images exposant folder
                [
                    'web' => '../admin/assets/images/exposants/' . $logo,
                    'fs' => $admin_root . '/assets/images/exposants/' . $logo
                ],
                // 3. Check with "logo_" prefix (uploaded files)
                [
                    'web' => 'assets/php/exposants/uploads/logos/logo_' . $logo,
                    'fs' => $client_root . '/assets/php/exposants/uploads/logos/logo_' . $logo
                ],
                // 4. Use generic sponsor logo resolver
                [
                    'web' => ajs_sponsor_logo_web_src($logo),
                    'fs' => null // Will be resolved by helper
                ]
            ];
            
            foreach ($search_paths as $path_info) {
                if ($path_info['fs'] === null || is_file($path_info['fs'])) {
                    $expo['logo_url'] = $path_info['web'];
                    break;
                }
            }
            
            // If still no logo found, use sponsor helper as final fallback
            if (empty($expo['logo_url'])) {
                $expo['logo_url'] = ajs_sponsor_logo_web_src($logo);
            }
        }
    }

    header('Content-Type: application/json');
    echo json_encode($exposants);

} catch (Exception $e) {
    header("HTTP/1.1 500 Internal Server Error");
    echo json_encode(["error" => $e->getMessage()]);
    exit;
}
?>
