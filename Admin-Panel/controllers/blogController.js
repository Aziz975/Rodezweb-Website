
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import pool from "../config/db.js";
import HttpError from "../utils/httpError.js";
import asyncHandler from "../utils/asyncHandler.js";
import { slugify } from "../utils/validators.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/*
  Database table: blog_posts

  Expected columns:
  id, title, slug, description, excerpt, content, image,
  categories, tags, author_name, publication_date, read_time,
  status, seo_title, meta_description, created_at, updated_at
*/

const TABLE = "blog_posts";

const PUBLIC_LIST_COLUMNS = `
  id,
  title,
  slug,
  description,
  excerpt,
  image,
  categories,
  tags,
  author_name,
  publication_date,
  read_time,
  status,
  seo_title,
  meta_description,
  created_at,
  updated_at
`;

// ==========================================
// HELPERS
// ==========================================





const parsePaging = (query) => {
  const page = Math.max(parseInt(query.page, 10) || 1, 1);
  const limit = Math.min(
    Math.max(parseInt(query.limit, 10) || 9, 1),
    50
  );

  return {
    page,
    limit,
    offset: (page - 1) * limit,
  };
};

const pagination = (page, limit, total) => ({
  page,
  limit,
  total,
  totalPages: Math.max(Math.ceil(total / limit), 1),
});

const getString = (value) => {
  return typeof value === "string" ? value.trim() : "";
};

// Accepts an array or a JSON-encoded array.
const parseArray = (value, fieldName = "Field") => {
  if (value === undefined || value === null || value === "") {
    return [];
  }

  let parsed = value;

  if (typeof value === "string") {
    try {
      parsed = JSON.parse(value);
    } catch {
      // Allow comma-separated values from older frontend versions.
      parsed = value.split(",");
    }
  }

  if (!Array.isArray(parsed)) {
    throw new HttpError(400, `${fieldName} must be an array.`);
  }

  return [
    ...new Set(
      parsed
        .filter((item) => typeof item === "string")
        .map((item) => item.trim())
        .filter(Boolean)
    ),
  ];
};

// Creates a unique slug.
const uniqueSlug = async (base, excludeId = null) => {
  const root = slugify(base) || "post";

  let candidate = root;
  let n = 2;

  while (true) {
    const [rows] = await pool.execute(
      `SELECT id FROM ${TABLE}
       WHERE slug = ? AND id <> ?
       LIMIT 1`,
      [candidate, excludeId || 0]
    );

    if (!rows.length) {
      return candidate;
    }

    candidate = `${root}-${n++}`;
  }
};

// Deletes a file only when it is inside the uploads directory.
const removeFile = (imgPath) => {
  if (!imgPath || !imgPath.startsWith("/uploads/")) return;

  const uploadRoot = path.resolve(__dirname, "../uploads");
  const filePath = path.resolve(
    __dirname,
    "..",
    imgPath.slice(1)
  );

  if (!filePath.startsWith(uploadRoot + path.sep)) return;

  fs.unlink(filePath, (err) => {
    if (err && err.code !== "ENOENT") {
      console.error("Failed to remove blog image:", err);
    }
  });
};

// Normalize image URL or local upload path.
const IMAGE_KEYS = [
  "image",
  "cover_image",
  "image_url",
  "imageUrl",
];

const normalizeImageRef = (value, req) => {
  const v = String(value ?? "").trim();

  if (!v) return null;

  if (v.length > 500) {
    throw new HttpError(400, "Image path is too long.");
  }

  if (/^(blob|data):/i.test(v)) {
    throw new HttpError(
      400,
      "Please upload the image before saving the blog."
    );
  }

  if (v.startsWith("/uploads/")) {
    if (v.includes("..")) {
      throw new HttpError(400, "Invalid image path.");
    }

    return v;
  }

  try {
    const url = new URL(v);

    if (!["http:", "https:"].includes(url.protocol)) {
      throw new Error("Invalid protocol");
    }

    if (
      req &&
      url.host === req.get("host") &&
      url.pathname.startsWith("/uploads/") &&
      !url.pathname.includes("..")
    ) {
      return url.pathname;
    }

    return v;
  } catch {
    throw new HttpError(
      400,
      "Image must be an uploaded file or a valid HTTP/HTTPS URL."
    );
  }
};

// Delete image only if no other blog uses it.
const deleteImageIfUnused = async (imgPath, excludeId) => {
  if (!imgPath) return;

  const [rows] = await pool.execute(
    `SELECT id FROM ${TABLE}
     WHERE image = ? AND id <> ?
     LIMIT 1`,
    [imgPath, excludeId]
  );

  if (!rows.length) {
    removeFile(imgPath);
  }
};

