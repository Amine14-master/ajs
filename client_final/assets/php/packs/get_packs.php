<?php
header('Content-Type: application/json');
require_once __DIR__ . '/../config.php';

/**
 * Packs may store emoji, Bootstrap Icons ("bi bi-*" or "bi-*"), bare "fa-*", or full "fas fa-*". Output safe icon HTML.
 */
function ajs_pack_icon_markup(?string $raw): string
{
    $raw = trim((string) $raw);
    static $emojiToBi = [
        '📦' => 'bi-box-seam',
        '🧩' => 'bi-puzzle-fill',
        '🏢' => 'bi-building',
        '🚀' => 'bi-rocket-takeoff',
        '⭐' => 'bi-star-fill',
        '💼' => 'bi-briefcase-fill',
    ];
    if ($raw === '') {
        return '<i class="bi bi-box-seam" aria-hidden="true"></i>';
    }
    if (isset($emojiToBi[$raw])) {
        return '<i class="bi ' . htmlspecialchars($emojiToBi[$raw], ENT_QUOTES, 'UTF-8') . '" aria-hidden="true"></i>';
    }
    if (preg_match('/^<\s*i[\s>]/i', $raw)) {
        return $raw;
    }
    if (preg_match('/^bi\s+bi-[\w-]+$/i', $raw)) {
        return '<i class="' . htmlspecialchars(preg_replace('/\s+/u', ' ', $raw), ENT_QUOTES, 'UTF-8') . '" aria-hidden="true"></i>';
    }
    if (preg_match('/^bi-[\w-]+$/i', $raw)) {
        return '<i class="bi ' . htmlspecialchars($raw, ENT_QUOTES, 'UTF-8') . '" aria-hidden="true"></i>';
    }
    if (preg_match('/^(fas|far|fal|fab)\s+fa-[\w-]+(\s+fa-[\w-]+)*$/i', $raw)) {
        return '<i class="' . htmlspecialchars($raw, ENT_QUOTES, 'UTF-8') . '" aria-hidden="true"></i>';
    }
    if (preg_match('/^fa-[\w-]+$/i', $raw)) {
        return '<i class="fas ' . htmlspecialchars($raw, ENT_QUOTES, 'UTF-8') . '" aria-hidden="true"></i>';
    }

    return '<i class="bi bi-stars" aria-hidden="true"></i>';
}

// Get language from request
$lang = isset($_GET['lang']) ? strtoupper($_GET['lang']) : 'FR';
if (!in_array($lang, ['FR', 'EN', 'AR'])) {
    $lang = 'FR';
}

// Get type from request
$type = isset($_GET['type']) ? $_GET['type'] : 'exposant';
if (!in_array($type, ['exposant', 'sponsor'])) {
    $type = 'exposant';
}

require_once __DIR__ . '/../registration_schema.php';

try {
    $bdd = new PDO(
        "mysql:host=" . DB_SERVER . ";dbname=" . DB_NAME . ";charset=utf8mb4",
        DB_USER, DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    $hasTypeCol = ajs_reg_packs_ensure_type_column($bdd);

    $orderSql = 'ORDER BY sort_order ASC, id ASC';

    if ($hasTypeCol) {
        if ($type === 'sponsor') {
            $packsStmt = $bdd->prepare("SELECT * FROM packs WHERE is_active = 1 AND type = 'sponsor' $orderSql");
        } else {
            // Default to 'exposant', also picking up NULL or empty values for legacy support
            $packsStmt = $bdd->prepare(
                "SELECT * FROM packs WHERE is_active = 1 AND (type = 'exposant' OR type IS NULL OR type = '') $orderSql"
            );
        }
        $packsStmt->execute();
        $packs = $packsStmt->fetchAll(PDO::FETCH_ASSOC);
    } else {
        // If the 'type' column doesn't exist, we only return results for 'exposant' type requests
        if ($type === 'exposant') {
            $packs = $bdd->query("SELECT * FROM packs WHERE is_active = 1 $orderSql")->fetchAll(PDO::FETCH_ASSOC);
        } else {
            $packs = []; // No 'sponsor' packs possible if the column is missing
        }
    }

    $result = [];

    foreach ($packs as $pack) {
        // Get features
        $featuresStmt = $bdd->prepare("
            SELECT feature, feature_en, feature_ar
            FROM pack_features
            WHERE pack_id=?
            ORDER BY sort_order ASC
        ");
        $featuresStmt->execute([$pack['id']]);
        $features = $featuresStmt->fetchAll(PDO::FETCH_ASSOC);

        $featureList = [];
        foreach ($features as $f) {
            if ($lang === 'FR') {
                $featureList[] = $f['feature'];
            } elseif ($lang === 'EN') {
                $featureList[] = $f['feature_en'] ?: $f['feature'];
            } elseif ($lang === 'AR') {
                $featureList[] = $f['feature_ar'] ?: $f['feature'];
            }
        }

        $name = $pack['name_fr'];
        $surface = $pack['surface_fr'];
        $price_label = $pack['price_label_fr'];
        $description = $pack['description_fr'];

        if ($lang === 'EN') {
            $name = $pack['name_en'] ?: $pack['name_fr'];
            $surface = $pack['surface_en'] ?: $pack['surface_fr'];
            $price_label = $pack['price_label_en'] ?: $pack['price_label_fr'];
            $description = $pack['description_en'] ?: $pack['description_fr'];
        } elseif ($lang === 'AR') {
            $name = $pack['name_ar'] ?: $pack['name_fr'];
            $surface = $pack['surface_ar'] ?: $pack['surface_fr'];
            $price_label = $pack['price_label_ar'] ?: $pack['price_label_fr'];
            $description = $pack['description_ar'] ?: $pack['description_fr'];
        }

        $result[] = [
            'id' => $pack['id'],
            'name' => $name,
            'price' => number_format($pack['price'], 0, '.', ' '),
            'price_label' => $price_label,
            'surface' => $surface,
            'description' => $description,
            'icon' => ajs_pack_icon_markup($pack['icon'] ?? ''),
            'features' => $featureList,
            'rtl' => ($lang === 'AR')
        ];
    }

    echo json_encode($result);

} catch(Exception $e) {
    echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
}