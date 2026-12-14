<?php
/*
 * Admin sessions: a signed JWT (HS256) in an httpOnly cookie, or a Bearer header.
 * token_version (tv) changes when the password changes, which signs out old sessions.
 */

// Compared against when an email is unknown, so response time doesn't reveal valid emails.
const DUMMY_HASH = '$2b$12$.ePkBHF4A7/llo9BdWeyHOgrunV9ANW7p9zZq1roXTNSpI/4DDTwW';

function b64url_encode($data)
{
    return rtrim(strtr(base64_encode($data), '+/', '-_'), '=');
}

function b64url_decode($data)
{
    $pad = strlen($data) % 4;
    if ($pad) $data .= str_repeat('=', 4 - $pad);
    return base64_decode(strtr($data, '-_', '+/'), true);
}

function jwt_secret()
{
    $secret = (string) config('jwt_secret', '');
    if (strlen($secret) < 32) {
        throw new HttpError(500, 'jwt_secret in api/config.php must be at least 32 characters long.');
    }
    return $secret;
}

function session_hours()
{
    return max(1, (int) config('session_hours', 24));
}

function sign_token(array $admin)
{
    $now = time();
    $header = b64url_encode(json_encode(['alg' => 'HS256', 'typ' => 'JWT']));
    $payload = b64url_encode(json_encode([
        'sub' => (int) $admin['id'],
        'tv' => (int) $admin['token_version'],
        'iat' => $now,
        'exp' => $now + session_hours() * 3600,
    ]));
    $sig = b64url_encode(hash_hmac('sha256', "$header.$payload", jwt_secret(), true));
    return "$header.$payload.$sig";
}

// Returns the payload, or null when the token is invalid or expired.
function verify_token($token)
{
    $parts = explode('.', (string) $token);
    if (count($parts) !== 3) return null;
    list($header, $payload, $sig) = $parts;

    $expected = b64url_encode(hash_hmac('sha256', "$header.$payload", jwt_secret(), true));
    if (!hash_equals($expected, $sig)) return null;

    $h = json_decode((string) b64url_decode($header), true);
    if (!is_array($h) || ($h['alg'] ?? '') !== 'HS256') return null;

    $data = json_decode((string) b64url_decode($payload), true);
    if (!is_array($data) || !isset($data['exp']) || $data['exp'] < time()) return null;
    return $data;
}

function cookie_name()
{
    return (string) config('cookie_name', 'rodezweb_admin_token');
}

function cookie_options($expires)
{
    $sameSite = strtolower((string) config('cookie_samesite', 'lax'));
    if (!in_array($sameSite, ['lax', 'strict', 'none'], true)) $sameSite = 'lax';
    return [
        'expires' => $expires,
        'path' => '/',
        'secure' => is_https() || $sameSite === 'none', // SameSite=None requires Secure
        'httponly' => true,
        'samesite' => ucfirst($sameSite),
    ];
}

function set_auth_cookie($token)
{
    setcookie(cookie_name(), $token, cookie_options(time() + session_hours() * 3600));
}

function clear_auth_cookie()
{
    setcookie(cookie_name(), '', cookie_options(time() - 3600));
}

function bearer_token()
{
    $header = $_SERVER['HTTP_AUTHORIZATION'] ?? $_SERVER['REDIRECT_HTTP_AUTHORIZATION'] ?? '';
    if ($header === '' && function_exists('getallheaders')) {
        foreach (getallheaders() as $k => $v) {
            if (strtolower($k) === 'authorization') $header = $v;
        }
    }
    return str_starts_with($header, 'Bearer ') ? substr($header, 7) : null;
}

// Protects admin-only routes. Returns ['id', 'name', 'email'].
function require_admin()
{
    static $admin = null;
    if ($admin !== null) return $admin;

    $token = $_COOKIE[cookie_name()] ?? bearer_token();
    if (!$token) throw new HttpError(401, 'Authentication required.');

    $payload = verify_token($token);
    if (!$payload) throw new HttpError(401, 'Session expired. Please sign in again.');

    $row = row('SELECT id, name, email, token_version, is_active FROM admins WHERE id = ? LIMIT 1', [(int) $payload['sub']]);
    if (!$row || !(int) $row['is_active'] || (int) $row['token_version'] !== (int) ($payload['tv'] ?? -1)) {
        throw new HttpError(401, 'Session expired. Please sign in again.');
    }

    $admin = ['id' => (int) $row['id'], 'name' => $row['name'], 'email' => $row['email']];
    return $admin;
}

// Accepts hashes made by Node's bcrypt ($2b$) as well as PHP's ($2y$): same algorithm.
function check_password($password, $hash)
{
    if (str_starts_with($hash, '$2b$') || str_starts_with($hash, '$2a$')) {
        $hash = '$2y$' . substr($hash, 4);
    }
    return password_verify($password, $hash);
}

function hash_password($password)
{
    return password_hash($password, PASSWORD_BCRYPT, ['cost' => 12]);
}
