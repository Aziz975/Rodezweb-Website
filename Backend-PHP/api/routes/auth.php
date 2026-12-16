<?php
/* /api/auth/... */

function find_admin_by_email($email)
{
    return row(
        'SELECT id, name, email, password_hash, token_version, is_active FROM admins WHERE email = ? LIMIT 1',
        [$email]
    );
}

function public_admin(array $a)
{
    return ['id' => (int) $a['id'], 'name' => $a['name'], 'email' => $a['email']];
}

// POST /api/auth/login
function auth_login()
{
    $limitMsg = 'Too many sign-in attempts. Try again in 15 minutes.';
    rate_check('login', 10, $limitMsg);

    try {
        $body = input();
        $email = normalize_email($body['email'] ?? null);
        $password = $body['password'] ?? null;

        if (!is_valid_email($email) || !is_string($password) || $password === '') {
            throw new HttpError(400, 'Enter a valid email and password.');
        }

        $admin = find_admin_by_email($email);
        $matches = check_password($password, $admin ? $admin['password_hash'] : DUMMY_HASH);

        if (!$admin || !$matches || !(int) $admin['is_active']) {
            throw new HttpError(401, 'Invalid email or password.');
        }
    } catch (HttpError $e) {
        rate_hit('login'); // only failed attempts count
        throw $e;
    }

    q('UPDATE admins SET last_login_at = NOW() WHERE id = ?', [$admin['id']]);

    $token = sign_token($admin);
    set_auth_cookie($token);
    send_json(['message' => 'Signed in successfully.', 'token' => $token, 'admin' => public_admin($admin)]);
}

// POST /api/auth/logout
function auth_logout()
{
    clear_auth_cookie();
    send_json(['message' => 'Signed out.']);
}

// GET /api/auth/me  and  /api/auth/profile
function auth_me()
{
    send_json(['admin' => require_admin()]);
}

// POST /api/auth/change-password
// Works from the login screen: verifies email + current password, so no session is needed.
function auth_change_password()
{
    $limitMsg = 'Too many password change attempts. Try again in 15 minutes.';
    rate_check('change-password', 5, $limitMsg);

    try {
        $body = input();
        $email = normalize_email($body['email'] ?? null);
        $current = $body['currentPassword'] ?? null;
        $new = $body['newPassword'] ?? null;
        $confirm = array_key_exists('confirmPassword', $body) ? $body['confirmPassword'] : null;

        if (!is_valid_email($email) || !is_string($current) || $current === '') {
            throw new HttpError(400, 'Enter your admin email and current password.');
        }
        if (!is_string($new) || ulen($new) < PASSWORD_MIN) {
            throw new HttpError(400, 'New password must contain at least ' . PASSWORD_MIN . ' characters.');
        }
        if (ulen($new) > PASSWORD_MAX) {
            throw new HttpError(400, 'New password must be at most ' . PASSWORD_MAX . ' characters.');
        }
        if ($confirm !== null && $confirm !== $new) {
            throw new HttpError(400, 'New password and confirmation do not match.');
        }
        if (strlen($new) > 72) {
            throw new HttpError(400, 'New password must not exceed 72 UTF-8 bytes.');
        }
        if ($new === $current) {
            throw new HttpError(400, 'New password must be different from the current password.');
        }

        $admin = find_admin_by_email($email);
        $matches = check_password($current, $admin ? $admin['password_hash'] : DUMMY_HASH);
        if (!$admin || !$matches || !(int) $admin['is_active']) {
            throw new HttpError(401, 'Email or current password is incorrect.');
        }
    } catch (HttpError $e) {
        rate_hit('change-password');
        throw $e;
    }

    // Bumping token_version invalidates every existing session for this admin.
    q(
        'UPDATE admins SET password_hash = ?, token_version = token_version + 1, password_changed_at = NOW() WHERE id = ?',
        [hash_password($new), $admin['id']]
    );

    clear_auth_cookie();
    send_json(['message' => 'Password updated. Sign in with your new password.']);
}
