
import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

import db from "../config/db.js";
import { requireAdmin } from "../middleware/auth.js";

const router = express.Router();

// ================= PATH SETUP =================

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Hero image upload directory
const uploadDir = path.join(__dirname, "../uploads/hero");

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// ================= MULTER STORAGE =================

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },

  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `hero-${Date.now()}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB
  },
  fileFilter: (req, file, cb) => {
    const allowed = ["image/jpeg", "image/png", "image/webp"];

    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Only JPG, PNG and WEBP images are allowed"));
    }
  },
});

// ================= GET HERO CONTENT =================

router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM hero_sections ORDER BY id ASC LIMIT 1"
    );

    if (!rows.length) {
      return res.status(404).json({
        success: false,
        message: "Hero content not found",
      });
    }

    res.json({
      success: true,
      data: rows[0],
    });
  } catch (error) {
    console.error("Fetch hero error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch hero content",
    });
  }
});

// ================= UPDATE HERO CONTENT =================

// Admins only (requireAdmin runs before multer so signed-out requests never write files)
router.put("/", requireAdmin, upload.single("image"), async (req, res) => {
  try {
    const {
      title_line_1,
      title_line_2,
      title_line_3,
      title_line_4,
      description,
    } = req.body;

    const [rows] = await db.query(
      "SELECT * FROM hero_sections ORDER BY id ASC LIMIT 1"
    );

    if (!rows.length) {
      return res.status(404).json({
        success: false,
        message: "Hero record has not been created",
      });
    }

    const currentHero = rows[0];

    const image = req.file
      ? `/uploads/hero/${req.file.filename}`
      : currentHero.image;

    await db.query(
      `UPDATE hero_sections SET
        title_line_1 = ?,
        title_line_2 = ?,
        title_line_3 = ?,
        title_line_4 = ?,
        description = ?,
        image = ?
       WHERE id = ?`,
      [
        title_line_1,
        title_line_2,
        title_line_3,
        title_line_4,
        description,
        image,
        currentHero.id,
      ]
    );

    res.json({
      success: true,
      message: "Hero section updated successfully",
    });
  } catch (error) {
    console.error("Update hero error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to update hero section",
    });
  }
});

export default router;
