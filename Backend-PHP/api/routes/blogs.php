<?php
/*
 * Public:  GET /api/blogs, GET /api/blogs/{slug}
 * Admin:   /api/admin/blogs/...  (upload, list, create, get, update, delete)
 * Table:   blog_posts
 */

const BLOG_PUBLIC_COLUMNS = 'id, title, slug, description, excerpt, image, categories, tags, author_name,
    publication_date, read_time, seo_title, meta_description';

// JSON columns come back as arrays (as they did from Node's mysql2).
function blog_row($r)
{
    if (!$r) return $r;
    foreach (['categories', 'tags'] as $k) {
        if (array_key_exists($k, $r)) $r[$k] = json_array($r[$k]);
    }
    return $r;
}

function json_array($v)
{
    if (is_array($v)) return $v;
    if ($v === null || $v === '') return [];
    $d = json_decode((string) $v, true);
    return is_list_array($d) ? $d : [];
}

// ---------------- PUBLIC ----------------

// GET /api/blogs
function blogs_list_published()
{
    $posts = array_map('blog_row', rows(
        'SELECT ' . BLOG_PUBLIC_COLUMNS . " FROM blog_posts WHERE status = 'published'
         ORDER BY publication_date DESC, id DESC"
    ));
    send_json(['success' => true, 'count' => count($posts), 'posts' => $posts]);
}

// GET /api/blogs/{slug}
function blogs_get_published($slug)
{
    $post = blog_row(row(
        'SELECT ' . BLOG_PUBLIC_COLUMNS . ", content FROM blog_posts WHERE slug = ? AND status = 'published' LIMIT 1",
        [$slug]
    ));
    if (!$post) send_json(['success' => false, 'message' => 'Blog post not found.'], 404);
    send_json(['success' => true, 'post' => $post]);
}

// ---------------- HELPERS ----------------

function blog_unique_slug($base, $excludeId = 0)
{
    $root = slugify($base) ?: 'post';
    $candidate = $root;
    for ($n = 2; row('SELECT id FROM blog_posts WHERE slug = ? AND id <> ? LIMIT 1', [$candidate, (int) $excludeId]); $n++) {
        $candidate = "$root-$n";
    }
    return $candidate;
}

// Accepts a list or a JSON-encoded list (or "a,b,c" from older frontends).
function parse_string_list($value, $fieldName)
{
    if ($value === null || $value === '') return [];
    $parsed = $value;
    if (is_string($value)) {
        $parsed = json_decode($value, true);
        if (json_last_error() !== JSON_ERROR_NONE) $parsed = explode(',', $value);
    }
    if (!is_list_array($parsed)) throw new HttpError(400, "$fieldName must be an array.");

    $out = [];
    foreach ($parsed as $item) {
        if (!is_string($item)) continue;
        $item = trim($item);
        if ($item !== '' && !in_array($item, $out, true)) $out[] = $item;
    }
    return $out;
}

// Normalizes an image URL or local /uploads path.
function normalize_image_ref($value)
{
    $v = is_string($value) ? trim($value) : str_val($value);
    if ($v === '') return null;
    if (ulen($v) > 500) throw new HttpError(400, 'Image path is too long.');
    if (preg_match('/^(blob|data):/i', $v)) throw new HttpError(400, 'Please upload the image before saving the blog.');

    if (str_starts_with($v, '/uploads/')) {
        if (str_contains($v, '..')) throw new HttpError(400, 'Invalid image path.');
        return $v;
    }

    if (!valid_http_url($v)) throw new HttpError(400, 'Image must be an uploaded file or a valid HTTP/HTTPS URL.');

    // A full URL to our own /uploads folder is stored as a path.
    $host = parse_url($v, PHP_URL_HOST) . (parse_url($v, PHP_URL_PORT) ? ':' . parse_url($v, PHP_URL_PORT) : '');
    $path = (string) parse_url($v, PHP_URL_PATH);
    if (strcasecmp($host, $_SERVER['HTTP_HOST'] ?? '') === 0 && str_starts_with($path, '/uploads/') && !str_contains($path, '..')) {
        return $path;
    }
    return $v;
}

