<?php
header('Content-Type: application/json');

include_once '../config.php';

try {
    $bdd = new PDO(
        "mysql:host=" . DB_SERVER . ";dbname=" . DB_NAME . ";charset=utf8mb4",
        DB_USER,
        DB_PASS,
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC
        ]
    );

    // Ensure columns exist on sponsors table
    $columns = ['nom' => 'VARCHAR(100)', 'prenom' => 'VARCHAR(100)', 'email' => 'VARCHAR(150)', 'telephone' => 'VARCHAR(50)', 'fonction' => 'VARCHAR(150)', 'wilaya' => 'VARCHAR(100)', 'secteur_activite' => 'VARCHAR(150)', 'pack' => 'VARCHAR(100)', 'message' => 'TEXT', 'status' => 'VARCHAR(50) DEFAULT "pending"', 'denomination' => 'VARCHAR(255)', 'adress_exposant' => 'TEXT'];
    foreach ($columns as $col => $def) {
        try {
            $bdd->exec("ALTER TABLE sponsors ADD COLUMN $col $def");
        } catch (Exception $e) { }
    }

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
    $denomination       = trim($_POST['denomination'] ?? '');
    $adress_exposant    = trim($_POST['adress_exposant'] ?? '');
    
    if (!$name || !$nom || !$prenom || !$email || !$telephone || !$fonction || !$wilaya || !$secteur_activite || !$pack) {
        echo json_encode(['response' => "false", 'message' => 'champs_obligatoire']);
        exit;
    }

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        echo json_encode(['response' => "false", 'message' => 'email_invalide']);
        exit;
    }

    $check = $bdd->prepare("SELECT id FROM sponsors WHERE email = ?");
    $check->execute([$email]);
    if ($check->rowCount() > 0) {
        echo json_encode(['response' => "false", 'message' => 'email_exist']);
        exit;
    }

    $unique_code = 'AJS-SPN-' . strtoupper(bin2hex(random_bytes(4)));

    $logo_path = null;
    if (isset($_FILES['logo']) && $_FILES['logo']['error'] === 0) {
        $allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'];
        if (in_array($_FILES['logo']['type'], $allowedTypes) && $_FILES['logo']['size'] <= 5 * 1024 * 1024) {
            $extension = pathinfo($_FILES['logo']['name'], PATHINFO_EXTENSION);
            $newFileName = 'sponsor_' . time() . '_' . uniqid() . '.' . $extension;
            $uploadDir = dirname(__DIR__, 3) . "/assets/images/sponsors/";
            if (!is_dir($uploadDir)) mkdir($uploadDir, 0755, true);
            $destination = $uploadDir . $newFileName;
            if (move_uploaded_file($_FILES['logo']['tmp_name'], $destination)) {
                $logo_path = 'sponsors/' . $newFileName;
            }
        }
    }

    $stmt = $bdd->prepare("
        INSERT INTO sponsors (
            name, nom, prenom, email, telephone, fonction, wilaya, 
            secteur_activite, pack, message, denomination, adress_exposant, status, logo, is_active
        ) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
    ");
    $stmt->execute([
        $name, $nom, $prenom, $email, $telephone, $fonction, $wilaya,
        $secteur_activite, $pack, $message, $denomination, $adress_exposant, 'pending', $logo_path, 0
    ]);

    // Send Confirmation & Notification Email
    $type = 'sponsor';
    $entreprise_nom = $name;
    $exposant_code = $unique_code;
    ob_start(); 
    include '../exposants/send_email.php'; 
    ob_end_clean();

    echo json_encode(['response' => "true", 'message' => 'Inscription réussie', 'code' => $unique_code]);

} catch (Exception $e) {
    echo json_encode(['response' => "false", 'message' => $e->getMessage()]);
}
