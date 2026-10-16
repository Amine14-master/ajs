<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

// Require the PHPMailer autoload if they are using composer, or manually if not.
// Let's see what they have in assets/php
require_once __DIR__ . '/../assets/php/mail_config.php';

// Try to guess PHPMailer location
$phpmailer_paths = [
    __DIR__ . '/../vendor/autoload.php',
    __DIR__ . '/../assets/php/PHPMailer/src/Exception.php',
    __DIR__ . '/../PHPMailer/src/Exception.php'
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
    echo "PHPMailer not found.\n";
    // We will try sending using mail() as fallback but it's not SMTP
} else {
    $mail = new PHPMailer(true);
    try {
        $mail->SMTPDebug = 2; // Verbose debug output
        ajs_mail_configure_smtp($mail);
        ajs_mail_set_from_reply($mail);
        
        $mail->addAddress('chafaaamine9@gmail.com', 'Amine Test');
        
        $mail->isHTML(true);
        $mail->Subject = 'Test PHPMailer';
        $mail->Body    = 'This is a test email sent using PHP from Algeria Job Summit.';
        
        $mail->send();
        echo "Test email sent successfully via PHP!\n";
    } catch (Exception $e) {
        echo "Message could not be sent. Mailer Error: {$mail->ErrorInfo}\n";
    }
}
