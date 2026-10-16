<?php
/**
 * ══════════════════════════════════════════════════════
 *  ALGERIA JOB SUMMIT · api/search_chunks.php
 *  Debug / Admin tool to test chunk retrieval
 *  Access: api/search_chunks.php?q=YOUR+QUERY&password=AJS2025admin!
 * ══════════════════════════════════════════════════════
 */
declare(strict_types=1);
error_reporting(E_ALL);

define('SEARCH_PASSWORD', 'AJS2025admin!');

$pw = $_GET['password'] ?? '';
if ($pw !== SEARCH_PASSWORD) {
    http_response_code(401);
    die('<h2>401 – Unauthorized. Append &password=YOURPASSWORD to the URL.</h2>');
}

$query = trim($_GET['q'] ?? '');
$topK  = (int)($_GET['k'] ?? 5);

header('Content-Type: text/html; charset=utf-8');

$knowledgePath = dirname(__DIR__) . '/data/knowledge.json';
$chunks        = [];
if (file_exists($knowledgePath)) {
    $chunks = json_decode(file_get_contents($knowledgePath), true) ?? [];
}

echo '<!DOCTYPE html><html><head>
<meta charset="utf-8">
<title>Search Debug – Algeria Job Summit</title>
<style>
  body{font-family:monospace;background:#0D1117;color:#E2E8F0;padding:2rem;max-width:900px;margin:0 auto}
  h1{color:#C9A84C;margin-bottom:1rem}
  form{margin-bottom:2rem;display:flex;gap:.75rem}
  input[type=text]{flex:1;background:#161B24;border:1px solid rgba(201,168,76,.3);color:#E2E8F0;padding:.6rem 1rem;border-radius:.5rem;font-size:.9rem}
  button{background:#C9A84C;color:#0A0E1A;border:none;padding:.6rem 1.5rem;border-radius:.5rem;cursor:pointer;font-weight:700}
  .chunk{background:#161B24;border:1px solid rgba(201,168,76,.15);border-radius:.75rem;padding:1.25rem;margin-bottom:1rem}
  .chunk-header{color:#C9A84C;font-weight:700;margin-bottom:.5rem;font-size:.85rem}
  .chunk-score{color:#34D399;font-size:.8rem;float:right}
  .chunk-text{color:#94A3B8;font-size:.82rem;line-height:1.6;white-space:pre-wrap}
  .stats{background:rgba(201,168,76,.08);border:1px solid rgba(201,168,76,.2);border-radius:.5rem;padding:.75rem 1rem;margin-bottom:1.5rem;font-size:.85rem;color:#C9A84C}
  .no-query{color:#8896A9;font-style:italic}
</style>
</head><body>
<h1>🔍 Search Chunks – Algeria Job Summit</h1>
<form method="GET">
  <input type="text" name="q" value="' . htmlspecialchars($query) . '" placeholder="Entrez votre question de test…" required>
  <input type="hidden" name="password" value="' . htmlspecialchars($pw) . '">
  <input type="hidden" name="k" value="' . $topK . '">
  <button type="submit">Rechercher</button>
</form>';

echo '<div class="stats">📊 Base de connaissances: <strong>' . count($chunks) . '</strong> chunks chargés depuis knowledge.json</div>';

if ($query === '') {
    echo '<p class="no-query">Entrez une question pour tester la recherche sémantique.</p>';
} else {
    // Run search
    require_once __DIR__ . '/chat.php';  // get access to searchChunks & tokenize

    $results = searchChunks($query, $chunks, $topK);

    echo '<p style="color:#8896A9;font-size:.85rem;margin-bottom:1.5rem">
        Affichage des <strong style="color:#E2E8F0">' . count($results) . '</strong> meilleurs résultats pour : <em style="color:#C9A84C">' . htmlspecialchars($query) . '</em>
    </p>';

    if (empty($results)) {
        echo '<p style="color:#EF4444">Aucun chunk pertinent trouvé. Essayez d\'autres mots-clés.</p>';
    } else {
        foreach ($results as $i => $chunk) {
            echo '<div class="chunk">';
            echo '<div class="chunk-header">📄 Source: ' . htmlspecialchars($chunk['source'] ?? 'Unknown') . ' <span class="chunk-score">Rang #' . ($i+1) . '</span></div>';
            echo '<div class="chunk-text">' . htmlspecialchars(mb_substr($chunk['text'] ?? '', 0, 500)) . (mb_strlen($chunk['text'] ?? '') > 500 ? '…' : '') . '</div>';
            echo '</div>';
        }
    }
}

echo '</body></html>';
