<?php
header('Content-Type: application/json');

include_once '../config.php';
require_once __DIR__ . '/../registration_schema.php';
require_once dirname(__DIR__) . '/upload_security_helper.php';

try {

    /* ======================================================
        DATABASE CONNECTION
    ====================================================== */
    $bdd = new PDO(
        "mysql:host=" . DB_SERVER . ";dbname=" . DB_NAME . ";charset=utf8mb4",
        DB_USER,
        DB_PASS,
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC
        ]
    );

    $hasExposantTypeCol = ajs_reg_exposants_ensure_type_column($bdd);

    /* ======================================================
        GET + SANITIZE POST DATA
    ====================================================== */
    $nom                = trim($_POST['nom'] ?? '');
    $denomination       = trim($_POST['denomination'] ?? '');
    $adress_exposant    = trim($_POST['adress_exposant'] ?? '');
    $prenom             = trim($_POST['prenom'] ?? '');
    $email              = trim($_POST['email'] ?? '');
    $telephone          = trim($_POST['telephone'] ?? '');
    $fonction           = trim($_POST['fonction'] ?? '');
    $wilaya             = trim($_POST['wilaya'] ?? '');
    $entreprise_nom     = trim($_POST['entreprise_nom'] ?? '');
    $secteur_activite   = trim($_POST['secteur_activite'] ?? '');
    // $taille_entreprise  = trim($_POST['taille_entreprise'] ?? null);
    $pack               = trim($_POST['pack'] ?? '');
    $message            = trim($_POST['message'] ?? null);
    $type               = trim($_POST['type'] ?? 'exposant'); // Default to exposant

    // Additional phones
    $telephone_2        = trim($_POST['telephone_2'] ?? '');
    $fix                = trim($_POST['fix'] ?? '');
    $fax                = trim($_POST['fax'] ?? '');

    /* ======================================================
        VALIDATION
    ====================================================== */

    if (
        ! $denomination || !$adress_exposant || !$nom || !$prenom || !$email || !$telephone ||
        !$fonction || !$wilaya || !$entreprise_nom ||
        !$secteur_activite || !$pack
    ) {
        echo json_encode([
            'response' => "false",
            'message'  => 'champs_obligatoire'
        ]);
        exit;
    }

    // Email validation
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        echo json_encode([
            'response' => "false",
            'message'  => 'email_invalide'
        ]);
        exit;
    }

    /* ======================================================
        CHECK EMAIL EXISTS (FOR SAME TYPE ONLY)
    ====================================================== */
    if ($hasExposantTypeCol) {
        $check = $bdd->prepare("SELECT id FROM exposants WHERE email = ? AND type = ?");
        $check->execute([$email, $type]);
    } else {
        $check = $bdd->prepare("SELECT id FROM exposants WHERE email = ?");
        $check->execute([$email]);
    }

    if ($check->rowCount() > 0) {
        echo json_encode([
            'response' => "false",
            'message'  => 'email_exist'
        ]);
        exit;
    }

    /* ======================================================
        GENERATE UNIQUE CODE
    ====================================================== */
    function generateCode($type)
    {
        $prefix = ($type === 'sponsor') ? 'AJS-SPN-' : 'AJS-EXP-';
        return $prefix . strtoupper(bin2hex(random_bytes(4)));
    }

    $unique_code = generateCode($type);


    /* ======================================================
    /* ======================================================
        LOGO UPLOAD (SECURE)
    ====================================================== */
    $logo_path = null;

    if (isset($_FILES['logo']) && $_FILES['logo']['error'] !== UPLOAD_ERR_NO_FILE) {
        $uploadDir = __DIR__ . '/uploads/logos/';
        $uploadResult = secure_validate_and_upload_file(
            $_FILES['logo'],
            $uploadDir,
            ['jpg', 'jpeg', 'png', 'webp'],
            ['image/jpeg', 'image/png', 'image/webp'],
            3 * 1024 * 1024,
            'logo_'
        );

        if (!$uploadResult['success']) {
            echo json_encode([
                'response' => "false",
                'message'  => $uploadResult['error']
            ]);
            exit;
        }

        $logo_path = $uploadResult['filename'];
    }

    $stmt = $bdd->prepare("
        INSERT INTO exposants (
            exposant_code,
            denomination,
            adress_exposant,
            nom,
            prenom,
            fonction,
            wilaya,
            email,
            telephone,
            telephone_2,
            fix,
            fax,
            entreprise_nom,
            logo,
            secteur_activite,
            pack,
            message,
            status,
            type
        )
        VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
    ");

    $stmt->execute([
        $unique_code,
        $denomination,
        $adress_exposant,
        $nom,
        $prenom,
        $fonction,
        $wilaya,
        $email,
        $telephone,
        $telephone_2,
        $fix,
        $fax,
        $entreprise_nom,
        $logo_path,
        $secteur_activite,
        $pack,
        $message,
        'pending',
        $type
    ]);

    $exposant_code = $unique_code;
    ob_start();
    include 'send_email.php';
    ob_end_clean();

    /* ======================================================
        SUCCESS RESPONSE
    ====================================================== */
    echo json_encode([
        'response' => "true",
        'message'  => 'Inscription réussie',
        'code'     => $unique_code
    ]);

} catch (Exception $e) {
    error_log("Exposant add error: " . $e->getMessage());
    echo json_encode([
        'response' => "false",
        'message'  => "Une erreur interne est survenue lors de l'inscription."
    ]);
}