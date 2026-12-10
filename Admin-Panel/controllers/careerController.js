import fs from "node:fs";
import path from "node:path";
import ExcelJS from "exceljs";

import pool from "../config/db.js";
import HttpError from "../utils/httpError.js";
import asyncHandler from "../utils/asyncHandler.js";
import { slugify, normalizeEmail, isValidEmail } from "../utils/validators.js";
import { RESUME_DIR } from "../middleware/resumeUpload.js";

/*
  Tables (sql/schema.sql): jobs, job_applications
  Public : GET  /api/careers              open vacancies
           GET  /api/careers/:slug        one open vacancy
           POST /api/careers/:slug/apply  submit an application (multipart, field "resume")
  Admin  : /api/admin/careers/...         vacancies CRUD, applications, Excel export, résumé download
*/

const JOB_STATUSES = ["open", "closed", "draft"];
const APPLICATION_STATUSES = ["new", "reviewed", "shortlisted", "rejected", "hired"];

const str = (v) => (typeof v === "string" ? v.trim() : v == null ? "" : String(v).trim());

// ==========================================
// HELPERS
// ==========================================

const uniqueJobSlug = async (base, excludeId = 0) => {
  const root = slugify(base) || "job";
  let candidate = root;
  let n = 2;
  for (;;) {
    const [rows] = await pool.execute("SELECT id FROM jobs WHERE slug = ? AND id <> ? LIMIT 1", [candidate, excludeId]);
    if (!rows.length) return candidate;
    candidate = `${root}-${n++}`;
  }
};

const removeResume = (file) => {
  if (!file) return;
  const full = path.resolve(RESUME_DIR, path.basename(file));
  fs.unlink(full, (err) => {
    if (err && err.code !== "ENOENT") console.error("Failed to remove résumé:", err);
  });
};

// Validates admin job input. partial=true for updates (only given fields).
const readJob = (body, partial = false) => {
  const errors = {};
  const data = {};
  const has = (k) => body[k] !== undefined;

  const text = (key, max, label, required = false) => {
    if (partial && !has(key)) return;
    const v = str(body[key]);
    if (required && !v) errors[key] = `${label} is required.`;
    else if (v.length > max) errors[key] = `${label} must be ${max} characters or fewer.`;
    else data[key] = v || null;
  };

  text("title", 200, "Job title", true);
  text("department", 120, "Department");
  text("location", 150, "Location");
  text("employment_type", 60, "Employment type");
  text("experience", 100, "Experience");
  text("salary", 100, "Salary");
  text("summary", 500, "Short summary");
  text("description", 20000, "Description");
  text("responsibilities", 20000, "Responsibilities");
  text("requirements", 20000, "Requirements");

  if (has("slug")) {
    const slug = slugify(str(body.slug));
    if (slug) data.slug = slug;
  }

  if (!partial || has("openings")) {
    const n = Number(body.openings ?? 1);
    if (!Number.isInteger(n) || n < 1 || n > 999) errors.openings = "Openings must be a whole number from 1 to 999.";
    else data.openings = n;
  }

  if (!partial || has("status")) {
    const status = str(body.status) || "open";
    if (!JOB_STATUSES.includes(status)) errors.status = "Status must be open, closed or draft.";
    else data.status = status;
  }

  if (Object.keys(errors).length) throw new HttpError(400, Object.values(errors).join(" "), errors);
  return data;
};

const optionalUrl = (value, label, errors, key) => {
  const v = str(value);
  if (!v) return null;
  try {
    const u = new URL(v);
    if (!["http:", "https:"].includes(u.protocol)) throw new Error();
    if (v.length > 500) throw new Error();
    return v;
  } catch {
    errors[key] = `${label} must be a valid link starting with http:// or https://.`;
    return null;
  }
};

