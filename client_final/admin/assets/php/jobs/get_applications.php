<?php
require_once dirname(__DIR__, 4) . '/assets/php/config.php';

header('Content-Type: application/json');

// Check connection
if (!isset($conn) || $conn->connect_error) {
    echo json_encode([]);
    exit;
}

$query = "
    SELECT a.*, j.title as job_title, j.company 
    FROM job_applications a
    JOIN jobs j ON a.job_id = j.id
    ORDER BY a.applied_at DESC
";

$result = $conn->query($query);
$apps = [];

if ($result) {
    while ($row = $result->fetch_assoc()) {
        $apps[] = $row;
    }
}

echo json_encode($apps);
?>
