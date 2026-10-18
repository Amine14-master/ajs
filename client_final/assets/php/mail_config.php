<?php
/**
 * Central SMTP + registration notification recipients.
 * Adjust ajs_registration_admin_recipients() for your three admin inboxes.
 */

const AJS_SMTP_HOST     = 'mail.algeriajobsummit.com';
const AJS_SMTP_USER     = 'sent@algeriajobsummit.com';
const AJS_SMTP_PASS     = 'r*rFRLc!qu4n%8DF';
/** @var 'ssl' PHPMailer SMTPS */
const AJS_SMTP_SECURE   = 'ssl';
const AJS_SMTP_PORT     = 465;

const AJS_MAIL_FROM_ADDR  = 'sent@algeriajobsummit.com';
const AJS_MAIL_FROM_NAME  = 'Algeria Job Summit';
const AJS_MAIL_REPLY_TO   = 'sent@algeriajobsummit.com';
const AJS_MAIL_REPLY_NAME = 'Algeria Job Summit';

/**
 * Return admin addresses based on registration type (visitor vs others).
 *
 * @param string $type 'visitor', 'exposant', or 'sponsor'
 * @return list<string>
 */
function ajs_registration_admin_recipients(string $type = 'exposant'): array
{
    $t = strtolower(trim($type));

    // Exposant / Sponsor / Intervenant -> Received by colloqueculturcom + test admin
    if (in_array($t, ['exposant', 'exposants', 'exhibitor', 'exhibitors', 'exhibiteur', 'exhibiteurs', 'sponsor', 'sponsors', 'speaker', 'speakers', 'intervenant', 'intervenants'], true)) {
        return [
            'colloqueculturcom@gmail.com',
            'chafaaamine9@gmail.com'
        ];
    }

    // Visitor -> Received by dcm.z.marketing + test admin
    if (in_array($t, ['visitor', 'visitors', 'visiteur', 'visiteurs'], true)) {
        return [
            'dcm.z.marketing@gmail.com',
            'chafaaamine9@gmail.com'
        ];
    }

    // Default Fallback
    return [
        'colloqueculturcom@gmail.com',
        'chafaaamine9@gmail.com'
    ];
}

function ajs_mail_configure_smtp(\PHPMailer\PHPMailer\PHPMailer $mail): void
{
    $mail->isSMTP();
    $mail->Host       = AJS_SMTP_HOST;
    $mail->SMTPAuth   = true;
    $mail->Username   = AJS_SMTP_USER;
    $mail->Password   = AJS_SMTP_PASS;
    $mail->SMTPSecure = AJS_SMTP_SECURE;
    $mail->Port       = AJS_SMTP_PORT;
    $mail->CharSet    = 'UTF-8';
}

function ajs_mail_set_from_reply(\PHPMailer\PHPMailer\PHPMailer $mail): void
{
    $mail->setFrom(AJS_MAIL_FROM_ADDR, AJS_MAIL_FROM_NAME);
    $mail->addReplyTo(AJS_MAIL_REPLY_TO, AJS_MAIL_REPLY_NAME);
}

function ajs_mail_public_base_url(): string
{
    $scheme = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ? 'https' : 'http';
    $host   = $_SERVER['HTTP_HOST'] ?? 'algeriajobsummit.com';

    return $scheme . '://' . $host;
}