function delete_image_if_unused($imgPath, $excludeId)
{
    if (!$imgPath) return;
    if (!row('SELECT id FROM blog_posts WHERE image = ? AND id <> ? LIMIT 1', [$imgPath, (int) $excludeId])) {
        remove_upload($imgPath);
    }
}

// Validates admin input. $partial = true for updates (only the fields sent).
function blog_read_input(array $body, $partial)
{
    $errors = [];
    $data = [];
    $has = function ($k) use ($body) { return array_key_exists($k, $body); };
    $read = function ($k) use ($body) { return is_string($body[$k] ?? null) ? trim($body[$k]) : ''; };

    if (!$partial || $has('title')) {
        $title = $read('title');
        if (ulen($title) < 3 || ulen($title) > 255) $errors['title'] = 'Title must be 3 to 255 characters.';
        else $data['title'] = $title;
    }

    if ($has('slug')) {
        $original = $read('slug');
        $slug = slugify($original);
        if ($original !== '' && $slug === '') $errors['slug'] = 'Please enter a valid URL slug.';
        elseif ($slug !== '') $data['slug'] = $slug;
    }

    // New frontend sends categories: [...]; older one sends category: "..."
    if (!$partial || $has('categories') || $has('category')) {
        try {
            if ($has('categories')) {
                $categories = parse_string_list($body['categories'], 'Categories');
            } else {
                $old = $read('category');
                $categories = $old !== '' ? [$old] : [];
            }
            $tooLong = array_filter($categories, function ($c) { return ulen($c) > 100; });
            if (!$categories) $errors['categories'] = 'At least one category is required.';
            elseif ($tooLong) $errors['categories'] = 'Each category must be 100 characters or fewer.';
            else $data['categories'] = $categories;
        } catch (HttpError $e) {
            $errors['categories'] = $e->getMessage();
        }
    }

    if ($has('tags')) {
        try {
            $tags = parse_string_list($body['tags'], 'Tags');
            if (array_filter($tags, function ($t) { return ulen($t) > 100; })) {
                $errors['tags'] = 'Each tag must be 100 characters or fewer.';
            } else {
                $data['tags'] = $tags;
            }
        } catch (HttpError $e) {
            $errors['tags'] = $e->getMessage();
        }
    }

    if ($has('author_name') || $has('author')) {
        $author = $read($has('author_name') ? 'author_name' : 'author');
        if (ulen($author) > 150) $errors['author_name'] = 'Author name must be 150 characters or fewer.';
        else $data['author_name'] = $author !== '' ? $author : null;
    }

    if ($has('date') || $has('publication_date')) {
        $date = $read($has('publication_date') ? 'publication_date' : 'date');
        if (strlen($date) > 30) $errors['publication_date'] = 'Invalid publication date.';
        else $data['publication_date'] = $date !== '' ? str_replace('T', ' ', substr($date, 0, 19)) : null;
    }

    $limits = [
        'description' => [5000, 'Description is too long.'],
        'excerpt' => [1000, 'Excerpt must be 1000 characters or fewer.'],
        'seo_title' => [255, 'SEO title is too long.'],
        'meta_description' => [320, 'Meta description is too long.'],
    ];
    foreach ($limits as $key => $rule) {
        if (!$has($key)) continue;
        $v = $read($key);
        if (ulen($v) > $rule[0]) $errors[$key] = $rule[1];
        else $data[$key] = $v !== '' ? $v : null;
    }

    if ($has('content')) {
        $data['content'] = is_string($body['content']) ? $body['content'] : '';
    }

    if ($has('read_time')) {
        $rt = $read('read_time');
        if (ulen($rt) > 50) $errors['read_time'] = 'Reading time is too long.';
        else $data['read_time'] = $rt !== '' ? $rt : '5 min read';
    }

    foreach (['image', 'cover_image', 'image_url', 'imageUrl'] as $key) {
        if ($has($key)) {
            $data['image'] = normalize_image_ref($body[$key]);
            break;
        }
    }

    if ($has('status')) {
        if (!in_array($body['status'], ['draft', 'published'], true)) $errors['status'] = 'Status must be draft or published.';
        else $data['status'] = $body['status'];
    }

    if ($errors) throw new HttpError(400, implode(' ', $errors), $errors);
    return $data;
}

