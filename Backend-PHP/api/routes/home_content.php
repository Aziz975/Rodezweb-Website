<?php
/*
 * Editable home page content: hero text and the phone video in BrandShowcase.
 *   GET    /api/home-content         public, used by the website
 *   PUT    /api/home-content/hero    admin, JSON with the text fields
 *   POST   /api/home-content/video   admin, multipart with a "video" file
 *   DELETE /api/home-content/video   admin, back to the website's built-in video
 * Nothing saved yet = null, and the website then shows its built-in content.
 */

const HOME_VIDEO_MAX_MB = 50;

// field => [label, max length, required]
const HOME_HERO_FIELDS = [
    'badge' => ['Badge', 100, false],
    'line1' => ['Heading line 1', 120, true],
    'highlight' => ['Highlighted line', 120, false],
    'line3' => ['Heading line 3', 120, false],
    'underline' => ['Underlined words', 80, false],
    'description' => ['Description', 500, false],
    'button1' => ['Left button', 40, false],
    'button2' => ['Right button', 40, false],
];

// ---------------- STORAGE (table site_content) ----------------

function home_content_read()
{
    $saved = [];
    try {
        foreach (rows("SELECT content_key, content_value FROM site_content WHERE content_key IN ('home_hero', 'home_video')") as $r) {
            $saved[$r['content_key']] = $r['content_value'];
        }
    } catch (PDOException $e) {
        if ($e->getCode() !== '42S02') throw $e; // 42S02 = table not created yet
    }
    return [
        'hero' => !empty($saved['home_hero']) ? json_decode($saved['home_hero'], true) : null,
        'video' => !empty($saved['home_video']) ? $saved['home_video'] : null,
    ];
}

// The table is created on the first save, so a live database needs no manual step.
function home_content_write($key, $value)
{
    db()->exec('CREATE TABLE IF NOT EXISTS site_content (
        content_key VARCHAR(60) NOT NULL,
        content_value TEXT NULL,
        updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        PRIMARY KEY (content_key)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci');
    q('INSERT INTO site_content (content_key, content_value) VALUES (?, ?)
       ON DUPLICATE KEY UPDATE content_value = VALUES(content_value)', [$key, $value]);
}

// ---------------- ROUTES ----------------

// GET /api/home-content
function home_content_get()
{
    header('Cache-Control: no-cache');
    send_json(['success' => true, 'data' => home_content_read()]);
}

// PUT /api/home-content/hero
function home_hero_update()
{
    require_admin();
    $body = input();
    $hero = [];
    $errors = [];

    foreach (HOME_HERO_FIELDS as $key => list($label, $max, $required)) {
        $value = is_string($body[$key] ?? null) ? trim($body[$key]) : '';
        if ($required && $value === '') $errors[$key] = "$label is required.";
        elseif (ulen($value) > $max) $errors[$key] = "$label must be $max characters or fewer.";
        $hero[$key] = $value;
    }
    if ($errors) throw new HttpError(400, implode(' ', $errors), $errors);

    home_content_write('home_hero', json_encode($hero, JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE));
    send_json(['success' => true, 'message' => 'Hero text updated.', 'data' => home_content_read()]);
}

// POST /api/home-content/video
function home_video_upload()
{
    require_admin();

    // The hosting's own PHP limits can be lower than ours (see api/.user.ini).
    $limitMb = HOME_VIDEO_MAX_MB;
    foreach (['upload_max_filesize', 'post_max_size'] as $setting) {
        $bytes = ini_bytes(ini_get($setting));
        if ($bytes > 0) $limitMb = min($limitMb, (int) floor($bytes / 1048576));
    }
    $tooLarge = "The video must be smaller than $limitMb MB.";

    // PHP silently drops the whole body when it is over post_max_size.
    $postMax = ini_bytes(ini_get('post_max_size'));
    if ($postMax > 0 && (int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > $postMax) throw new HttpError(413, $tooLarge);

    $f = $_FILES['video'] ?? null;
    if (!$f || is_array($f['error']) || $f['error'] === UPLOAD_ERR_NO_FILE) {
        throw new HttpError(400, 'Please choose a video to upload.');
    }
    if ($f['error'] === UPLOAD_ERR_INI_SIZE || $f['error'] === UPLOAD_ERR_FORM_SIZE || $f['size'] > HOME_VIDEO_MAX_MB * 1048576) {
        throw new HttpError(413, $tooLarge);
    }
    if ($f['error'] !== UPLOAD_ERR_OK || !is_uploaded_file($f['tmp_name'])) {
        throw new HttpError(400, 'Upload failed. Please try again.');
    }

    // Reads the real file signature; the name and MIME type sent by the browser can be wrong.
    $head = (string) file_get_contents($f['tmp_name'], false, null, 0, 12);
    if (substr($head, 4, 4) === 'ftyp' && substr($head, 8, 4) !== 'qt  ') $ext = '.mp4';
    elseif (str_starts_with($head, "\x1A\x45\xDF\xA3")) $ext = '.webm';
    else throw new HttpError(400, 'Only MP4 or WebM videos are allowed.');

    $dir = uploads_dir() . '/home';
    if (!is_dir($dir) && !mkdir($dir, 0755, true)) throw new HttpError(500, 'Upload folder cannot be created.');
    $name = 'phone-' . round(microtime(true) * 1000) . '-' . bin2hex(random_bytes(4)) . $ext;
    if (!move_uploaded_file($f['tmp_name'], "$dir/$name")) {
        throw new HttpError(500, 'Could not save the uploaded file. Check folder permissions.');
    }
    @chmod("$dir/$name", 0644);

    try {
        $previous = home_content_read()['video'];
        home_content_write('home_video', "/uploads/home/$name");
    } catch (Exception $e) {
        remove_upload("/uploads/home/$name");
        throw $e;
    }

    remove_upload($previous); // only after the new one is live
    send_json(['success' => true, 'message' => 'Phone video updated.', 'data' => home_content_read()]);
}

// DELETE /api/home-content/video
function home_video_reset()
{
    require_admin();
    $video = home_content_read()['video'];
    if ($video) {
        home_content_write('home_video', null);
        remove_upload($video);
    }
    send_json(['success' => true, 'message' => 'The original video is back.', 'data' => home_content_read()]);
}
