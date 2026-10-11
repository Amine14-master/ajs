<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method Not Allowed']);
    exit();
}

$data = json_decode(file_get_contents('php://input'), true);
if (!$data || empty($data['type']) || empty($data['email'])) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid data']);
    exit();
}

$type = $data['type']; // 'visitor', 'exposant', 'sponsor'
$email = $data['email'];
$name = '';
if (!empty($data['name'])) {
    $name = trim($data['name']);
} elseif (!empty($data['prenom']) || !empty($data['nom'])) {
    $name = trim(($data['prenom'] ?? '') . ' ' . ($data['nom'] ?? ''));
}
if (empty($name)) {
    $name = 'Participant';
}

// Find mail_config.php robustly
$possible_config_paths = [
    __DIR__ . '/../../assets/php/mail_config.php',
    __DIR__ . '/../assets/php/mail_config.php',
    __DIR__ . '/assets/php/mail_config.php',
    $_SERVER['DOCUMENT_ROOT'] . '/assets/php/mail_config.php',
    $_SERVER['DOCUMENT_ROOT'] . '/client_final/assets/php/mail_config.php'
];

$config_path = null;
foreach ($possible_config_paths as $p) {
    if (file_exists($p)) {
        $config_path = $p;
        break;
    }
}

if (!$config_path) {
    http_response_code(500);
    echo json_encode(['error' => 'Configuration missing. Could not find mail_config.php']);
    exit();
}

require_once $config_path;

// Find PHPMailer robustly
$phpmailer_paths = [
    __DIR__ . '/../../vendor/autoload.php',
    __DIR__ . '/../vendor/autoload.php',
    __DIR__ . '/vendor/autoload.php',
    $_SERVER['DOCUMENT_ROOT'] . '/vendor/autoload.php',
    dirname($config_path) . '/PHPMailer/src/Exception.php',
    dirname($config_path) . '/PHPMailer-master/src/Exception.php',
    dirname($config_path) . '/../PHPMailer/src/Exception.php',
];

$loaded = false;
foreach ($phpmailer_paths as $path) {
    if (file_exists($path)) {
        require_once $path;
        if (strpos($path, 'Exception.php') !== false) {
            require_once dirname($path) . '/PHPMailer.php';
            require_once dirname($path) . '/SMTP.php';
        }
        $loaded = true;
        break;
    }
}

if (!$loaded) {
    http_response_code(500);
    echo json_encode(['error' => 'PHPMailer not found']);
    exit();
}

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

try {
    $mail = new PHPMailer(true);
    ajs_mail_configure_smtp($mail);
    ajs_mail_set_from_reply($mail);
    
    // Send to the registered user
    $mail->addAddress($email, $name);
    
    // Add BCC to admins based on type
    $admins = ajs_registration_admin_recipients($type);
    foreach ($admins as $adminEmail) {
        $mail->addBCC($adminEmail);
    }
    
    $imageBase64 = $data['image_base64'] ?? null;
    
    $mail->isHTML(true);
    
    if ($type === 'visitor') {
        $mail->Subject = "Votre Badge - Algeria Job Summit";
    } else {
        $mail->Subject = "Votre Inscription - Algeria Job Summit";
    }

    $companyName = !empty($data['company']) ? $data['company'] : '';
    $typeLabel = ucfirst($type);
    if ($type === 'exposant' || $type === 'exhibitor') $typeLabel = 'Exposant';
    if ($type === 'visitor') $typeLabel = 'Visiteur';
    
    $htmlBody = "
    <div style='font-family: \"Helvetica Neue\", Helvetica, Arial, sans-serif; background-color: #f8fafc; padding: 40px 20px; text-align: center;'>
        <div style='max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 20px; padding: 40px; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1); border: 1px solid #f1f5f9;'>
            <h2 style='color: #0f172a; margin-top: 0; font-size: 26px; font-weight: 800; letter-spacing: -0.5px;'>ALGERIA JOB SUMMIT</h2>
            <div style='height: 4px; width: 60px; background: linear-gradient(90deg, #f97316, #0ea5e9); margin: 0 auto 30px; border-radius: 2px;'></div>
            
            <h1 style='color: #1e293b; margin-bottom: 15px; font-size: 22px; font-weight: 700;'>Bonjour $name,</h1>
            <p style='color: #475569; font-size: 16px; line-height: 1.6; margin-bottom: 30px;'>
                Votre inscription en tant que <strong style='color: #0284c7;'>$typeLabel</strong>";
    if ($companyName) {
        $htmlBody .= " pour l'entreprise <strong>$companyName</strong>";
    }
    $htmlBody .= " au <em>Algeria Job Summit</em> a été confirmée avec succès.
            </p>
    ";

    if (!empty($imageBase64)) {
        // Strip data URI scheme
        $base64Data = preg_replace('#^data:image/\w+;base64,#i', '', $imageBase64);
        $imgData = base64_decode($base64Data);
        $mail->addStringEmbeddedImage($imgData, 'badge_image', 'badge.png', 'base64', 'image/png');
        
        $htmlBody .= "
            <div style='margin: 40px 0; padding: 30px; background-color: #f1f5f9; border-radius: 16px; border: 1px dashed #cbd5e1;'>
                <p style='color: #334155; font-weight: 800; font-size: 18px; margin-top: 0; margin-bottom: 20px; text-transform: uppercase; letter-spacing: 1px;'>Voici votre badge officiel</p>
                <img src='cid:badge_image' alt='Votre Badge' style='max-width: 100%; height: auto; border-radius: 16px; box-shadow: 0 20px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.1); display: block; margin: 0 auto;' />
                <p style='color: #64748b; font-size: 14px; margin-top: 25px; margin-bottom: 0;'>
                    Veuillez présenter ce badge depuis votre téléphone ou l'imprimer lors de votre arrivée à l'événement.
                </p>
            </div>
        ";
    } else {
        $htmlBody .= "
            <div style='margin: 40px 0; padding: 25px; background-color: #f0f9ff; border-radius: 12px; border: 1px solid #bae6fd;'>
                <p style='color: #0369a1; font-weight: bold; margin: 0;'>Notre équipe examinera votre demande et vous contactera très prochainement.</p>
            </div>
        ";
    }

    $htmlBody .= "
            <div style='border-top: 1px solid #e2e8f0; margin-top: 40px; padding-top: 30px;'>
                <p style='color: #94a3b8; font-size: 13px; line-height: 1.5; margin: 0;'>
                    Si vous avez des questions, n'hésitez pas à nous contacter.<br>
                    <strong>L'équipe Algeria Job Summit</strong>
                </p>
            </div>
        </div>
    </div>
    ";
    
    $mail->Body = $htmlBody;
    $mail->AltBody = "Bonjour $name,\n\nVotre inscription en tant que $typeLabel au Algeria Job Summit a été confirmée avec succès.\n\nL'équipe Algeria Job Summit";

    $mail->send();
    echo json_encode(['success' => true]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => "Message could not be sent. Mailer Error: {$mail->ErrorInfo}"]);
}
