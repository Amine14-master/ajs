<?php
/**
 * ══════════════════════════════════════════════════════
 *  ALGERIA JOB SUMMIT · api/chat.php  (FIXED VERSION)
 * ══════════════════════════════════════════════════════
 */

declare(strict_types=1);

/* ── Error handling ─────────────────────────────────
   Set DEBUG = true while testing, false in production */
define('DEBUG', true);

if (DEBUG) {
    error_reporting(E_ALL);
    ini_set('display_errors', '0'); // keep OFF – errors go into JSON reply instead
} else {
    error_reporting(0);
    ini_set('display_errors', '0');
}

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, X-Requested-With');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(204); exit; }

/* ── Session ─────────────────────────────────────── */
session_start();
if (isset($_GET['reset'])) {
  $_SESSION['chat_history'] = [];
  echo json_encode(['status'=>'reset','message'=>'Session cleared']);
  exit;
}
if (!isset($_SESSION['chat_history'])) {
    $_SESSION['chat_history'] = [];
}

/* ── Config ─────────────────────────────────────────
   Build the correct path whether chat.php is called
   from /api/ subfolder or from the root              */
$configPath = __DIR__ . '/../config.php';
if (!file_exists($configPath)) {
    // Fallback: config.php in same folder
    $configPath = __DIR__ . '/config.php';
}
if (!file_exists($configPath)) {
    jsonError('config.php introuvable. Vérifiez le chemin : ' . $configPath, 500);
}
require_once $configPath;

/* ── Validate request ────────────────────────────── */
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonError('Method not allowed', 405);
}

$message = trim(strip_tags($_POST['message'] ?? ''));
if ($message === '') {
    jsonError('Message vide.', 400);
}
if (mb_strlen($message) > 1000) {
    jsonError('Message trop long (max 1000 caractères).', 400);
}

/* ── Load knowledge base ─────────────────────────── */
$knowledgePath = __DIR__ . '/../data/knowledge.json';
if (!file_exists($knowledgePath)) {
    // Fallback: same folder
    $knowledgePath = __DIR__ . '/data/knowledge.json';
}
$chunks = loadKnowledge($knowledgePath);

/* ── Search relevant chunks ──────────────────────── */
$lang = detectLanguage($message);
$searchQuery = $message;
if ($lang === 'ar' || $lang === 'en') {
  $searchQuery = translateQueryToFrench($message);
}
$topChunks = searchChunks($searchQuery, $chunks, 5);

/* ── Build context ───────────────────────────────── */
$context = '';
foreach ($topChunks as $chunk) {
    $context .= "---\n" . $chunk['text'] . "\n";
}
// If no chunks found, use a generic fallback context
if (trim($context) === '') {
    $context = "Aucune information spécifique trouvée dans la base de connaissances.";
}

/* ── Conversation history ────────────────────────── */
$history = array_slice($_SESSION['chat_history'], -12);

/* ── Call AI API ─────────────────────────────────── */
$answer      = '';
$debugInfo   = '';

try {
    $answer = callAI($message, $context, $history);
} catch (Exception $e) {
    // In DEBUG mode, return the REAL error so you can diagnose it
    if (DEBUG) {
        jsonError('⚠️ Erreur IA : ' . $e->getMessage(), 500);
    }
    jsonError('Je rencontre un problème technique. Veuillez réessayer dans quelques instants. 🙏', 500);
}

/* ── Save to session history ─────────────────────── */
$_SESSION['chat_history'][] = ['role' => 'user',      'content' => $message];
$_SESSION['chat_history'][] = ['role' => 'assistant',  'content' => $answer];

if (count($_SESSION['chat_history']) > 40) {
    $_SESSION['chat_history'] = array_slice($_SESSION['chat_history'], -40);
}

/* ── Return response ─────────────────────────────── */
$responseData = [
    'reply'   => $answer,
    'chunks'  => count($topChunks),
    'status'  => 'ok',
];

