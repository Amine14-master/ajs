<?php
require_once dirname(__DIR__) . '/cors_headers.php';
require_once("../config.php");
require_once dirname(__DIR__, 4) . '/assets/php/sponsors/logo_helper.php';

try {
    $bdd = new PDO(
        "mysql:host=".DB_SERVER.";dbname=".DB_NAME.";charset=utf8mb4",
        DB_USER, DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    // ===== Validate input =====
    if (!isset($_POST['name']) || trim($_POST['name']) === '') {
        throw new Exception("Nom du sponsor obligatoire");
    }

    $name    = trim($_POST['name']);
    $website = trim($_POST['website'] ?? '');
    $status  = intval($_POST['status'] ?? 1);

    // ===== Handle file upload with MIME validation =====
    $logoPath = null;
    if (isset($_FILES['logo']) && $_FILES['logo']['error'] === UPLOAD_ERR_OK) {
        $allowedMimes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'image/svg+xml'];
        $finfo = new finfo(FILEINFO_MIME_TYPE);
        $mime = $finfo->file($_FILES['logo']['tmp_name']);

        if (!in_array($mime, $allowedMimes)) {
            throw new Exception("Type de fichier non autorisé. Formats acceptés: JPG, PNG, GIF, WEBP, SVG.");
        }

        // Max 5MB
        if ($_FILES['logo']['size'] > 5 * 1024 * 1024) {
            throw new Exception("Le fichier est trop volumineux (max 5 Mo).");
        }

        $root = dirname(__DIR__, 4);
        $uploadDir = $root . '/assets/images/sponsors/';
        if (!is_dir($uploadDir)) {
            mkdir($uploadDir, 0755, true);
        }

        $ext = pathinfo($_FILES['logo']['name'], PATHINFO_EXTENSION);
        $safeBase = preg_replace('/[^a-zA-Z0-9._-]/', '', pathinfo($_FILES['logo']['name'], PATHINFO_FILENAME));
        if ($safeBase === '') {
            $safeBase = 'logo';
        }
        $filename = 'sponsor_' . time() . '_' . $safeBase . '.' . preg_replace('/[^a-zA-Z0-9]/', '', $ext);
        $target = $uploadDir . $filename;

        if (!move_uploaded_file($_FILES['logo']['tmp_name'], $target)) {
            throw new Exception("Erreur lors de l'upload du logo");
        }

        $logoPath = 'sponsors/' . $filename;
    }

    // ===== Insert sponsor =====
    $stmt = $bdd->prepare("
        INSERT INTO sponsors (name, logo, website, is_active)
        VALUES (?, ?, ?, ?)
    ");
    $stmt->execute([$name, $logoPath, $website, $status]);

    echo json_encode(['status' => 'success', 'message' => 'Sponsor ajouté avec succès.']);

} catch(Exception $e){
    http_response_code(500);
    echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
}
