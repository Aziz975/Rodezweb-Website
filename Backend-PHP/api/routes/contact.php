<?php
/*
 * Contact form messages.
 *   POST   /api/contact              public, JSON { name, email, service, title, message }
 *   GET    /api/admin/messages       admin, ?status=&search=
 *   PATCH  /api/admin/messages/{id}  admin, { status }
 *   DELETE /api/admin/messages/{id}  admin
 * A message is saved first and emailed after that, so a mail problem never loses it.
 */

const MESSAGE_STATUSES = ['new', 'read', 'replied'];

// field => [label, max length]
const CONTACT_FIELDS = [
    'name' => ['Name', 150],
    'service' => ['Service', 60],
    'title' => ['Title', 200],
    'message' => ['Message', 5000],
];

// Created when first needed, so a live database needs no manual step.
function contact_ensure_table()
{
    db()->exec("CREATE TABLE IF NOT EXISTS contact_messages (
        id INT UNSIGNED NOT NULL AUTO_INCREMENT,
        name VARCHAR(150) NOT NULL,
        email VARCHAR(255) NOT NULL,
        service VARCHAR(60) NOT NULL,
        title VARCHAR(200) NOT NULL,
        message TEXT NOT NULL,
        status ENUM('new','read','replied') NOT NULL DEFAULT 'new',
        email_sent TINYINT(1) NOT NULL DEFAULT 0,
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (id),
        KEY idx_contact_status (status),
        KEY idx_contact_created (created_at)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");
}

function contact_read_input(array $body)
{
    $data = [];
    $errors = [];
    foreach (CONTACT_FIELDS as $key => list($label, $max)) {
        $value = is_string($body[$key] ?? null) ? trim($body[$key]) : '';
        if ($key !== 'message') $value = (string) preg_replace('/\s+/u', ' ', $value); // one line only
        if ($value === '') $errors[$key] = "$label is required.";
        elseif (ulen($value) > $max) $errors[$key] = "$label must be $max characters or fewer.";
        $data[$key] = $value;
    }
    $data['email'] = normalize_email($body['email'] ?? null);
    if (!is_valid_email($data['email'])) $errors['email'] = 'Please enter a valid email address.';

    if ($errors) throw new HttpError(400, implode(' ', $errors), $errors);
    return $data;
}

// Uses the hosting's own mail server. Returns true when it accepted the email.
function contact_send_email(array $m)
{
    $to = (string) config('contact_email', 'info@rodezweb.com');
    $from = (string) config('mail_from', 'info@rodezweb.com');
    if ($to === '' || !function_exists('mail')) return false;

    $subject = "Website enquiry ({$m['service']}): {$m['title']}";
    $text = "Name: {$m['name']}\nEmail: {$m['email']}\nService: {$m['service']}\nTitle: {$m['title']}\n\n{$m['message']}\n";

    $headers = [
        'From' => "Rodez Web Website <$from>",
        'MIME-Version' => '1.0',
        'Content-Type' => 'text/plain; charset=UTF-8',
        'Content-Transfer-Encoding' => 'base64',
    ];
    // "Reply" answers the visitor
    if (filter_var($m['email'], FILTER_VALIDATE_EMAIL)) $headers['Reply-To'] = $m['email'];

    // Encoded in short pieces, because one encoded word may only be 75 characters long
    $words = [];
    for ($i = 0, $n = ulen($subject); $i < $n; $i += 10) {
        $words[] = '=?UTF-8?B?' . base64_encode(usubstr($subject, $i, 10)) . '?=';
    }

    $sent = @mail($to, implode("\r\n ", $words), chunk_split(base64_encode($text)), $headers, '-f' . $from);
    if (!$sent) error_log('[mail] Contact message could not be emailed.');
    return $sent;
}

// ---------------- PUBLIC ----------------

// POST /api/contact
function contact_send()
{
    rate_limit('contact', 8, 'Too many messages from this device. Try again in 15 minutes.');
    $body = input();
    $thanks = ['success' => true, 'message' => 'Thank you! Your message has been sent. We will get back to you soon.'];

    // Hidden field that people never see. Bots fill it in: pretend it worked, keep nothing.
    if (!empty($body['company_url'])) send_json($thanks, 201);

    $data = contact_read_input($body);
    contact_ensure_table();
    q('INSERT INTO contact_messages (name, email, service, title, message) VALUES (?, ?, ?, ?, ?)',
        [$data['name'], $data['email'], $data['service'], $data['title'], $data['message']]);
    $id = (int) db()->lastInsertId();

    try {
        if (contact_send_email($data)) q('UPDATE contact_messages SET email_sent = 1 WHERE id = ?', [$id]);
    } catch (Throwable $e) {
        error_log('[contact] ' . $e->getMessage()); // the message itself is already saved
    }
    send_json($thanks, 201);
}

// ---------------- ADMIN ----------------

// GET /api/admin/messages
function admin_messages_list()
{
    require_admin();
    $where = [];
    $params = [];
    $status = query_param('status');
    if (in_array($status, MESSAGE_STATUSES, true)) {
        $where[] = 'status = ?';
        $params[] = $status;
    }
    $search = query_param('search');
    if ($search !== null && $search !== '') {
        $term = '%' . usubstr($search, 0, 100) . '%';
        $where[] = '(name LIKE ? OR email LIKE ? OR title LIKE ? OR message LIKE ?)';
        array_push($params, $term, $term, $term, $term);
    }

    contact_ensure_table();
    $clause = $where ? 'WHERE ' . implode(' AND ', $where) : '';
    send_json([
        'success' => true,
        'messages' => rows("SELECT * FROM contact_messages $clause ORDER BY created_at DESC, id DESC", $params),
        'newCount' => (int) row("SELECT COUNT(*) AS n FROM contact_messages WHERE status = 'new'")['n'],
    ]);
}

// PATCH /api/admin/messages/{id}
function admin_message_status($id)
{
    require_admin();
    $status = input()['status'] ?? null;
    if (!in_array($status, MESSAGE_STATUSES, true)) {
        throw new HttpError(400, 'Status must be one of: ' . implode(', ', MESSAGE_STATUSES) . '.');
    }
    contact_ensure_table();
    if (!q('UPDATE contact_messages SET status = ? WHERE id = ?', [$status, (int) $id])->rowCount()) {
        throw new HttpError(404, 'Message not found.');
    }
    send_json(['success' => true, 'message' => 'Status updated.']);
}

// DELETE /api/admin/messages/{id}
function admin_message_delete($id)
{
    require_admin();
    contact_ensure_table();
    if (!q('DELETE FROM contact_messages WHERE id = ?', [(int) $id])->rowCount()) {
        throw new HttpError(404, 'Message not found.');
    }
    send_json(['success' => true, 'message' => 'Message deleted.']);
}