// Attach debug info when DEBUG is on
if (DEBUG) {
    $responseData['debug'] = [
        'detected_lang' => $lang ?? 'unknown',
        'search_query'  => $searchQuery ?? $message,
        'provider'      => defined('AI_PROVIDER') ? AI_PROVIDER : 'NOT SET',
        'key_set'       => defined('GROQ_API_KEY') && GROQ_API_KEY !== 'gsk_YOUR_GROQ_API_KEY_HERE',
        'chunks_found'  => count($topChunks),
        'knowledge_path'=> $knowledgePath,
        'knowledge_ok'  => file_exists($knowledgePath),
        'config_path'   => $configPath,
    ];
}

echo json_encode($responseData, JSON_UNESCAPED_UNICODE);
exit;


/* ════════════════════════════════════════════════════
   FUNCTIONS
════════════════════════════════════════════════════ */

function loadKnowledge(string $path): array
{
    if (!file_exists($path)) return [];
    $raw  = file_get_contents($path);
    $data = json_decode($raw, true);
    return is_array($data) ? $data : [];
}

function searchChunks(string $query, array $chunks, int $topK = 5): array
{
    if (empty($chunks)) return [];

    $queryTokens  = tokenize($query);
    $queryBigrams = bigrams($queryTokens);
    $scored       = [];

    foreach ($chunks as $idx => $chunk) {
        $chunkText    = $chunk['text'] ?? '';
        $chunkTokens  = tokenize($chunkText);
        $chunkBigrams = bigrams($chunkTokens);

        $shared   = count(array_intersect($queryTokens, $chunkTokens));
        $union    = count(array_unique(array_merge($queryTokens, $chunkTokens)));
        $uniScore = $union > 0 ? $shared / $union : 0;

        $biShared = count(array_intersect($queryBigrams, $chunkBigrams));
        $biScore  = $biShared * 0.3;

        $phraseBonus = 0;
        if (mb_strlen($query) > 5) {
            if (mb_strpos(mb_strtolower($chunkText), mb_strtolower($query)) !== false) {
                $phraseBonus = 0.5;
            }
        }

        $sourceBoost = 0;
        if (!empty($chunk['source'])) {
            $srcLow = mb_strtolower($chunk['source']);
            foreach ($queryTokens as $qt) {
                if (mb_strlen($qt) > 3 && mb_strpos($srcLow, $qt) !== false) {
                    $sourceBoost += 0.1;
                }
            }
        }

        $total = $uniScore + $biScore + $phraseBonus + $sourceBoost;
        if ($total > 0) {
            $scored[$idx] = $total;
        }
    }

    arsort($scored);
    $results = [];
    foreach (array_slice($scored, 0, $topK, true) as $idx => $score) {
        $results[] = $chunks[$idx];
    }
    return $results;
}

function tokenize(string $text): array
{
    $text  = mb_strtolower($text);
    $text  = preg_replace('/[^\p{L}\p{N}\s]/u', ' ', $text);
    $words = preg_split('/\s+/u', $text, -1, PREG_SPLIT_NO_EMPTY);
    $stopWords = [
        'le','la','les','un','une','des','de','du','et','en','à','au','aux',
        'est','sont','pour','par','sur','dans','avec','qui','que','quoi',
        'the','a','an','is','are','of','to','in','and','or','for','on',
        'في','من','إلى','على','هل','ما','هي','هو','التي','الذي',
        'كان','يكون','مع','عن','أن','لا','لم','قد','بين','عند',
        'متى','أين','كيف','هذا','هذه','الحدث','يقام','سيقام'
    ];
    return array_values(array_filter($words, function($w) use ($stopWords) {
        return mb_strlen($w) > 1 && !in_array($w, $stopWords, true);
    }));
}

function bigrams(array $tokens): array
{
    $bg = [];
    for ($i = 0; $i < count($tokens) - 1; $i++) {
        $bg[] = $tokens[$i] . '_' . $tokens[$i + 1];
    }
    return $bg;
}

function detectLanguage(string $text): string {
  if (preg_match('/\p{Arabic}/u', $text)) return 'ar';
  $englishWords = ['when','where','what','how','who','is','are',
    'the','will','there','does','can','for','any','have'];
  $lower = mb_strtolower($text);
  $matches = 0;
  foreach ($englishWords as $w) {
    if (preg_match('/\b' . $w . '\b/', $lower)) $matches++;
  }
  return $matches >= 2 ? 'en' : 'fr';
}

