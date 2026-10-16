<?php
require_once dirname(__DIR__) . '/cors_headers.php';
require_once dirname(__DIR__, 1) . '/config.php';

try {
    $bdd = new PDO(
        "mysql:host=" . DB_SERVER . ";dbname=" . DB_NAME . ";charset=utf8mb4",
        DB_USER, DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    if (!isset($_POST['id']) || !isset($_POST['status'])) {
        throw new Exception("Paramètres manquants.");
    }

    $id = intval($_POST['id']);
    $status = trim($_POST['status']);

    $stmt = $bdd->prepare("UPDATE `exposants` SET status = ? WHERE id = ?");
    $stmt->execute([$status, $id]);

    // If status is confirmed, ensure it exists in the respective "live" table
    if ($status === 'confirmed') {
        $checkStmt = $bdd->prepare("SELECT * FROM `exposants` WHERE id = ?");
        $checkStmt->execute([$id]);
        $exposant = $checkStmt->fetch(PDO::FETCH_ASSOC);

        if ($exposant) {
            $name = !empty($exposant['entreprise_nom']) ? $exposant['entreprise_nom'] : $exposant['denomination'];
            $logo = trim((string) ($exposant['logo'] ?? ''));
            $code = (string) ($exposant['exposant_code'] ?? '');
            $type = (string) ($exposant['type'] ?? '');
            $isSponsor = ($type === 'sponsor') || ($code !== '' && strpos($code, 'AJS-SPN-') === 0);

            if ($isSponsor) {
                // Add to sponsors table
                $bdd->exec("CREATE TABLE IF NOT EXISTS sponsors (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    name VARCHAR(255) NOT NULL,
                    logo VARCHAR(255),
                    website VARCHAR(255),
                    is_active TINYINT(1) DEFAULT 1,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;");
                $sponsorCheck = $bdd->prepare("SELECT id FROM `sponsors` WHERE name = ?");
                $sponsorCheck->execute([$name]);
                if (!$sponsorCheck->fetch()) {
                    // Prepend 'sponsors/' if not already there, consistent with add_exposant.php
                    $finalLogo = (strpos($logo, 'sponsors/') === 0) ? $logo : 'sponsors/' . $logo;
                    $ins = $bdd->prepare("INSERT INTO `sponsors` (name, logo, is_active) VALUES (?, ?, 1)");
                    $ins->execute([$name, $finalLogo]);
                }
            } else {
                // Add to partners table for exhibitors
                $partnerCheck = $bdd->prepare("SELECT id FROM `partners` WHERE name = ?");
                $partnerCheck->execute([$name]);
                if (!$partnerCheck->fetch()) {
                    $ins = $bdd->prepare("INSERT INTO `partners` (name, logo, is_active) VALUES (?, ?, 1)");
                    $ins->execute([$name, $logo]);
                }
            }
        }
    }

    echo json_encode([
        'status' => 'success',
        'message' => 'Statut mis à jour avec succès'
    ]);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => $e->getMessage()
    ]);
    exit;
}
?>