function assert_publishable($status, $content)
{
    if ($status === 'published' && trim((string) $content) === '') {
        throw new HttpError(400, 'Article content is required to publish. Save it as a draft instead.', [
            'content' => 'Content is required to publish.',
        ]);
    }
}

function blog_upload_dir()
{
    return uploads_dir() . '/blogs';
}

function blog_find($id)
{
    return blog_row(row('SELECT * FROM blog_posts WHERE id = ? LIMIT 1', [(int) $id]));
}

// ---------------- ADMIN ----------------

// POST /api/admin/blogs/upload   (multipart, field "image")
function admin_blog_upload()
{
    require_admin();
    check_post_size();
    $name = save_upload('image', blog_upload_dir(), 'image');
    if (!$name) send_json(['message' => 'Please upload a PNG, JPG or WebP image.'], 400);

    $path = "/uploads/blogs/$name";
    $origin = (is_https() ? 'https' : 'http') . '://' . ($_SERVER['HTTP_HOST'] ?? '');
    send_json(['path' => $path, 'url' => $origin . $path]);
}

// GET /api/admin/blogs   ?status=&search=&page=&limit=
function admin_blog_list()
{
    require_admin();
    $where = [];
    $params = [];

    $status = query_param('status');
    if (in_array($status, ['draft', 'published'], true)) {
        $where[] = 'status = ?';
        $params[] = $status;
    }
    $search = query_param('search');
    if ($search !== null && $search !== '') {
        $where[] = '(title LIKE ? OR description LIKE ? OR excerpt LIKE ? OR author_name LIKE ?
                     OR CAST(categories AS CHAR) LIKE ? OR CAST(tags AS CHAR) LIKE ?)';
        $term = '%' . usubstr($search, 0, 100) . '%';
        array_push($params, $term, $term, $term, $term, $term, $term);
    }

    $clause = $where ? 'WHERE ' . implode(' AND ', $where) : '';
    $order = 'ORDER BY COALESCE(publication_date, created_at) DESC, id DESC';
    $total = (int) row("SELECT COUNT(*) AS total FROM blog_posts $clause", $params)['total'];

    if (query_param('page') !== null || query_param('limit') !== null) {
        $page = max((int) query_param('page') ?: 1, 1);
        $limit = min(max((int) query_param('limit') ?: 9, 1), 50);
        $offset = ($page - 1) * $limit;
        $list = array_map('blog_row', rows("SELECT * FROM blog_posts $clause $order LIMIT $limit OFFSET $offset", $params));
        $pagination = ['page' => $page, 'limit' => $limit, 'total' => $total, 'totalPages' => max((int) ceil($total / $limit), 1)];
    } else {
        $list = array_map('blog_row', rows("SELECT * FROM blog_posts $clause $order", $params));
        $pagination = ['page' => 1, 'limit' => max($total, 1), 'total' => $total, 'totalPages' => 1];
    }

    send_json(['success' => true, 'data' => $list, 'blogs' => $list, 'pagination' => $pagination]);
}

// GET /api/admin/blogs/{id}
function admin_blog_get($id)
{
    require_admin();
    $blog = blog_find($id);
    if (!$blog) throw new HttpError(404, 'Blog post not found.');
    send_json(['success' => true, 'data' => $blog, 'blog' => $blog]);
}

