// Contact form messages.
//   POST   /api/contact              public, JSON { name, email, service, title, message }
//   GET    /api/admin/messages       admin, ?status=&search=
//   PATCH  /api/admin/messages/:id   admin, { status }
//   DELETE /api/admin/messages/:id   admin
// A message is saved first and emailed after that, so a mail problem never loses it.
import { Router } from 'express';

import pool from '../config/db.js';
import { requireAdmin } from '../middleware/auth.js';
import { contactLimiter } from '../middleware/rateLimiters.js';
import HttpError from '../utils/httpError.js';
import { normalizeEmail, isValidEmail } from '../utils/validators.js';
import { sendContactEmail } from '../utils/mailer.js';

const STATUSES = ['new', 'read', 'replied'];

// field -> [label, max length]
const FIELDS = {
  name: ['Name', 150],
  service: ['Service', 60],
  title: ['Title', 200],
  message: ['Message', 5000],
};

// Created when first needed, so a live database needs no manual step.
const ensureTable = () =>
  pool.query(`CREATE TABLE IF NOT EXISTS contact_messages (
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
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`);

function readMessage(body) {
  const data = {};
  const errors = {};

  for (const [key, [label, max]] of Object.entries(FIELDS)) {
    let value = typeof body[key] === 'string' ? body[key].trim() : '';
    if (key !== 'message') value = value.replace(/\s+/g, ' '); // one line only
    if (!value) errors[key] = `${label} is required.`;
    else if ([...value].length > max) errors[key] = `${label} must be ${max} characters or fewer.`;
    data[key] = value;
  }
  data.email = normalizeEmail(body.email);
  if (!isValidEmail(data.email)) errors.email = 'Please enter a valid email address.';

  if (Object.keys(errors).length) throw new HttpError(400, Object.values(errors).join(' '), errors);
  return data;
}

/* ---------- Public: /api/contact ---------- */

export const contactRoutes = Router();

contactRoutes.post('/', contactLimiter, async (req, res) => {
  const body = req.body || {};
  const thanks = { success: true, message: 'Thank you! Your message has been sent. We will get back to you soon.' };

  // Hidden field that people never see. Bots fill it in: pretend it worked, keep nothing.
  if (body.company_url) return res.status(201).json(thanks);

  const data = readMessage(body);
  await ensureTable();
  const [{ insertId }] = await pool.execute(
    'INSERT INTO contact_messages (name, email, service, title, message) VALUES (?, ?, ?, ?, ?)',
    [data.name, data.email, data.service, data.title, data.message]
  );
  res.status(201).json(thanks);

  // The visitor does not wait for the mail server.
  sendContactEmail(data)
    .then((sent) => sent && pool.execute('UPDATE contact_messages SET email_sent = 1 WHERE id = ?', [insertId]))
    .catch((err) => console.error('[contact]', err.message));
});

/* ---------- Admin: /api/admin/messages ---------- */

export const adminMessageRoutes = Router();
adminMessageRoutes.use(requireAdmin);

adminMessageRoutes.param('id', (req, res, next, id) => {
  if (!/^\d+$/.test(id)) return res.status(404).json({ message: 'Not found.' });
  next();
});

adminMessageRoutes.get('/', async (req, res) => {
  const where = [];
  const params = [];
  if (STATUSES.includes(req.query.status)) {
    where.push('status = ?');
    params.push(req.query.status);
  }
  if (typeof req.query.search === 'string' && req.query.search) {
    const term = `%${req.query.search.slice(0, 100)}%`;
    where.push('(name LIKE ? OR email LIKE ? OR title LIKE ? OR message LIKE ?)');
    params.push(term, term, term, term);
  }

  await ensureTable();
  const [messages] = await pool.query(
    `SELECT * FROM contact_messages ${where.length ? `WHERE ${where.join(' AND ')}` : ''}
     ORDER BY created_at DESC, id DESC`,
    params
  );
  const [[{ n }]] = await pool.query("SELECT COUNT(*) AS n FROM contact_messages WHERE status = 'new'");
  res.json({ success: true, messages, newCount: n });
});

adminMessageRoutes.patch('/:id', async (req, res) => {
  const status = req.body?.status;
  if (!STATUSES.includes(status)) throw new HttpError(400, `Status must be one of: ${STATUSES.join(', ')}.`);
  await ensureTable();
  const [result] = await pool.execute('UPDATE contact_messages SET status = ? WHERE id = ?', [status, req.params.id]);
  if (!result.affectedRows) throw new HttpError(404, 'Message not found.');
  res.json({ success: true, message: 'Status updated.' });
});

adminMessageRoutes.delete('/:id', async (req, res) => {
  await ensureTable();
  const [result] = await pool.execute('DELETE FROM contact_messages WHERE id = ?', [req.params.id]);
  if (!result.affectedRows) throw new HttpError(404, 'Message not found.');
  res.json({ success: true, message: 'Message deleted.' });
});
