<?php
include_once '../config.php';

try {
    $bdd = new PDO(
        "mysql:host=" . DB_SERVER . ";dbname=" . DB_NAME . ";charset=utf8mb4",
        DB_USER,
        DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    // Récupération des données POST
    $question_fr = trim($_POST['question_fr'] ?? '');
    $answer_fr   = trim($_POST['answer_fr'] ?? '');
    $question_en = trim($_POST['question_en'] ?? '');
    $answer_en   = trim($_POST['answer_en'] ?? '');
    $question_ar = trim($_POST['question_ar'] ?? '');
    $answer_ar   = trim($_POST['answer_ar'] ?? '');
    $status      = trim($_POST['status'] ?? '');
    $position    = 0; // default position, you can modify later

    // Vérification des champs obligatoires
    if (!$question_fr || !$answer_fr || !$question_en || !$answer_en || !$question_ar || !$answer_ar || !$status) {
        echo json_encode([
            'success' => false,
            'message' => 'Veuillez remplir tous les champs obligatoires.'
        ]);
        exit;
    }


    // Calculer la position : max(position) + 1
    $posStmt = $bdd->query("SELECT COALESCE(MAX(position), 0) AS max_pos FROM faq");
    $maxPos = $posStmt->fetch(PDO::FETCH_ASSOC)['max_pos'];
    $position = $maxPos + 1;

    // Préparer et exécuter la requête INSERT
    $stmt = $bdd->prepare("
        INSERT INTO `faq` 
        (`question_fr`, `answer_fr`, `question_en`, `answer_en`, `question_ar`, `answer_ar`, `position`, `status`, `created_at`) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW())
    ");

    $stmt->execute([
        $question_fr,
        $answer_fr,
        $question_en,
        $answer_en,
        $question_ar,
        $answer_ar,
        $position,
        $status
    ]);

    echo json_encode([
        'success' => true,
        'message' => 'FAQ ajoutée avec succès !'
    ]);
} catch (Exception $e) {
    echo json_encode([
        'success' => false,
        'message' => 'Erreur serveur : ' . $e->getMessage()
    ]);
    exit;
}