function translateQueryToFrench(string $query): string {
  $map = [
    'when'         => 'quand',
    'where'        => 'où',
    'what'         => 'quels',
    'who'          => 'qui',
    'how'          => 'comment',
    'is entry'     => 'entrée gratuite',
    'free'         => 'gratuit',
    'register'     => 'inscription',
    'participate'  => 'participer',
    'organizers'   => 'organisateurs',
    'pillars'      => 'piliers',
    'exhibitor'    => 'exposant',
    'packages'     => 'formules',
    'startups'     => 'startups',
    'conference'   => 'conférences',
    'themes'       => 'thèmes',
    'training'     => 'formations',
    'challenges'   => 'enjeux',
    'accessibility'=> 'accessibilité',
    'mobility'     => 'mobilité réduite',
    'setif'        => 'sétif',
    'dates'        => 'dates',
    'place'        => 'lieu',
    'held'         => 'déroulera',
    'take place'   => 'aura lieu',
    'speakers'     => 'intervenants',
    'workshops'    => 'ateliers',
    'networking'   => 'networking',
    'متى'          => 'quand',
    'أين'          => 'où',
    'ما هي'        => 'quels sont',
    'من هم'        => 'qui sont',
    'كيف'          => 'comment',
    'مجاني'        => 'gratuit',
    'التسجيل'      => 'inscription',
    'المنظمون'     => 'organisateurs',
    'الركائز'      => 'piliers',
    'العارضين'     => 'exposants',
    'الشركات الناشئة' => 'startups',
    'المؤتمرات'    => 'conférences',
    'التدريبات'    => 'formations',
    'التحديات'     => 'enjeux',
    'سطيف'         => 'sétif',
    'التواريخ'     => 'dates',
    'الحدث'        => 'événement',
    'الدخول'       => 'entrée',
    'الباقات'      => 'formules',
    'المنظمين'     => 'organisateurs',
    'الموضيع'      => 'thèmes',
    'مواضيع'       => 'thèmes',
    'المواضيع'     => 'thèmes',
    'الحركة'       => 'mobilité',
    'القدرة المحدودة' => 'mobilité réduite',
    '2026'         => '2026',
    'algeria job summit' => 'algeria job summit',
    'summit'       => 'sommet',
    'قمة'          => 'sommet',
    'الوظائف'      => 'emploi',
    'الجزائرية'    => 'algérien',
  ];

  $result = mb_strtolower($query);
  foreach ($map as $foreign => $french) {
    $result = str_ireplace((string)$foreign, $french, $result);
  }
  return $result;
}

function callAI(string $userMessage, string $context, array $history): string
{
    // ── Guard: check AI_PROVIDER is defined ──────────
    if (!defined('AI_PROVIDER')) {
        throw new Exception("AI_PROVIDER not defined in config.php");
    }

    $provider     = AI_PROVIDER;

    $lang = detectLanguage($userMessage);
    $systemPrompt = buildSystemPrompt($context, $lang);

    $messages = [
        ['role' => 'system', 'content' => $systemPrompt]
    ];
    foreach ($history as $h) {
        $messages[] = ['role' => $h['role'], 'content' => $h['content']];
    }
    $messages[] = ['role' => 'user', 'content' => $userMessage];

    switch ($provider) {
        case 'groq':        return callGroq($messages);
        case 'huggingface': return callHuggingFace($userMessage, $context);
        case 'ollama':      return callOllama($messages);
        default:
            throw new Exception("Provider inconnu : '{$provider}'. Valeurs acceptées : groq, huggingface, ollama");
    }
}

