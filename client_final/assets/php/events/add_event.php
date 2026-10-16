<?php
require_once dirname(__DIR__) . '/cors_headers.php';
require_once("../config.php");

try {
    $bdd = new PDO(
        "mysql:host=".DB_SERVER.";dbname=".DB_NAME.";charset=utf8mb4",
        DB_USER,
        DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    // Collect POST data
    $type           = $_POST['type'] ?? '';
    $start_date     = $_POST['start_date'] ?? null;
    $end_date       = $_POST['end_date'] ?? null;
    $time           = $_POST['time'] ?? '';
    $duration       = $_POST['duration'] ?? '';
    $location       = $_POST['location'] ?? '';
    $spots          = $_POST['spots'] ?? '';
    $all_day        = $_POST['all_day'] ?? 0;
    $archive        = $_POST['archive'] ?? 0;

    $title_fr       = $_POST['title_fr'] ?? '';
    $title_en       = $_POST['title_en'] ?? '';
    $title_ar       = $_POST['title_ar'] ?? '';

    $description_fr = $_POST['description_fr'] ?? '';
    $description_en = $_POST['description_en'] ?? '';
    $description_ar = $_POST['description_ar'] ?? '';

    $speaker_fr     = $_POST['speaker_fr'] ?? '';
    $speaker_en     = $_POST['speaker_en'] ?? '';
    $speaker_ar     = $_POST['speaker_ar'] ?? '';

    $role_fr        = $_POST['role_fr'] ?? '';
    $role_en        = $_POST['role_en'] ?? '';
    $role_ar        = $_POST['role_ar'] ?? '';

    $key_words      = $_POST['key_words'] ?? '';

    // Generate initials from speaker_fr
    $initials = '';
    if(!empty($speaker_fr)){
        $parts = explode(' ', $speaker_fr);
        foreach($parts as $p){
            $initials .= strtoupper(substr($p,0,1));
        }
        $initials = substr($initials,0,2);
    }

    // Gradient by type
    $gradientByType = [
        'keynote'    => 'linear-gradient(135deg,#0f2027,#203a43,#2c5364)',
        'workshop'   => 'linear-gradient(135deg,#1d2671,#c33764)',
        'panel'      => 'linear-gradient(135deg,#134e5e,#71b280)',
        'networking' => 'linear-gradient(135deg,#42275a,#734b6d)',
        'talk'       => 'linear-gradient(135deg,#3a1c71,#d76d77,#ffaf7b)',
    ];
    $gradient = $gradientByType[$type] ?? 'linear-gradient(135deg,#1a1a2e,#16213e)';

    // Prepare insert statement
    $stmt = $bdd->prepare("
        INSERT INTO events (
            type, title_fr, title_en, title_ar,
            start_date, end_date, time, duration, location, spots, all_day, archive,
            description_fr, description_en, description_ar,
            speaker_fr, speaker_en, speaker_ar,
            role_fr, role_en, role_ar,
            initials, gradient, key_words, created_at
        ) VALUES (
            :type, :title_fr, :title_en, :title_ar,
            :start_date, :end_date, :time, :duration, :location, :spots, :all_day, :archive,
            :description_fr, :description_en, :description_ar,
            :speaker_fr, :speaker_en, :speaker_ar,
            :role_fr, :role_en, :role_ar,
            :initials, :gradient, :key_words, NOW()
        )
    ");

    $stmt->execute([
        ':type'           => $type,
        ':title_fr'       => $title_fr,
        ':title_en'       => $title_en,
        ':title_ar'       => $title_ar,
        ':start_date'     => $start_date,
        ':end_date'       => $end_date,
        ':time'           => $time,
        ':duration'       => $duration,
        ':location'       => $location,
        ':spots'          => $spots,
        ':all_day'        => $all_day,
        ':archive'        => $archive,
        ':description_fr' => $description_fr,
        ':description_en' => $description_en,
        ':description_ar' => $description_ar,
        ':speaker_fr'     => $speaker_fr,
        ':speaker_en'     => $speaker_en,
        ':speaker_ar'     => $speaker_ar,
        ':role_fr'        => $role_fr,
        ':role_en'        => $role_en,
        ':role_ar'        => $role_ar,
        ':initials'       => $initials,
        ':gradient'       => $gradient,
        ':key_words'      => $key_words
    ]);

    echo json_encode(['status'=>'success','message'=>'Événement ajouté avec succès']);

} catch(Exception $e) {
    echo json_encode(['status'=>'error','message'=>$e->getMessage()]);
}
