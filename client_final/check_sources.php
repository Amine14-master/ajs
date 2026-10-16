<?php
include 'admin/assets/php/config.php';
$res = $conn->query("SELECT source, COUNT(*) as count FROM visitors GROUP BY source");
$data = [];
while($row = $res->fetch_assoc()) $data[] = $row;
echo json_encode($data);
?>