// Clean up an uploaded image if the database operation fails.
const discardUpload = (req) => {
  if (req.file?.filename) {
    removeFile(`/uploads/blogs/${req.file.filename}`);
  }
};

const withUploadCleanup = (handler) =>
  asyncHandler(async (req, res, next) => {
    try {
      await handler(req, res, next);
    } catch (error) {
      discardUpload(req);
      throw error;
    }
  });

// ==========================================
// INPUT VALIDATION
// ==========================================

const readInput = (body, partial = false, req = null) => {
  const errors = {};
  const data = {};

  const has = (key) => body[key] !== undefined;

  const read = (key) => getString(body[key]);

  // TITLE
  if (!partial || has("title")) {
    const title = read("title");

    if (title.length < 3 || title.length > 255) {
      errors.title = "Title must be 3 to 255 characters.";
    } else {
      data.title = title;
    }
  }

  // SLUG
  if (has("slug")) {
    const originalSlug = read("slug");
    const slug = slugify(originalSlug);

    if (originalSlug && !slug) {
      errors.slug = "Please enter a valid URL slug.";
    } else if (slug) {
      data.slug = slug;
    }
  }

  // CATEGORIES
  // New frontend sends categories: ["Business", "SEO"].
  // Older frontend may send category: "Business".
  if (!partial || has("categories") || has("category")) {
    try {
      let categories;

      if (has("categories")) {
        categories = parseArray(body.categories, "Categories");
      } else {
        const oldCategory = read("category");
        categories = oldCategory ? [oldCategory] : [];
      }

      if (!categories.length) {
        errors.categories = "At least one category is required.";
      } else if (categories.some((item) => item.length > 100)) {
        errors.categories = "Each category must be 100 characters or fewer.";
      } else {
        data.categories = categories;
      }
    } catch (error) {
      errors.categories = error.message;
    }
  }

  // TAGS
  if (has("tags")) {
    try {
      const tags = parseArray(body.tags, "Tags");

      if (tags.some((item) => item.length > 100)) {
        errors.tags = "Each tag must be 100 characters or fewer.";
      } else {
        data.tags = tags;
      }
    } catch (error) {
      errors.tags = error.message;
    }
  }

  // AUTHOR
  if (has("author_name") || has("author")) {
    const author = read(has("author_name") ? "author_name" : "author");

    if (author.length > 150) {
      errors.author_name = "Author name must be 150 characters or fewer.";
    } else {
      data.author_name = author || null;
    }
  }

  // PUBLICATION DATE
  if (has("date") || has("publication_date")) {
    const date = read(
      has("publication_date") ? "publication_date" : "date"
    );

    if (date.length > 30) {
      errors.publication_date = "Invalid publication date.";
    } else {
      data.publication_date = date || null;
    }
  }

  // DESCRIPTION
  if (has("description")) {
    const description = read("description");

    if (description.length > 5000) {
      errors.description = "Description is too long.";
    } else {
      data.description = description || null;
    }
  }

  // EXCERPT
  if (has("excerpt")) {
    const excerpt = read("excerpt");

    if (excerpt.length > 1000) {
      errors.excerpt = "Excerpt must be 1000 characters or fewer.";
    } else {
      data.excerpt = excerpt || null;
    }
  }

  // CONTENT
  if (has("content")) {
    data.content =
      typeof body.content === "string" ? body.content : "";
  }

  // READING TIME
  if (has("read_time")) {
    const readTime = read("read_time");

    if (readTime.length > 50) {
      errors.read_time = "Reading time is too long.";
    } else {
      data.read_time = readTime || "5 min read";
    }
  }

  // SEO TITLE
  if (has("seo_title")) {
    const seoTitle = read("seo_title");

    if (seoTitle.length > 255) {
      errors.seo_title = "SEO title is too long.";
    } else {
      data.seo_title = seoTitle || null;
    }
  }

  // META DESCRIPTION
  if (has("meta_description")) {
    const metaDescription = read("meta_description");

    if (metaDescription.length > 320) {
      errors.meta_description = "Meta description is too long.";
    } else {
      data.meta_description = metaDescription || null;
    }
  }

  // IMAGE
  const imageKey = IMAGE_KEYS.find(has);

  if (imageKey) {
    data.image = normalizeImageRef(body[imageKey], req);
  }

  // STATUS
  if (has("status")) {
    if (!["draft", "published"].includes(body.status)) {
      errors.status = "Status must be draft or published.";
    } else {
      data.status = body.status;
    }
  }

  if (Object.keys(errors).length) {
    throw new HttpError(
      400,
      Object.values(errors).join(" "),
      errors
    );
  }

  return data;
};

