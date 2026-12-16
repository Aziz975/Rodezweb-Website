<?php
/*
 * GET /api/install?key=YOUR_INSTALL_KEY
 *
 * One-time setup on the live server: creates any missing tables and, if the
 * admins table is empty, the first admin account from config.php.
 * Disabled while install_key in config.php is empty. Empty it again after use.
 */

function install_run()
{
    $key = (string) config('install_key', '');
    $given = (string) (query_param('key') ?? '');
    if ($key === '' || !hash_equals($key, $given)) {
        throw new HttpError(404, 'Route not found: GET /api/install');
    }

    // 1. Tables (every statement is IF NOT EXISTS / only-if-empty, so re-running is safe)
    $sql = file_get_contents(__DIR__ . '/../lib/schema.sql');
    $sql = preg_replace('/^\s*--.*$/m', '', $sql);
    $created = 0;
    foreach (array_filter(array_map('trim', explode(';', $sql))) as $stmt) {
        db()->exec($stmt);
        $created++;
    }

    // 2. First admin (only when there is none yet)
    $count = (int) row('SELECT COUNT(*) AS n FROM admins')['n'];
    $adminMsg = "Admins table already has $count account(s); none created.";

    if ($count === 0) {
        $admin = (array) config('first_admin', []);
        $email = normalize_email($admin['email'] ?? '');
        $password = (string) ($admin['password'] ?? '');
        $name = trim((string) ($admin['name'] ?? 'Admin')) ?: 'Admin';

        if (!is_valid_email($email)) throw new HttpError(400, 'Set first_admin.email in config.php.');
        if (ulen($password) < PASSWORD_MIN || strlen($password) > 72) {
            throw new HttpError(400, 'first_admin.password in config.php must be 8 to 72 characters.');
        }

        q('INSERT INTO admins (name, email, password_hash) VALUES (?, ?, ?)', [$name, $email, hash_password($password)]);
        $adminMsg = "Admin account created for $email. Sign in at /admin, then change the password.";
    }

    send_json([
        'success' => true,
        'message' => "Database ready ($created statements run). $adminMsg Now set install_key to '' in api/config.php.",
    ]);
}
