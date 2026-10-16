<?php
require_once dirname(__DIR__) . '/cors_headers.php';
require_once("../config.php");

try {
    $bdd = new PDO(
        "mysql:host=" . DB_SERVER . ";dbname=" . DB_NAME . ";charset=utf8mb4",
        DB_USER, DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    // ===== REQUIRED FIELDS =====
    $required = [
        'id',
        'name_fr','name_en','name_ar',
        'surface_fr','surface_en','surface_ar',
        'price',
        'price_label_fr','price_label_en','price_label_ar',
        'description_fr','description_en','description_ar',
        'icon','status','features','type'
    ];

    foreach($required as $r){
        if(!isset($_POST[$r]) || $_POST[$r] === ''){
            throw new Exception("Champ obligatoire manquant: $r");
        }
    }

    // ===== GET VALUES =====
    $id             = intval($_POST['id']);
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

    if(!$features || count($features) === 0){
        throw new Exception("Aucune caractéristique fournie");
    }

    // ===== START TRANSACTION =====
    $bdd->beginTransaction();

    // ===== UPDATE PACK =====
    $update = $bdd->prepare("
        UPDATE packs SET
            name_fr=?, name_en=?, name_ar=?,
            surface_fr=?, surface_en=?, surface_ar=?,
            price=?,
            price_label_fr=?, price_label_en=?, price_label_ar=?,
            description_fr=?, description_en=?, description_ar=?,
            icon=?, is_active=?, type=?
        WHERE id=?
    ");

    $update->execute([
        $name_fr, $name_en, $name_ar,
        $surface_fr, $surface_en, $surface_ar,
        $price,
        $price_label_fr, $price_label_en, $price_label_ar,
        $description_fr, $description_en, $description_ar,
        $icon, $status, $type,
        $id
    ]);

    // ===== DELETE OLD FEATURES =====
    $bdd->prepare("DELETE FROM pack_features WHERE pack_id=?")
        ->execute([$id]);

    // ===== INSERT NEW FEATURES =====
    $insertFeature = $bdd->prepare("
        INSERT INTO pack_features
        (pack_id, feature, feature_en, feature_ar, sort_order)
        VALUES (?, ?, ?, ?, ?)
    ");

    $order = 1;
    foreach($features as $feature){
        $insertFeature->execute([
            $id,
            trim($feature['fr']),
            trim($feature['en']),
            trim($feature['ar']),
            $order++
        ]);
    }

    $bdd->commit();

    echo json_encode(["status"=>"success"]);

} catch(Exception $e) {

    if($bdd->inTransaction()){
        $bdd->rollBack();
    }

    echo json_encode([
        "status"=>"error",
        "message"=>$e->getMessage()
    ]);
}