// Published articles must contain content.
const assertPublishable = (status, content) => {
  if (status === "published" && !String(content ?? "").trim()) {
    throw new HttpError(
      400,
      "Article content is required to publish. Save it as a draft instead.",
      {
        content: "Content is required to publish.",
      }
    );
  }
};

// ==========================================
// PUBLIC BLOG APIs
// ==========================================

// GET /api/blogs
// Supports ?page=1&limit=9&search=SEO&category=Business

const listPublished = asyncHandler(async (req, res) => {
  const { page, limit, offset } = parsePaging(req.query);

  const where = ["status = 'published'"];
  const params = [];

  if (req.query.category) {
    where.push(
      "JSON_CONTAINS(categories, JSON_QUOTE(?))"
    );
    params.push(String(req.query.category));
  }

  if (req.query.search) {
    where.push(`
      (
        title LIKE ?
        OR description LIKE ?
        OR excerpt LIKE ?
        OR CAST(categories AS CHAR) LIKE ?
        OR CAST(tags AS CHAR) LIKE ?
      )
    `);

    const term = `%${String(req.query.search).slice(0, 100)}%`;

    params.push(term, term, term, term, term);
  }

  const clause = `WHERE ${where.join(" AND ")}`;

  const [[{ total }]] = await pool.query(
    `SELECT COUNT(*) AS total FROM ${TABLE} ${clause}`,
    params
  );

  const [rows] = await pool.query(
    `SELECT ${PUBLIC_LIST_COLUMNS}
     FROM ${TABLE}
     ${clause}
     ORDER BY COALESCE(publication_date, created_at) DESC, id DESC
     LIMIT ? OFFSET ?`,
    [...params, limit, offset]
  );

  res.json({
    success: true,
    data: rows,
    posts: rows,
    pagination: pagination(page, limit, total),
  });
});

// GET /api/blogs/:slug

const getPublishedBySlug = asyncHandler(async (req, res) => {
  const [rows] = await pool.execute(
    `SELECT * FROM ${TABLE}
     WHERE slug = ? AND status = 'published'
     LIMIT 1`,
    [req.params.slug]
  );

  if (!rows.length) {
    throw new HttpError(404, "Blog post not found.");
  }

  res.json({
    success: true,
    data: rows[0],
    post: rows[0],
  });
});

// ==========================================
// ADMIN BLOG APIs
// ==========================================

// GET /api/admin/blogs

const listAll = asyncHandler(async (req, res) => {
  const where = [];
  const params = [];

  if (["draft", "published"].includes(req.query.status)) {
    where.push("status = ?");
    params.push(req.query.status);
  }

  if (req.query.search) {
    where.push(`
      (
        title LIKE ?
        OR description LIKE ?
        OR excerpt LIKE ?
        OR author_name LIKE ?
        OR CAST(categories AS CHAR) LIKE ?
        OR CAST(tags AS CHAR) LIKE ?
      )
    `);

    const term = `%${String(req.query.search).slice(0, 100)}%`;

    params.push(term, term, term, term, term, term);
  }

  const clause = where.length
    ? `WHERE ${where.join(" AND ")}`
    : "";

  const order = `
    ORDER BY COALESCE(publication_date, created_at) DESC, id DESC
  `;

  const [[{ total }]] = await pool.query(
    `SELECT COUNT(*) AS total FROM ${TABLE} ${clause}`,
    params
  );

  if (req.query.page || req.query.limit) {
    const { page, limit, offset } = parsePaging(req.query);

    const [rows] = await pool.query(
      `SELECT * FROM ${TABLE}
       ${clause} ${order}
       LIMIT ? OFFSET ?`,
      [...params, limit, offset]
    );

    return res.json({
      success: true,
      data: rows,
      blogs: rows,
      pagination: pagination(page, limit, total),
    });
  }

  const [rows] = await pool.query(
    `SELECT * FROM ${TABLE} ${clause} ${order}`,
    params
  );

  res.json({
    success: true,
    data: rows,
    blogs: rows,
    pagination: pagination(1, Math.max(total, 1), total),
  });
});

// GET /api/admin/blogs/:id

const getById = asyncHandler(async (req, res) => {
  const [rows] = await pool.execute(
    `SELECT * FROM ${TABLE} WHERE id = ? LIMIT 1`,
    [req.params.id]
  );

  if (!rows.length) {
    throw new HttpError(404, "Blog post not found.");
  }

  res.json({
    success: true,
    data: rows[0],
    blog: rows[0],
  });
});

