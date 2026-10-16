<?php

/**
 * ══════════════════════════════════════════════════════
 *  ALGERIA JOB SUMMIT · api/load_knowledge.php
 *  Knowledge Ingestion Script
 *  ─ Reads PDF files from /data/pdfs/
 *  ─ Reads HTML pages listed in config
 *  ─ Chunks text → saves to /data/knowledge.json
 *
 *  Run manually:  php api/load_knowledge.php
 *  Or via browser (protect with password below)
 * ══════════════════════════════════════════════════════
 */

declare(strict_types=1);
error_reporting(E_ALL);
ini_set('display_errors', '1');
set_time_limit(120);


// ── Simple password protection (change this!) ──
define('LOADER_PASSWORD', 'AJS2025admin!');

// ── Directories ──
define('ROOT',       dirname(__DIR__));
define('PDF_DIR',    ROOT . '/data/pdfs');
define('OUTPUT_FILE', ROOT . '/data/knowledge.json');
define('CHUNK_SIZE', 600);   // characters per chunk
define('CHUNK_OVERLAP', 80); // overlap between chunks

// ── Browser access protection ──
if (PHP_SAPI !== 'cli') {
    $pw = $_GET['password'] ?? $_POST['password'] ?? '';
    if ($pw !== LOADER_PASSWORD) {
        http_response_code(401);
        die('<h2>401 – Unauthorized. Append ?password=YOURPASSWORD to the URL.</h2>');
    }
    header('Content-Type: text/plain; charset=utf-8');
}

$chunks = [];
$log    = [];

/* ══════════════════════════════════════════════════
   1. BUILT-IN EVENT KNOWLEDGE (always included)
══════════════════════════════════════════════════ */
log_msg("📚 Loading built-in event knowledge…");

$builtIn = getBuiltInKnowledge();
foreach ($builtIn as $item) {
    $chunks = array_merge($chunks, chunkText($item['text'], $item['source']));
}
log_msg("   ✓ " . count($builtIn) . " built-in topics loaded");


/* ══════════════════════════════════════════════════
   2. PROCESS PDF FILES
══════════════════════════════════════════════════ */
log_msg("\n📄 Scanning PDF directory: " . PDF_DIR);

if (!is_dir(PDF_DIR)) {
    mkdir(PDF_DIR, 0755, true);
    log_msg("   (Created PDF directory – add your PDFs there)");
}

$pdfFiles = glob(PDF_DIR . '/*.pdf');
log_msg("   Found " . count($pdfFiles) . " PDF file(s)");

foreach ($pdfFiles as $pdfPath) {
    $filename = basename($pdfPath);
    log_msg("   Processing: {$filename}");
    $text = extractTextFromPDF($pdfPath);
    if ($text) {
        $newChunks = chunkText($text, $filename);
        $chunks    = array_merge($chunks, $newChunks);
        log_msg("     → " . count($newChunks) . " chunks extracted");
    } else {
        log_msg("     ⚠ Could not extract text from {$filename}");
    }
}


/* ══════════════════════════════════════════════════
   3. PROCESS WEBSITE PAGES (optional)
══════════════════════════════════════════════════ */
$websitePages = [
    // Add your pages here – leave empty if not needed
    // ['url' => 'https://algeriajobsummit.dz/programme', 'source' => 'Programme officiel'],
    // ['url' => 'https://algeriajobsummit.dz/faq',       'source' => 'FAQ'],
];

if (!empty($websitePages)) {
    log_msg("\n🌐 Fetching website pages…");
    foreach ($websitePages as $page) {
        log_msg("   Fetching: " . $page['url']);
        $html = fetchURL($page['url']);
        if ($html) {
            $text      = htmlToText($html);
            $newChunks = chunkText($text, $page['source']);
            $chunks    = array_merge($chunks, $newChunks);
            log_msg("     → " . count($newChunks) . " chunks extracted");
        }
    }
}


/* ══════════════════════════════════════════════════
   4. SAVE KNOWLEDGE JSON
══════════════════════════════════════════════════ */
log_msg("\n💾 Saving knowledge base…");

