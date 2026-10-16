<?php
include '../config.php';

if (!isset($_POST['job_id'])) exit("Missing data");

try {
    $bdd = new PDO(
        "mysql:host=" . DB_SERVER . ";dbname=" . DB_NAME . ";charset=utf8mb4",
        DB_USER,
        DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    // Create table if not exists
    $bdd->exec("CREATE TABLE IF NOT EXISTS `job_applications` (
      `id` int(11) NOT NULL AUTO_INCREMENT,
      `job_id` int(11) NOT NULL,
      `full_name` varchar(255) NOT NULL,
      `email` varchar(150) NOT NULL,
      `phone` varchar(50) NOT NULL,
      `cv_path` varchar(255) NOT NULL,
      `applied_at` timestamp NOT NULL DEFAULT current_timestamp(),
      PRIMARY KEY (`id`)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;");

    $job_id = $_POST['job_id'];
    $full_name = $_POST['full_name'];
    $email = $_POST['email'];
    $phone = $_POST['phone'];
    
    // CV Upload
    if (!isset($_FILES['cv_file'])) exit("CV required");
    
    $target_dir = "../../../uploads/cv/";
    if (!file_exists($target_dir)) mkdir($target_dir, 0777, true);
    
    $file_ext = strtolower(pathinfo($_FILES["cv_file"]["name"], PATHINFO_EXTENSION));
    if ($file_ext != "pdf") exit("Only PDF allowed");
    
    $new_filename = uniqid() . "_" . time() . ".pdf";
    $target_file = $target_dir . $new_filename;
    
    if (move_uploaded_file($_FILES["cv_file"]["tmp_name"], $target_file)) {
        $stmt = $bdd->prepare("INSERT INTO job_applications (job_id, full_name, email, phone, cv_path) VALUES (?, ?, ?, ?, ?)");
        $stmt->execute([$job_id, $full_name, $email, $phone, $new_filename]);
        echo "success";
    } else {
        echo "Error uploading file";
    }

} catch (Exception $e) {
    echo "Error: " . $e->getMessage();
}
?>
