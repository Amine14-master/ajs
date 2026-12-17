<?php
/**
 * Script d'envoi d'email pour Algeria Job Summit (AJS)
 * - Tous types (visiteur, exposant, sponsor, intervenant) -> notification envoyée
 *   à dcm.z.marketing@gmail.com ET colloqueculturcom@gmail.com (+ chafaaamine9@gmail.com)
 * - Envoi automatique de confirmation + badge (visiteur/exposant/sponsor) ou confirmation de candidature (intervenant)
 *   au participant, sur l'adresse email qu'il a saisie
 */

// Strict Security Headers
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: DENY');
header('X-XSS-Protection: 1; mode=block');
header('Referrer-Policy: strict-origin-when-cross-origin');

// Controlled origin & CORS handling for o2switch
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if (!empty($origin)) {
    header("Access-Control-Allow-Origin: $origin");
    header("Access-Control-Allow-Credentials: true");
} else {
    header("Access-Control-Allow-Origin: *");
}

header("Access-Control-Allow-Methods: POST, OPTIONS, GET");
header("Access-Control-Allow-Headers: Content-Type, X-Requested-With, Authorization, Origin, Accept");
header("Content-Type: application/json; charset=UTF-8");

// Gérer la méthode HTTP
$method = $_SERVER['REQUEST_METHOD'] ?? (php_sapi_name() === 'cli' ? 'POST' : 'GET');
if ($method === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($method !== 'POST') {
    http_response_code(405);
    echo json_encode(["success" => false, "message" => "Méthode non autorisée"]);
    exit;
}

// Récupérer et décoder les données brutes
$json = file_get_contents('php://input');
if (empty($json) && php_sapi_name() === 'cli') {
    if (!empty($argv[1]) && file_exists($argv[1])) {
        $json = file_get_contents($argv[1]);
    } else {
        $json = @stream_get_contents(defined('STDIN') ? STDIN : fopen('php://stdin', 'r'));
    }
}
$data = json_decode($json, true);

if (!$data) {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => "Données invalides ou manquantes"]);
    exit;
}

// Anti-Spam Bot Protection (Honeypot)
if (!empty($data['website_url']) || !empty($data['honeypot']) || !empty($data['user_website'])) {
    echo json_encode(["success" => true, "message" => "Inscription traitée avec succès"]);
    exit;
}

// Extraction et assainissement des champs
$type = strtolower(trim($data['type'] ?? 'visitor'));
$isVisitor = in_array($type, ['visitor', 'visiteur']);
$isSponsor = ($type === 'sponsor');
$isSpeaker = in_array($type, ['speaker', 'speakers', 'intervenant', 'intervenants']);
$isExposant = in_array($type, ['exhibitor', 'exposant', 'exhibiteur']);

// Tous les types d'inscription (visiteur, exposant, sponsor, intervenant)
// notifient systématiquement les DEUX adresses administrateurs :
// - dcm.z.marketing@gmail.com
// - colloqueculturcom@gmail.com
// + chafaaamine9@gmail.com (supervision)
// + masterr9111@gmail.com (contrôle réception)
// Le participant reçoit en plus sa propre confirmation sur l'email saisi.
if ($isVisitor) {
    $typeLabel = 'Visiteur';
} elseif ($isSponsor) {
    $typeLabel = 'Sponsor';
} elseif ($isSpeaker) {
    $typeLabel = 'Intervenant';
} else {
    $typeLabel = 'Exposant';
}

$primaryAdmin = 'dcm.z.marketing@gmail.com';
$adminRecipients = array_values(array_unique([
    'dcm.z.marketing@gmail.com',
    'colloqueculturcom@gmail.com',
    'chafaaamine9@gmail.com',
    'masterr9111@gmail.com'
]));

// Accepter également des administrateurs supplémentaires passés en paramètre (admin_recipients / extra_admin_emails)
foreach (['admin_recipients', 'extra_admin_emails'] as $paramKey) {
    if (!empty($data[$paramKey]) && is_array($data[$paramKey])) {
        foreach ($data[$paramKey] as $extra) {
            $cleanExtra = filter_var(trim($extra), FILTER_VALIDATE_EMAIL);
            if ($cleanExtra) {
                $adminRecipients[] = $cleanExtra;
            }
        }
    }
}
$adminRecipients = array_values(array_unique($adminRecipients));

// Strict email validation preventing header injection
$rawEmail = trim($data['email'] ?? '');
$rawEmail = preg_replace('/[\r\n\t]/', '', $rawEmail);
$userEmail = filter_var($rawEmail, FILTER_VALIDATE_EMAIL) ? $rawEmail : '';