// ==========================================
// CREATE BLOG
// POST /api/admin/blogs
// ==========================================

const create = withUploadCleanup(async (req, res) => {
  const input = readInput(req.body ?? {}, false, req);

  const status = input.status || "draft";
  const content = input.content ?? "";

  assertPublishable(status, content);

  const slug = await uniqueSlug(input.slug || input.title);

  const image = req.file
    ? `/uploads/blogs/${req.file.filename}`
    : input.image ?? null;

  const categories = input.categories || [];
  const tags = input.tags || [];

  const [result] = await pool.execute(
    `INSERT INTO ${TABLE}
    (
      title,
      slug,
      description,
      excerpt,
      content,
      image,
      categories,
      tags,
      author_name,
      publication_date,
      read_time,
      status,
      seo_title,
      meta_description
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      input.title,
      slug,
      input.description ?? null,
      input.excerpt ?? null,
      content,
      image,
      JSON.stringify(categories),
      JSON.stringify(tags),
      input.author_name ?? req.admin?.name ?? "Rodez Web Technologies",
      input.publication_date ?? null,
      input.read_time ?? "5 min read",
      status,
      input.seo_title ?? null,
      input.meta_description ?? null,
    ]
  );

  const [rows] = await pool.execute(
    `SELECT * FROM ${TABLE} WHERE id = ?`,
    [result.insertId]
  );

  res.status(201).json({
    success: true,
    message: "Blog post created successfully.",
    data: rows[0],
    blog: rows[0],
  });
});

// ==========================================
// UPDATE BLOG
// PUT /api/admin/blogs/:id
// ==========================================

const update = withUploadCleanup(async (req, res) => {
  const [existingRows] = await pool.execute(
    `SELECT * FROM ${TABLE} WHERE id = ? LIMIT 1`,
    [req.params.id]
  );

  const existing = existingRows[0];

  if (!existing) {
    throw new HttpError(404, "Blog post not found.");
  }

  const body = req.body ?? {};
  const input = readInput(body, true, req);

  // Generate a unique slug only when the slug changes.
  if (input.slug && input.slug !== existing.slug) {
    input.slug = await uniqueSlug(input.slug, existing.id);
  } else {
    delete input.slug;
  }

  // New uploaded image takes priority.
  if (req.file) {
    input.image = `/uploads/blogs/${req.file.filename}`;
  } else if (body.removeImage === "true") {
    input.image = null;
  }

  if (!Object.keys(input).length) {
    throw new HttpError(400, "Nothing to update.");
  }

  const newStatus = input.status ?? existing.status;
  const newContent = input.content ?? existing.content;

  assertPublishable(newStatus, newContent);

  const sets = [];
  const params = [];

  for (const [key, value] of Object.entries(input)) {
    if (key === "categories" || key === "tags") {
      sets.push(`${key} = ?`);
      params.push(JSON.stringify(value));
    } else {
      sets.push(`${key} = ?`);
      params.push(value);
    }
  }

  await pool.execute(
    `UPDATE ${TABLE}
     SET ${sets.join(", ")}
     WHERE id = ?`,
    [...params, existing.id]
  );

  // Remove old image only after successful update.
  if (
    Object.hasOwn(input, "image") &&
    input.image !== existing.image
  ) {
    await deleteImageIfUnused(existing.image, existing.id);
  }

  const [rows] = await pool.execute(
    `SELECT * FROM ${TABLE} WHERE id = ?`,
    [existing.id]
  );

  res.json({
    success: true,
    message: "Blog post updated successfully.",
    data: rows[0],
    blog: rows[0],
  });
});

// ==========================================
// DELETE BLOG
// DELETE /api/admin/blogs/:id
// ==========================================

const remove = asyncHandler(async (req, res) => {
  const [rows] = await pool.execute(
    `SELECT image FROM ${TABLE} WHERE id = ? LIMIT 1`,
    [req.params.id]
  );

  if (!rows.length) {
    throw new HttpError(404, "Blog post not found.");
  }

  await pool.execute(
    `DELETE FROM ${TABLE} WHERE id = ?`,
    [req.params.id]
  );

  await deleteImageIfUnused(
    rows[0].image,
    Number(req.params.id)
  );

  res.json({
    success: true,
    message: "Blog post deleted successfully.",
  });
});

// ==========================================
// EXPORTS
// ==========================================

export {
  listPublished,
  listPublished as getPublished,
  getPublishedBySlug,
  listAll,
  listAll as getAll,
  getById,
  create,
  update,
  remove,
};