// Validates a candidate's application form.
const readApplication = (body) => {
  const errors = {};
  const limit = (key, max, label, required = false) => {
    const v = str(body[key]);
    if (required && !v) errors[key] = `${label} is required.`;
    else if (v.length > max) errors[key] = `${label} must be ${max} characters or fewer.`;
    return v || null;
  };

  const data = {
    full_name: limit("full_name", 150, "Full name", true),
    phone: limit("phone", 40, "Phone number", true),
    city: limit("city", 120, "City"),
    total_experience: limit("total_experience", 60, "Total experience"),
    current_company: limit("current_company", 150, "Current company"),
    current_ctc: limit("current_ctc", 60, "Current CTC"),
    expected_ctc: limit("expected_ctc", 60, "Expected CTC"),
    notice_period: limit("notice_period", 60, "Notice period"),
    cover_letter: limit("cover_letter", 5000, "Cover letter"),
  };

  const email = normalizeEmail(body.email);
  if (!isValidEmail(email)) errors.email = "Please enter a valid email address.";
  data.email = email;

  if (data.phone && !/^[+\d][\d\s()-]{6,}$/.test(data.phone)) errors.phone = "Please enter a valid phone number.";

  data.linkedin_url = optionalUrl(body.linkedin_url, "LinkedIn profile", errors, "linkedin_url");
  data.portfolio_url = optionalUrl(body.portfolio_url, "Portfolio", errors, "portfolio_url");

  if (Object.keys(errors).length) throw new HttpError(400, Object.values(errors).join(" "), errors);
  return data;
};

// ==========================================
// PUBLIC
// ==========================================

const PUBLIC_JOB_COLUMNS = `id, title, slug, department, location, employment_type, experience, salary,
  openings, summary, description, responsibilities, requirements, created_at`;

// GET /api/careers
const listOpenJobs = asyncHandler(async (req, res) => {
  const [jobs] = await pool.query(
    `SELECT ${PUBLIC_JOB_COLUMNS} FROM jobs WHERE status = 'open' ORDER BY created_at DESC, id DESC`
  );
  res.json({ success: true, jobs });
});

// GET /api/careers/:slug
const getOpenJob = asyncHandler(async (req, res) => {
  const [rows] = await pool.execute(
    `SELECT ${PUBLIC_JOB_COLUMNS} FROM jobs WHERE slug = ? AND status = 'open' LIMIT 1`,
    [req.params.slug]
  );
  if (!rows.length) throw new HttpError(404, "This vacancy is no longer open.");
  res.json({ success: true, job: rows[0] });
});

