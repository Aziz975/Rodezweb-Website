<?php
/*
 * Core helpers shared by every route: config, database, JSON responses,
 * request input, errors, CORS and file uploads.
 * Plain PHP 7.4+ (no Composer needed), so it runs on any cPanel host.
 */

define('API_ROOT', dirname(__DIR__));

// ---------- PHP < 8 polyfills ----------
if (!function_exists('str_starts_with')) {
    function str_starts_with($haystack, $needle)
    {
        return $needle === '' || strncmp($haystack, $needle, strlen($needle)) === 0;
    }
}
if (!function_exists('str_contains')) {
    function str_contains($haystack, $needle)
    {
        return $needle === '' || strpos($haystack, $needle) !== false;
    }
}

// ---------- Errors ----------
class HttpError extends Exception
{
    public $status;
    public $details;

    public function __construct($status, $message, $details = null)
    {
        parent::__construct($message);
        $this->status = (int) $status;
        $this->details = $details;
    }
}

// ---------- Config ----------
function config($key = null, $default = null)
{
    static $cfg = null;
    if ($cfg === null) {
        $file = API_ROOT . '/config.php';
        if (!is_file($file)) {
            send_json(['message' => 'Server is not configured: api/config.php is missing. Copy config.example.php to config.php and fill it in.'], 500);
        }
        $cfg = require $file;
        if (!is_array($cfg)) {
            send_json(['message' => 'api/config.php must return an array.'], 500);
        }
    }
    if ($key === null) return $cfg;
    return array_key_exists($key, $cfg) ? $cfg[$key] : $default;
}

function is_prod()
{
    return config('environment', 'production') === 'production';
}

function uploads_dir()
{
    $dir = config('uploads_dir') ?: API_ROOT . '/../uploads';
    return rtrim($dir, '/\\');
}

function storage_dir()
{
    return API_ROOT . '/storage';
}

// ---------- Database ----------
function db()
{
    static $pdo = null;
    if ($pdo === null) {
        $db = config('db');
        $dsn = sprintf(
            'mysql:host=%s;port=%d;dbname=%s;charset=utf8mb4',
            $db['host'],
            isset($db['port']) ? (int) $db['port'] : 3306,
            $db['name']
        );
        $pdo = new PDO($dsn, $db['user'], $db['password'], [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,   // real prepared statements, native int types
            PDO::MYSQL_ATTR_FOUND_ROWS => true,    // UPDATE reports matched rows, like the Node version
        ]);
    }
    return $pdo;
}

function q($sql, array $params = [])
{
    $stmt = db()->prepare($sql);
    $stmt->execute(array_values($params));
    return $stmt;
}

function rows($sql, array $params = [])
{
    return array_map('fix_row', q($sql, $params)->fetchAll());
}

function row($sql, array $params = [])
{
    $r = q($sql, $params)->fetch();
    return $r ? fix_row($r) : null;
}

// "2026-06-01 10:00:00" -> "2026-06-01T10:00:00" so every browser (incl. Safari) parses it.
function fix_row(array $r)
{
    foreach ($r as $k => $v) {
        if (is_string($v) && preg_match('/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/', $v)) {
            $r[$k] = str_replace(' ', 'T', $v);
        }
    }
    return $r;
}

// ---------- Responses ----------
function send_json($data, $status = 200)
{
    if (!headers_sent()) {
        http_response_code($status);
        header('Content-Type: application/json; charset=utf-8');
    }
    echo json_encode($data, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE);
    exit;
}

function security_headers()
{
    header('X-Content-Type-Options: nosniff');
    header('X-Frame-Options: SAMEORIGIN');
    header('Referrer-Policy: no-referrer');
    header('Cross-Origin-Resource-Policy: cross-origin');
    header_remove('X-Powered-By');
}

// ---------- Request ----------
function method()
{
    return strtoupper($_SERVER['REQUEST_METHOD'] ?? 'GET');
}

