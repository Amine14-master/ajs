<?php
// ============================================================
// schedule-api.php  —  Schedule AJAX endpoint
// ============================================================
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

// ── DB config (use project config) ───────────────────────────
require_once __DIR__ . '/../config.php';
define('DB_HOST', DB_SERVER);
define('DB_USERNAME', DB_USER);
define('DB_PASSWORD', DB_PASS);
define('DB_DATABASE', DB_NAME);
define('DB_CHARSET', 'utf8mb4');

// ── Allowed languages ─────────────────────────────────────────
$ALLOWED_LANGS = ['fr', 'en', 'ar'];

// ── Read & sanitise inputs ────────────────────────────────────
$lang   = isset($_GET['lang'])   ? trim($_GET['lang'])   : 'fr';
$day_id = isset($_GET['day_id']) ? intval($_GET['day_id']): 0;

if (!in_array($lang, $ALLOWED_LANGS, true)) {
    $lang = 'fr';
}

// ── Connect ───────────────────────────────────────────────────
try {
    $dsn = "mysql:host=" . DB_HOST . ";dbname=" . DB_DATABASE . ";charset=" . DB_CHARSET;
    $pdo = new PDO($dsn, DB_USERNAME, DB_PASSWORD, [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES   => false,
    ]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Database connection failed.']);
    exit;
}

// ── Route: GET /schedule-api.php?action=days ─────────────────
// Returns all schedule days (for building the tabs)
// ── Route: GET /schedule-api.php?action=schedule&day_id=1 ────
// Returns schedule items for one specific day

$action = isset($_GET['action']) ? trim($_GET['action']) : '';

try {
    switch ($action) {

        // ── All days ─────────────────────────────────────────
        case 'days':
            $stmt = $pdo->prepare("
                SELECT
                    id,
                    DATE_FORMAT(date, '%d %M') AS formatted_date,
                    date,
                    name_{$lang}  AS name
                FROM schedule_days
                ORDER BY date ASC
            ");
            $stmt->execute();
            $days = $stmt->fetchAll();

            echo json_encode([
                'success' => true,
                'data'    => $days,
            ]);
            break;

        // ── Schedule items for one day ────────────────────────
        case 'schedule':
            if ($day_id <= 0) {
                http_response_code(400);
                echo json_encode(['success' => false, 'message' => 'Invalid day_id.']);
                exit;
            }

            $stmt = $pdo->prepare("
                SELECT
                    s.id,
                    s.day_id,
                    TIME_FORMAT(s.time, '%H:%i') AS time,
                    s.type,
                    s.location,
                    s.speaker_name,
                    s.speaker_avatar,
                    s.title_{$lang}       AS title,
                    s.description_{$lang} AS description
                FROM schedule s
                WHERE s.day_id = :day_id
                ORDER BY s.time ASC
            ");
            $stmt->execute([':day_id' => $day_id]);
            $items = $stmt->fetchAll();

            echo json_encode([
                'success' => true,
                'data'    => $items,
            ]);
            break;

        default:
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Unknown action.']);
            break;
    }

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Query failed.']);
}