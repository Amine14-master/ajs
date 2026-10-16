<?php
require_once dirname(__DIR__) . '/cors_headers.php';
require_once("../config.php");

try {

    if (!isset($_POST['id'])) {
        throw new Exception("ID manquant");
    }

    $id = intval($_POST['id']);

    if ($id <= 0) {
        throw new Exception("ID invalide");
    }

    $bdd = new PDO(
        "mysql:host=".DB_SERVER.";dbname=".DB_NAME.";charset=utf8mb4",
        DB_USER,
        DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    // ===== START TRANSACTION =====
    $bdd->beginTransaction();

    // delete sessions linked to day
    $stmt1 = $bdd->prepare("DELETE FROM schedule WHERE day_id = ?");
    $stmt1->execute([$id]);

    // delete day
    $stmt2 = $bdd->prepare("DELETE FROM schedule_days WHERE id = ?");
    $stmt2->execute([$id]);

    // ===== COMMIT =====
    $bdd->commit();

    echo json_encode([
        "status" => "success"
    ]);

} catch (Exception $e) {

    if (isset($bdd) && $bdd->inTransaction()) {
        $bdd->rollBack();
    }

    echo json_encode([
        "status" => "error",
        "message" => $e->getMessage()
    ]);
}
