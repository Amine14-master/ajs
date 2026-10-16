<?php
header('Content-Type: application/json');
require_once dirname(__DIR__) . '/config.php';

try {
    $bdd = new PDO(
        "mysql:host=" . DB_SERVER . ";dbname=" . DB_NAME . ";charset=utf8mb4",
        DB_USER, DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    $id = $_POST['id'];

    $stmt = $bdd->prepare("
        SELECT id, feature, feature_en, feature_ar
        FROM pack_features
        WHERE pack_id=?
        ORDER BY sort_order ASC
    ");
    $stmt->execute([$id]);

    $features = $stmt->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode($features);

} catch(Exception $e){
    echo json_encode([
        "status"=>"error",
        "message"=>$e->getMessage()
    ]);
}
