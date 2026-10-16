<?php
require_once dirname(__DIR__) . '/cors_headers.php';
require_once dirname(__DIR__, 1) . '/config.php';

try {
    $bdd = new PDO(
        "mysql:host=" . DB_SERVER . ";dbname=" . DB_NAME . ";charset=utf8mb4",
        DB_USER,
        DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    $hasTypeCol = false;
    $hasType = $bdd->query("SHOW COLUMNS FROM exposants LIKE 'type'");
    if ($hasType && $hasType->rowCount() > 0) {
        $hasTypeCol = true;
    }

    $exposantTypeExpr = $hasTypeCol ? "CASE WHEN e.type='sponsor' THEN 'sponsor' ELSE 'exposant' END" : "'exposant'";
    $exposantDateExpr = "COALESCE(e.created_at, NOW())";
    $visitorDateExpr = "COALESCE(v.created_at, NOW())";

    $sql = "
        (SELECT
            CONCAT('visitor-', v.id) AS uid,
            'visitor' AS reg_type,
            CONCAT(v.prenom, ' ', v.nom) AS label,
            v.email AS email,
            {$visitorDateExpr} AS created_at
        FROM visitors v)
        UNION ALL
        (SELECT
            CONCAT('expo-', e.id) AS uid,
            {$exposantTypeExpr} AS reg_type,
            CONCAT(e.prenom, ' ', e.nom) AS label,
            e.email AS email,
            {$exposantDateExpr} AS created_at
        FROM exposants e)
        ORDER BY created_at DESC
        LIMIT 20
    ";

    $rows = $bdd->query($sql)->fetchAll(PDO::FETCH_ASSOC);

    $last24hCount = 0;
    $cutoff = strtotime('-24 hours');
    foreach ($rows as $row) {
        $t = strtotime((string)$row['created_at']);
        if ($t !== false && $t >= $cutoff) {
            $last24hCount++;
        }
    }

    echo json_encode([
        'status' => 'success',
        'unread_count' => $last24hCount,
        'data' => $rows
    ]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'status' => 'error',
        'message' => $e->getMessage()
    ]);
}
?>
