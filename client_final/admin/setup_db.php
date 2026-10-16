<?php
require_once 'assets/php/config.php';

// Hash for 'admin123'
$hashed_password = '$2y$10$6QYz6uzaSlcg9thlpjIKNOYmosmSiWDBwiYIK3stLbBKlOWncmhI2';

$sql = "CREATE TABLE IF NOT EXISTS admins (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)";

if ($conn->query($sql)) {
    echo "Table 'admins' checked/created.<br>";
    
    // Check if admin exits
    $check = $conn->query("SELECT id FROM admins WHERE email = 'admin@summit.dz'");
    if ($check->num_rows === 0) {
        $stmt = $conn->prepare("INSERT INTO admins (username, email, password) VALUES (?, ?, ?)");
        $user = 'admin';
        $email = 'admin@summit.dz';
        $stmt->bind_param("sss", $user, $email, $hashed_password);
        if ($stmt->execute()) {
            echo "Admin user created successfully.<br>";
        } else {
            echo "Error creating admin: " . $conn->error . "<br>";
        }
    } else {
        echo "Admin user already exists.<br>";
    }
} else {
    echo "Error creating table: " . $conn->error . "<br>";
}
?>
