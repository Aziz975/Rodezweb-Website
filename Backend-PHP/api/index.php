<?php
/*
 * Rodezweb API — single entry point. api/.htaccess sends every /api/* request here.
 * Same URLs and JSON responses as the old Node/Express backend.
 */

require __DIR__ . '/lib/bootstrap.php';
require __DIR__ . '/lib/validators.php';
require __DIR__ . '/lib/auth.php';
require __DIR__ . '/lib/ratelimit.php';
require __DIR__ . '/lib/xlsx.php';
require __DIR__ . '/routes/auth.php';
require __DIR__ . '/routes/blogs.php';
require __DIR__ . '/routes/hero.php';
require __DIR__ . '/routes/home_content.php';
require __DIR__ . '/routes/careers.php';
require __DIR__ . '/routes/contact.php';
require __DIR__ . '/routes/install.php';

ini_set('display_errors', is_prod() ? '0' : '1');
error_reporting(E_ALL);
date_default_timezone_set((string) config('timezone', 'Asia/Kolkata'));

security_headers();
handle_cors();

// Path relative to the folder this file lives in: /api/blogs/x -> /blogs/x
$uri = (string) parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH);
$base = rtrim(str_replace('\\', '/', dirname($_SERVER['SCRIPT_NAME'] ?? '/api/index.php')), '/');
$path = ($base !== '' && str_starts_with($uri, $base)) ? substr($uri, strlen($base)) : $uri;
$path = '/' . trim($path, '/');
if ($path === '/index.php') $path = '/';

$routes = [
    ['GET',    '#^/health$#',                                  function () { send_json(['status' => 'ok']); }],
    ['GET',    '#^/install$#',                                 'install_run'],

    ['POST',   '#^/auth/login$#',                              'auth_login'],
    ['POST',   '#^/auth/logout$#',                             'auth_logout'],
    ['GET',    '#^/auth/(me|profile)$#',                       function () { auth_me(); }],
    ['POST',   '#^/auth/change-password$#',                    'auth_change_password'],

    ['GET',    '#^/blogs$#',                                   'blogs_list_published'],
    ['GET',    '#^/blogs/([^/]+)$#',                           'blogs_get_published'],

    ['POST',   '#^/admin/blogs/upload$#',                      'admin_blog_upload'],
    ['GET',    '#^/admin/blogs$#',                             'admin_blog_list'],
    ['POST',   '#^/admin/blogs$#',                             'admin_blog_create'],
    ['GET',    '#^/admin/blogs/(\d+)$#',                       'admin_blog_get'],
    ['PUT',    '#^/admin/blogs/(\d+)$#',                       'admin_blog_update'],
    ['POST',   '#^/admin/blogs/(\d+)$#',                       'admin_blog_update'], // multipart edits
    ['DELETE', '#^/admin/blogs/(\d+)$#',                       'admin_blog_delete'],

    ['GET',    '#^/hero$#',                                    'hero_get'],
    ['PUT',    '#^/hero$#',                                    'hero_update'],
    ['POST',   '#^/hero$#',                                    'hero_update'],         // multipart with image

    ['GET',    '#^/home-content$#',                            'home_content_get'],
    ['PUT',    '#^/home-content/hero$#',                       'home_hero_update'],
    ['POST',   '#^/home-content/video$#',                      'home_video_upload'],
    ['DELETE', '#^/home-content/video$#',                      'home_video_reset'],

    ['GET',    '#^/careers$#',                                 'careers_list_open'],
    ['GET',    '#^/careers/([^/]+)$#',                         'careers_get_open'],
    ['POST',   '#^/careers/([^/]+)/apply$#',                   'careers_apply'],

    ['GET',    '#^/admin/careers/jobs$#',                      'admin_jobs_list'],
    ['POST',   '#^/admin/careers/jobs$#',                      'admin_job_create'],
    ['PUT',    '#^/admin/careers/jobs/(\d+)$#',                'admin_job_update'],
    ['DELETE', '#^/admin/careers/jobs/(\d+)$#',                'admin_job_delete'],
    ['GET',    '#^/admin/careers/applications/export$#',       'admin_applications_export'],
    ['GET',    '#^/admin/careers/applications$#',              'admin_applications_list'],
    ['GET',    '#^/admin/careers/applications/(\d+)/resume$#', 'admin_application_resume'],
    ['PATCH',  '#^/admin/careers/applications/(\d+)$#',        'admin_application_status'],
    ['DELETE', '#^/admin/careers/applications/(\d+)$#',        'admin_application_delete'],

    ['POST',   '#^/contact$#',                                 'contact_send'],
    ['GET',    '#^/admin/messages$#',                          'admin_messages_list'],
    ['PATCH',  '#^/admin/messages/(\d+)$#',                    'admin_message_status'],
    ['DELETE', '#^/admin/messages/(\d+)$#',                    'admin_message_delete'],
];

try {
    if ($path !== '/health') {
        rate_limit('api', 300, 'Too many requests. Please slow down.');
        rate_cleanup();
    }

    foreach ($routes as $r) {
        list($m, $pattern, $handler) = $r;
        if ($m === method() && preg_match($pattern, $path, $match)) {
            array_shift($match);
            call_user_func_array($handler, array_map('rawurldecode', $match));
            exit;
        }
    }

    throw new HttpError(404, 'Route not found: ' . method() . ' ' . ($_SERVER['REQUEST_URI'] ?? $path));
} catch (HttpError $e) {
    $out = ['message' => $e->getMessage()];
    if ($e->details) $out['errors'] = $e->details;
    send_json($out, $e->status);
} catch (Throwable $e) {
    error_log('[api] ' . $e->getMessage() . ' in ' . $e->getFile() . ':' . $e->getLine());
    send_json(['message' => is_prod() ? 'Something went wrong on the server.' : $e->getMessage()], 500);
}
