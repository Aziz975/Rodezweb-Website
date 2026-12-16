<?php
/* /api/hero  — the editable home page hero (table hero_sections, first row) */

// GET /api/hero
function hero_get()
{
    try {
        $hero = row('SELECT * FROM hero_sections ORDER BY id ASC LIMIT 1');
    } catch (PDOException $e) {
        error_log('Fetch hero error: ' . $e->getMessage());
        send_json(['success' => false, 'message' => 'Failed to fetch hero content'], 500);
    }
    if (!$hero) send_json(['success' => false, 'message' => 'Hero content not found'], 404);
    send_json(['success' => true, 'data' => $hero]);
}

// PUT /api/hero  (JSON)  or  POST /api/hero  (multipart, optional "image" file)
function hero_update()
{
    require_admin();
    check_post_size();
    $body = input();

    $current = row('SELECT * FROM hero_sections ORDER BY id ASC LIMIT 1');
    if (!$current) send_json(['success' => false, 'message' => 'Hero record has not been created'], 404);

    $file = save_upload('image', uploads_dir() . '/hero', 'image', 'hero-');
    $image = $file ? "/uploads/hero/$file" : $current['image'];

    $field = function ($k) use ($body) {
        $v = $body[$k] ?? null;
        return is_scalar($v) ? (string) $v : null;
    };

    try {
        q(
            'UPDATE hero_sections SET title_line_1 = ?, title_line_2 = ?, title_line_3 = ?, title_line_4 = ?,
                    description = ?, image = ? WHERE id = ?',
            [$field('title_line_1'), $field('title_line_2'), $field('title_line_3'), $field('title_line_4'),
             $field('description'), $image, $current['id']]
        );
    } catch (PDOException $e) {
        if ($file) remove_upload("/uploads/hero/$file");
        error_log('Update hero error: ' . $e->getMessage());
        send_json(['success' => false, 'message' => 'Failed to update hero section'], 500);
    }

    send_json(['success' => true, 'message' => 'Hero section updated successfully']);
}
