<?php
require_once dirname(__DIR__) . '/cors_headers.php';

require_once("../config.php"); // your PDO connection

try {
    $bdd = new PDO(
        "mysql:host=" . DB_SERVER . ";dbname=" . DB_NAME . ";charset=utf8mb4",
        DB_USER, DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    // ===== VALIDATE INPUT =====
    $required = [
        'name_fr','name_en','name_ar',
        'surface_fr','surface_en','surface_ar',
        'price',
        'price_label_fr','price_label_en','price_label_ar',
        'description_fr','description_en','description_ar',
        'icon','status','features','type'
    ];

    foreach ($required as $field) {
        if (!isset($_POST[$field]) || $_POST[$field] === '') {
            echo json_encode([
                "status" => "error",
                "message" => "Champ obligatoire manquant: $field"
            ]);
            exit;
        }
    }

    // ===== GET VALUES =====
    $name_fr        = trim($_POST['name_fr']);
    $name_en        = trim($_POST['name_en']);
    $name_ar        = trim($_POST['name_ar']);

    $surface_fr     = trim($_POST['surface_fr']);
    $surface_en     = trim($_POST['surface_en']);
    $surface_ar     = trim($_POST['surface_ar']);

    $price          = floatval($_POST['price']);

    $price_label_fr = trim($_POST['price_label_fr']);
    $price_label_en = trim($_POST['price_label_en']);
    $price_label_ar = trim($_POST['price_label_ar']);

    $description_fr = trim($_POST['description_fr']);
    $description_en = trim($_POST['description_en']);
    $description_ar = trim($_POST['description_ar']);

    $icon           = trim($_POST['icon']);
    $status         = intval($_POST['status']);
    $type           = trim($_POST['type']);

    $features       = json_decode($_POST['features'], true);

    if (!$features || count($features) === 0) {
        throw new Exception("Aucune caractéristique fournie");
    }

    // ===== START TRANSACTION =====
    $bdd->beginTransaction();

    // ===== INSERT PACK =====
    $stmt = $bdd->prepare("
        INSERT INTO packs
        (name_fr, name_en, name_ar,
         surface_fr, surface_en, surface_ar,
         price,
         price_label_fr, price_label_en, price_label_ar,
         description_fr, description_en, description_ar,
         icon, is_active, type)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ");

    $stmt->execute([
        $name_fr, $name_en, $name_ar,
        $surface_fr, $surface_en, $surface_ar,
        $price,
        $price_label_fr, $price_label_en, $price_label_ar,
        $description_fr, $description_en, $description_ar,
        $icon, $status, $type
    ]);

    $pack_id = $bdd->lastInsertId();

    // ===== INSERT FEATURES (MULTILINGUAL) =====
    $featureStmt = $bdd->prepare("
        INSERT INTO pack_features (pack_id, feature, feature_en, feature_ar, sort_order)
        VALUES (?, ?, ?, ?, ?)
    ");

    $order = 1;
    foreach ($features as $feature) {
        // Each feature is now an object: {fr: "", en: "", ar: ""}
        $fr = isset($feature['fr']) ? trim($feature['fr']) : '';
        $en = isset($feature['en']) ? trim($feature['en']) : '';
        $ar = isset($feature['ar']) ? trim($feature['ar']) : '';

        if ($fr === '' && $en === '' && $ar === '') continue; // skip empty feature

        $featureStmt->execute([
            $pack_id,
            $fr,
            $en,
            $ar,
            $order++
        ]);
    }

    // ===== COMMIT =====
    $bdd->commit();

    echo json_encode([
        "status" => "success"
    ]);

} catch (Exception $e) {

    if ($bdd->inTransaction()) {
        $bdd->rollBack();
    }

    echo json_encode([
        "status" => "error",
        "message" => $e->getMessage()
    ]);
}
