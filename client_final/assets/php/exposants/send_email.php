<?php

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require_once __DIR__ . '/../mail_config.php';
require_once __DIR__ . '/../mail/badge_email_template.php';
require '../PHPMailer-master/src/Exception.php';
require '../PHPMailer-master/src/PHPMailer.php';
require '../PHPMailer-master/src/SMTP.php';

$type = $type ?? 'exposant';
$type_label = ($type === 'sponsor') ? 'Partenaire' : 'Exposant';
$role_letter = ($type === 'sponsor') ? 'P' : 'E';
$message = isset($message) ? (string) $message : '';

$current_year = date('Y');
$baseUrl      = ajs_mail_public_base_url();

$hero_main = $entreprise_nom !== '' ? $entreprise_nom : $denomination;
$qrPayload   = "Algeria Job Summit 2026\n{$type_label}\n{$exposant_code}\n{$email}";
$qr_for_mail = ajs_mail_remote_qr_image_url($qrPayload);

$qr_cid_expo = 'ajs_exposant_qr';
$ctxQr       = stream_context_create([
    'http' => ['timeout' => 25, 'follow_location' => 1],
    'ssl'  => ['verify_peer' => true, 'verify_peer_name' => true],
]);
$qr_png_expo = @file_get_contents($qr_for_mail, false, $ctxQr);
$use_qr_embed_expo = ($qr_png_expo !== false && strlen($qr_png_expo) > 80);

$user_badge = ajs_mail_build_registration_badge_html([
    'base_url'      => $baseUrl,
    'role_letter'   => $role_letter,
    'role_label'    => $type_label,
    'hero_title'    => $hero_main,
    'hero_subtitle' => trim($nom . ' ' . $prenom),
    'code_line'     => $exposant_code,
    'detail_rows'   => [
        ['E-mail', $email],
        ['Téléphone', $telephone],
        ['Entreprise', $entreprise_nom],
        ['Fonction', $fonction],
        ['Wilaya', (string) $wilaya],
        ['Pack', (string) $pack],
    ],
    'qr_cid'        => $use_qr_embed_expo ? $qr_cid_expo : '',
    'qr_url'        => $use_qr_embed_expo ? null : $qr_for_mail,
]);

$user_alt = "Bonjour {$prenom} {$nom},\n\n"
    . "Nous avons bien reçu votre demande d'inscription en tant que {$type_label} pour Algeria Job Summit 2026.\n\n"
    . "Code : {$exposant_code}\nEntreprise : {$entreprise_nom}\n\n"
    . "Notre équipe reviendra vers vous après validation.\n\n"
    . "© {$current_year} Algeria Job Summit.";

// ----- Confirmation au participant (avec badge visuel) -----
try {
    $mailUser = new PHPMailer(true);
    ajs_mail_configure_smtp($mailUser);
    ajs_mail_set_from_reply($mailUser);
    $mailUser->addAddress($email);
    $mailUser->Subject = 'Confirmation inscription – Algeria Job Summit 2026 (' . $type_label . ')';
    $mailUser->isHTML(true);
    if ($use_qr_embed_expo) {
        $mailUser->addStringEmbeddedImage($qr_png_expo, $qr_cid_expo, 'qrcode.png', PHPMailer::ENCODING_BASE64, 'image/png');
    }
    $mailUser->Body    = $user_badge;
    $mailUser->AltBody = $user_alt;
    $mailUser->send();
} catch (Exception $e) {
    error_log('AJS exposant user mail: ' . $mailUser->ErrorInfo);
    if (isset($mailUser)) {
        try {
            $mailUser->isMail();
            $mailUser->send();
        } catch (Exception $e2) {
            error_log('AJS exposant user isMail error: ' . $mailUser->ErrorInfo);
        }
    }
}

// ----- Notification administrateurs (3 boîtes) -----
$admin_body = ajs_mail_admin_exposant_summary_html(
    $type_label,
    $exposant_code,
    $nom,
    $prenom,
    $email,
    $telephone,
    $denomination,
    $fonction,
    (string) $wilaya,
    $entreprise_nom,
    $secteur_activite,
    (string) $pack,
    $message
);

$emoji = ($type === 'sponsor') ? '🤝' : '🏢';
$alt_adm = "Nouvelle inscription {$type_label}\nCode : {$exposant_code}\n{$nom} {$prenom}\n{$email}\n{$entreprise_nom}\n";

try {
    $mail = new PHPMailer(true);
    ajs_mail_configure_smtp($mail);
    $mail->setFrom(AJS_MAIL_FROM_ADDR, AJS_MAIL_FROM_NAME);
    $mail->addReplyTo(AJS_MAIL_REPLY_TO, AJS_MAIL_REPLY_NAME);
    foreach (ajs_registration_admin_recipients() as $addr) {
        $mail->addAddress($addr);
    }
    $mail->isHTML(true);
    $mail->Subject = "{$emoji} Nouvelle inscription {$type_label} · {$entreprise_nom}";
    $mail->Body    = $admin_body;
    $mail->AltBody = $alt_adm;
    $mail->send();
} catch (Exception $e) {
    error_log('AJS exposant admin mail: ' . $mail->ErrorInfo);
    if (isset($mail)) {
        try {
            $mail->isMail();
            $mail->send();
        } catch (Exception $e2) {
            error_log('AJS exposant admin isMail error: ' . $mail->ErrorInfo);
        }
    }
}
