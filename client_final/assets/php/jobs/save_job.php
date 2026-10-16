<?php
require_once dirname(__DIR__) . '/cors_headers.php';
require_once dirname(__DIR__, 1) . '/config.php';

try {
    $bdd = new PDO(
        "mysql:host=" . DB_SERVER . ";dbname=" . DB_NAME . ";charset=utf8mb4",
        DB_USER, DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    // ===== Validate input =====
    if (!isset($_POST['title']) || trim($_POST['title']) === '') {
        throw new Exception("Titre de l'offre obligatoire.");
    }

    $id             = isset($_POST['id']) && $_POST['id'] !== '' ? intval($_POST['id']) : null;
    $title          = trim($_POST['title']);
    $company_name   = trim($_POST['company_name'] ?? '');
    $sector         = trim($_POST['sector'] ?? '');
    $location       = trim($_POST['location'] ?? '');
    $contract_type  = trim($_POST['contract_type'] ?? '');
    $salary         = isset($_POST['salary']) && $_POST['salary'] !== '' ? trim($_POST['salary']) : null;
    $status         = trim($_POST['status'] ?? 'open');
    $is_featured    = intval($_POST['is_featured'] ?? 0);
    $description    = trim($_POST['description'] ?? '');
    $requirements   = isset($_POST['requirements']) && $_POST['requirements'] !== '' ? trim($_POST['requirements']) : null;

    if ($id) {
        // Update
        $stmt = $bdd->prepare("UPDATE jobs SET 
            title=?, company_name=?, sector=?, location=?, contract_type=?, 
            salary=?, status=?, is_featured=?, description=?, requirements=? 
            WHERE id=?");
        $stmt->execute([
            $title, $company_name, $sector, $location, $contract_type,
            $salary, $status, $is_featured, $description, $requirements,
            $id
        ]);
    } else {
        // Insert
        $stmt = $bdd->prepare("INSERT INTO jobs 
            (title, company_name, sector, location, contract_type, salary, status, is_featured, description, requirements) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
        $stmt->execute([
            $title, $company_name, $sector, $location, $contract_type,
            $salary, $status, $is_featured, $description, $requirements
        ]);
    }

    echo json_encode(['success' => true, 'message' => $id ? 'Offre mise à jour.' : 'Offre créée avec succès.']);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => $e->getMessage()]);
}
?>
