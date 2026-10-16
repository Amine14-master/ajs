<?php
require_once dirname(__DIR__, 4) . '/assets/php/config.php';

header('Content-Type: application/json');

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

if (!isset($_SESSION['admin_id'])) {
    echo json_encode(['success' => false, 'message' => 'Unauthorized']);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST' || !isset($_POST['id'])) {
    echo json_encode(['success' => false, 'message' => 'Invalid request']);
    exit;
}

$id = intval($_POST['id']);

// Get CV path first to delete the file
$stmt = $conn->prepare("SELECT cv_path FROM job_applications WHERE id = ?");
$stmt->bind_param("i", $id);
$stmt->execute();
$result = $stmt->get_result();
if ($row = $result->fetch_assoc()) {
    $cv_path = dirname(__DIR__, 4) . '/' . $row['cv_path'];
    if (file_exists($cv_path) && is_file($cv_path)) {
        @unlink($cv_path);
    }
}
$stmt->close();

$stmt = $conn->prepare("DELETE FROM job_applications WHERE id = ?");
$stmt->bind_param("i", $id);

if ($stmt->execute()) {
    echo json_encode(['success' => true]);
} else {
    echo json_encode(['success' => false, 'message' => 'Error deleting application']);
}

$stmt->close();
?>