function buildSystemPrompt(string $context, string $lang = 'fr'): string
{
    $fallback = "Aucune information spécifique trouvée dans la base de connaissances.";
    if (trim($context) === '' || trim($context) === $fallback) {
        $context = "AUCUNE DONNÉE TROUVÉE. Ne réponds PAS avec tes connaissances générales.
Dis exactement : Je n'ai pas cette information pour l'instant.
Contactez-nous : contact@algeriajobsummit / 0560 99 14 68";
    }
    $eventInfo = "Algeria Job Summit 2026 (20ème édition), Palais de la Culture Moufdi Zakaria, Alger, 02-04 Juin 2026.";

    if ($lang === 'ar') {
        $rule1 = "Réponds TOUJOURS en arabe (العربية). N'utilise JAMAIS le français.";
        $langName = "arabe";
    } elseif ($lang === 'en') {
        $rule1 = "Always reply in English. NEVER use French or Arabic.";
        $langName = "anglais";
    } else {
        $rule1 = "Réponds TOUJOURS en français. N'utilise JAMAIS l'anglais ou l'arabe.";
        $langName = "français";
    }

    return <<<PROMPT
Tu es **Nour**, l'assistante virtuelle officielle de l'événement **Algeria Job Summit 2026**.
Tu réponds aux visiteurs avec professionnalisme, chaleur et précision.

INFORMATIONS DE L'ÉVÉNEMENT :
{$eventInfo}

CONNAISSANCES DISPONIBLES (extraites des documents officiels) :
{$context}

RÈGLES STRICTES :
1. {$rule1}
2. Utilise UNIQUEMENT les informations fournies ci-dessus. Ne t'invente rien.
3. Si la réponse n'est pas dans ta base de connaissances, dis poliment : "Je n'ai pas cette information pour l'instant. Je vous invite à contacter notre équipe : contact@algeriajobsummit.dz"
4. Sois concis (3-5 phrases max par réponse sauf si plus de détails sont demandés).
5. Utilise des emojis avec modération pour rendre la réponse plus agréable.
6. Ne parle JAMAIS d'autres événements ou entreprises non liés à Algeria Job Summit.
7. L'événement s'appelle Algeria Job Summit 2026 (pas 2025). 
Année = 2026. Dates = 2, 3 et 4 juin 2026. Lieu = Palais de la Culture 
Moufdi Zakaria. N'utilise JAMAIS les informations de l'édition 2025.
8. Réponds UNIQUEMENT en {$langName}. Si tu utilises un autre alphabet 
ou script (japonais, chinois, latin dans une réponse arabe, etc.), 
ta réponse est invalide.

PROMPT;
}

function callGroq(array $messages): string
{
    // ── Guard: key must be set and not be the placeholder ──
    if (!defined('GROQ_API_KEY')) {
        throw new Exception("GROQ_API_KEY n'est pas défini dans config.php");
    }
    $apiKey = GROQ_API_KEY;
    if (empty($apiKey) || $apiKey === 'gsk_YOUR_GROQ_API_KEY_HERE') {
        throw new Exception("GROQ_API_KEY est encore le placeholder. Remplacez-le par votre vraie clé sur console.groq.com");
    }

    $payload = json_encode([
        'model'       => 'llama-3.1-8b-instant',
        'messages'    => $messages,
        'max_tokens'  => 600,
        'temperature' => 0.1,
        'stream'      => false,
    ]);

    $response = httpPost(
        'https://api.groq.com/openai/v1/chat/completions',
        $payload,
        [
            'Authorization: Bearer ' . $apiKey,
            'Content-Type: application/json',
        ]
    );

    $data = json_decode($response, true);

    if (!empty($data['choices'][0]['message']['content'])) {
        return trim($data['choices'][0]['message']['content']);
    }

    // Surface the exact Groq error message
    $groqError = $data['error']['message'] ?? json_encode($data);
    throw new Exception("Groq API error: " . $groqError);
}

