<?php
header('Content-Type: application/json');
require_once("../config.php");
require_once __DIR__ . '/logo_helper.php';

try {
    $bdd = new PDO(
        "mysql:host=".DB_SERVER.";dbname=".DB_NAME.";charset=utf8mb4",
        DB_USER,
        DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    $merged = [];

    // Try sponsors
    try {
        $stmt = $bdd->query("SELECT name, website, logo, id FROM sponsors WHERE is_active = 1 ORDER BY id ASC");
        while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
            $row['type'] = 'sponsor';
            $merged[] = $row;
        }
    } catch (Exception $e) {}

    // Try partners
    try {
        $stmt = $bdd->query("SELECT name, website, logo, id FROM partners WHERE is_active = 1 ORDER BY id ASC");
        while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
            $row['type'] = 'partner';
            $merged[] = $row;
        }
    } catch (Exception $e) {}

    foreach ($merged as &$row) {
        $logo = trim($row['logo'] ?? '');
        $row['logo_url'] = !empty($logo) ? ajs_sponsor_logo_web_src($logo) : '';
    }
    unset($row);

    echo json_encode($merged);

} catch(Exception $e) {
    echo json_encode([]);
}
?>
