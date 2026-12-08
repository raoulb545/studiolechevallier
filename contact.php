<?php
// Studio Le Chevallier — Hostinger Contact Form Handler
// Envía mensajes directamente a raoul@studiolechevallier.com usando el correo del mismo dominio.

header('Content-Type: application/json; charset=UTF-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

$raw = file_get_contents('php://input');
$data = json_decode($raw, true);
if (!is_array($data)) {
    $data = $_POST;
}

$name    = trim(strip_tags($data['name'] ?? ''));
$email   = trim($data['email'] ?? '');
$topic   = trim(strip_tags($data['topic'] ?? 'Contacto Web'));
$message = trim(strip_tags($data['message'] ?? ''));

// Honeypot anti-spam check
if (!empty($data['website'])) {
    echo json_encode(['ok' => true]);
    exit;
}

if ($name === '' || $message === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Por favor completa nombre, correo válido y mensaje.']);
    exit;
}

// Prevent header injection
$safeName  = str_replace(["\r", "\n"], ' ', $name);
$safeEmail = str_replace(["\r", "\n"], '', $email);
$safeTopic = str_replace(["\r", "\n"], ' ', $topic);

$to      = 'raoul@studiolechevallier.com';
$subject = "=?UTF-8?B?" . base64_encode("[Studio Le Chevallier] {$safeTopic} — {$safeName}") . "?=";

$body = "Nuevo mensaje desde studiolechevallier.com\n"
      . "=========================================\n\n"
      . "Nombre: {$safeName}\n"
      . "Correo: {$safeEmail}\n"
      . "Motivo: {$safeTopic}\n\n"
      . "Mensaje:\n{$message}\n";

$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'From: Studio Le Chevallier Web <raoul@studiolechevallier.com>',
    "Reply-To: {$safeName} <{$safeEmail}>",
    'X-Mailer: PHP/' . phpversion()
];

$sent = @mail($to, $subject, $body, implode("\r\n", $headers));

if ($sent) {
    echo json_encode(['ok' => true]);
} else {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'No se pudo enviar automáticamente. Usa el enlace directo de correo.']);
}