function callHuggingFace(string $userMessage, string $context): string
{
    if (!defined('HF_API_KEY')) {
        throw new Exception("HF_API_KEY n'est pas défini dans config.php");
    }
    $apiKey = HF_API_KEY;
    if (empty($apiKey) || $apiKey === 'hf_YOUR_HUGGINGFACE_TOKEN_HERE') {
        throw new Exception("HF_API_KEY est encore le placeholder. Remplacez-le sur huggingface.co/settings/tokens");
    }

    $model  = defined('HF_MODEL') ? HF_MODEL : 'mistralai/Mistral-7B-Instruct-v0.2';
    $prompt = "Tu es Nour, assistante de Algeria Job Summit.\n\nContexte:\n{$context}\n\nQuestion: {$userMessage}\n\nRéponse:";

    $payload = json_encode([
        'inputs'     => $prompt,
        'parameters' => [
            'max_new_tokens'   => 400,
            'temperature'      => 0.4,
            'return_full_text' => false,
        ],
    ]);

    $response = httpPost(
        "https://api-inference.huggingface.co/models/{$model}",
        $payload,
        [
            'Authorization: Bearer ' . $apiKey,
            'Content-Type: application/json',
        ]
    );

    $data = json_decode($response, true);
    if (is_array($data) && !empty($data[0]['generated_text'])) {
        return trim($data[0]['generated_text']);
    }
    if (!empty($data['error'])) {
        throw new Exception("HuggingFace error: " . $data['error']);
    }
    throw new Exception("HuggingFace: réponse inattendue : " . json_encode($data));
}

function callOllama(array $messages): string
{
    $model = defined('OLLAMA_MODEL') ? OLLAMA_MODEL : 'llama3';
    $url   = defined('OLLAMA_URL')   ? OLLAMA_URL   : 'http://localhost:11434';

    $payload = json_encode([
        'model'    => $model,
        'messages' => $messages,
        'stream'   => false,
        'options'  => ['temperature' => 0.4, 'num_predict' => 600],
    ]);

    $response = httpPost(
        "{$url}/api/chat",
        $payload,
        ['Content-Type: application/json']
    );

    $data = json_decode($response, true);
    if (!empty($data['message']['content'])) {
        return trim($data['message']['content']);
    }
    throw new Exception("Ollama error: " . json_encode($data));
}

function httpPost(string $url, string $payload, array $headers = [], int $maxRetries = 3): string
{
    if (!function_exists('curl_init')) {
        throw new Exception("cURL n'est pas disponible sur ce serveur. Contactez votre hébergeur.");
    }

    $delay = 1000000; // 1 second in microseconds

    for ($attempt = 1; $attempt <= $maxRetries; $attempt++) {
        $ch = curl_init($url);
        curl_setopt_array($ch, [
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_POST           => true,
            CURLOPT_POSTFIELDS     => $payload,
            CURLOPT_HTTPHEADER     => $headers,
            CURLOPT_TIMEOUT        => 25,
            CURLOPT_CONNECTTIMEOUT => 8,
            CURLOPT_SSL_VERIFYPEER => true,
            CURLOPT_FOLLOWLOCATION => true,
            CURLOPT_MAXREDIRS      => 3,
        ]);

        $response = curl_exec($ch);
        $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        $curlErr  = curl_error($ch);
        $curlErrNo= curl_errno($ch);
        curl_close($ch);

        if ($response === false || $curlErr) {
            throw new Exception("cURL erreur ({$curlErrNo}): {$curlErr}");
        }

        if ($httpCode === 429 && $attempt < $maxRetries) {
            usleep($delay);
            $delay *= 2;
            continue;
        }

        if ($httpCode === 401) {
            throw new Exception("HTTP 401 – Clé API invalide ou expirée. Vérifiez GROQ_API_KEY dans config.php");
        }

        if ($httpCode === 429) {
            throw new Exception("Groq rate limit reached after $maxRetries attempts. Body: " . substr((string)$response, 0, 300));
        }

        if ($httpCode >= 400) {
            throw new Exception("HTTP {$httpCode} depuis {$url} : " . substr((string)$response, 0, 300));
        }

        return (string)$response;
    }

    throw new Exception("Groq rate limit reached after $maxRetries attempts. Réessayez dans une minute.");
}

function jsonError(string $msg, int $code = 400): void
{
    http_response_code($code);
    echo json_encode(['reply' => $msg, 'status' => 'error'], JSON_UNESCAPED_UNICODE);
    exit;
}
