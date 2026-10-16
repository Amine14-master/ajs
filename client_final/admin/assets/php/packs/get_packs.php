<?php
require_once dirname(__DIR__) . '/cors_headers.php';

// Ensure correct path to config and schema
require_once dirname(__DIR__, 2) . '/assets/php/config.php';
require_once dirname(__DIR__, 2) . '/assets/php/registration_schema.php';

try {
    $bdd = new PDO(
        "mysql:host=" . DB_SERVER . ";dbname=" . DB_NAME . ";charset=utf8mb4",
        DB_USER, DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    $hasTypeCol = ajs_reg_packs_ensure_type_column($bdd);
    $orderSql = $hasTypeCol ? "ORDER BY type DESC, price DESC" : "ORDER BY price DESC";
    
    $stmt = $bdd->query("SELECT * FROM packs $orderSql");
    $packs = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode($packs);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        "status" => "error",
        "message" => $e->getMessage()
    ]);
}
?>