$id = htmlspecialchars(trim($data['id'] ?? 'AJS-' . strtoupper(substr(uniqid(), -6))), ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$nom = htmlspecialchars(trim($data['nom'] ?? ''), ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$prenom = htmlspecialchars(trim($data['prenom'] ?? ''), ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$name = trim($prenom . ' ' . $nom);
if (empty($name) && !empty($data['name'])) {
    $name = htmlspecialchars(trim($data['name']), ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}
if (empty($name)) {
    $name = 'Participant';
}

$phone = htmlspecialchars(trim($data['phone'] ?? ''), ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$phone2 = htmlspecialchars(trim($data['telephone_2'] ?? ''), ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$fix = htmlspecialchars(trim($data['fix'] ?? ''), ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$fax = htmlspecialchars(trim($data['fax'] ?? ''), ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$wilaya = htmlspecialchars(trim($data['wilaya'] ?? ''), ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$fonction = htmlspecialchars(trim($data['fonction'] ?? ''), ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$company = htmlspecialchars(trim($data['company'] ?? $data['denomination'] ?? $data['organisation'] ?? ''), ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$pack = htmlspecialchars(trim($data['pack'] ?? ''), ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$address = htmlspecialchars(trim($data['adress_exposant'] ?? ''), ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$sector = htmlspecialchars(trim($data['secteur_activite'] ?? ''), ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$userMessage = htmlspecialchars(trim($data['message'] ?? ''), ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$logo = htmlspecialchars(trim($data['logo'] ?? ''), ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$source = htmlspecialchars(trim($data['source'] ?? 'Site Web'), ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$dateInscription = date('d/m/Y à H:i:s');

// Champs spécifiques aux Intervenants / Speakers
$organisation = htmlspecialchars(trim($data['organisation'] ?? $company), ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$poste = htmlspecialchars(trim($data['poste'] ?? $fonction), ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$format = htmlspecialchars(trim($data['format'] ?? ''), ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$thematique = htmlspecialchars(trim($data['thematique'] ?? ''), ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$titre = htmlspecialchars(trim($data['titre'] ?? ''), ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$description = htmlspecialchars(trim($data['description'] ?? ''), ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$biographie = htmlspecialchars(trim($data['biographie'] ?? ''), ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$linkedin = htmlspecialchars(trim($data['linkedin'] ?? ''), ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');

// Traitement sécurisé de l'image du badge (Base64 avec validation de type et de taille)
$fileData = null;
$cleanName = preg_replace('/[^a-zA-Z0-9_-]/', '_', $nom . "_" . $prenom);
$filename = "Badge_AJS_" . substr($cleanName, 0, 40) . ".png";
if (!empty($data['image_base64']) && is_string($data['image_base64'])) {
    $rawBase64 = $data['image_base64'];
    // Limite stricte à 7MB de chaîne base64 (~5MB binaire)
    if (strlen($rawBase64) <= 7 * 1024 * 1024) {
        if (strpos($rawBase64, ',') !== false) {
            $rawBase64 = explode(',', $rawBase64)[1];
        }
        $decoded = base64_decode($rawBase64, true);
        // Vérification des octets magiques PNG (\x89PNG\r\n\x1a\n)
        if ($decoded !== false && substr($decoded, 0, 8) === "\x89PNG\r\n\x1a\n") {
            $fileData = $decoded;
        }
    }
}

// Tentative de chargement de PHPMailer si disponible
$possible_configs = [
    __DIR__ . '/../../assets/php/mail_config.php',
    __DIR__ . '/../assets/php/mail_config.php',
    __DIR__ . '/assets/php/mail_config.php',
    $_SERVER['DOCUMENT_ROOT'] . '/assets/php/mail_config.php',
    $_SERVER['DOCUMENT_ROOT'] . '/client_final/assets/php/mail_config.php'
];

$config_loaded = false;
foreach ($possible_configs as $p) {
    if (file_exists($p)) {
        require_once $p;
        $config_loaded = true;
        break;
    }
}

$phpmailer_paths = [
    __DIR__ . '/../../vendor/autoload.php',
    __DIR__ . '/../vendor/autoload.php',
    $_SERVER['DOCUMENT_ROOT'] . '/vendor/autoload.php',
    __DIR__ . '/assets/php/PHPMailer-master/src/Exception.php',
    __DIR__ . '/../assets/php/PHPMailer-master/src/Exception.php',
    $_SERVER['DOCUMENT_ROOT'] . '/assets/php/PHPMailer-master/src/Exception.php',
    $_SERVER['DOCUMENT_ROOT'] . '/client_final/assets/php/PHPMailer-master/src/Exception.php',
    dirname(__DIR__) . '/client_final/assets/php/PHPMailer-master/src/Exception.php',
    dirname(__DIR__) . '/assets/php/PHPMailer-master/src/Exception.php',
    $_SERVER['DOCUMENT_ROOT'] . '/assets/php/PHPMailer/src/Exception.php',
    dirname(__DIR__) . '/assets/php/PHPMailer/src/Exception.php'
];

$phpmailer_loaded = false;
foreach ($phpmailer_paths as $p) {
    if (file_exists($p)) {
        require_once $p;
        if (strpos($p, 'Exception.php') !== false) {
            require_once dirname($p) . '/PHPMailer.php';
            require_once dirname($p) . '/SMTP.php';
        }
        $phpmailer_loaded = true;
        break;
    }
}

/**
 * Client SMTP natif par sockets SSL directes (sans dépendance externe)
 */
/**
 * Encode un sujet en encoded-words RFC 2047 en repliant les lignes.
 * Aucune ligne d'en-tete ne doit depasser 998 octets.
 */
function ajs_encode_subject_header($subject, $chunkSize = 45) {
    $encoded = [];
    foreach (str_split(base64_encode($subject), $chunkSize) as $part) {
        $encoded[] = '=?UTF-8?B?' . $part . '?=';
    }
    return implode("\r\n ", $encoded);
}

/**
 * Filet de securite: replie toute ligne depassant $limit octets.
 * Exim rejette les messages contenant des lignes > 2048 octets
 * ("message has lines too long for transport").
 * RFC 5322 impose 998 octets max par ligne.
 */
function ajs_wrap_long_lines($text, $limit = 998) {
    $lines = preg_split('/\r\n|\n|\r/', $text);
    $out = [];
    foreach ($lines as $line) {
        while (strlen($line) > $limit) {
            $out[] = substr($line, 0, $limit);
            $line = substr($line, $limit);
        }
        $out[] = $line;
    }
    return implode("\r\n", $out);
}

/**
 * Enveloppe le contenu HTML pour qu'aucune ligne ne depasse $limit octets.
 * Tente de couper sur un espace ou '>' si possible pour ne pas casser les balises.
 */
function ajs_wrap_html($html, $limit = 998) {
    $lines = preg_split('/\r\n|\n|\r/', $html);
    $out = [];
    foreach ($lines as $line) {
        while (strlen($line) > $limit) {
            $cut = $limit;
            // Try to cut at the last space or '>' before the limit
            $spacePos = strrpos(substr($line, 0, $limit), ' ');
            $gtPos = strrpos(substr($line, 0, $limit), '>');
            $best = max($spacePos !== false ? $spacePos : 0, $gtPos !== false ? $gtPos : 0);
            if ($best > $limit * 0.6) {
                $cut = $best + 1;
            }
            $out[] = substr($line, 0, $cut);
            $line = substr($line, $cut);
        }
        $out[] = $line;
    }
    return implode("\r\n", $out);
}
function ajs_socket_smtp_send($host, $port, $user, $pass, $fromEmail, $fromName, $toEmail, $subject, $htmlContent, $fileData = null, $filename = 'badge.png', &$errorMsg = '') {
    $timeout = 8;
    $context = stream_context_create([
        'ssl' => [
            'verify_peer' => false,
            'verify_peer_name' => false,
            'allow_self_signed' => true
        ]
    ]);
    
    $prefix = ($port == 465) ? 'ssl://' : '';
    $socket = @stream_socket_client($prefix . $host . ':' . $port, $errno, $errstr, $timeout, STREAM_CLIENT_CONNECT, $context);
    if (!$socket) {
        $errorMsg = "Connexion impossible à $host:$port : $errstr ($errno)";
        return false;
    }
    
    stream_set_timeout($socket, $timeout);
    
    $readResponse = function() use ($socket) {
        $res = '';
        while (!feof($socket)) {
            $line = fgets($socket, 1024);
            if ($line === false) break;
            $res .= $line;
            if (isset($line[3]) && $line[3] === ' ') break;
        }
        return $res;
    };
    
    $sendCommand = function($cmd, $expectedCode) use ($socket, $readResponse, &$errorMsg) {
        fputs($socket, $cmd . "\r\n");
        $res = $readResponse();
        $code = substr($res, 0, 3);
        if ($code != $expectedCode) {
            $errorMsg = "Erreur SMTP ($cmd): " . trim($res);
            return false;
        }
        return true;
    };
    
    $greeting = $readResponse();
    if (substr($greeting, 0, 3) != '220') {
        $errorMsg = "Salutation SMTP invalide: " . trim($greeting);
        fclose($socket);
        return false;
    }
    
    if (!$sendCommand("EHLO algeriajobsummit.com", '250')) {
        fclose($socket);
        return false;
    }
    
    if (!$sendCommand("AUTH LOGIN", '334')) {
        fclose($socket);
        return false;
    }
    
    if (!$sendCommand(base64_encode($user), '334')) {
        fclose($socket);
        return false;
    }
    
    if (!$sendCommand(base64_encode($pass), '235')) {
        fclose($socket);
        return false;
    }
    
    if (!$sendCommand("MAIL FROM:<$fromEmail>", '250')) {
        fclose($socket);
        return false;
    }
    
    // Vérification du destinataire (détection du rejet 550 suspended)
    fputs($socket, "RCPT TO:<$toEmail>\r\n");
    $rcptRes = $readResponse();
    if (substr($rcptRes, 0, 3) != '250') {
        $errorMsg = trim($rcptRes);
        $sendCommand("QUIT", '221');
        fclose($socket);
        return false;
    }
    
    if (!$sendCommand("DATA", '354')) {
        fclose($socket);
        return false;
    }
    
    $encodedSubject = ajs_encode_subject_header($subject);
    $headers = "From: $fromName <$fromEmail>\r\n";
    $headers .= "To: <$toEmail>\r\n";
    $headers .= "Subject: $encodedSubject\r\n";
    $headers .= "MIME-Version: 1.0\r\n";
    $headers .= "Date: " . date('r') . "\r\n";
    
    if ($fileData) {
        $boundary = md5(uniqid((string)time(), true));
        $headers .= "Content-Type: multipart/mixed; boundary=\"$boundary\"\r\n\r\n";
        
        $body = "--$boundary\r\n";
        $body .= "Content-Type: text/html; charset=UTF-8\r\n";
        $body .= "Content-Transfer-Encoding: base64\r\n\r\n";
        $body .= chunk_split(base64_encode($htmlContent), 76, "\r\n") . "\r\n";
        
        $body .= "--$boundary\r\n";
        $body .= "Content-Type: image/png; name=\"$filename\"\r\n";
        $body .= "Content-Transfer-Encoding: base64\r\n";
        $body .= "Content-Disposition: attachment; filename=\"$filename\"\r\n\r\n";
        $body .= chunk_split(base64_encode($fileData), 76, "\r\n") . "\r\n";
        $body .= "--$boundary--\r\n";
    } else {
        $headers .= "Content-Type: text/html; charset=UTF-8\r\n";
        $headers .= "Content-Transfer-Encoding: base64\r\n\r\n";
        $body = chunk_split(base64_encode($htmlContent), 76, "\r\n") . "\r\n";
    }
    
    $fullMessage = ajs_wrap_long_lines($headers . $body);
    fputs($socket, $fullMessage . "\r\n.\r\n");
    $dataRes = $readResponse();
    if (substr($dataRes, 0, 3) != '250') {
        $errorMsg = "Envoi DATA échoué: " . trim($dataRes);
        fclose($socket);
        return false;
    }
    
    $sendCommand("QUIT", '221');
    fclose($socket);
    return true;
}

$globalMailSuspended = false;

/**
 * Fonction robuste pour envoyer un email avec SMTP direct ou PHPMailer
 */
function send_ajs_mail($toEmail, $subject, $htmlContent, $fileData = null, $filename = 'badge.png', &$capturedError = '') {
    global $phpmailer_loaded, $config_loaded, $globalMailSuspended;

    $sent = false;
    $errors = [];
    $fromEmail = 'sent@algeriajobsummit.com';
    $fromName = 'Algeria Job Summit';

    // 1. Essayer d'abord le client SMTP natif direct
    $smtpErr = '';
    $sent = ajs_socket_smtp_send(
        'mail.algeriajobsummit.com',
        465,
        'sent@algeriajobsummit.com',
        'r*rFRLc!qu4n%8DF',
        $fromEmail,
        $fromName,
        $toEmail,
        $subject,
        $htmlContent,
        $fileData,
        $filename,
        $smtpErr
    );

    if ($sent) {
        $capturedError = '';
        return true;
    }

    if (!empty($smtpErr)) {
        $errors[] = "Socket SMTP: $smtpErr";
    }

    // 2. Essayer PHPMailer si disponible (avec SMTP puis fallback isMail)
    if (!$sent && $phpmailer_loaded && class_exists('PHPMailer\PHPMailer\PHPMailer')) {
        $mail = null;
        try {
            $mail = new \PHPMailer\PHPMailer\PHPMailer(true);
            $mail->isSMTP();
            $mail->Host       = 'mail.algeriajobsummit.com';
            $mail->SMTPAuth   = true;
            $mail->Username   = 'sent@algeriajobsummit.com';
            $mail->Password   = 'r*rFRLc!qu4n%8DF';
            $mail->SMTPSecure = 'ssl';
            $mail->Port       = 465;
            $mail->CharSet    = 'UTF-8';
            $mail->Timeout    = 8;
            $mail->setFrom($fromEmail, $fromName);
            $mail->addReplyTo($fromEmail, $fromName);
            $mail->addAddress($toEmail);
            $mail->isHTML(true);
            $mail->Subject = $subject;
            $mail->Encoding = 'base64';
            $mail->Body = $htmlContent;
            if ($fileData) {
                $mail->addStringAttachment($fileData, $filename, 'base64', 'image/png');
            }
            if ($mail->send()) {
                $sent = true;
            }
        } catch (\Exception $e) {
            $errors[] = 'PHPMailer SMTP Error: ' . $e->getMessage();
            if ($mail) {
                try {
                    $mail->isMail();
                    if ($mail->send()) {
                        $sent = true;
                    }
                } catch (\Exception $e2) {
                    $errors[] = 'PHPMailer isMail Error: ' . $e2->getMessage();
                }
            }
        }
    }

    // 3. Fallback avec PHP standard mail()
    // Sur o2switch, mail() s'exécute directement via le sendmail local (/usr/sbin/sendmail)
    if (!$sent) {
        $encodedSubject = ajs_encode_subject_header($subject);

        if (!$fileData) {
            $headers = "From: $fromName <$fromEmail>\r\n";
            $headers .= "Reply-To: $fromEmail\r\n";
            $headers .= "MIME-Version: 1.0\r\n";
            $headers .= "Content-Type: text/html; charset=UTF-8\r\n";
            $headers .= "Content-Transfer-Encoding: base64\r\n";
            $headers .= "X-Mailer: PHP/" . phpversion() . "\r\n";

            $encodedBody = chunk_split(base64_encode($htmlContent), 76, "\r\n");
            $sent = (bool)@mail($toEmail, $encodedSubject, $encodedBody, $headers, "-f $fromEmail");
            if (!$sent) {
                $lastErr = error_get_last();
                if ($lastErr && !empty($lastErr['message'])) {
                    $errors[] = 'mail() -f failed: ' . $lastErr['message'];
                }
                $sent = (bool)@mail($toEmail, $encodedSubject, $encodedBody, $headers);
                if (!$sent) {
                    $lastErr2 = error_get_last();
                    $errors[] = 'mail() standard failed: ' . ($lastErr2['message'] ?? 'local MTA rejection');
                }
            }
        } else {
            $boundary = md5(uniqid((string)time(), true));
            $headers = "From: $fromName <$fromEmail>\r\n";
            $headers .= "Reply-To: $fromEmail\r\n";
            $headers .= "MIME-Version: 1.0\r\n";
            $headers .= "Content-Type: multipart/mixed; boundary=\"$boundary\"\r\n";
            $headers .= "X-Mailer: PHP/" . phpversion() . "\r\n";

            $message = "--$boundary\r\n";
            $message .= "Content-Type: text/html; charset=UTF-8\r\n";
            $message .= "Content-Transfer-Encoding: base64\r\n\r\n";
            $message .= chunk_split(base64_encode($htmlContent), 76, "\r\n") . "\r\n";

            $message .= "--$boundary\r\n";
            $message .= "Content-Type: image/png; name=\"$filename\"\r\n";
            $message .= "Content-Transfer-Encoding: base64\r\n";
            $message .= "Content-Disposition: attachment; filename=\"$filename\"\r\n\r\n";
            $message .= chunk_split(base64_encode($fileData), 76, "\r\n") . "\r\n";
            $message .= "--$boundary--\r\n";

            $sent = (bool)@mail($toEmail, $encodedSubject, $message, $headers, "-f $fromEmail");
            if (!$sent) {
                $lastErr = error_get_last();
                if ($lastErr && !empty($lastErr['message'])) {
                    $errors[] = 'mail() with attachment -f failed: ' . $lastErr['message'];
                }
                $sent = (bool)@mail($toEmail, $encodedSubject, $message, $headers);
                if (!$sent) {
                    $lastErr2 = error_get_last();
                    $errors[] = 'mail() with attachment standard failed: ' . ($lastErr2['message'] ?? 'local MTA rejection');
                }
            }
        }
    }

    $capturedError = $sent ? '' : implode('; ', $errors);
    $statusText = $sent ? "SUCCÈS" : "ÉCHEC";
    $logLine = date('[Y-m-d H:i:s]') . " [$statusText] Destinataire: $toEmail | Objet: $subject | " . ($sent ? "Délivré via local MTA" : $capturedError) . "\n";
    @file_put_contents(__DIR__ . '/send_email.log', $logLine, FILE_APPEND);

    return $sent;
}

// -------------------------------------------------------------
// CONSTRUCTION DU CONTENU SELON LE TYPE D'INSCRIPTION
// -------------------------------------------------------------

if ($isSpeaker) {
    // --- INTERVENANT / SPEAKER ---
    $adminSubject = "[Candidature INTERVENANT] " . ($organisation ? "$organisation - " : "") . "$name ($id)";
    $accentColor = '#7c3aed';
    $typeBadgeBg = '#ede9fe';
    $typeBadgeColor = '#6d28d9';

    $rowsHtml = "";
    $rowsHtml .= "<tr><td style='padding: 10px 14px; font-weight: bold; color: #475569; width: 35%; border-bottom: 1px solid #f1f5f9;'>ID Candidature</td><td style='padding: 10px 14px; color: #0f172a; font-family: monospace; font-weight: bold; border-bottom: 1px solid #f1f5f9;'>$id</td></tr>\n";
    $rowsHtml .= "<tr><td style='padding: 10px 14px; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;'>Catégorie</td><td style='padding: 10px 14px; color: #6d28d9; font-weight: bold; border-bottom: 1px solid #f1f5f9;'>Intervenant / Speaker</td></tr>\n";
    $rowsHtml .= "<tr><td style='padding: 10px 14px; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;'>Nom & Prénom</td><td style='padding: 10px 14px; color: #0f172a; font-weight: 700; border-bottom: 1px solid #f1f5f9;'>$nom $prenom</td></tr>\n";
    if (!empty($userEmail)) {
        $rowsHtml .= "<tr><td style='padding: 10px 14px; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;'>Email Professionnel</td><td style='padding: 10px 14px; color: #0284c7; border-bottom: 1px solid #f1f5f9;'><a href='mailto:$userEmail' style='color: #0284c7; text-decoration: none;'>$userEmail</a></td></tr>\n";
    }
    if (!empty($phone)) {
        $rowsHtml .= "<tr><td style='padding: 10px 14px; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;'>Téléphone</td><td style='padding: 10px 14px; color: #0f172a; border-bottom: 1px solid #f1f5f9;'><a href='tel:$phone' style='color: #0f172a; text-decoration: none;'>$phone</a></td></tr>\n";
    }
    if (!empty($organisation)) {
        $rowsHtml .= "<tr><td style='padding: 10px 14px; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;'>Organisation / Entreprise</td><td style='padding: 10px 14px; color: #0f172a; font-weight: 700; border-bottom: 1px solid #f1f5f9;'>$organisation</td></tr>\n";
    }
    if (!empty($poste)) {
        $rowsHtml .= "<tr><td style='padding: 10px 14px; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;'>Poste / Fonction</td><td style='padding: 10px 14px; color: #0f172a; border-bottom: 1px solid #f1f5f9;'>$poste</td></tr>\n";
    }
    if (!empty($format)) {
        $rowsHtml .= "<tr><td style='padding: 10px 14px; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;'>Format Souhaité</td><td style='padding: 10px 14px; border-bottom: 1px solid #f1f5f9;'><span style='background: #ede9fe; color: #6d28d9; padding: 4px 10px; border-radius: 6px; font-size: 13px; font-weight: bold;'>$format</span></td></tr>\n";
    }
    if (!empty($thematique)) {
        $rowsHtml .= "<tr><td style='padding: 10px 14px; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;'>Thématique</td><td style='padding: 10px 14px; border-bottom: 1px solid #f1f5f9;'><span style='background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 6px; font-size: 13px; font-weight: bold;'>$thematique</span></td></tr>\n";
    }
    if (!empty($titre)) {
        $rowsHtml .= "<tr><td style='padding: 10px 14px; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;'>Titre de l'Intervention</td><td style='padding: 10px 14px; color: #0f172a; font-weight: 700; border-bottom: 1px solid #f1f5f9;'>$titre</td></tr>\n";
    }
    if (!empty($description)) {
        $rowsHtml .= "<tr><td style='padding: 10px 14px; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;'>Description</td><td style='padding: 10px 14px; color: #334155; background: #f8fafc; border-bottom: 1px solid #f1f5f9; line-height: 1.5;'>$description</td></tr>\n";
    }
    if (!empty($biographie)) {
        $rowsHtml .= "<tr><td style='padding: 10px 14px; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;'>Courte Biographie</td><td style='padding: 10px 14px; color: #334155; background: #f8fafc; border-bottom: 1px solid #f1f5f9; line-height: 1.5;'>$biographie</td></tr>\n";
    }
    if (!empty($linkedin)) {
        $rowsHtml .= "<tr><td style='padding: 10px 14px; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;'>Profil LinkedIn</td><td style='padding: 10px 14px; border-bottom: 1px solid #f1f5f9;'><a href='$linkedin' target='_blank' style='color: #0284c7; font-weight: bold;'>$linkedin</a></td></tr>\n";
    }
    $rowsHtml .= "<tr><td style='padding: 10px 14px; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;'>Source</td><td style='padding: 10px 14px; color: #64748b; border-bottom: 1px solid #f1f5f9;'>$source</td></tr>\n";
    $rowsHtml .= "<tr><td style='padding: 10px 14px; font-weight: bold; color: #475569;'>Date & Heure</td><td style='padding: 10px 14px; color: #64748b;'>$dateInscription</td></tr>\n";

    $userSubject = "Confirmation de votre candidature Speaker - Algeria Job Summit 2027";
    $userHtmlBody = "
    <!DOCTYPE html>
    <html lang='fr'>
    <head><meta charset='UTF-8'></head>
    <body style='margin: 0; padding: 0; background-color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, Helvetica, Arial, sans-serif;'>
        <div style='max-width: 600px; margin: 30px auto; background: #ffffff; border-radius: 20px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.06); border: 1px solid #e2e8f0;'>
            <div style='background: linear-gradient(135deg, #093b59 0%, #16658a 100%); padding: 35px 20px; text-align: center;'>
                <h1 style='color: #ffffff; margin: 0; font-size: 26px; font-weight: 800; letter-spacing: -0.5px;'>ALGERIA JOB SUMMIT</h1>
                <p style='color: #e2e8f0; font-size: 13px; margin: 8px 0 0; text-transform: uppercase; letter-spacing: 1.5px;'>Appel à Candidatures Speaker 2027</p>
            </div>
            <div style='padding: 35px 25px;'>
                <h2 style='color: #0f172a; margin-top: 0; font-size: 22px; font-weight: 800;'>Bonjour $prenom $nom,</h2>
                <p style='color: #475569; font-size: 15px; line-height: 1.6; margin-bottom: 20px;'>
                    Nous avons bien reçu votre proposition d'intervention pour la 21ᵉ édition de l'<strong>Algeria Job Summit</strong>, prévue du 10 au 12 Janvier 2027 au Centre des Conventions d'Oran (CCO).
                </p>
                <div style='background: #f8fafc; border-left: 4px solid #7c3aed; padding: 16px 20px; border-radius: 0 12px 12px 0; margin-bottom: 25px;'>
                    <p style='margin: 0 0 6px; font-size: 13px; color: #64748b; font-weight: bold; text-transform: uppercase;'>Sujet proposé</p>
                    <p style='margin: 0 0 8px; font-size: 16px; font-weight: 800; color: #0f172a;'>« $titre »</p>
                    <p style='margin: 0; font-size: 13px; color: #475569;'>Format : <strong>$format</strong> &nbsp;|&nbsp; Thématique : <strong>$thematique</strong></p>
                </div>
                <p style='color: #475569; font-size: 14px; line-height: 1.6;'>
                    Notre comité de programmation étudiera votre dossier avec attention et reviendra vers vous sous <strong>15 jours ouvrables</strong> pour vous faire part de sa décision et vous transmettre les modalités logistiques.
                </p>
                <div style='margin-top: 35px; border-top: 1px solid #f1f5f9; padding-top: 25px; text-align: center;'>
                    <p style='color: #94a3b8; font-size: 13px; margin: 0;'>
                        Une question ? Contactez-nous à <a href='mailto:sent@algeriajobsummit.com' style='color: #0284c7;'>sent@algeriajobsummit.com</a><br>
                        <strong>L'équipe Algéria Job Summit</strong>
                    </p>
                </div>
            </div>
        </div>
    </body>
    </html>";

} else {
    // --- VISITEUR / EXPOSANT / SPONSOR ---
    $adminSubject = "[Nouvelle Inscription " . strtoupper($typeLabel) . "] " . ($company ? "$company - " : "") . "$name ($id)";
    $accentColor = $isVisitor ? '#f97316' : ($isSponsor ? '#d97706' : '#059669');
    $typeBadgeBg = $isVisitor ? '#ffedd5' : ($isSponsor ? '#fef3c7' : '#d1fae5');
    $typeBadgeColor = $isVisitor ? '#c2410c' : ($isSponsor ? '#b45309' : '#047857');

    $rowsHtml = "";
    $rowsHtml .= "<tr><td style='padding: 10px 14px; font-weight: bold; color: #475569; width: 35%; border-bottom: 1px solid #f1f5f9;'>ID Inscription</td><td style='padding: 10px 14px; color: #0f172a; font-family: monospace; font-weight: bold; border-bottom: 1px solid #f1f5f9;'>$id</td></tr>\n";
    $rowsHtml .= "<tr><td style='padding: 10px 14px; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;'>Catégorie</td><td style='padding: 10px 14px; color: #0f172a; font-weight: bold; border-bottom: 1px solid #f1f5f9;'>$typeLabel</td></tr>\n";

    if (!empty($company)) {
        $rowsHtml .= "<tr><td style='padding: 10px 14px; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;'>Entreprise / Organisme</td><td style='padding: 10px 14px; color: #0f172a; font-weight: 700; border-bottom: 1px solid #f1f5f9;'>$company</td></tr>\n";
    }
    if (!empty($pack)) {
        $rowsHtml .= "<tr><td style='padding: 10px 14px; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;'>Formule / Pack</td><td style='padding: 10px 14px; color: #0f172a; font-weight: 700; border-bottom: 1px solid #f1f5f9;'><span style='background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 6px; font-size: 13px;'>$pack</span></td></tr>\n";
    }

    $rowsHtml .= "<tr><td style='padding: 10px 14px; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;'>Nom & Prénom</td><td style='padding: 10px 14px; color: #0f172a; border-bottom: 1px solid #f1f5f9;'><strong>$nom</strong> $prenom</td></tr>\n";

    if (!empty($fonction)) {
        $rowsHtml .= "<tr><td style='padding: 10px 14px; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;'>Fonction / Poste</td><td style='padding: 10px 14px; color: #0f172a; border-bottom: 1px solid #f1f5f9;'>$fonction</td></tr>\n";
    }
    if (!empty($userEmail)) {
        $rowsHtml .= "<tr><td style='padding: 10px 14px; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;'>Email</td><td style='padding: 10px 14px; color: #0284c7; border-bottom: 1px solid #f1f5f9;'><a href='mailto:$userEmail' style='color: #0284c7; text-decoration: none;'>$userEmail</a></td></tr>\n";
    }
    if (!empty($phone)) {
        $rowsHtml .= "<tr><td style='padding: 10px 14px; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;'>Téléphone Principal</td><td style='padding: 10px 14px; color: #0f172a; border-bottom: 1px solid #f1f5f9;'><a href='tel:$phone' style='color: #0f172a; text-decoration: none;'>$phone</a></td></tr>\n";
    }
    if (!empty($phone2)) {
        $rowsHtml .= "<tr><td style='padding: 10px 14px; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;'>Téléphone Secondaire</td><td style='padding: 10px 14px; color: #0f172a; border-bottom: 1px solid #f1f5f9;'>$phone2</td></tr>\n";
    }
    if (!empty($fix)) {
        $rowsHtml .= "<tr><td style='padding: 10px 14px; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;'>Ligne Fixe</td><td style='padding: 10px 14px; color: #0f172a; border-bottom: 1px solid #f1f5f9;'>$fix</td></tr>\n";
    }
    if (!empty($fax)) {
        $rowsHtml .= "<tr><td style='padding: 10px 14px; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;'>Fax</td><td style='padding: 10px 14px; color: #0f172a; border-bottom: 1px solid #f1f5f9;'>$fax</td></tr>\n";
    }
    if (!empty($wilaya)) {
        $rowsHtml .= "<tr><td style='padding: 10px 14px; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;'>Wilaya</td><td style='padding: 10px 14px; color: #0f172a; border-bottom: 1px solid #f1f5f9;'>$wilaya</td></tr>\n";
    }
    if (!empty($address)) {
        $rowsHtml .= "<tr><td style='padding: 10px 14px; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;'>Adresse</td><td style='padding: 10px 14px; color: #0f172a; border-bottom: 1px solid #f1f5f9;'>$address</td></tr>\n";
    }
    if (!empty($sector)) {
        $rowsHtml .= "<tr><td style='padding: 10px 14px; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;'>Secteur d'Activité</td><td style='padding: 10px 14px; color: #0f172a; border-bottom: 1px solid #f1f5f9;'>$sector</td></tr>\n";
    }
    if (!empty($logo)) {
        $rowsHtml .= "<tr><td style='padding: 10px 14px; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;'>Logo</td><td style='padding: 10px 14px; color: #0f172a; border-bottom: 1px solid #f1f5f9;'><a href='$logo' target='_blank' style='color: #0284c7;'>Voir le logo hébergé</a></td></tr>\n";
    }
    if (!empty($userMessage)) {
        $rowsHtml .= "<tr><td style='padding: 10px 14px; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;'>Message / Remarque</td><td style='padding: 10px 14px; color: #334155; background: #f8fafc; border-bottom: 1px solid #f1f5f9;'>$userMessage</td></tr>\n";
    }
    $rowsHtml .= "<tr><td style='padding: 10px 14px; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9;'>Source Inscription</td><td style='padding: 10px 14px; color: #64748b; border-bottom: 1px solid #f1f5f9;'>$source</td></tr>\n";
    $rowsHtml .= "<tr><td style='padding: 10px 14px; font-weight: bold; color: #475569;'>Date & Heure</td><td style='padding: 10px 14px; color: #64748b;'>$dateInscription</td></tr>\n";

    $userSubject = "Votre Badge Officiel - Algeria Job Summit 2027";
    $userHtmlBody = "
    <!DOCTYPE html>
    <html lang='fr'>
    <head><meta charset='UTF-8'></head>
    <body style='margin: 0; padding: 0; background-color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, Helvetica, Arial, sans-serif;'>
        <div style='max-width: 600px; margin: 30px auto; background: #ffffff; border-radius: 20px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.06); border: 1px solid #e2e8f0;'>
            <div style='background: linear-gradient(135deg, #093b59 0%, #16658a 100%); padding: 35px 20px; text-align: center;'>
                <h1 style='color: #ffffff; margin: 0; font-size: 26px; font-weight: 800; letter-spacing: -0.5px;'>ALGERIA JOB SUMMIT</h1>
                <p style='color: #e2e8f0; font-size: 13px; margin: 8px 0 0; text-transform: uppercase; letter-spacing: 1.5px;'>Confirmation d'inscription officielle</p>
            </div>
            <div style='padding: 35px 25px; text-align: center;'>
                <h2 style='color: #0f172a; margin-top: 0; font-size: 22px; font-weight: 800;'>Bonjour $name,</h2>
                <p style='color: #475569; font-size: 15px; line-height: 1.6; margin-bottom: 25px;'>
                    Votre inscription en tant que <strong style='color: #0284c7;'>$typeLabel</strong> " . ($company ? "pour <strong>$company</strong>" : "") . " a bien été enregistrée.
                </p>
                <div style='display: inline-block; background: #f1f5f9; padding: 12px 24px; border-radius: 12px; font-family: monospace; font-size: 16px; font-weight: 800; color: #0f172a; margin-bottom: 25px; border: 1px solid #e2e8f0;'>
                    Code d'accès : $id
                </div>
                <p style='color: #475569; font-size: 14px; line-height: 1.6;'>
                    Votre badge d'accès officiel est joint à ce courriel en pièce jointe.<br>
                    Veuillez le conserver sur votre smartphone ou l'imprimer pour le présenter à l'accueil du salon.
                </p>
                <div style='margin-top: 35px; border-top: 1px solid #f1f5f9; padding-top: 25px;'>
                    <p style='color: #94a3b8; font-size: 13px; margin: 0;'>
                        Pour toute information complémentaire, contactez-nous à <a href='mailto:sent@algeriajobsummit.com' style='color: #0284c7;'>sent@algeriajobsummit.com</a><br>
                        <strong>L'équipe Algeria Job Summit</strong>
                    </p>
                </div>
            </div>
        </div>
    </body>
    </html>";
}

// Corps HTML administrateur
$adminHtmlBody = "
<!DOCTYPE html>
<html lang='fr'>
<head><meta charset='UTF-8'></head>
<body style='margin: 0; padding: 0; background-color: #f1f5f9; font-family: -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, Helvetica, Arial, sans-serif;'>
    <div style='max-width: 640px; margin: 30px auto; background: #ffffff; border-radius: 20px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.08); border: 1px solid #e2e8f0;'>
        <div style='background: linear-gradient(135deg, #093b59 0%, #16658a 100%); padding: 30px 24px; text-align: center;'>
            <h1 style='color: #ffffff; margin: 0; font-size: 24px; font-weight: 800; letter-spacing: -0.5px;'>ALGERIA JOB SUMMIT</h1>
            <p style='color: #94a3b8; font-size: 13px; margin: 6px 0 0; text-transform: uppercase; letter-spacing: 1.5px;'>Notification d'inscription</p>
        </div>
        <div style='padding: 30px 24px;'>
            <div style='display: inline-block; background: $typeBadgeBg; color: $typeBadgeColor; font-size: 12px; font-weight: 800; padding: 6px 14px; border-radius: 999px; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 20px;'>
                Nouvelle inscription $typeLabel
            </div>
            <h2 style='color: #0f172a; margin: 0 0 10px; font-size: 20px; font-weight: 700;'>Détails complets du formulaire</h2>
            <p style='color: #64748b; font-size: 14px; margin: 0 0 25px;'>Un nouvel enregistrement vient d'être validé sur la plateforme officielle AJS.</p>
            
            <table style='width: 100%; border-collapse: collapse; font-size: 14px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;'>
                $rowsHtml
            </table>

            " . ($fileData ? "
            <div style='margin-top: 30px; padding: 18px; background: #f8fafc; border-radius: 12px; border: 1px dashed #cbd5e1; text-align: center;'>
                <p style='color: #475569; font-size: 13px; margin: 0;'>
                    Le badge généré est joint à cet email en pièce jointe (PNG haute résolution).
                </p>
            </div>" : "
            <div style='margin-top: 30px; padding: 18px; background: #f8fafc; border-radius: 12px; border: 1px dashed #cbd5e1; text-align: center;'>
                <p style='color: #475569; font-size: 13px; margin: 0;'>
                    Cette candidature a été transmise automatiquement pour évaluation.
                </p>
            </div>") . "
        </div>
        <div style='background: #f8fafc; border-top: 1px solid #e2e8f0; padding: 20px; text-align: center; color: #94a3b8; font-size: 12px;'>
            Algeria Job Summit — Plateforme Officielle<br>
            Email automatique généré le $dateInscription
        </div>
    </div>
</body>
</html>";

// Assainissement strict des objets pour empêcher l'injection d'en-têtes SMTP
$adminSubject = preg_replace('/[\r\n\t]+/', ' ', trim($adminSubject));
$userSubject = preg_replace('/[\r\n\t]+/', ' ', trim($userSubject));

// SÉCURITÉ CRITIQUE: repliement des lignes HTML pour respecter la RFC 5322 (max 998 octets/ligne)
// Exim sur o2switch rejette les messages dont une ligne dépasse 2048 octets
// ("message has lines too long for transport"). $rowsHtml peut dépasser 4000 octets
// car les <tr> sont concaténés sans saut de ligne.
$adminHtmlBody = ajs_wrap_html($adminHtmlBody, 998);
$userHtmlBody = ajs_wrap_html($userHtmlBody, 998);

// Send the participant message first. The visitor badge email is the primary
// delivery for this endpoint; administrator notifications must not hide a
// participant delivery failure.
$userSent = false;
$userErr = '';
if (!empty($userEmail)) {
    $userSent = send_ajs_mail($userEmail, $userSubject, $userHtmlBody, $fileData, $filename, $userErr);
}

// Exécution des envois d'emails à tous les administrateurs
$adminSentResults = [];
$adminErrors = [];
$atLeastOneAdminSent = false;
foreach ($adminRecipients as $recipient) {
    $itemErr = '';
    $sent = send_ajs_mail($recipient, $adminSubject, $adminHtmlBody, $fileData, $filename, $itemErr);
    $adminSentResults[$recipient] = (bool)$sent;
    if (!empty($itemErr)) {
        $adminErrors[$recipient] = $itemErr;
    }
    if ($sent) {
        $atLeastOneAdminSent = true;
    }
}

$hasParticipantEmail = !empty($userEmail);
$overallSuccess = $hasParticipantEmail ? $userSent : $atLeastOneAdminSent;
$adminSuccess = $atLeastOneAdminSent;
$httpStatus = $overallSuccess ? 200 : 502;
http_response_code($httpStatus);

echo json_encode([
    "success" => $overallSuccess,
    "participant_email_required" => $hasParticipantEmail,
    "participant_email_sent" => $userSent,
    "admin_recipients" => $adminRecipients,
    "admin_sent" => $adminSuccess,
    "admin_details" => $adminSentResults,
    "admin_errors" => $adminErrors,
    "user_sent" => $userSent,
    "user_error" => $userErr,
    "type" => $type,
    "diagnostics" => $overallSuccess
        ? ($adminSuccess ? "Participant and administrator emails dispatched successfully" : "Participant email dispatched; administrator delivery is incomplete")
        : "Participant email delivery failed. Check user_error and send_email.log on o2switch."
]);


