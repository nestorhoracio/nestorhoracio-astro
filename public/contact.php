<?php
/**
 * Procesa el formulario de /contacto/. Vive en la raíz del sitio (Astro
 * copia todo lo de public/ tal cual al build) porque HostGator no puede
 * ejecutar nada del build de Astro — esto es lo único server-side del
 * sitio. Ver CLAUDE.md.
 *
 * El envío usa la API de Resend (no mail() nativo de PHP): mail() reportaba
 * éxito pero el correo nunca llegaba a Gmail, ni a spam, con SPF/DKIM bien
 * configurados — típico problema de reputación de la IP compartida de
 * HostGator, no algo arreglable por config. Resend saca el envío del Exim
 * local del hosting. Ver ROADMAP.md.
 */

$destinatario = 'nesthora@gmail.com';
$sitio = 'https://nestorhoracio.com';

function volver($query) {
    global $sitio;
    header("Location: $sitio/contacto/?$query", true, 303);
    exit;
}

// Lee un campo del POST como texto. Un bot puede mandar campo[]=x, que
// llega como array y rompería trim().
function campo($nombre) {
    $valor = $_POST[$nombre] ?? '';
    return is_string($valor) ? trim($valor) : '';
}

// config*.php no se commitean (ver .gitignore): los genera el workflow de
// deploy a partir de los secrets de GitHub.
function clave($archivo) {
    $ruta = __DIR__ . '/' . $archivo;
    return file_exists($ruta) ? (string) require $ruta : '';
}

// Valida el token de Turnstile contra Cloudflare, sin mandar la IP. Ante
// cualquier duda (falta algo, no responde, respuesta rara) devuelve false.
function turnstileValido($token) {
    $secreta = clave('config-turnstile.php');
    if ($secreta === '' || $token === '' || strlen($token) > 2048) {
        return false;
    }
    $ch = curl_init('https://challenges.cloudflare.com/turnstile/v0/siteverify');
    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 10,
        CURLOPT_POSTFIELDS => http_build_query(['secret' => $secreta, 'response' => $token]),
    ]);
    $respuesta = curl_exec($ch);
    $http = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    if ($respuesta === false || $http !== 200) {
        return false;
    }
    $datos = json_decode($respuesta, true);
    return is_array($datos) && ($datos['success'] ?? false) === true;
}

// Largo en caracteres, contando cada salto de línea como uno (igual que
// maxlength en el navegador, que después manda \r\n).
function largo($texto) {
    return mb_strlen(str_replace("\r\n", "\n", $texto), 'UTF-8');
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    volver('error=metodo');
}

// Solo se aceptan envíos hechos desde el propio sitio.
$origen = $_SERVER['HTTP_ORIGIN'] ?? $_SERVER['HTTP_REFERER'] ?? '';
$host = strtolower((string) parse_url($origen, PHP_URL_HOST));
if ($host !== 'nestorhoracio.com' && $host !== 'www.nestorhoracio.com') {
    volver('error=verificacion');
}

// Honeypot: campo invisible para humanos. Si viene lleno, es un bot —
// fingimos éxito para no darle feedback de que lo detectamos.
if (!empty($_POST['website'])) {
    volver('ok=1');
}

// Throttle simple: no más de un envío cada 20s desde el mismo navegador.
// La cookie se guarda recién al enviar, así un intento rechazado no frena
// el reintento.
if (isset($_COOKIE['nh_last_submit']) && (time() - (int) $_COOKIE['nh_last_submit']) < 20) {
    volver('error=espera');
}

// Segundos desde que cargó la página (los completa el script de /contacto/).
$segundos = campo('segundos');
if (!ctype_digit($segundos) || (int) $segundos < 3) {
    volver('error=verificacion');
}

if (!turnstileValido(campo('cf-turnstile-response'))) {
    volver('error=verificacion');
}

$nombre = campo('nombre');
$email = campo('email');
$mensaje = campo('mensaje');

if ($nombre === '' || $email === '' || $mensaje === '') {
    volver('error=incompleto');
}

// Spam típico con acortadores: se finge éxito y no se envía. Los bordes
// evitan falsos positivos (ej. "test.com" contiene "t.co").
$texto = "$nombre\n$mensaje";
if (preg_match('~(?<![a-z0-9-])(gocut\.cc|interloop\.ro|bit\.ly|tinyurl|t\.co|telegra\.ph)(?![a-z0-9-])~i', $texto)) {
    volver('ok=1');
}

if (preg_match_all('~(?:https?://|www\.)\S+~i', $texto) > 2) {
    volver('error=enlaces');
}

if (largo($nombre) > 80 || largo($email) > 120 || largo($mensaje) > 3000) {
    volver('error=largo');
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    volver('error=email');
}

// Si falta config.php (deploy sin configurar todavía), fallar en vez de
// intentar mail() de nuevo.
$apiKey = clave('config.php');
if ($apiKey === '') {
    volver('error=envio');
}

setcookie('nh_last_submit', (string) time(), time() + 3600, '/');

$asunto = 'Nuevo mensaje de contacto — nestorhoracio.com';
$cuerpo = "Nombre: $nombre\n" .
          "Email: $email\n\n" .
          "Mensaje:\n$mensaje\n";

// From con el dominio propio (mejor entregabilidad); Reply-To al
// visitante para poder responderle directo desde el mail.
$payload = json_encode([
    'from' => 'Formulario nestorhoracio.com <noreply@send.nestorhoracio.com>',
    'to' => [$destinatario],
    'reply_to' => $email,
    'subject' => $asunto,
    'text' => $cuerpo,
]);

$ch = curl_init('https://api.resend.com/emails');
curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT => 10,
    CURLOPT_HTTPHEADER => [
        'Authorization: Bearer ' . $apiKey,
        'Content-Type: application/json',
    ],
    CURLOPT_POSTFIELDS => $payload,
]);
curl_exec($ch);
$http = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

volver(($http >= 200 && $http < 300) ? 'ok=1' : 'error=envio');