// POST /api/admin/blogs   (JSON, or multipart with an "image" file)
function admin_blog_create()
{
    $admin = require_admin();
    check_post_size();
    $input = blog_read_input(input(), false);

    $status = $input['status'] ?? 'draft';
    $content = $input['content'] ?? '';
    assert_publishable($status, $content);

    $slug = blog_unique_slug($input['slug'] ?? $input['title']);
    $file = save_upload('image', blog_upload_dir(), 'image');

    try {
        $image = $file ? "/uploads/blogs/$file" : ($input['image'] ?? null);
        q(
            'INSERT INTO blog_posts
               (title, slug, description, excerpt, content, image, categories, tags, author_name,
                publication_date, read_time, status, seo_title, meta_description)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
            [
                $input['title'],
                $slug,
                $input['description'] ?? null,
                $input['excerpt'] ?? null,
                $content,
                $image,
                json_encode($input['categories'] ?? [], JSON_UNESCAPED_UNICODE),
                json_encode($input['tags'] ?? [], JSON_UNESCAPED_UNICODE),
                array_key_exists('author_name', $input) && $input['author_name'] !== null
                    ? $input['author_name'] : ($admin['name'] ?: 'Rodez Web Technologies'),
                $input['publication_date'] ?? null,
                $input['read_time'] ?? '5 min read',
                $status,
                $input['seo_title'] ?? null,
                $input['meta_description'] ?? null,
            ]
        );
    } catch (Exception $e) {
        if ($file) remove_upload("/uploads/blogs/$file");
        throw $e;
    }

    $blog = blog_find(db()->lastInsertId());
    send_json(['success' => true, 'message' => 'Blog post created successfully.', 'data' => $blog, 'blog' => $blog], 201);
}

// PUT /api/admin/blogs/{id}
function admin_blog_update($id)
{
    require_admin();
    check_post_size();
    $existing = blog_find($id);
    if (!$existing) throw new HttpError(404, 'Blog post not found.');

    $body = input();
    $input = blog_read_input($body, true);

    if (!empty($input['slug']) && $input['slug'] !== $existing['slug']) {
        $input['slug'] = blog_unique_slug($input['slug'], $existing['id']);
    } else {
        unset($input['slug']);
    }

    $file = save_upload('image', blog_upload_dir(), 'image');
    if ($file) $input['image'] = "/uploads/blogs/$file";
    elseif (($body['removeImage'] ?? null) === 'true' || ($body['removeImage'] ?? null) === true) $input['image'] = null;

    try {
        if (!$input) throw new HttpError(400, 'Nothing to update.');

        assert_publishable($input['status'] ?? $existing['status'], $input['content'] ?? $existing['content']);

        $sets = [];
        $params = [];
        foreach ($input as $key => $value) {
            $sets[] = "$key = ?";
            $params[] = ($key === 'categories' || $key === 'tags') ? json_encode($value, JSON_UNESCAPED_UNICODE) : $value;
        }
        $params[] = $existing['id'];
        q('UPDATE blog_posts SET ' . implode(', ', $sets) . ' WHERE id = ?', $params);
    } catch (Exception $e) {
        if ($file) remove_upload("/uploads/blogs/$file");
        throw $e;
    }

    // Remove the old image only after the update succeeded.
    if (array_key_exists('image', $input) && $input['image'] !== $existing['image']) {
        delete_image_if_unused($existing['image'], $existing['id']);
    }

    $blog = blog_find($existing['id']);
    send_json(['success' => true, 'message' => 'Blog post updated successfully.', 'data' => $blog, 'blog' => $blog]);
}

// DELETE /api/admin/blogs/{id}
function admin_blog_delete($id)
{
    require_admin();
    $existing = row('SELECT image FROM blog_posts WHERE id = ? LIMIT 1', [(int) $id]);
    if (!$existing) throw new HttpError(404, 'Blog post not found.');

    q('DELETE FROM blog_posts WHERE id = ?', [(int) $id]);
    delete_image_if_unused($existing['image'], (int) $id);
    send_json(['success' => true, 'message' => 'Blog post deleted successfully.']);
}
