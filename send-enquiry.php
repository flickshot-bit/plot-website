<?php
declare(strict_types=1);
use PHPMailer\PHPMailer\PHPMailer;

ini_set('display_errors', '0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
function respond(int $status, string $message = ''): void {
    http_response_code($status);
    echo json_encode(['sent' => $status === 200, 'message' => $message]);
    exit;
}
// Only the local PHP development server accepts requests from VS Code Live Server.
$liveServer = PHP_SAPI === 'cli-server'
    && ($_SERVER['SERVER_ADDR'] ?? '127.0.0.1') === '127.0.0.1'
    && ($_SERVER['REMOTE_ADDR'] ?? '') === '127.0.0.1'
    && in_array($_SERVER['HTTP_ORIGIN'] ?? '', ['http://127.0.0.1:5500', 'http://localhost:5500'], true);
if ($liveServer) {
    header('Access-Control-Allow-Origin: ' . $_SERVER['HTTP_ORIGIN']);
    header('Vary: Origin');
    if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
        header('Access-Control-Allow-Methods: POST');
        header('Access-Control-Allow-Headers: X-Upvan-Form, Content-Type');
        http_response_code(204);
        exit;
    }
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    respond(405);
}
if (($_SERVER['HTTP_X_UPVAN_FORM'] ?? '') !== '1' || (!$liveServer && ($_SERVER['HTTP_SEC_FETCH_SITE'] ?? 'same-origin') === 'cross-site')) {
    respond(403);
}
function field(string $key, int $limit): string {
    $v = $_POST[$key] ?? '';
    if (!is_string($v) || strlen($v) > $limit || !preg_match('//u', $v)) {
        respond(422, 'Please check the form fields and shorten long entries.');
    }
    return trim(str_replace(["\r", "\n", "\0"], ' ', $v));
}
$name = field('name', 300);
$phone = field('phone', 20);
$project = field('project', 150);
$source = field('source', 50);
if ($name === '' || !preg_match('/^[6-9][0-9]{9}$/D', $phone) ||
    !preg_match('/^(Any project|Rung [1-5], .+|Upvan Park Rung [1-5])$/Du', $project) ||
    !in_array($source, ['Callback','Site visit','Project visit','Email enquiry'], true)) {
    respond(422, 'Please check your name, mobile number and project.');
}
$fields = ['Request' => $source, 'Name' => $name, 'Mobile' => $phone,
    'State' => field('state', 320), 'Project' => $project, 'Plot size' => field('size', 120),
    'Preferred date' => field('date', 20), 'Message' => field('message', 3000)];
if ($source === 'Email enquiry' && $fields['Message'] === '') {
    respond(422, 'Please enter a message.');
}
$body = '';
foreach ($fields as $label => $value) {
    if ($value !== '') $body .= "$label: $value\n";
}
try {
    $configFile = dirname(__DIR__) . '/upvan-private/.env';
    if (!is_readable($configFile)) throw new RuntimeException('Missing private configuration');
    $env = parse_ini_file($configFile, false, INI_SCANNER_RAW);
    $cfg = [];
    foreach (['host', 'port', 'user', 'pass', 'to'] as $key) {
        $cfg[$key] = $env['SMTP_' . strtoupper($key)] ?? '';
        if ($cfg[$key] === '') throw new RuntimeException('Invalid configuration');
    }
    // Limit repeat submissions without storing the visitor's raw address.
    $file = sys_get_temp_dir() . '/upvan-' . hash('sha256', __DIR__ . ($_SERVER['REMOTE_ADDR'] ?? '') . floor(time()/600));
    $lock = fopen($file, 'c+');
    if (!$lock || !flock($lock, LOCK_EX)) throw new RuntimeException('Limit unavailable');
    $count = (int)stream_get_contents($lock);
    if ($count >= 10) respond(429, 'Too many enquiries. Please try again in 10 minutes.');
    rewind($lock);
    fwrite($lock, (string)($count + 1));
    fclose($lock);
    foreach (['Exception','SMTP','PHPMailer'] as $class) require_once __DIR__ . "/lib/PHPMailer/$class.php";
    $mail = new PHPMailer(true);
    $mail->isSMTP();
    $mail->Host = $cfg['host'];
    $mail->Port = (int)$cfg['port'];
    $mail->SMTPAuth = true;
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
    $mail->Username = $cfg['user'];
    $mail->Password = $cfg['pass'];
    $mail->Timeout = 15;
    $mail->CharSet = 'UTF-8';
    $mail->setFrom($cfg['user'], 'Upvan Park');
    $mail->addAddress($cfg['to']);
    $mail->Subject = "Upvan Park | $source | $project";
    $mail->Body = $body;
    if (!$mail->send()) throw new RuntimeException('SMTP send failed');
    respond(200);
} catch (Throwable $e) {
    error_log('Upvan enquiry failed: ' . get_class($e) . ' code ' . $e->getCode());
    respond(503, 'Unable to send your enquiry. Please try again or contact us on WhatsApp.');
}
