<?php
header('Content-Type: application/json');
require_once("../config.php");

/**
 * One-time importer:
 * - Reads assets/images/partner*.png (or assets/images/partners/*.png)
 * - Inserts into DB table `partners` if missing
 *
 * Call in browser:
 *   /assets/php/partners/import_partners_from_assets.php
 */

function listPartnerFiles(string $root): array {
    $out = [];

    // Accept any partner-like files in assets/images/
    $direct = glob($root . "/assets/images/*partner*.{png,PNG,jpg,JPG,jpeg,JPEG,webp,WEBP}", GLOB_BRACE) ?: [];
    // Also accept any image inside assets/images/partners/
    $nested = glob($root . "/assets/images/partners/*.{png,PNG,jpg,JPG,jpeg,JPEG,webp,WEBP}", GLOB_BRACE) ?: [];

    foreach (array_merge($direct, $nested) as $p) {
        $out[] = str_replace("\\", "/", $p);
    }

    // stable order
    sort($out);
    return $out;
}

try {
    $root = realpath(__DIR__ . "/../../..");
    if (!$root) throw new Exception("Project root not found.");

    $files = listPartnerFiles($root);
    if (count($files) === 0) {
        echo json_encode([
            "status" => "error",
            "message" => "No partner images found. Expected assets/images/partner*.png",
            "inserted" => 0
        ]);
        exit;
    }

    $bdd = new PDO(
        "mysql:host=" . DB_SERVER . ";dbname=" . DB_NAME . ";charset=utf8mb4",
        DB_USER,
        DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    $bdd->exec("CREATE TABLE IF NOT EXISTS partners (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        logo VARCHAR(255) NOT NULL,
        website VARCHAR(255) DEFAULT NULL,
        is_active TINYINT(1) DEFAULT 1,
        sort_order INT DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;");

    $check = $bdd->prepare("SELECT id FROM partners WHERE logo = ? LIMIT 1");
    $ins = $bdd->prepare("INSERT INTO partners (name, logo, website, is_active, sort_order) VALUES (?,?,?,?,?)");

    $inserted = 0;
    $i = 0;
    foreach ($files as $path) {
        $i++;
        $relLogo = null;
        if (str_contains($path, "/assets/images/partners/")) {
            $relLogo = "partners/" . basename($path);
        } else {
            $relLogo = basename($path);
        }

        $check->execute([$relLogo]);
        if ($check->fetch(PDO::FETCH_ASSOC)) continue;

        $name = "Partner " . str_pad((string)$i, 2, "0", STR_PAD_LEFT);
        $ins->execute([$name, $relLogo, null, 1, $i]);
        $inserted++;
    }

    echo json_encode([
        "status" => "success",
        "message" => "Partners imported",
        "found" => count($files),
        "inserted" => $inserted
    ]);
} catch (Exception $e) {
    echo json_encode([
        "status" => "error",
        "message" => $e->getMessage()
    ]);
}

