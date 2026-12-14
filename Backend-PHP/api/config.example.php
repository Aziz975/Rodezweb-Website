<?php
/*
 * Copy this file to config.php (same folder) and fill in your live values.
 * config.php can never be opened from a browser (api/.htaccess routes everything to index.php).
 */
return [
    // 'production' hides internal error details from visitors. Use 'development' only on your own PC.
    'environment' => 'production',

    // cPanel -> MySQL Databases. cPanel prefixes names with your account name,
    // e.g. database "cpuser_rodezweb", user "cpuser_admin".
    'db' => [
        'host' => 'localhost',
        'port' => 3306,
        'name' => 'cpuser_rodezweb',
        'user' => 'cpuser_dbuser',
        'password' => 'CHANGE_ME',
    ],

    // Long random string (64+ characters). Changing it signs every admin out.
    // Generate one: https://www.random.org/strings/  or  node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
    'jwt_secret' => 'CHANGE_ME_TO_A_LONG_RANDOM_STRING_AT_LEAST_32_CHARACTERS',

    'session_hours' => 24,
    'cookie_name' => 'rodezweb_admin_token',
    // lax  = site and API on the same domain (the normal cPanel setup)
    // none = API on a different domain (needs HTTPS)
    'cookie_samesite' => 'lax',

    // Only needed if the frontend runs on a DIFFERENT domain than the API,
    // e.g. ['https://www.rodezweb.com']. Same-domain requests are always allowed.
    'allowed_origins' => [],

    'timezone' => 'Asia/Kolkata',

    // Where public images live. Default: public_html/uploads (next to the api folder).
    // 'uploads_dir' => __DIR__ . '/../uploads',

    // One-time setup: set a random key, open https://yourdomain.com/api/install?key=THAT_KEY once,
    // then set it back to '' (empty disables the installer).
    'install_key' => '',
    'first_admin' => [
        'name' => 'Rodezweb Admin',
        'email' => 'admin@example.com',
        'password' => 'ChangeMe@123',
    ],
];
