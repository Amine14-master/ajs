<?php
/**
 * Script d'envoi d'email pour Algeria Job Summit
 * Ce script reçoit les données du visiteur et l'image du badge en Base64,
 * puis envoie un email avec le badge en pièce jointe.
 */

// Autoriser les requêtes cross-origin (CORS) si l'API est hébergée sur un autre domaine
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

// Gérer la requête preflight OPTIONS
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// Vérifier que la méthode est bien POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(["success" => false, "message" => "Méthode non autorisée"]);
    exit;
}

// Récupérer les données brutes
$json = file_get_contents('php://input');
$data = json_decode($json, true);

if (!$data || !isset($data['email']) || !isset($data['image_base64'])) {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => "Données manquantes"]);
    exit;
}

$to = filter_var($data['email'], FILTER_SANITIZE_EMAIL);
$nom = htmlspecialchars($data['nom'] ?? 'Visiteur');
$prenom = htmlspecialchars($data['prenom'] ?? '');
$subject = "Votre Badge - Algeria Job Summit";

$imageBase64 = $data['image_base64'];
// Nettoyer la chaîne base64 (enlever le préfixe data:image/png;base64,)
if (strpos($imageBase64, ',') !== false) {
    $imageBase64 = explode(',', $imageBase64)[1];
}

$fileData = base64_decode($imageBase64);
$filename = "Badge_AJS_" . $nom . "_" . $prenom . ".png";

// Création d'une frontière unique pour l'email multipart
$boundary = md5(time());

// En-têtes de l'email
$headers = "From: Algeria Job Summit <contact@algeriajobsummit.com>\r\n";
$headers .= "Reply-To: contact@algeriajobsummit.com\r\n";
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: multipart/mixed; boundary=\"" . $boundary . "\"\r\n";

// Corps du message texte
$message = "--" . $boundary . "\r\n";
$message .= "Content-Type: text/html; charset=UTF-8\r\n";
$message .= "Content-Transfer-Encoding: 7bit\r\n\r\n";
$message .= "<html><body>";
$message .= "<h2>Bonjour $prenom $nom,</h2>";
$message .= "<p>Merci pour votre inscription à l'Algeria Job Summit.</p>";
$message .= "<p>Vous trouverez ci-joint votre badge visiteur. Veuillez le télécharger et le présenter à l'entrée de l'événement.</p>";
$message .= "<br><p>L'équipe Algeria Job Summit</p>";
$message .= "</body></html>\r\n\r\n";

// Pièce jointe
$message .= "--" . $boundary . "\r\n";
$message .= "Content-Type: image/png; name=\"" . $filename . "\"\r\n";
$message .= "Content-Transfer-Encoding: base64\r\n";
$message .= "Content-Disposition: attachment; filename=\"" . $filename . "\"\r\n\r\n";
$message .= chunk_split(base64_encode($fileData)) . "\r\n";
$message .= "--" . $boundary . "--\r\n";

// Envoi de l'email
if (mail($to, $subject, $message, $headers)) {
    echo json_encode(["success" => true, "message" => "Email envoyé avec succès"]);
} else {
    http_response_code(500);
    echo json_encode(["success" => false, "message" => "Échec de l'envoi de l'email"]);
}
?>
