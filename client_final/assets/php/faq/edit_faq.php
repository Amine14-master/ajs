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
    $id = trim($_POST['id'] ?? '');
    $question_fr = trim($_POST['question_fr'] ?? '');
    $question_en = trim($_POST['question_en'] ?? '');
    $question_ar = trim($_POST['question_ar'] ?? '');
    $answer_fr = trim($_POST['answer_fr'] ?? '');
    $answer_en = trim($_POST['answer_en'] ?? '');
    $answer_ar = trim($_POST['answer_ar'] ?? '');
    $position = trim($_POST['position'] ?? 0); // default 0
    $status = trim($_POST['status'] ?? '');

    // Vérification des champs obligatoires
    if (!$question_fr || !$question_en || !$question_ar || !$answer_fr || !$answer_en || !$answer_ar || !$status) {
        echo json_encode([
            'success' => false,
            'message' => 'Veuillez remplir tous les champs obligatoires.'
        ]);
        exit;
    }

    // Vérifier que l'id existe pour update
    if (!$id) {
        echo json_encode([
            'success' => false,
            'message' => 'ID de FAQ manquant.'
        ]);
        exit;
    }

    // Préparer et exécuter la requête UPDATE
    $stmt = $bdd->prepare("
        UPDATE `faq` 
        SET 
            `question_fr` = ?,
            `question_en` = ?,
            `question_ar` = ?,
            `answer_fr` = ?,
            `answer_en` = ?,
            `answer_ar` = ?,
            `position` = ?,
            `status` = ?,
            `created_at` = NOW()
        WHERE id = ?
    ");

    $stmt->execute([
        $question_fr,
        $question_en,
        $question_ar,
        $answer_fr,
        $answer_en,
        $answer_ar,
        $position,
        $status,
        $id
    ]);

    echo json_encode([
        'success' => true,
        'message' => 'FAQ mise à jour avec succès !'
    ]);

} catch (Exception $e) {
    echo json_encode([
        'success' => false,
        'message' => 'Erreur serveur : ' . $e->getMessage()
    ]);
    exit;
}
?>
