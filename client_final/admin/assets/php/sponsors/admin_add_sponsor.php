<?php
header('Content-Type: application/json; charset=utf-8');

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

if (empty($_SESSION['admin_id'])) {
    http_response_code(403);
    echo json_encode(['status' => 'error', 'message' => 'Non autorisé']);
    exit;
}

require_once dirname(__DIR__, 4) . "/assets/php/config.php";

try {
    $bdd = new PDO(
        "mysql:host=" . DB_SERVER . ";dbname=" . DB_NAME . ";charset=utf8mb4",
        DB_USER,
        DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    $name               = trim($_POST['entreprise_nom'] ?? ($_POST['denomination'] ?? ''));
    $nom                = trim($_POST['nom'] ?? '');
    $prenom             = trim($_POST['prenom'] ?? '');
    $email              = trim($_POST['email'] ?? '');
    $telephone          = trim($_POST['telephone'] ?? '');
    $fonction           = trim($_POST['fonction'] ?? '');
    $wilaya             = trim($_POST['wilaya'] ?? '');
    $secteur_activite   = trim($_POST['secteur_activite'] ?? '');
    $pack               = trim($_POST['pack'] ?? '');
    $message            = trim($_POST['message'] ?? '');
    $status             = trim($_POST['status'] ?? 'pending');
    $denomination       = trim($_POST['denomination'] ?? '');
    $adress_exposant    = trim($_POST['adress_exposant'] ?? '');

    $logo_path = null;
    if (isset($_FILES['logo']) && $_FILES['logo']['error'] === 0) {
        $allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'];
        if (in_array($_FILES['logo']['type'], $allowedTypes)) {
            $extension = pathinfo($_FILES['logo']['name'], PATHINFO_EXTENSION);
            $newFileName = 'sponsor_' . time() . '_' . uniqid() . '.' . $extension;
            $uploadDir = dirname(__DIR__, 4) . "/assets/images/sponsors/";
            if (!is_dir($uploadDir)) mkdir($uploadDir, 0755, true);
            $destination = $uploadDir . $newFileName;
            if (move_uploaded_file($_FILES['logo']['tmp_name'], $destination)) {
                $logo_path = 'sponsors/' . $newFileName;
            }
        }
    }

    $is_active = ($status === 'confirmed') ? 1 : 0;

    $stmt = $bdd->prepare("
        INSERT INTO sponsors (
            name, nom, prenom, email, telephone, fonction, wilaya, 
            secteur_activite, pack, message, denomination, adress_exposant, status, logo, is_active
        ) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
    ");
    $stmt->execute([
        $name, $nom, $prenom, $email, $telephone, $fonction, $wilaya,
        $secteur_activite, $pack, $message, $denomination, $adress_exposant, $status, $logo_path, $is_active
    ]);

    echo json_encode(['status' => "success", 'message' => 'Sponsor ajouté avec succès']);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['status' => "error", 'message' => $e->getMessage()]);
}
