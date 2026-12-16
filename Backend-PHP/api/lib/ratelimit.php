<?php
/*
 * Simple per-IP rate limiting with small files in api/storage/ratelimit.
 * Window: 15 minutes (same limits as the Node version).
 */

const RATE_WINDOW = 900;

function rate_file($name)
{
    $dir = storage_dir() . '/ratelimit';
    if (!is_dir($dir)) @mkdir($dir, 0755, true);
    return $dir . '/' . sha1($name . '|' . client_ip()) . '.json';
}

// Runs $fn on the list of recent hit times under a file lock; saves what it returns.
function rate_update($name, callable $fn)
{
    $file = rate_file($name);
    $fp = @fopen($file, 'c+');
    if (!$fp) return []; // storage not writable: fail open rather than block the site

    flock($fp, LOCK_EX);
    $hits = json_decode((string) stream_get_contents($fp), true);
    $cutoff = time() - RATE_WINDOW;
    $hits = array_values(array_filter(is_array($hits) ? $hits : [], function ($t) use ($cutoff) {
        return $t > $cutoff;
    }));

    $result = $fn($hits);

    ftruncate($fp, 0);
    rewind($fp);
    fwrite($fp, json_encode($result));
    flock($fp, LOCK_UN);
    fclose($fp);
    return $result;
}

// Throws 429 when the limit is already reached.
function rate_check($name, $max, $message)
{
    $hits = rate_update($name, function ($hits) { return $hits; });
    if (count($hits) >= $max) {
        header('Retry-After: ' . RATE_WINDOW);
        throw new HttpError(429, $message);
    }
}

function rate_hit($name)
{
    rate_update($name, function ($hits) {
        $hits[] = time();
        return $hits;
    });
}

// Check and count in one go.
function rate_limit($name, $max, $message)
{
    rate_check($name, $max, $message);
    rate_hit($name);
}

// Occasionally delete old files so the folder doesn't grow forever.
function rate_cleanup()
{
    if (random_int(1, 200) !== 1) return;
    foreach (glob(storage_dir() . '/ratelimit/*.json') ?: [] as $f) {
        if (@filemtime($f) < time() - RATE_WINDOW) @unlink($f);
    }
}
