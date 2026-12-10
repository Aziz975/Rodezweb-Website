import multer from "multer";
import path from "path";
import fs from "fs";
import crypto from "crypto";
import { fileURLToPath } from "url";
import HttpError from "../utils/httpError.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Résumés contain personal data, so they are stored OUTSIDE the public /uploads
// folder. They can only be downloaded through the admin-only API route.
export const RESUME_DIR = path.join(__dirname, "..", "private_uploads", "resumes");
fs.mkdirSync(RESUME_DIR, { recursive: true });

const ALLOWED = {
  ".pdf": ["application/pdf"],
  ".doc": ["application/msword"],
  ".docx": ["application/vnd.openxmlformats-officedocument.wordprocessingml.document"],
};

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, RESUME_DIR),
  // Random name: never trust the candidate's file name on disk
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `${Date.now()}-${crypto.randomBytes(8).toString("hex")}${ext}`);
  },
});

const resumeUpload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024, files: 1 },
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const ok = Boolean(ALLOWED[ext]) && ALLOWED[ext].includes(file.mimetype);
    cb(ok ? null : new HttpError(400, "Résumé must be a PDF, DOC or DOCX file."), ok);
  },
});

export default resumeUpload;
