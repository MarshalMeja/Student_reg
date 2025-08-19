<?php
require 'config/database.php';  // include DB connection

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $student_name = $_POST['student_name'];
    $email = $_POST['email'];
    $phone = $_POST['phone'];
    $course = $_POST['course'];
    $age = $_POST['age'];

    // Prepare SQL insert
    $sql = "INSERT INTO students (student_name, email, phone, course, age) 
            VALUES (:student_name, :email, :phone, :course, :age)";
    $stmt = $pdo->prepare($sql);

    if ($stmt->execute([
        ':student_name' => $student_name,
        ':email' => $email,
        ':phone' => $phone,
        ':course' => $course,
        ':age' => $age
    ])) {
        echo "<script>alert('Student registered successfully!'); window.location.href='index.html';</script>";
    } else {
        echo "<script>alert('Error saving student.'); window.location.href='index.html';</script>";
    }
}
?>
