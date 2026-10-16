<?php
require_once dirname(__DIR__) . '/cors_headers.php';
require_once("../config.php");

try {
    $bdd = new PDO(
        "mysql:host=" . DB_SERVER . ";dbname=" . DB_NAME . ";charset=utf8mb4",
        DB_USER,
        DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    if (!isset($_POST['name']) || trim($_POST['name']) === '') {
        throw new Exception("Nom obligatoire");
    }

    $name    = trim($_POST['name']);
    $website = trim($_POST['website'] ?? '');
    $status  = intval($_POST['status'] ?? 1);

    $logoPath = '';

    if (isset($_FILES['logo']) && $_FILES['logo']['error'] === UPLOAD_ERR_OK) {

        $allowedMimes = [
            'image/jpeg',
            'image/png',
            'image/gif',
            'image/webp',
            'image/svg+xml'
        ];

        $finfo = new finfo(FILEINFO_MIME_TYPE);
        $mime = $finfo->file($_FILES['logo']['tmp_name']);

        if (!in_array($mime, $allowedMimes)) {
            throw new Exception("Type de fichier non autorisé.");
        }

        /*
         * public_html/
         * └── client_final/
         *     └── assets/
         *         └── images/
         *             └── patronage/
         */

        $root = dirname(__DIR__, 4);

        $uploadDir = $root . '/client_final/assets/images/patronage/';

        if (!is_dir($uploadDir)) {
            mkdir($uploadDir, 0755, true);
        }

        $ext = strtolower(pathinfo($_FILES['logo']['name'], PATHINFO_EXTENSION));

        $filename = 'patronage_' . time() . '_' . uniqid() . '.' . $ext;

        $target = $uploadDir . $filename;

        if (!move_uploaded_file($_FILES['logo']['tmp_name'], $target)) {
            throw new Exception("Erreur lors de l'upload");
        }

        // Saved path in DB
        $logoPath = $filename;
    }

    $stmt = $bdd->prepare("
        INSERT INTO patronage (name, logo, website, is_active)
        VALUES (?, ?, ?, ?)
    ");

    $stmt->execute([
        $name,
        $logoPath,
        $website,
        $status
    ]);

    echo json_encode([
        'status' => 'success',
        'message' => 'Ajouté avec succès.',
        'logo' => 'client_final/assets/images/patronage/' . $logoPath
    ]);

} catch(Exception $e){

    http_response_code(500);

    echo json_encode([
        'status' => 'error',
        'message' => $e->getMessage()
    ]);
}
?>