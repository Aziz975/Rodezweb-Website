<?php
/*
 * Public: GET  /api/careers                open vacancies
 *         GET  /api/careers/{slug}         one open vacancy
 *         POST /api/careers/{slug}/apply   application (multipart, file field "resume")
 * Admin:  /api/admin/careers/...           vacancies CRUD, applications, Excel export, résumé download
 * Tables: jobs, job_applications
 */

const JOB_STATUSES = ['open', 'closed', 'draft'];
const APPLICATION_STATUSES = ['new', 'reviewed', 'shortlisted', 'rejected', 'hired'];
const PUBLIC_JOB_COLUMNS = 'id, title, slug, department, location, employment_type, experience, salary,
    openings, summary, description, responsibilities, requirements, created_at';

function resume_dir()
{
    return storage_dir() . '/resumes';
}

function remove_resume($file)
{
    if (!$file) return;
    $full = resume_dir() . '/' . basename($file);
    if (is_file($full)) @unlink($full);
}

function job_unique_slug($base, $excludeId = 0)
{
    $root = slugify($base) ?: 'job';
    $candidate = $root;
    for ($n = 2; row('SELECT id FROM jobs WHERE slug = ? AND id <> ? LIMIT 1', [$candidate, (int) $excludeId]); $n++) {
        $candidate = "$root-$n";
    }
    return $candidate;
}

// Validates admin job input. $partial = true for updates (only the fields sent).
function job_read_input(array $body, $partial)
{
    $errors = [];
    $data = [];
    $has = function ($k) use ($body) { return array_key_exists($k, $body); };

    $text = function ($key, $max, $label, $required = false) use (&$errors, &$data, $body, $partial, $has) {
        if ($partial && !$has($key)) return;
        $v = str_val($body[$key] ?? null);
        if ($required && $v === '') $errors[$key] = "$label is required.";
        elseif (ulen($v) > $max) $errors[$key] = "$label must be $max characters or fewer.";
        else $data[$key] = $v !== '' ? $v : null;
    };

    $text('title', 200, 'Job title', true);
    $text('department', 120, 'Department');
    $text('location', 150, 'Location');
    $text('employment_type', 60, 'Employment type');
    $text('experience', 100, 'Experience');
    $text('salary', 100, 'Salary');
    $text('summary', 500, 'Short summary');
    $text('description', 20000, 'Description');
    $text('responsibilities', 20000, 'Responsibilities');
    $text('requirements', 20000, 'Requirements');

    if ($has('slug')) {
        $slug = slugify(str_val($body['slug']));
        if ($slug !== '') $data['slug'] = $slug;
    }

    if (!$partial || $has('openings')) {
        $raw = $body['openings'] ?? 1;
        $n = null;
        if (is_int($raw)) $n = $raw;
        elseif (is_float($raw) && floor($raw) == $raw) $n = (int) $raw;
        elseif (is_string($raw) && preg_match('/^\s*-?\d+(\.0+)?\s*$/', $raw)) $n = (int) $raw;
        if ($n === null || $n < 1 || $n > 999) $errors['openings'] = 'Openings must be a whole number from 1 to 999.';
        else $data['openings'] = $n;
    }

    if (!$partial || $has('status')) {
        $status = str_val($body['status'] ?? null) ?: 'open';
        if (!in_array($status, JOB_STATUSES, true)) $errors['status'] = 'Status must be open, closed or draft.';
        else $data['status'] = $status;
    }

    if ($errors) throw new HttpError(400, implode(' ', $errors), $errors);
    return $data;
}

