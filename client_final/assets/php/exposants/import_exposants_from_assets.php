<?php
header('Content-Type: application/json');
include_once '../config.php';

/**
 * One-time RESET importer:
 * - Deletes current exposants (type='exposant')
 * - Reads logos from:
 *   1) assets/images/exposant/* (preferred)
 *   2) admin/assets/images/exposants/* (fallback)
 * - Copies logos to: assets/php/exposants/uploads/logos/
 * - Inserts confirmed exposants rows (type=exposant)
 *
 * Call in browser:
 *   /assets/php/exposants/import_exposants_from_assets.php
 */

function slugName(string $s): string {
    $s = strtolower(trim($s));
    $s = preg_replace('/[^a-z0-9]+/i', '_', $s);
    $s = trim($s, '_');
    return $s ?: 'exposant';
}

function ensureDir(string $dir): void {
    if (!is_dir($dir)) {
        mkdir($dir, 0777, true);
    }
}

try {
    $root = realpath(__DIR__ . "/../../..");
    if (!$root) throw new Exception("Project root not found.");

    $preferred = $root . "/assets/images/exposant";
    $fallback  = $root . "/admin/assets/images/exposants";
    $srcDir = is_dir($preferred) ? $preferred : $fallback;
    if (!is_dir($srcDir)) {
        throw new Exception("Source directory not found: assets/images/exposant or admin/assets/images/exposants");
    }

    $files = glob($srcDir . "/*.{png,PNG,jpg,JPG,jpeg,JPEG,webp,WEBP}", GLOB_BRACE) ?: [];
    if (count($files) === 0) {
        echo json_encode(["status" => "error", "message" => "No exhibitor images found in source folder", "inserted" => 0]);
        exit;
    }

    $uploadDir = $root . "/assets/php/exposants/uploads/logos";
    ensureDir($uploadDir);

    $bdd = new PDO(
        "mysql:host=" . DB_SERVER . ";dbname=" . DB_NAME . ";charset=utf8mb4",
        DB_USER,
        DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    // pick a default exposant pack (first active exposant pack)
    $packId = 1;
    try {
        $p = $bdd->query("SELECT id FROM packs WHERE is_active=1 AND type='exposant' ORDER BY id ASC LIMIT 1");
        $row = $p ? $p->fetch(PDO::FETCH_ASSOC) : null;
        if ($row && isset($row['id'])) $packId = (int)$row['id'];
    } catch (Exception $e) {
        // ignore if packs table doesn't exist yet
    }

    // Reset current exposants (keep sponsors untouched)
    $del = $bdd->prepare("DELETE FROM exposants WHERE type = 'exposant'");
    $del->execute();

    $nextId = 1;
    $mx = $bdd->query("SELECT COALESCE(MAX(id),0) AS mx FROM exposants");
    $mxRow = $mx ? $mx->fetch(PDO::FETCH_ASSOC) : null;
    if ($mxRow && isset($mxRow['mx'])) {
        $nextId = ((int)$mxRow['mx']) + 1;
    }

    $ins = $bdd->prepare("
        INSERT INTO exposants (
            id,
            exposant_code, denomination, adress_exposant, nom, prenom, fonction,
            wilaya, email, telephone, entreprise_nom, logo, secteur_activite,
            pack, message, status, type
        ) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
    ");

    $inserted = 0;
    $emailSeq = 1;
    foreach ($files as $path) {
        $base = pathinfo($path, PATHINFO_FILENAME);
        $company = strtoupper(str_replace('_', ' ', $base));
        $company = trim($company);
        if ($company === '') $company = 'EXPOSANT';

        $ext = strtolower(pathinfo($path, PATHINFO_EXTENSION));
        $newName = "logo_import_" . slugName($base) . "_" . uniqid() . "." . $ext;
        $dest = $uploadDir . "/" . $newName;
        if (!copy($path, $dest)) {
            continue;
        }

        $code = "AJS-EXP-" . strtoupper(bin2hex(random_bytes(4)));

        $uniqueEmail = "import_exposant_" . slugName($base) . "_" . $emailSeq . "@algeriajobsummit.com";
        $emailSeq++;

        $ins->execute([
            $nextId++,
            $code,
            $company,            // denomination
            '-',                 // address (required)
            '-',                 // nom
            '-',                 // prenom
            '-',                 // fonction
            '16',                // wilaya (Alger by default)
            $uniqueEmail,
            '0000000000',
            $company,
            $newName,
            'Autre',
            $packId,
            null,
            'confirmed',
            'exposant'
        ]);

        $inserted++;
    }

    echo json_encode([
        "status" => "success",
        "source" => str_replace("\\", "/", $srcDir),
        "found" => count($files),
        "inserted" => $inserted,
        "default_pack_id" => $packId
    ]);
} catch (Exception $e) {
    echo json_encode([
        "status" => "error",
        "message" => $e->getMessage()
    ]);
}

