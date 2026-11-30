<?php
// Contact form backend for The Appfinity
// Upload this file to the same folder as index.html on your cPanel hosting.

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    exit('Method Not Allowed');
}

function clean($value) {
    return trim(str_replace(["\r", "\n"], ' ', (string)$value));
}

$full_name  = clean($_POST['full_name'] ?? '');
$company    = clean($_POST['company'] ?? '');
$phone      = clean($_POST['phone'] ?? '');
$country    = clean($_POST['country'] ?? '');
$email      = trim($_POST['email'] ?? '');
$message    = trim($_POST['message'] ?? '');
$heard_from = clean($_POST['heard_from'] ?? '');

if ($full_name === '' || $email === '') {
    http_response_code(400);
    exit('Please enter your name and business email.');
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    exit('Please enter a valid email address.');
}

$to = 'info@theappfinity.com';
$subject = 'New Contact Form Submission - The Appfinity';

$body  = "New contact form submission\n\n";
$body .= "Full Name: {$full_name}\n";
$body .= "Company: {$company}\n";
$body .= "Phone: {$phone}\n";
$body .= "Country: {$country}\n";
$body .= "Business Email: {$email}\n";
$body .= "How did you hear about us?: {$heard_from}\n\n";
$body .= "Message:\n{$message}\n";

$headers  = "From: The Appfinity Website <info@theappfinity.com>\r\n";
$headers .= "Reply-To: {$email}\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

if (mail($to, $subject, $body, $headers)) {
    header('Location: thank-you.html');
    exit;
}

http_response_code(500);
echo 'Sorry, your message could not be sent. Please try again later.';
?>