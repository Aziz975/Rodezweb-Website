// Editable home page content: hero text and the phone video in BrandShowcase.
//   GET    /api/home-content         public, used by the website
//   PUT    /api/home-content/hero    admin, JSON with the text fields
//   POST   /api/home-content/video   admin, multipart with a "video" file
//   DELETE /api/home-content/video   admin, back to the website's built-in video
// Nothing saved yet = null, and the website then shows its built-in content.
import { Router } from 'express';
import multer from 'multer';
import fs from 'node:fs';
import path from 'node:path';
import { randomBytes } from 'node:crypto';
import { fileURLToPath } from 'node:url';

import pool from '../config/db.js';
import { requireAdmin } from '../middleware/auth.js';
import HttpError from '../utils/httpError.js';

const VIDEO_MAX_MB = 50;
const VIDEO_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), '../uploads/home');

// field -> [label, max length, required]
const HERO_FIELDS = {
  badge: ['Badge', 100, false],
  line1: ['Heading line 1', 120, true],
  highlight: ['Highlighted line', 120, false],
  line3: ['Heading line 3', 120, false],
  underline: ['Underlined words', 80, false],
  description: ['Description', 500, false],
  button1: ['Left button', 40, false],
  button2: ['Right button', 40, false],
};

/* ---------- Storage (table site_content) ---------- */

// Created on the first save, so a live database needs no manual step.
const ensureTable = () =>
  pool.query(`CREATE TABLE IF NOT EXISTS site_content (
    content_key VARCHAR(60) NOT NULL,
    content_value TEXT NULL,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (content_key)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`);

async function readContent() {
  let rows = [];
  try {
    [rows] = await pool.query(
      "SELECT content_key, content_value FROM site_content WHERE content_key IN ('home_hero', 'home_video')"
    );
  } catch (err) {
    if (err.code !== 'ER_NO_SUCH_TABLE') throw err;
  }
  const saved = Object.fromEntries(rows.map((r) => [r.content_key, r.content_value]));
  return {
    hero: saved.home_hero ? JSON.parse(saved.home_hero) : null,
    video: saved.home_video || null,
  };
}

async function writeContent(key, value) {
  await ensureTable();
  await pool.execute(
    `INSERT INTO site_content (content_key, content_value) VALUES (?, ?)
     ON DUPLICATE KEY UPDATE content_value = VALUES(content_value)`,
    [key, value]
  );
}

/* ---------- Video files ---------- */

const upload = multer({
  storage: multer.diskStorage({
    destination: (req, file, cb) => fs.mkdir(VIDEO_DIR, { recursive: true }, (err) => cb(err, VIDEO_DIR)),
    filename: (req, file, cb) => cb(null, `upload-${Date.now()}-${randomBytes(6).toString('hex')}.tmp`),
  }),
  limits: { fileSize: VIDEO_MAX_MB * 1024 * 1024, files: 1 },
}).single('video');

// Same as the shared multer errors, but with the video size limit in the message.
const receiveVideo = (req, res, next) =>
  upload(req, res, (err) => {
    if (err?.code === 'LIMIT_FILE_SIZE') {
      return next(new HttpError(413, `The video must be smaller than ${VIDEO_MAX_MB} MB.`));
    }
    next(err);
  });

// Reads the real file signature; the name and MIME type sent by the browser can be wrong.
async function videoExtension(file) {
  const handle = await fs.promises.open(file);
  try {
    const head = Buffer.alloc(12);
    await handle.read(head, 0, 12, 0);
    const isMp4 = head.toString('latin1', 4, 8) === 'ftyp' && head.toString('latin1', 8, 12) !== 'qt  ';
    if (isMp4) return '.mp4';
    if (head.readUInt32BE(0) === 0x1a45dfa3) return '.webm';
    return null;
  } finally {
    await handle.close();
  }
}

const removeFile = (file) => fs.promises.unlink(file).catch(() => {});
const removeVideo = (publicPath) =>
  publicPath ? removeFile(path.join(VIDEO_DIR, path.basename(publicPath))) : undefined;

/* ---------- Routes ---------- */

const router = Router();

router.get('/', async (req, res) => {
  res.set('Cache-Control', 'no-cache');
  res.json({ success: true, data: await readContent() });
});

router.put('/hero', requireAdmin, async (req, res) => {
  const body = req.body || {};
  const hero = {};
  const errors = {};

  for (const [key, [label, max, required]] of Object.entries(HERO_FIELDS)) {
    const value = typeof body[key] === 'string' ? body[key].trim() : '';
    if (required && !value) errors[key] = `${label} is required.`;
    else if ([...value].length > max) errors[key] = `${label} must be ${max} characters or fewer.`;
    hero[key] = value;
  }
  if (Object.keys(errors).length) throw new HttpError(400, Object.values(errors).join(' '), errors);

  await writeContent('home_hero', JSON.stringify(hero));
  res.json({ success: true, message: 'Hero text updated.', data: await readContent() });
});

router.post('/video', requireAdmin, receiveVideo, async (req, res) => {
  if (!req.file) throw new HttpError(400, 'Please choose a video to upload.');

  let saved = req.file.path;
  let previous;
  try {
    const ext = await videoExtension(saved);
    if (!ext) throw new HttpError(400, 'Only MP4 or WebM videos are allowed.');

    const name = `phone-${Date.now()}-${randomBytes(4).toString('hex')}${ext}`;
    await fs.promises.rename(saved, path.join(VIDEO_DIR, name));
    saved = path.join(VIDEO_DIR, name);

    previous = (await readContent()).video;
    await writeContent('home_video', `/uploads/home/${name}`);
  } catch (err) {
    await removeFile(saved);
    throw err;
  }

  await removeVideo(previous); // only after the new one is live
  res.json({ success: true, message: 'Phone video updated.', data: await readContent() });
});

router.delete('/video', requireAdmin, async (req, res) => {
  const { video } = await readContent();
  if (video) {
    await writeContent('home_video', null);
    await removeVideo(video);
  }
  res.json({ success: true, message: 'The original video is back.', data: await readContent() });
});

export default router;
