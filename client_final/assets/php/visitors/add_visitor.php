<?php
header('Content-Type: application/json');
error_reporting(0);
ini_set('display_errors', 0);
ini_set('display_startup_errors', 0);
include_once '../config.php';
require_once __DIR__ . '/../registration_schema.php';
require_once __DIR__ . '/badge_token.php';

try {
    $bdd = new PDO(
        "mysql:host=" . DB_SERVER . ";dbname=" . DB_NAME . ";charset=utf8mb4",
        DB_USER,
        DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    ajs_reg_ensure_visitors_table($bdd);

    // Récupération et validation des champs
    $nom = trim($_POST['nom'] ?? '');
    $prenom = trim($_POST['prenom'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $wilaya     = trim($_POST['wilaya'] ?? '');
    $fonction   = trim($_POST['fonction'] ?? '');
    $source     = trim($_POST['source'] ?? 'website');
    $phone      = trim($_POST['phone'] ?? '');

    if (!$nom || !$prenom || !$email || !$phone || !$fonction || !$wilaya) {

        echo json_encode(['response' => "false", 'message'  => 'champs_obligatoire']);
        exit;
    }

    // Validate email format
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        echo json_encode(['response' => "false", 'message' => 'email_invalide']);
        exit;
    }


    // Vérification si email déjà existant
    $stmt = $bdd->prepare("SELECT id FROM visitors WHERE email = ?");
    $stmt->execute([$email]);
    if ($stmt->rowCount() > 0) {
        echo json_encode(['response' => "false", 'message' => 'email_exist']);
        exit;
    }

    /***************************** generate unique code *********************************** */
    function generateUniqueCode()
    {
        return 'AJS-' . strtoupper(bin2hex(random_bytes(5)));
    }
    $visitor_code = generateUniqueCode();

    // Insertion (explicitly set qr_scanned to 0/false and qr_scanned_at to NULL)
    $stmt = $bdd->prepare("INSERT INTO visitors (visitor_code, nom, prenom, email, phone, fonction, wilaya, source, qr_scanned, qr_scanned_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0, NULL)");
    $stmt->execute([$visitor_code, $nom, $prenom, $email, $phone, $fonction, $wilaya, $source]);

    /********************* qr code: signed token embeds identity; scan opens verify ************* */
    $badge_token = ajs_badge_build_token([
        'visitor_code' => $visitor_code,
        'nom' => $nom,
        'prenom' => $prenom,
        'email' => $email,
        'phone' => $phone,
        'fonction' => $fonction,
        'wilaya' => $wilaya,
    ]);
    require_once __DIR__ . '/generate_qr.php';
    $qrInfo = generateQRCode($badge_token);
    $scheme = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ? 'https' : 'http';
    $host = $_SERVER['HTTP_HOST'] ?? 'localhost:8001';
    $baseUrl = $scheme . '://' . $host;
    $qr_path = $qrInfo['qr_public_url'];
    $badge_url = $baseUrl . '/assets/php/visitors/verify.php?t=' . rawurlencode($badge_token);

    $qrPng = $qrInfo['png_binary'] ?? null;
    if (($qrPng === null || strlen($qrPng) < 50) && !empty($qrInfo['file_relative'])) {
        $localPng = __DIR__ . '/' . $qrInfo['file_relative'];
        if (is_readable($localPng)) {
            $qrPng = file_get_contents($localPng);
        }
    }
    if (($qrPng === null || strlen($qrPng) < 50) && !empty($qr_path)) {
        $ctx = stream_context_create([
            'http' => ['timeout' => 25, 'follow_location' => 1],
            'ssl'  => ['verify_peer' => true, 'verify_peer_name' => true],
        ]);
        $fetched = @file_get_contents($qr_path, false, $ctx);
        if ($fetched !== false && strlen($fetched) > 50) {
            $qrPng = $fetched;
        }
    }
    if ($qrPng !== null && strlen($qrPng) > 50) {
        $uImg = $bdd->prepare('UPDATE visitors SET qr_image_png = ? WHERE visitor_code = ?');
        $uImg->execute([$qrPng, $visitor_code]);
    }

    /****************************************** */

    // Mail errors should not break registration response
    ob_start();
    include 'send_mail.php';
    ob_end_clean();
 

    echo json_encode([
        'response' => "true",
        'message'  => 'Visiteur ajouté avec succès !',
        'visitor_code' => $visitor_code,
        'badge_url' => $badge_url,
        'qr_path' => $qr_path
    ]);
} catch (Exception $e) {
    $msg = $e->getMessage();
    if (strpos($msg, '1062') !== false && strpos($msg, 'PRIMARY') !== false) {
        $msg = 'base_donnees_id_visitors';
    }
    echo json_encode(['response' => "false", 'message' => $msg]);
}
