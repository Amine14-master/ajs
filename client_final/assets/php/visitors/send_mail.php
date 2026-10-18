<?php

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require_once __DIR__ . '/../mail_config.php';
require_once __DIR__ . '/../mail/badge_email_template.php';
require '../PHPMailer-master/src/Exception.php';
require '../PHPMailer-master/src/PHPMailer.php';
require '../PHPMailer-master/src/SMTP.php';

$req01 = $bdd->prepare('SELECT * FROM wilayas WHERE wilaya_code = ?');
$req01->execute([$wilaya]);
$res = $req01->fetch(PDO::FETCH_ASSOC);
if ($res) {
    $wilaya_name = $res['name'];
} else {
    $wilaya_name = 'Inconnu';
}

$current_year = date('Y');
$baseUrl      = ajs_mail_public_base_url();

/*
 * QR PNG resolution — priority order (works on o2switch shared hosting):
 *  1. $qrPng  — already fetched/generated in add_visitor.php (in memory, always preferred)
 *  2. file on disk (qrcodes/ folder, if GD generated it)
 *  3. remote URL fetch (last resort, may be blocked on shared hosting)
 */
$qr_cid       = 'ajs_visitor_qr';
$embed_bytes  = null;   // PNG binary to embed/attach

// 1 — Use binary already in memory (set by add_visitor.php before this include)
if (isset($qrPng) && is_string($qrPng) && strlen($qrPng) > 80) {
    $embed_bytes = $qrPng;
}

// 2 — Fallback: read file from disk
if ($embed_bytes === null && isset($qrInfo) && is_array($qrInfo) && !empty($qrInfo['file_relative'])) {
    $p = __DIR__ . '/' . $qrInfo['file_relative'];
    if (is_readable($p)) {
        $bin = file_get_contents($p);
        if ($bin !== false && strlen($bin) > 80) {
            $embed_bytes = $bin;
        }
    }
}

// 3 — Fallback: fetch from remote QR URL (may be disabled on o2switch)
if ($embed_bytes === null && !empty($qr_path)) {
    $ctx = stream_context_create([
        'http' => ['timeout' => 20, 'follow_location' => 1],
        'ssl'  => ['verify_peer' => true, 'verify_peer_name' => true],
    ]);
    $bin = @file_get_contents($qr_path, false, $ctx);
    if ($bin !== false && strlen($bin) > 80) {
        $embed_bytes = $bin;
    }
}

$use_qr_embed = ($embed_bytes !== null);

$badge_html = ajs_mail_build_registration_badge_html([
    'base_url'      => $baseUrl,
    'role_letter'   => 'V',
    'role_label'    => 'Visiteur',
    'hero_title'    => mb_strtoupper($nom, 'UTF-8'),
    'hero_subtitle' => $prenom,
    'code_line'     => $visitor_code,
    'detail_rows'   => [
        ['E-mail',   $email],
        ['Fonction', $fonction],
        ['Wilaya',   $wilaya_name],
    ],
    'qr_cid'        => $use_qr_embed ? $qr_cid : '',
    'qr_url'        => $use_qr_embed ? null : ($qr_path ?? null),
]);

$altUser = "Bonjour {$prenom} {$nom},\n\n"
    . "Votre inscription visiteur Algeria Job Summit 2026 est confirmée.\n\n"
    . "Code : {$visitor_code}\nFonction : {$fonction}\nWilaya : {$wilaya_name}\n\n"
    . "Présentez le QR code joint à cet e-mail à l'entrée de l'événement.\n\n"
    . "© {$current_year} Algeria Job Summit.";

$admin_html = ajs_mail_admin_visitor_summary_html($nom, $prenom, $email, $fonction, $wilaya_name, $visitor_code);
$altAdmin   = "Nouveau visiteur : {$prenom} {$nom}\nEmail : {$email}\nCode : {$visitor_code}\n";

// ----- E-mail au participant (badge + QR inline + QR en pièce jointe) -----
try {
    $mail = new PHPMailer(true);
    ajs_mail_configure_smtp($mail);
    ajs_mail_set_from_reply($mail);
    $mail->addAddress($email);
    $mail->Subject = '🎟️ Votre badge – Algeria Job Summit 2026';
    $mail->isHTML(true);

    if ($use_qr_embed) {
        // Inline CID (affichage dans le corps HTML)
        $mail->addStringEmbeddedImage(
            $embed_bytes,
            $qr_cid,
            'qrcode.png',
            PHPMailer::ENCODING_BASE64,
            'image/png'
        );
        // Pièce jointe téléchargeable
        $mail->addStringAttachment(
            $embed_bytes,
            'badge-' . $visitor_code . '.png',
            PHPMailer::ENCODING_BASE64,
            'image/png'
        );
    }

    $mail->Body    = $badge_html;
    $mail->AltBody = $altUser;
    $mail->send();
} catch (Exception $e) {
    $err = isset($mail) ? $mail->ErrorInfo : $e->getMessage();
    error_log('AJS visitor mail error: ' . $err);
    if (isset($mail)) {
        try {
            $mail->isMail();
            $mail->send();
        } catch (Exception $e2) {
            error_log('AJS visitor mail isMail error: ' . $mail->ErrorInfo);
        }
    }
}

// ----- Notification administrateur -----
try {
    $mailA = new PHPMailer(true);
    ajs_mail_configure_smtp($mailA);
    ajs_mail_set_from_reply($mailA);
    foreach (ajs_registration_admin_recipients('visitor') as $addr) {
        $mailA->addAddress($addr);
    }
    $mailA->Subject = '[AJS] Nouvelle inscription visiteur · ' . $visitor_code;
    $mailA->isHTML(true);
    $mailA->Body    = $admin_html;
    $mailA->AltBody = $altAdmin;
    $mailA->send();
} catch (Exception $e) {
    error_log('AJS admin visitor notify: ' . (isset($mailA) ? $mailA->ErrorInfo : $e->getMessage()));
    if (isset($mailA)) {
        try {
            $mailA->isMail();
            $mailA->send();
        } catch (Exception $e2) {
            error_log('AJS admin visitor isMail error: ' . $mailA->ErrorInfo);
        }
    }
}