// POST /api/careers/:slug/apply   (multipart/form-data, résumé field: "resume")
const apply = asyncHandler(async (req, res) => {
  try {
    const [rows] = await pool.execute(
      "SELECT id, title FROM jobs WHERE slug = ? AND status = 'open' LIMIT 1",
      [req.params.slug]
    );
    const job = rows[0];
    if (!job) throw new HttpError(404, "This vacancy is no longer accepting applications.");

    const data = readApplication(req.body ?? {});
    if (!req.file) throw new HttpError(400, "Please attach your résumé (PDF, DOC or DOCX).", { resume: "Résumé is required." });

    // One application per email per vacancy
    const [dupes] = await pool.execute(
      "SELECT id FROM job_applications WHERE job_id = ? AND email = ? LIMIT 1",
      [job.id, data.email]
    );
    if (dupes.length) throw new HttpError(409, "You have already applied for this position. We will be in touch soon.");

    await pool.execute(
      `INSERT INTO job_applications
        (job_id, job_title, full_name, email, phone, city, total_experience, current_company,
         current_ctc, expected_ctc, notice_period, linkedin_url, portfolio_url, cover_letter,
         resume_path, resume_name)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        job.id, job.title, data.full_name, data.email, data.phone, data.city, data.total_experience,
        data.current_company, data.current_ctc, data.expected_ctc, data.notice_period,
        data.linkedin_url, data.portfolio_url, data.cover_letter,
        req.file.filename, req.file.originalname.slice(0, 255),
      ]
    );

    res.status(201).json({
      success: true,
      message: "Thank you! Your application has been submitted. Our team will contact you if your profile matches.",
    });
  } catch (err) {
    removeResume(req.file?.filename); // don't keep files from failed submissions
    throw err;
  }
});

// ==========================================
// ADMIN: VACANCIES
// ==========================================

// GET /api/admin/careers/jobs
const adminListJobs = asyncHandler(async (req, res) => {
  const [jobs] = await pool.query(
    `SELECT j.*, COUNT(a.id) AS applications
       FROM jobs j LEFT JOIN job_applications a ON a.job_id = j.id
      GROUP BY j.id
      ORDER BY j.created_at DESC, j.id DESC`
  );
  res.json({ success: true, jobs });
});

// POST /api/admin/careers/jobs
const createJob = asyncHandler(async (req, res) => {
  const data = readJob(req.body ?? {});
  data.slug = await uniqueJobSlug(data.slug || data.title);
  const keys = Object.keys(data);
  const [result] = await pool.execute(
    `INSERT INTO jobs (${keys.join(", ")}) VALUES (${keys.map(() => "?").join(", ")})`,
    keys.map((k) => data[k])
  );
  const [[job]] = await pool.execute("SELECT * FROM jobs WHERE id = ?", [result.insertId]);
  res.status(201).json({ success: true, message: "Vacancy posted.", job });
});

// PUT /api/admin/careers/jobs/:id
const updateJob = asyncHandler(async (req, res) => {
  const [[existing]] = await pool.execute("SELECT * FROM jobs WHERE id = ? LIMIT 1", [req.params.id]);
  if (!existing) throw new HttpError(404, "Vacancy not found.");

  const data = readJob(req.body ?? {}, true);
  if (data.slug && data.slug !== existing.slug) data.slug = await uniqueJobSlug(data.slug, existing.id);
  else delete data.slug;

  const keys = Object.keys(data);
  if (!keys.length) throw new HttpError(400, "Nothing to update.");

  await pool.execute(
    `UPDATE jobs SET ${keys.map((k) => `${k} = ?`).join(", ")} WHERE id = ?`,
    [...keys.map((k) => data[k]), existing.id]
  );
  const [[job]] = await pool.execute("SELECT * FROM jobs WHERE id = ?", [existing.id]);
  res.json({ success: true, message: "Vacancy updated.", job });
});

// DELETE /api/admin/careers/jobs/:id   (applications are kept; their job_id becomes NULL)
const deleteJob = asyncHandler(async (req, res) => {
  const [result] = await pool.execute("DELETE FROM jobs WHERE id = ?", [req.params.id]);
  if (!result.affectedRows) throw new HttpError(404, "Vacancy not found.");
  res.json({ success: true, message: "Vacancy deleted. Its applications are still available." });
});

// ==========================================
// ADMIN: APPLICATIONS
// ==========================================

// Shared filter for the list and the Excel export: ?job_id=&status=&search=
const applicationFilter = (query) => {
  const where = [];
  const params = [];
  if (/^\d+$/.test(String(query.job_id ?? ""))) {
    where.push("job_id = ?");
    params.push(Number(query.job_id));
  }
  if (APPLICATION_STATUSES.includes(query.status)) {
    where.push("status = ?");
    params.push(query.status);
  }
  if (query.search) {
    const term = `%${String(query.search).slice(0, 100)}%`;
    where.push("(full_name LIKE ? OR email LIKE ? OR phone LIKE ? OR job_title LIKE ? OR city LIKE ?)");
    params.push(term, term, term, term, term);
  }
  return { clause: where.length ? `WHERE ${where.join(" AND ")}` : "", params };
};

// GET /api/admin/careers/applications
const listApplications = asyncHandler(async (req, res) => {
  const { clause, params } = applicationFilter(req.query);
  const [applications] = await pool.query(
    `SELECT * FROM job_applications ${clause} ORDER BY created_at DESC, id DESC`,
    params
  );
  res.json({ success: true, applications });
});

// PATCH /api/admin/careers/applications/:id   { status }
const updateApplicationStatus = asyncHandler(async (req, res) => {
  const status = str(req.body?.status);
  if (!APPLICATION_STATUSES.includes(status)) {
    throw new HttpError(400, `Status must be one of: ${APPLICATION_STATUSES.join(", ")}.`);
  }
  const [result] = await pool.execute("UPDATE job_applications SET status = ? WHERE id = ?", [status, req.params.id]);
  if (!result.affectedRows) throw new HttpError(404, "Application not found.");
  res.json({ success: true, message: "Status updated." });
});

// DELETE /api/admin/careers/applications/:id
const deleteApplication = asyncHandler(async (req, res) => {
  const [[row]] = await pool.execute("SELECT resume_path FROM job_applications WHERE id = ?", [req.params.id]);
  if (!row) throw new HttpError(404, "Application not found.");
  await pool.execute("DELETE FROM job_applications WHERE id = ?", [req.params.id]);
  removeResume(row.resume_path);
  res.json({ success: true, message: "Application deleted." });
});

// GET /api/admin/careers/applications/:id/resume
const downloadResume = asyncHandler(async (req, res) => {
  const [[row]] = await pool.execute(
    "SELECT resume_path, resume_name, full_name FROM job_applications WHERE id = ?",
    [req.params.id]
  );
  if (!row?.resume_path) throw new HttpError(404, "Résumé not found.");

  const file = path.resolve(RESUME_DIR, path.basename(row.resume_path));
  if (!fs.existsSync(file)) throw new HttpError(404, "Résumé file is missing on the server.");

  const ext = path.extname(row.resume_path);
  const niceName = `${slugify(row.full_name) || "candidate"}-resume${ext}`;
  res.download(file, niceName);
});

// GET /api/admin/careers/applications/export   -> .xlsx (same filters as the list)
const exportApplications = asyncHandler(async (req, res) => {
  const { clause, params } = applicationFilter(req.query);
  const [rows] = await pool.query(
    `SELECT * FROM job_applications ${clause} ORDER BY created_at DESC, id DESC`,
    params
  );

  const workbook = new ExcelJS.Workbook();
  workbook.creator = "Rodez Web Technologies";
  workbook.created = new Date();

  const sheet = workbook.addWorksheet("Applications", {
    views: [{ state: "frozen", ySplit: 1 }],
  });

  sheet.columns = [
    { header: "#", key: "n", width: 6 },
    { header: "Applied On", key: "created_at", width: 20, style: { numFmt: "dd-mmm-yyyy hh:mm" } },
    { header: "Position", key: "job_title", width: 30 },
    { header: "Full Name", key: "full_name", width: 24 },
    { header: "Email", key: "email", width: 30 },
    { header: "Phone", key: "phone", width: 18 },
    { header: "City", key: "city", width: 16 },
    { header: "Total Experience", key: "total_experience", width: 16 },
    { header: "Current Company", key: "current_company", width: 24 },
    { header: "Current CTC", key: "current_ctc", width: 14 },
    { header: "Expected CTC", key: "expected_ctc", width: 14 },
    { header: "Notice Period", key: "notice_period", width: 14 },
    { header: "LinkedIn", key: "linkedin_url", width: 34 },
    { header: "Portfolio", key: "portfolio_url", width: 34 },
    { header: "Status", key: "status", width: 13 },
    { header: "Résumé File", key: "resume_name", width: 30 },
    { header: "Cover Letter", key: "cover_letter", width: 60 },
  ];

  rows.forEach((r, i) => {
    const row = sheet.addRow({ ...r, n: i + 1, created_at: new Date(r.created_at) });
    for (const key of ["linkedin_url", "portfolio_url"]) {
      if (r[key]) row.getCell(key).value = { text: r[key], hyperlink: r[key] };
    }
    row.getCell("cover_letter").alignment = { wrapText: true, vertical: "top" };
  });

  const header = sheet.getRow(1);
  header.font = { bold: true, color: { argb: "FFFFFFFF" } };
  header.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFF05A2D" } };
  header.alignment = { vertical: "middle" };
  header.height = 22;
  sheet.autoFilter = { from: "A1", to: { row: 1, column: sheet.columns.length } };

  const stamp = new Date().toISOString().slice(0, 10);
  res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
  res.setHeader("Content-Disposition", `attachment; filename="job-applications-${stamp}.xlsx"`);
  await workbook.xlsx.write(res);
  res.end();
});

export {
  listOpenJobs,
  getOpenJob,
  apply,
  adminListJobs,
  createJob,
  updateJob,
  deleteJob,
  listApplications,
  updateApplicationStatus,
  deleteApplication,
  downloadResume,
  exportApplications,
};