$json = json_encode($chunks, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
if (file_put_contents(OUTPUT_FILE, $json) !== false) {
    log_msg("   ✓ Saved " . count($chunks) . " total chunks → knowledge.json");
    log_msg("   File size: " . round(filesize(OUTPUT_FILE) / 1024, 1) . " KB");
} else {
    log_msg("   ✗ ERROR: Could not write " . OUTPUT_FILE);
}

log_msg("\n✅ Knowledge base ready. The chatbot can now answer questions!");


/* ════════════════════════════════════════════════════
   BUILT-IN KNOWLEDGE
════════════════════════════════════════════════════ */
function getBuiltInKnowledge(): array
{
    return [
        [
            'source' => 'À propos de l\'événement',
            'text'   => 'Algeria Job Summit est le plus grand événement de l\'emploi en Algérie. 
Il rassemble les meilleures entreprises nationales et internationales, les recruteurs, les coachs professionnels, et les chercheurs d\'emploi. 
L\'événement se tient sur 3 jours et propose des conférences, des ateliers, des tables rondes, et des espaces de recrutement direct. 
C\'est l\'occasion idéale pour booster sa carrière, rencontrer des recruteurs, et découvrir les opportunités du marché du travail algérien.
Algeria Job Summit a pour mission de connecter les talents algériens avec les opportunités professionnelles locales et internationales.',
        ],
        [
            'source' => 'Date, lieu et logistique',
            'text'   => 'Algeria Job Summit 2025 se déroulera du 15 au 17 Octobre 2025.
Lieu : Palais des Expositions (SAFEX), Pins Maritimes, Alger, Algérie.
Horaires : 9h00 à 18h00 chaque jour.
L\'entrée est GRATUITE pour tous les visiteurs.
Le parking est disponible sur place.
Accessible en métro : Station "Aïn Naâdja" puis navette gratuite.
Accessible en bus : Lignes 26, 51, 80 arrêt SAFEX.',
        ],
        [
            'source' => 'Inscription et participation',
            'text'   => 'L\'inscription à Algeria Job Summit est entièrement gratuite pour les visiteurs.
Pour s\'inscrire, rendez-vous sur le site officiel : www.algeriajobsummit.dz
Étapes d\'inscription : 1) Créer un compte sur le site. 2) Remplir votre profil professionnel. 3) Choisir vos sessions préférées. 4) Recevoir votre badge d\'accès par email.
L\'inscription est ouverte jusqu\'au 10 Octobre 2025.
Les entreprises qui souhaitent participer comme exposants doivent contacter : exposants@algeriajobsummit.dz',
        ],
        [
            'source' => 'Programme des conférences – Jour 1',
            'text'   => 'Jour 1 – Mercredi 15 Octobre 2025 :
09h00 – Cérémonie d\'ouverture officielle
10h00 – Conférence plénière : "L\'avenir du marché de l\'emploi en Algérie 2030"
11h30 – Atelier : "Optimiser son CV et sa présence LinkedIn"
14h00 – Table ronde : "Les secteurs qui recrutent en 2025 : IT, Énergie, Finance"
16h00 – Speed dating recrutement (inscription requise)
17h30 – Networking cocktail',
        ],
        [
            'source' => 'Programme des conférences – Jour 2',
            'text'   => 'Jour 2 – Jeudi 16 Octobre 2025 :
09h30 – Conférence : "L\'entrepreneuriat comme levier de l\'emploi"
11h00 – Masterclass : "Comment réussir son entretien d\'embauche"
13h00 – Panel : "Les femmes dans le monde professionnel algérien"
15h00 – Atelier : "Reconversion professionnelle : comment changer de secteur ?"
16h30 – Présentation des programmes de formation professionnelle
18h00 – Remise des trophées Algeria Job Awards',
        ],
        [
            'source' => 'Programme des conférences – Jour 3',
            'text'   => 'Jour 3 – Vendredi 17 Octobre 2025 :
09h00 – Conférence : "Le digital et la transformation des métiers"
10h30 – Atelier : "Construire son réseau professionnel efficacement"
12h00 – Table ronde : "Travailler à l\'étranger : opportunités et défis"
14h00 – Conférence de clôture : "Vision Algérie 2035 : emploi et investissement"
16h00 – Cérémonie de clôture et remise de prix',
        ],
        [
            'source' => 'Speakers et intervenants',
            'text'   => 'Algeria Job Summit 2025 accueille des speakers de renom :
- Dr. Amina Benali – Directrice des Ressources Humaines, Sonatrach. Experte en développement des talents.
- Karim Meziani – CEO de StartupDZ. Pionnier de l\'écosystème startup algérien.
- Leila Hadj Ahmed – Experte emploi au Bureau International du Travail (BIT/OIT).
- Ahmed Tlemceni – Vice-Président Ressources Humaines, Total Algérie.
- Sara Bousseloua – Fondatrice de TechAlgeria. Militante pour la tech au féminin.
- Yacine Kherbache – Directeur Technique (CTO), Djezzy.
Plus de 40 intervenants nationaux et internationaux sont attendus.',
        ],
        [
            'source' => 'Entreprises et recruteurs partenaires',
            'text'   => 'Plus de 150 entreprises participent à Algeria Job Summit 2025 pour recruter directement.
Parmi les secteurs représentés : Pétrole & Gaz, Technologies de l\'Information, Finance & Banque, Industrie, Construction, Santé, Éducation, Télécommunications.
Entreprises présentes : Sonatrach, Djezzy, Mobilis, BNA, CPA, Cevital, Condor, Ooredoo, BADR Bank, Air Algérie, et bien d\'autres.
Les visiteurs peuvent déposer leur CV directement aux stands des recruteurs.
Des entretiens sur place sont organisés pour les profils recherchés.',
        ],
        [
            'source' => 'FAQ – Questions fréquentes',
            'text'   => 'FAQ Algeria Job Summit 2025 :
Q: L\'événement est-il payant ? R: Non, l\'entrée est totalement gratuite.
Q: Faut-il être inscrit au chômage pour participer ? R: Non, tout le monde peut participer – étudiants, actifs, chercheurs d\'emploi, entrepreneurs.
Q: Peut-on déposer son CV sur place ? R: Oui, apportez plusieurs copies de votre CV.
Q: Y a-t-il des offres d\'emploi en ligne ? R: Oui, sur www.algeriajobsummit.dz/offres
Q: L\'événement est-il accessible aux personnes à mobilité réduite ? R: Oui, le Palais des Expositions est entièrement accessible.
Q: Y a-t-il des activités pour les étudiants ? R: Oui, une zone "Campus" est dédiée aux étudiants et jeunes diplômés.',
        ],
        [
            'source' => 'Contact et informations pratiques',
            'text'   => 'Contacts Algeria Job Summit 2025 :
Site officiel : www.algeriajobsummit.dz
Email général : contact@algeriajobsummit.dz
Email exposants : exposants@algeriajobsummit.dz
Email presse : presse@algeriajobsummit.dz
Téléphone : +213 (0) 23 XX XX XX
Réseaux sociaux : Facebook, Instagram, LinkedIn : @AlgeriaJobSummit
Pour toute question urgente, notre équipe est disponible sur WhatsApp : +213 6XX XXX XXX
Adresse du bureau organisateur : 12 Rue Didouche Mourad, Alger Centre, 16000',
        ],
        [
            'source' => 'Ateliers et formations',
            'text'   => 'Algeria Job Summit propose des ateliers pratiques et des formations courtes :
- Atelier CV & LinkedIn : comment créer un profil professionnel attractif (durée : 2h)
- Préparation aux entretiens : techniques pour convaincre les recruteurs (durée : 2h)
- Personal Branding : construire son image professionnelle en ligne (durée : 1h30)
- Excel pour professionnels : fonctions essentielles pour le travail (durée : 3h)
- Communication professionnelle en français et en anglais (durée : 2h)
Les ateliers sont gratuits mais nécessitent une inscription préalable sur le site.
Places limitées à 30 participants par atelier.',
        ],
    ];
}


/* ════════════════════════════════════════════════════
   HELPER FUNCTIONS
════════════════════════════════════════════════════ */

/**
 * Split text into overlapping chunks.
 */
function chunkText(string $text, string $source): array
{
    // Clean the text
    $text = preg_replace('/\s+/', ' ', $text);
    $text = trim($text);

    if (mb_strlen($text) === 0) return [];

    $chunks   = [];
    $length   = mb_strlen($text);
    $position = 0;
    $chunkId  = 0;

    while ($position < $length) {
        $chunk = mb_substr($text, $position, CHUNK_SIZE);

        // Try to break at sentence boundary
        if ($position + CHUNK_SIZE < $length) {
            $lastPeriod = mb_strrpos($chunk, '. ');
            $lastNewline = mb_strrpos($chunk, "\n");
            $breakAt = max($lastPeriod ?: 0, $lastNewline ?: 0);
            if ($breakAt > CHUNK_SIZE * 0.5) {
                $chunk = mb_substr($chunk, 0, $breakAt + 1);
            }
        }

        $chunks[] = [
            'id'     => md5($source . $chunkId),
            'source' => $source,
            'text'   => trim($chunk),
            'len'    => mb_strlen($chunk),
        ];

        $advance  = mb_strlen($chunk) - CHUNK_OVERLAP;
        $position += $advance > 0 ? $advance : CHUNK_SIZE;
        $chunkId++;
    }

    return $chunks;
}

/**
 * Extract text from PDF using multiple PHP strategies.
 * Strategy 1: pdftotext (Linux tool – available on most shared hosts)
 * Strategy 2: Custom pure-PHP binary parser (basic, no lib required)
 */
function extractTextFromPDF(string $pdfPath): string
{
    // Strategy 1: pdftotext (poppler-utils)
    if (which('pdftotext')) {
        $escaped = escapeshellarg($pdfPath);
        $text    = shell_exec("pdftotext {$escaped} -");
        if ($text && mb_strlen(trim($text)) > 50) {
            return cleanText($text);
        }
    }

    // Strategy 2: Pure PHP binary extraction (extracts embedded text streams)
    $text = extractPdfTextPHP($pdfPath);
    if ($text && mb_strlen(trim($text)) > 50) {
        return cleanText($text);
    }

    return '';
}

/**
 * Pure-PHP PDF text extraction (no libraries).
 * Works for non-encrypted, text-based PDFs.
 */
function extractPdfTextPHP(string $pdfPath): string
{
    $content = @file_get_contents($pdfPath);
    if (!$content) return '';

    $text = '';

    // Extract text from BT...ET blocks
    preg_match_all('/BT[\s\S]*?ET/m', $content, $btBlocks);
    foreach ($btBlocks[0] as $block) {
        // Find Tj, TJ, ' operators
        preg_match_all('/\(([^)]*)\)\s*Tj/m', $block, $tjMatches);
        foreach ($tjMatches[1] as $t) {
            $text .= pdfDecodeString($t) . ' ';
        }
        preg_match_all('/\[([^\]]+)\]\s*TJ/m', $block, $tjArrayMatches);
        foreach ($tjArrayMatches[1] as $arr) {
            preg_match_all('/\(([^)]*)\)/', $arr, $parts);
            foreach ($parts[1] as $part) {
                $text .= pdfDecodeString($part) . ' ';
            }
        }
    }

    // Also try extracting from stream data
    preg_match_all('/stream([\s\S]*?)endstream/m', $content, $streams);
    foreach ($streams[1] as $stream) {
        // Attempt zlib decompress
        $decompressed = @gzuncompress(ltrim($stream));
        if ($decompressed) {
            preg_match_all('/\(([^)]{3,200})\)\s*Tj/', $decompressed, $m);
            foreach ($m[1] as $t) {
                $text .= pdfDecodeString($t) . ' ';
            }
        }
    }

    return $text;
}

function pdfDecodeString(string $s): string
{
    $s = str_replace(['\\n', '\\r', '\\t'], ["\n", "\r", "\t"], $s);
    $s = preg_replace_callback('/\\\\([0-7]{1,3})/', function ($m) {
        return chr(octdec($m[1]));
    }, $s);
    $s = preg_replace('/[^\x20-\x7E\xA0-\xFF\n\r\t]/u', '', $s);
    return $s;
}

function cleanText(string $text): string
{
    $text = preg_replace('/[ \t]+/', ' ', $text);
    $text = preg_replace('/\n{3,}/', "\n\n", $text);
    return trim($text);
}

function htmlToText(string $html): string
{
    // Remove scripts and styles
    $html = preg_replace('/<(script|style)[^>]*>.*?<\/\1>/si', '', $html);
    // Remove HTML tags
    $text = strip_tags($html);
    // Decode entities
    $text = html_entity_decode($text, ENT_QUOTES, 'UTF-8');
    return cleanText($text);
}

function fetchURL(string $url): ?string
{
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT        => 15,
        CURLOPT_FOLLOWLOCATION => true,
        CURLOPT_USERAGENT      => 'AlgeriaJobSummit-Bot/1.0',
        CURLOPT_SSL_VERIFYPEER => false,
    ]);
    $response = curl_exec($ch);
    $error    = curl_error($ch);
    curl_close($ch);
    return ($response && !$error) ? $response : null;
}

function which(string $cmd): bool
{
    $output = shell_exec("which " . escapeshellarg($cmd) . " 2>/dev/null");
    return !empty(trim((string)$output));
}

function log_msg(string $msg): void
{
    echo $msg . "\n";
    if (PHP_SAPI !== 'cli') flush();
}
