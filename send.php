<?php

header('Content-Type: application/json; charset=utf-8');

function respond(bool $ok, string $message, int $status = 200): void
{
    http_response_code($status);
    echo json_encode(['ok' => $ok, 'message' => $message], JSON_UNESCAPED_UNICODE);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    respond(false, '❌ Only POST requests are allowed', 405);
}

// Collapse whitespace so a value can never break a log line.
function field(string $key): string
{
    return trim(preg_replace('/\s+/u', ' ', (string) ($_POST[$key] ?? '')));
}

$name = field('name');
$phone = field('phone');
$amount = field('amount');

if ($name === '' || $phone === '' || $amount === '') {
    respond(false, '❌ Please fill all fields', 422);
}

if (mb_strlen($name) > 80) {
    respond(false, '❌ The name is too long (80 characters max)', 422);
}

if (!preg_match('/^\+?[0-9][0-9 ()-]{6,18}$/', $phone)) {
    respond(false, '❌ Enter a valid phone number, for example +998 90 123 45 67', 422);
}

if (!ctype_digit($amount) || (int) $amount < 1000 || (int) $amount > 10000000000) {
    respond(false, '❌ Enter the amount in whole söm (1 000 or more)', 422);
}

$amountText = number_format((int) $amount, 0, '', ' ') . ' söm';

// Fake SMS: the reminder is appended to a log file. It is a .php file that stops
// at its first line, so opening it in a browser shows nothing (works on any PHP server).
$message = "⚠️ Reminder: $name, you owe $amountText. Please pay soon.";
$logFile = __DIR__ . '/storage/reminders.log.php';
$line = date('Y-m-d H:i:s') . " | To: $phone | $message" . PHP_EOL;

if (!is_file($logFile)) {
    $line = "<?php http_response_code(404); __halt_compiler();" . PHP_EOL . $line;
}

if (@file_put_contents($logFile, $line, FILE_APPEND | LOCK_EX) === false) {
    respond(false, '❌ Could not save the reminder, check that storage/ is writable', 500);
}

respond(true, "✅ Reminder for $amountText sent to $phone");
