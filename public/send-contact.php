<?php
/**
 * imblue — endpoint de contato (envia e-mail via Resend)
 * Fica em public_html/send-contact.php. Roda no servidor (Hostinger),
 * então a chave NÃO fica visível para o visitante.
 *
 * >>> TROCAR DEPOIS: gere uma chave nova no Resend e substitua abaixo. <<<
 */

// ================== CONFIGURAÇÃO ==================
// Defina a variável de ambiente RESEND_API_KEY no servidor ou crie
// public/send-contact.config.php (ignorado pelo Git) retornando ['RESEND_API_KEY' => '...'].
$configPath = __DIR__ . '/send-contact.config.php';
$config     = file_exists($configPath) ? require $configPath : array();
$RESEND_API_KEY = isset($config['RESEND_API_KEY'])
    ? $config['RESEND_API_KEY']
    : (getenv('RESEND_API_KEY') ?: '');
$FROM           = 'imblue <contato@imblue.com.br>';   // domínio verificado no Resend
$TO             = array('contato@imblue.com.br');      // quem recebe os contatos
// =================================================

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(array('success' => false, 'error' => 'Metodo nao permitido'));
    exit;
}

$raw  = file_get_contents('php://input');
$data = json_decode($raw, true);
if (!is_array($data)) { $data = $_POST; }

$name    = isset($data['name'])    ? str_replace(array("\r", "\n"), ' ', trim($data['name']))    : '';
$email   = isset($data['email'])   ? str_replace(array("\r", "\n"), '', trim($data['email']))   : '';
$phone   = isset($data['phone'])   ? str_replace(array("\r", "\n"), ' ', trim($data['phone']))   : '';
$message = isset($data['message']) ? trim($data['message']) : '';

function str_len($text) {
    return function_exists('mb_strlen') ? mb_strlen($text, 'UTF-8') : strlen($text);
}

function fail($code, $msg) {
    http_response_code($code);
    echo json_encode(array('success' => false, 'error' => $msg));
    exit;
}

if ($name === '' || str_len($name) > 100)                                        fail(400, 'Nome invalido');
if ($email === '' || str_len($email) > 255 || !filter_var($email, FILTER_VALIDATE_EMAIL)) fail(400, 'E-mail invalido');
if (str_len($phone) > 50)                                                        fail(400, 'Telefone invalido');
if ($message === '' || str_len($message) > 1000)                                 fail(400, 'Mensagem invalida');

// Escapa para o HTML do e-mail
$nameE    = htmlspecialchars($name,    ENT_QUOTES, 'UTF-8');
$emailE   = htmlspecialchars($email,   ENT_QUOTES, 'UTF-8');
$phoneE   = htmlspecialchars($phone,   ENT_QUOTES, 'UTF-8');
$messageE = nl2br(htmlspecialchars($message, ENT_QUOTES, 'UTF-8'));
$phoneRow = $phone !== '' ? '<p><strong>Telefone:</strong> ' . $phoneE . '</p>' : '';

$html =
  '<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">' .
    '<h2 style="color: #1a5490;">Novo contato pelo site - imblue</h2>' .
    '<div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">' .
      '<p><strong>Nome:</strong> ' . $nameE . '</p>' .
      '<p><strong>E-mail:</strong> ' . $emailE . '</p>' .
      $phoneRow .
      '<p><strong>Mensagem:</strong></p>' .
      '<p style="white-space: pre-wrap;">' . $messageE . '</p>' .
    '</div>' .
    '<p style="color: #666; font-size: 12px; margin-top: 30px;">Enviado pelo formulario de contato da imblue.</p>' .
  '</div>';

if ($RESEND_API_KEY === '') {
    fail(500, 'Configuracao de e-mail ausente no servidor');
}

$payload = json_encode(array(
    'from'     => $FROM,
    'to'       => $TO,
    'subject'  => 'Novo contato pelo site - ' . $name,
    'html'     => $html,
    'reply_to' => $email,
));

$ch = curl_init('https://api.resend.com/emails');
curl_setopt_array($ch, array(
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_POST           => true,
    CURLOPT_POSTFIELDS     => $payload,
    CURLOPT_HTTPHEADER     => array(
        'Authorization: Bearer ' . $RESEND_API_KEY,
        'Content-Type: application/json',
    ),
    CURLOPT_TIMEOUT        => 20,
));
$response = curl_exec($ch);
$status   = curl_getinfo($ch, CURLINFO_HTTP_CODE);
$curlErr  = curl_error($ch);
curl_close($ch);

if ($response === false) {
    fail(502, 'Falha de conexao com o provedor de e-mail: ' . $curlErr);
}

$resData = json_decode($response, true);

if ($status >= 200 && $status < 300) {
    echo json_encode(array('success' => true, 'id' => isset($resData['id']) ? $resData['id'] : null));
} else {
    $reason = isset($resData['message']) ? $resData['message'] : ('Erro HTTP ' . $status);
    fail(502, $reason);
}
