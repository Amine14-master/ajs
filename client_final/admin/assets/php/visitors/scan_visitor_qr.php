<?php
/**
 * Admin: mark visitor as scanned from QR (camera or pasted text).
 */
// CORS headers to prevent CORB issues
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json; charset=utf-8');

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

if (empty($_SESSION['admin_id'])) {
    http_response_code(403);
    echo json_encode(['status' => 'error', 'message' => 'Non autorisé']);
    exit;
}

require_once dirname(__DIR__, 4) . '/assets/php/config.php';
require_once dirname(__DIR__, 4) . '/assets/php/registration_schema.php';
require_once dirname(__DIR__, 4) . '/assets/php/visitors/badge_token.php';

/**
 * @return string|null visitor_code
 */
function ajs_admin_parse_visitor_code_from_scan(string $raw): ?string
{
    $raw = trim($raw);
    if ($raw === '') {
        return null;
    }

    if (preg_match('/[?&]t=([^&\s#]+)/i', $raw, $m)) {
        $payload = ajs_badge_decode_token(urldecode($m[1]));
        if ($payload && !empty($payload['visitor_code'])) {
            return (string) $payload['visitor_code'];
        }
    }

    if (preg_match('/[?&]code=([^&\s#]+)/i', $raw, $m)) {
        return trim(urldecode($m[1]));
    }

    if (preg_match('/\b(AJS-[A-Z0-9-]+)\b/i', $raw, $m)) {
        return strtoupper($m[1]);
    }

    $payload = ajs_badge_decode_token($raw);
    if ($payload && !empty($payload['visitor_code'])) {
        return (string) $payload['visitor_code'];
    }

    return null;
}

$raw = (string) ($_POST['qr_raw'] ?? $_POST['decoded_text'] ?? '');

try {
    $bdd = new PDO(
        'mysql:host=' . DB_SERVER . ';dbname=' . DB_NAME . ';charset=utf8mb4',
        DB_USER,
        DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );
    ajs_reg_ensure_visitors_table($bdd);

    $code = ajs_admin_parse_visitor_code_from_scan($raw);
    if ($code === null || $code === '' || !preg_match('/^AJS-/i', $code)) {
        echo json_encode([
            'status'  => 'error',
            'message' => 'QR non reconnu. Scannez le code badge ou collez l’URL complète.',
        ]);
        exit;
    }
    $code = strtoupper($code);

    $st = $bdd->prepare('SELECT id, visitor_code, nom, prenom, email, qr_scanned, qr_scanned_at FROM visitors WHERE visitor_code = ? LIMIT 1');
    $st->execute([$code]);
    $row = $st->fetch(PDO::FETCH_ASSOC);

    if (!$row) {
        echo json_encode(['status' => 'error', 'message' => 'Aucun visiteur pour ce code.']);
        exit;
    }

    if ((int) $row['qr_scanned'] === 1) {
        echo json_encode([
            'status'   => 'already',
            'message'  => 'Ce badge a déjà été scanné.',
            'visitor'  => [
                'nom'    => $row['nom'],
                'prenom' => $row['prenom'],
                'email'  => $row['email'],
                'code'   => $row['visitor_code'],
            ],
            'scanned_at' => $row['qr_scanned_at'],
        ]);
        exit;
    }

    $up = $bdd->prepare('UPDATE visitors SET qr_scanned = 1, qr_scanned_at = NOW() WHERE visitor_code = ? AND qr_scanned = 0');
    $up->execute([$code]);
    if ($up->rowCount() < 1) {
        echo json_encode(['status' => 'error', 'message' => 'Mise à jour impossible (conflit).']);
        exit;
    }

    echo json_encode([
        'status'  => 'success',
        'message' => 'Entrée enregistrée : ' . $row['prenom'] . ' ' . $row['nom'],
        'visitor' => [
            'nom'    => $row['nom'],
            'prenom' => $row['prenom'],
            'email'  => $row['email'],
            'code'   => $row['visitor_code'],
        ],
    ]);
} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
}
