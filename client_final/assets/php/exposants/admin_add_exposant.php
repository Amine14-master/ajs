<?php
/**
 * Création exposant / demande sponsor depuis l'admin (avec logo).
 */
header('Content-Type: application/json');
require_once dirname(__DIR__) . '/config.php';
require_once dirname(__DIR__, 4) . '/assets/php/registration_schema.php';

try {
    $bdd = new PDO(
        'mysql:host=' . DB_SERVER . ';dbname=' . DB_NAME . ';charset=utf8mb4',
        DB_USER,
        DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    $hasTypeCol = ajs_reg_exposants_ensure_type_column($bdd);

    $nom = trim($_POST['nom'] ?? '');
    $prenom = trim($_POST['prenom'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $telephone = trim($_POST['telephone'] ?? '');
    $telephone_2 = trim($_POST['telephone_2'] ?? '');
    $fix = trim($_POST['fix'] ?? '');
    $fax = trim($_POST['fax'] ?? '');
    $fonction = trim($_POST['fonction'] ?? '');
    $wilaya = trim($_POST['wilaya'] ?? '');
    $entreprise_nom = trim($_POST['entreprise_nom'] ?? '');
    $secteur_activite = trim($_POST['secteur_activite'] ?? '');
    $taille_entreprise = trim($_POST['taille_entreprise'] ?? '') ?: null;
    $pack = (int) ($_POST['pack'] ?? 0);
    $denomination = trim($_POST['denomination'] ?? '') ?: $entreprise_nom;
    $adress_exposant = trim($_POST['adress_exposant'] ?? '') ?: '—';
    $message = trim($_POST['message'] ?? '') ?: null;
    $type = trim($_POST['type'] ?? 'exposant');
    if (!in_array($type, ['exposant', 'sponsor'], true)) {
        $type = 'exposant';
    }
    $status = trim($_POST['status'] ?? 'confirmed');
    if (!in_array($status, ['pending', 'confirmed', 'rejected'], true)) {
        $status = 'confirmed';
    }

    if ($nom === '' || $prenom === '' || $email === '' || $telephone === '' || $fonction === '' || $wilaya === ''
        || $entreprise_nom === '' || $secteur_activite === '' || $pack < 1) {
        throw new Exception('Champs obligatoires manquants.');
    }
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        throw new Exception('Email invalide.');
    }

    if ($hasTypeCol) {
        $check = $bdd->prepare('SELECT id FROM exposants WHERE email = ? AND type = ?');
        $check->execute([$email, $type]);
    } else {
        $check = $bdd->prepare('SELECT id FROM exposants WHERE email = ?');
        $check->execute([$email]);
    }
    if ($check->rowCount() > 0) {
        throw new Exception('Un enregistrement avec cet email existe déjà.');
    }

    $prefix = ($type === 'sponsor') ? 'AJS-SPN-' : 'AJS-EXP-';
    $unique_code = $prefix . strtoupper(bin2hex(random_bytes(4)));

    $logo_path = null;
    $root = dirname(__DIR__, 4);
    $uploadDir = $root . '/assets/php/exposants/uploads/logos/';
    if (!is_dir($uploadDir)) {
        @mkdir($uploadDir, 0755, true);
    }

    if (isset($_FILES['logo']) && $_FILES['logo']['error'] === UPLOAD_ERR_OK) {
        $allowed = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'];
        $finfo = new finfo(FILEINFO_MIME_TYPE);
        $mime = $finfo->file($_FILES['logo']['tmp_name']);
        if (!in_array($mime, $allowed, true)) {
            throw new Exception('Logo : formats JPG, PNG, WebP uniquement.');
        }
        if ($_FILES['logo']['size'] > 3 * 1024 * 1024) {
            throw new Exception('Logo trop volumineux (max 3 Mo).');
        }
        $ext = pathinfo($_FILES['logo']['name'], PATHINFO_EXTENSION) ?: 'png';
        $newFileName = 'logo_' . uniqid('', true) . '.' . preg_replace('/[^a-zA-Z0-9]/', '', $ext);
        $dest = $uploadDir . $newFileName;
        if (!move_uploaded_file($_FILES['logo']['tmp_name'], $dest)) {
            throw new Exception('Échec upload du logo.');
        }
        $logo_path = $newFileName;
    }

    $cols = $bdd->query('SHOW COLUMNS FROM exposants')->fetchAll(PDO::FETCH_COLUMN, 0);
    $hasTaille = in_array('taille_entreprise', $cols, true);

    if ($hasTypeCol && $hasTaille) {
        $stmt = $bdd->prepare('
            INSERT INTO exposants (
                exposant_code, denomination, adress_exposant, nom, prenom, fonction, wilaya,
                email, telephone, telephone_2, fix, fax, entreprise_nom, logo, secteur_activite, taille_entreprise,
                pack, message, status, type
            ) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
        ');
        $stmt->execute([
            $unique_code, $denomination, $adress_exposant, $nom, $prenom, $fonction, $wilaya,
            $email, $telephone, $telephone_2, $fix, $fax, $entreprise_nom, $logo_path, $secteur_activite, $taille_entreprise,
            $pack, $message, $status, $type,
        ]);
    } elseif ($hasTypeCol) {
        $stmt = $bdd->prepare('
            INSERT INTO exposants (
                exposant_code, denomination, adress_exposant, nom, prenom, fonction, wilaya,
                email, telephone, telephone_2, fix, fax, entreprise_nom, logo, secteur_activite,
                pack, message, status, type
            ) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
        ');
        $stmt->execute([
            $unique_code, $denomination, $adress_exposant, $nom, $prenom, $fonction, $wilaya,
            $email, $telephone, $telephone_2, $fix, $fax, $entreprise_nom, $logo_path, $secteur_activite,
            $pack, $message, $status, $type,
        ]);
    } elseif ($hasTaille) {
        $stmt = $bdd->prepare('
            INSERT INTO exposants (
                exposant_code, denomination, adress_exposant, nom, prenom, fonction, wilaya,
                email, telephone, telephone_2, fix, fax, entreprise_nom, logo, secteur_activite, taille_entreprise,
                pack, message, status
            ) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
        ');
        $stmt->execute([
            $unique_code, $denomination, $adress_exposant, $nom, $prenom, $fonction, $wilaya,
            $email, $telephone, $telephone_2, $fix, $fax, $entreprise_nom, $logo_path, $secteur_activite, $taille_entreprise,
            $pack, $message, $status,
        ]);
    } else {
        $stmt = $bdd->prepare('
            INSERT INTO exposants (
                exposant_code, denomination, adress_exposant, nom, prenom, fonction, wilaya,
                email, telephone, telephone_2, fix, fax, entreprise_nom, logo, secteur_activite,
                pack, message, status
            ) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
        ');
        $stmt->execute([
            $unique_code, $denomination, $adress_exposant, $nom, $prenom, $fonction, $wilaya,
            $email, $telephone, $telephone_2, $fix, $fax, $entreprise_nom, $logo_path, $secteur_activite,
            $pack, $message, $status,
        ]);
    }

    echo json_encode([
        'status' => 'success',
        'message' => 'Enregistrement créé avec succès.',
        'code' => $unique_code,
    ]);
} catch (Throwable $e) {
    http_response_code(400);
    echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
}