// Validates a candidate's application form.
function application_read_input(array $body)
{
    $errors = [];
    $limit = function ($key, $max, $label, $required = false) use (&$errors, $body) {
        $v = str_val($body[$key] ?? null);
        if ($required && $v === '') $errors[$key] = "$label is required.";
        elseif (ulen($v) > $max) $errors[$key] = "$label must be $max characters or fewer.";
        return $v !== '' ? $v : null;
    };

    $data = [
        'full_name' => $limit('full_name', 150, 'Full name', true),
        'phone' => $limit('phone', 40, 'Phone number', true),
        'city' => $limit('city', 120, 'City'),
        'total_experience' => $limit('total_experience', 60, 'Total experience'),
        'current_company' => $limit('current_company', 150, 'Current company'),
        'current_ctc' => $limit('current_ctc', 60, 'Current CTC'),
        'expected_ctc' => $limit('expected_ctc', 60, 'Expected CTC'),
        'notice_period' => $limit('notice_period', 60, 'Notice period'),
        'cover_letter' => $limit('cover_letter', 5000, 'Cover letter'),
    ];

    $email = normalize_email($body['email'] ?? null);
    if (!is_valid_email($email)) $errors['email'] = 'Please enter a valid email address.';
    $data['email'] = $email;

    if ($data['phone'] && !preg_match('/^[+\d][\d\s()-]{6,}$/', $data['phone'])) {
        $errors['phone'] = 'Please enter a valid phone number.';
    }

    foreach (['linkedin_url' => 'LinkedIn profile', 'portfolio_url' => 'Portfolio'] as $key => $label) {
        $v = str_val($body[$key] ?? null);
        $data[$key] = null;
        if ($v === '') continue;
        if (valid_http_url($v)) $data[$key] = $v;
        else $errors[$key] = "$label must be a valid link starting with http:// or https://.";
    }

    if ($errors) throw new HttpError(400, implode(' ', $errors), $errors);
    return $data;
}

// ---------------- PUBLIC ----------------

function careers_list_open()
{
    $jobs = rows('SELECT ' . PUBLIC_JOB_COLUMNS . " FROM jobs WHERE status = 'open' ORDER BY created_at DESC, id DESC");
    send_json(['success' => true, 'jobs' => $jobs]);
}

function careers_get_open($slug)
{
    $job = row('SELECT ' . PUBLIC_JOB_COLUMNS . " FROM jobs WHERE slug = ? AND status = 'open' LIMIT 1", [$slug]);
    if (!$job) throw new HttpError(404, 'This vacancy is no longer open.');
    send_json(['success' => true, 'job' => $job]);
}

