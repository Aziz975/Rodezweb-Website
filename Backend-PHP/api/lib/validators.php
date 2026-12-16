<?php

const PASSWORD_MIN = 8;
const PASSWORD_MAX = 72; // bcrypt only uses the first 72 bytes

function normalize_email($value)
{
    return is_string($value) ? strtolower(trim($value)) : '';
}

function is_valid_email($email)
{
    return $email !== '' && strlen($email) <= 255 && preg_match('/^[^\s@]+@[^\s@]+\.[^\s@]+$/u', $email) === 1;
}

function slugify($text)
{
    $text = (string) $text;
    if (class_exists('Normalizer')) {
        // é -> e + accent mark, then drop the mark (needs the intl extension)
        $text = Normalizer::normalize($text, Normalizer::FORM_KD);
        $text = preg_replace('/\p{Mn}/u', '', $text);
    } else {
        // Hosts without intl: map common accented letters by hand
        $text = strtr($text, [
            'À'=>'A','Á'=>'A','Â'=>'A','Ã'=>'A','Ä'=>'A','Å'=>'A','Ç'=>'C','È'=>'E','É'=>'E','Ê'=>'E','Ë'=>'E',
            'Ì'=>'I','Í'=>'I','Î'=>'I','Ï'=>'I','Ñ'=>'N','Ò'=>'O','Ó'=>'O','Ô'=>'O','Õ'=>'O','Ö'=>'O','Ø'=>'O',
            'Ù'=>'U','Ú'=>'U','Û'=>'U','Ü'=>'U','Ý'=>'Y','à'=>'a','á'=>'a','â'=>'a','ã'=>'a','ä'=>'a','å'=>'a',
            'ç'=>'c','è'=>'e','é'=>'e','ê'=>'e','ë'=>'e','ì'=>'i','í'=>'i','î'=>'i','ï'=>'i','ñ'=>'n','ò'=>'o',
            'ó'=>'o','ô'=>'o','õ'=>'o','ö'=>'o','ø'=>'o','ù'=>'u','ú'=>'u','û'=>'u','ü'=>'u','ý'=>'y','ÿ'=>'y',
            'Ā'=>'A','ā'=>'a','Ē'=>'E','ē'=>'e','Ī'=>'I','ī'=>'i','Ō'=>'O','ō'=>'o','Ū'=>'U','ū'=>'u',
            'Ś'=>'S','ś'=>'s','Š'=>'S','š'=>'s','Ž'=>'Z','ž'=>'z','Č'=>'C','č'=>'c','Ł'=>'L','ł'=>'l',
        ]);
    }
    $text = strtolower($text);
    $text = preg_replace('/[^a-z0-9]+/', '-', $text);
    $text = trim($text, '-');
    return substr($text, 0, 200);
}

function valid_http_url($v)
{
    if ($v === '' || strlen($v) > 500) return false;
    if (!filter_var($v, FILTER_VALIDATE_URL)) return false;
    $scheme = strtolower((string) parse_url($v, PHP_URL_SCHEME));
    return $scheme === 'http' || $scheme === 'https';
}

// True for a JSON-style list (not an object).
function is_list_array($v)
{
    return is_array($v) && ($v === [] || array_keys($v) === range(0, count($v) - 1));
}