function is_https()
{
    return (!empty($_SERVER['HTTPS']) && strtolower($_SERVER['HTTPS']) !== 'off')
        || (($_SERVER['SERVER_PORT'] ?? '') === '443')
        || strtolower($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https';
}

function client_ip()
{
    return $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';
}

// Request body: JSON or form fields (multipart / urlencoded).
function input()
{
    static $body = null;
    if ($body !== null) return $body;

    $type = strtolower($_SERVER['CONTENT_TYPE'] ?? '');
    if (str_contains($type, 'application/json')) {
        $raw = file_get_contents('php://input');
        if (strlen($raw) > 2 * 1024 * 1024) throw new HttpError(413, 'Request body is too large.');
        if (trim($raw) === '') {
            $body = [];
        } else {
            $decoded = json_decode($raw, true);
            if (json_last_error() !== JSON_ERROR_NONE) throw new HttpError(400, 'Invalid JSON body.');
            $body = is_array($decoded) ? $decoded : [];
        }
    } else {
        $body = $_POST;
    }
    return $body;
}

function query_param($key)
{
    $v = $_GET[$key] ?? null;
    return is_string($v) ? $v : null;
}

// ---------- CORS ----------
// Same-origin requests (site and API on one domain) always pass.
// Other origins must be listed in config 'allowed_origins'.
function handle_cors()
{
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    if ($origin === '') return;

    $originHost = parse_url($origin, PHP_URL_HOST);
    $originPort = parse_url($origin, PHP_URL_PORT);
    $originHostPort = $originHost . ($originPort ? ':' . $originPort : '');
    $sameHost = strcasecmp($originHostPort, $_SERVER['HTTP_HOST'] ?? '') === 0;

    $allowed = array_map(function ($o) { return rtrim(trim($o), '/'); }, (array) config('allowed_origins', []));
    $devLocal = !is_prod() && preg_match('#^https?://(localhost|127\.0\.0\.1)(:\d+)?$#', $origin);

    if (!$sameHost && !in_array($origin, $allowed, true) && !$devLocal) {
        send_json(['message' => "Origin $origin is not allowed. Add it to allowed_origins in api/config.php."], 403);
    }

    header('Access-Control-Allow-Origin: ' . $origin);
    header('Access-Control-Allow-Credentials: true');
    header('Access-Control-Expose-Headers: Content-Disposition');
    header('Vary: Origin');

    if (method() === 'OPTIONS') {
        header('Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS');
        header('Access-Control-Allow-Headers: Content-Type, Authorization');
        header('Access-Control-Max-Age: 600');
        http_response_code(204);
        exit;
    }
}

// ---------- Text helpers ----------
// Character length (the Node version counted characters, not bytes).
function ulen($s)
{
    return preg_match_all('/./su', (string) $s);
}

function usubstr($s, $start, $len)
{
    if (function_exists('mb_substr')) return mb_substr($s, $start, $len, 'UTF-8');
    preg_match_all('/./su', $s, $m);
    return implode('', array_slice($m[0], $start, $len));
}

// Trimmed string from any scalar; '' for null / arrays.
function str_val($v)
{
    if (is_string($v)) return trim($v);
    if (is_bool($v)) return $v ? 'true' : 'false';
    if (is_int($v) || is_float($v)) return trim((string) $v);
    return '';
}

// ---------- Uploads ----------
function ini_bytes($val)
{
    $val = trim((string) $val);
    if ($val === '') return 0;
    $num = (float) $val;
    switch (strtolower(substr($val, -1))) {
        case 'g': $num *= 1024;
        // no break
        case 'm': $num *= 1024;
        // no break
        case 'k': $num *= 1024;
    }
    return (int) $num;
}

// PHP silently drops the whole body when it is over post_max_size.
function check_post_size()
{
    $len = (int) ($_SERVER['CONTENT_LENGTH'] ?? 0);
    $max = ini_bytes(ini_get('post_max_size'));
    if ($max > 0 && $len > $max) throw new HttpError(413, 'File size must be less than 5 MB.');
}

/*
 * Validates and stores one uploaded file.
 *   $kind = 'image'  -> PNG / JPG / WebP, checked by reading the real image data
 *   $kind = 'resume' -> PDF / DOC / DOCX, checked by extension + file signature
 * Returns the stored file name, or null when no file was sent.
 */
function save_upload($field, $dir, $kind, $namePrefix = '')
{
    if (empty($_FILES[$field]) || !is_array($_FILES[$field])) return null;
    $f = $_FILES[$field];
    if (is_array($f['error'])) throw new HttpError(400, 'Upload failed: send one file only.');

    if ($f['error'] === UPLOAD_ERR_NO_FILE) return null;
    if ($f['error'] === UPLOAD_ERR_INI_SIZE || $f['error'] === UPLOAD_ERR_FORM_SIZE) {
        throw new HttpError(413, 'File size must be less than 5 MB.');
    }
    if ($f['error'] !== UPLOAD_ERR_OK) throw new HttpError(400, 'Upload failed. Please try again.');
    if ($f['size'] > 5 * 1024 * 1024) throw new HttpError(413, 'File size must be less than 5 MB.');
    if (!is_uploaded_file($f['tmp_name'])) throw new HttpError(400, 'Upload failed. Please try again.');

    if ($kind === 'image') {
        $types = [IMAGETYPE_PNG => '.png', IMAGETYPE_JPEG => '.jpg'];
        if (defined('IMAGETYPE_WEBP')) $types[IMAGETYPE_WEBP] = '.webp';
        $info = @getimagesize($f['tmp_name']);
        if (!$info || !isset($types[$info[2]])) {
            throw new HttpError(400, 'Only PNG, JPG or WebP images are allowed.');
        }
        $ext = $types[$info[2]];
        $name = $namePrefix . round(microtime(true) * 1000) . '-' . random_int(0, 999999) . $ext;
    } else {
        $ext = strtolower('.' . pathinfo($f['name'], PATHINFO_EXTENSION));
        $head = (string) file_get_contents($f['tmp_name'], false, null, 0, 8);
        $ok = ($ext === '.pdf' && str_starts_with($head, '%PDF'))
            || ($ext === '.docx' && str_starts_with($head, "PK\x03\x04"))
            || ($ext === '.doc' && str_starts_with($head, "\xD0\xCF\x11\xE0"));
        if (!$ok) throw new HttpError(400, 'Résumé must be a PDF, DOC or DOCX file.');
        $name = round(microtime(true) * 1000) . '-' . bin2hex(random_bytes(8)) . $ext;
    }

    if (!is_dir($dir) && !mkdir($dir, 0755, true)) throw new HttpError(500, 'Upload folder cannot be created.');
    if (!move_uploaded_file($f['tmp_name'], $dir . '/' . $name)) {
        throw new HttpError(500, 'Could not save the uploaded file. Check folder permissions.');
    }
    @chmod($dir . '/' . $name, 0644);
    return $name;
}

// Deletes a public file only when it really is inside /uploads.
function remove_upload($publicPath)
{
    if (!is_string($publicPath) || !str_starts_with($publicPath, '/uploads/')) return;
    $root = realpath(uploads_dir());
    $file = realpath(uploads_dir() . substr($publicPath, strlen('/uploads')));
    if ($root && $file && str_starts_with($file, $root . DIRECTORY_SEPARATOR) && is_file($file)) {
        @unlink($file);
    }
}