function careers_apply($slug)
{
    // Rate-limited first so spam never reaches the disk.
    rate_limit('apply', 8, 'Too many applications from this device. Try again in 15 minutes.');
    check_post_size();

    $job = row("SELECT id, title FROM jobs WHERE slug = ? AND status = 'open' LIMIT 1", [$slug]);
    if (!$job) throw new HttpError(404, 'This vacancy is no longer accepting applications.');

    $data = application_read_input(input());

    $hasFile = !empty($_FILES['resume']) && ($_FILES['resume']['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_NO_FILE;
    if (!$hasFile) {
        throw new HttpError(400, 'Please attach your résumé (PDF, DOC or DOCX).', ['resume' => 'Résumé is required.']);
    }

    // One application per email per vacancy
    if (row('SELECT id FROM job_applications WHERE job_id = ? AND email = ? LIMIT 1', [$job['id'], $data['email']])) {
        throw new HttpError(409, 'You have already applied for this position. We will be in touch soon.');
    }

    $file = save_upload('resume', resume_dir(), 'resume');
    $originalName = usubstr(basename((string) $_FILES['resume']['name']), 0, 255);

    try {
        q(
            'INSERT INTO job_applications
               (job_id, job_title, full_name, email, phone, city, total_experience, current_company,
                current_ctc, expected_ctc, notice_period, linkedin_url, portfolio_url, cover_letter,
                resume_path, resume_name)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
            [
                $job['id'], $job['title'], $data['full_name'], $data['email'], $data['phone'], $data['city'],
                $data['total_experience'], $data['current_company'], $data['current_ctc'], $data['expected_ctc'],
                $data['notice_period'], $data['linkedin_url'], $data['portfolio_url'], $data['cover_letter'],
                $file, $originalName,
            ]
        );
    } catch (Exception $e) {
        remove_resume($file); // don't keep files from failed submissions
        throw $e;
    }

    send_json([
        'success' => true,
        'message' => 'Thank you! Your application has been submitted. Our team will contact you if your profile matches.',
    ], 201);
}

// ---------------- ADMIN: VACANCIES ----------------

function admin_jobs_list()
{
    require_admin();
    $jobs = rows(
        'SELECT j.*, COUNT(a.id) AS applications
           FROM jobs j LEFT JOIN job_applications a ON a.job_id = j.id
          GROUP BY j.id
          ORDER BY j.created_at DESC, j.id DESC'
    );
    send_json(['success' => true, 'jobs' => $jobs]);
}

function admin_job_create()
{
    require_admin();
    $data = job_read_input(input(), false);
    $data['slug'] = job_unique_slug($data['slug'] ?? $data['title']);

    $keys = array_keys($data);
    q(
        'INSERT INTO jobs (' . implode(', ', $keys) . ') VALUES (' . implode(', ', array_fill(0, count($keys), '?')) . ')',
        array_values($data)
    );
    $job = row('SELECT * FROM jobs WHERE id = ?', [(int) db()->lastInsertId()]);
    send_json(['success' => true, 'message' => 'Vacancy posted.', 'job' => $job], 201);
}

function admin_job_update($id)
{
    require_admin();
    $existing = row('SELECT * FROM jobs WHERE id = ? LIMIT 1', [(int) $id]);
    if (!$existing) throw new HttpError(404, 'Vacancy not found.');

    $data = job_read_input(input(), true);
    if (!empty($data['slug']) && $data['slug'] !== $existing['slug']) {
        $data['slug'] = job_unique_slug($data['slug'], $existing['id']);
    } else {
        unset($data['slug']);
    }
    if (!$data) throw new HttpError(400, 'Nothing to update.');

    $sets = array_map(function ($k) { return "$k = ?"; }, array_keys($data));
    $params = array_values($data);
    $params[] = $existing['id'];
    q('UPDATE jobs SET ' . implode(', ', $sets) . ' WHERE id = ?', $params);

    $job = row('SELECT * FROM jobs WHERE id = ?', [$existing['id']]);
    send_json(['success' => true, 'message' => 'Vacancy updated.', 'job' => $job]);
}

// Applications are kept; their job_id becomes NULL.
function admin_job_delete($id)
{
    require_admin();
    if (!q('DELETE FROM jobs WHERE id = ?', [(int) $id])->rowCount()) throw new HttpError(404, 'Vacancy not found.');
    send_json(['success' => true, 'message' => 'Vacancy deleted. Its applications are still available.']);
}

// ---------------- ADMIN: APPLICATIONS ----------------

// Shared filter for the list and the export: ?job_id=&status=&search=
function application_filter()
{
    $where = [];
    $params = [];
    $jobId = query_param('job_id');
    if ($jobId !== null && preg_match('/^\d+$/', $jobId)) {
        $where[] = 'job_id = ?';
        $params[] = (int) $jobId;
    }
    $status = query_param('status');
    if (in_array($status, APPLICATION_STATUSES, true)) {
        $where[] = 'status = ?';
        $params[] = $status;
    }
    $search = query_param('search');
    if ($search !== null && $search !== '') {
        $term = '%' . usubstr($search, 0, 100) . '%';
        $where[] = '(full_name LIKE ? OR email LIKE ? OR phone LIKE ? OR job_title LIKE ? OR city LIKE ?)';
        array_push($params, $term, $term, $term, $term, $term);
    }
    return [$where ? 'WHERE ' . implode(' AND ', $where) : '', $params];
}

function admin_applications_list()
{
    require_admin();
    list($clause, $params) = application_filter();
    $applications = rows("SELECT * FROM job_applications $clause ORDER BY created_at DESC, id DESC", $params);
    send_json(['success' => true, 'applications' => $applications]);
}

function admin_application_status($id)
{
    require_admin();
    $status = str_val(input()['status'] ?? null);
    if (!in_array($status, APPLICATION_STATUSES, true)) {
        throw new HttpError(400, 'Status must be one of: ' . implode(', ', APPLICATION_STATUSES) . '.');
    }
    if (!q('UPDATE job_applications SET status = ? WHERE id = ?', [$status, (int) $id])->rowCount()) {
        throw new HttpError(404, 'Application not found.');
    }
    send_json(['success' => true, 'message' => 'Status updated.']);
}

function admin_application_delete($id)
{
    require_admin();
    $app = row('SELECT resume_path FROM job_applications WHERE id = ?', [(int) $id]);
    if (!$app) throw new HttpError(404, 'Application not found.');
    q('DELETE FROM job_applications WHERE id = ?', [(int) $id]);
    remove_resume($app['resume_path']);
    send_json(['success' => true, 'message' => 'Application deleted.']);
}

function admin_application_resume($id)
{
    require_admin();
    $app = row('SELECT resume_path, resume_name, full_name FROM job_applications WHERE id = ?', [(int) $id]);
    if (!$app || !$app['resume_path']) throw new HttpError(404, 'Résumé not found.');

    $file = resume_dir() . '/' . basename($app['resume_path']);
    if (!is_file($file)) throw new HttpError(404, 'Résumé file is missing on the server.');

    $ext = strtolower(pathinfo($file, PATHINFO_EXTENSION));
    $types = [
        'pdf' => 'application/pdf',
        'doc' => 'application/msword',
        'docx' => 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ];
    $niceName = (slugify($app['full_name']) ?: 'candidate') . '-resume.' . $ext;

    header('Content-Type: ' . ($types[$ext] ?? 'application/octet-stream'));
    header('Content-Disposition: attachment; filename="' . $niceName . '"');
    header('Content-Length: ' . filesize($file));
    header('Cache-Control: private, no-store');
    readfile($file);
    exit;
}

// GET /api/admin/careers/applications/export   -> .xlsx (same filters as the list)
function admin_applications_export()
{
    require_admin();
    list($clause, $params) = application_filter();
    $apps = rows("SELECT * FROM job_applications $clause ORDER BY created_at DESC, id DESC", $params);

    $columns = [
        ['header' => '#', 'width' => 6],
        ['header' => 'Applied On', 'width' => 20],
        ['header' => 'Position', 'width' => 30],
        ['header' => 'Full Name', 'width' => 24],
        ['header' => 'Email', 'width' => 30],
        ['header' => 'Phone', 'width' => 18],
        ['header' => 'City', 'width' => 16],
        ['header' => 'Total Experience', 'width' => 16],
        ['header' => 'Current Company', 'width' => 24],
        ['header' => 'Current CTC', 'width' => 14],
        ['header' => 'Expected CTC', 'width' => 14],
        ['header' => 'Notice Period', 'width' => 14],
        ['header' => 'LinkedIn', 'width' => 34],
        ['header' => 'Portfolio', 'width' => 34],
        ['header' => 'Status', 'width' => 13],
        ['header' => 'Résumé File', 'width' => 30],
        ['header' => 'Cover Letter', 'width' => 60, 'wrap' => true],
    ];

    $out = [];
    foreach ($apps as $i => $a) {
        $ts = strtotime(str_replace('T', ' ', (string) $a['created_at']));
        $out[] = [
            $i + 1, $ts ? date('d-M-Y H:i', $ts) : '', $a['job_title'], $a['full_name'], $a['email'], $a['phone'],
            $a['city'], $a['total_experience'], $a['current_company'], $a['current_ctc'], $a['expected_ctc'],
            $a['notice_period'], $a['linkedin_url'], $a['portfolio_url'], $a['status'], $a['resume_name'],
            $a['cover_letter'],
        ];
    }

    send_spreadsheet('job-applications-' . date('Y-m-d'), $columns, $out);
}
