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
    $dsn = "mysql:host=" . DB_SERVER . ";dbname=" . DB_NAME . ";charset=utf8mb4";
    $bdd = new PDO($dsn, DB_USER, DB_PASS, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]);

    $sql = "SELECT
                s.id AS id_expo,
                s.denomination,
                s.nom,
                s.prenom,
                s.fonction,
                s.wilaya,
                s.email,
                s.telephone,
                s.name AS entreprise_nom,
                s.logo,
                s.secteur_activite,
                s.pack,
                s.status,
                s.created_at
            FROM sponsors s
            WHERE s.email IS NOT NULL AND s.email != ''
            ORDER BY s.id DESC";

    $stmt = $bdd->prepare($sql);
    $stmt->execute();
    $data = $stmt->fetchAll(PDO::FETCH_ASSOC);

    foreach ($data as &$row) {
        $row['wilaya_name'] = !empty($row['wilaya']) ? $row['wilaya'] : '—';
        $row['pack_name']   = !empty($row['pack'])   ? $row['pack']   : '—';
        $row['phone'] = $row['telephone'] ?? '';
        $row['secteur'] = $row['secteur_activite'] ?? '';
        $row['entreprise'] = $row['entreprise_nom'] ?? '';
        
        // Add sponsor code if it exists or mock it for frontend
        $row['exposant_code'] = 'AJS-SPN-' . str_pad($row['id_expo'], 4, '0', STR_PAD_LEFT);
    }
    unset($row);

    echo json_encode(["status" => "success", "data" => $data], JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE);

} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => $e->getMessage()]);
}
