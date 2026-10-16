<?php
header('Content-Type: application/json');
require_once("../config.php");
require_once __DIR__ . '/../sponsors/logo_helper.php';

/**
 * Load partner rows from sponsors + partners.
 */
function ajs_fetch_partner_rows(PDO $bdd): array
{
    $merged = [];

    // Try sponsors table
    try {
        $stmt = $bdd->query("SELECT name, logo, website, COALESCE(sort_order, 0) AS sort_order, id FROM sponsors WHERE is_active = 1 ORDER BY sort_order ASC, id ASC");
        while ($r = $stmt->fetch(PDO::FETCH_ASSOC)) {
            $merged[] = $r;
        }
    } catch (Exception $e) {
        // Table might not exist or be empty
    }

    // Try partners table
    try {
        $stmt = $bdd->query("SELECT name, logo, website, COALESCE(sort_order, 0) AS sort_order, id FROM partners WHERE is_active = 1 ORDER BY sort_order ASC, id ASC");
        while ($r = $stmt->fetch(PDO::FETCH_ASSOC)) {
            $merged[] = $r;
        }
    } catch (Exception $e) {
        // Table might not exist or be empty
    }

    // Include confirmed sponsors from exposants table for coherence
    try {
        // We look for rows where type='sponsor' AND status='confirmed'
        // Using denaturation as name for consistency
        $stmt = $bdd->query("
            SELECT denomination AS name, logo, '' AS website, 100 AS sort_order, id 
            FROM exposants 
            WHERE status = 'confirmed' 
            AND (type = 'sponsor' OR (exposant_code LIKE 'AJS-SPN-%'))
        ");
        while ($r = $stmt->fetch(PDO::FETCH_ASSOC)) {
            $merged[] = $r;
        }
    } catch (Exception $e) {
        // Table or columns might be missing
    }

    // Sort all merged entries
    usort($merged, function ($a, $b) {
        $so = (int) ($a['sort_order'] ?? 0) <=> (int) ($b['sort_order'] ?? 0);
        return $so !== 0 ? $so : ((int) ($a['id'] ?? 0) <=> (int) ($b['id'] ?? 0));
    });

    $out = [];
    foreach ($merged as $r) {
        $logo = $r['logo'] ?? '';
        $out[] = [
            'name' => $r['name'],
            'logo' => $logo,
            'logo_url' => ajs_sponsor_logo_web_src($logo),
            'website' => $r['website'],
        ];
    }

    return $out;
}

try {
    $bdd = new PDO(
        "mysql:host=" . DB_SERVER . ";dbname=" . DB_NAME . ";charset=utf8mb4",
        DB_USER,
        DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    echo json_encode(ajs_fetch_partner_rows($bdd));
} catch (Exception $e) {
    echo json_encode([]);
}
?>
