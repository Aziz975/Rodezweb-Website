// import { Router } from "express";
// import * as c from "../controllers/blogController.js";
 
// const router = Router();
 
// // PUBLIC routes only (mounted at /api/blogs).
// // Admin routes live in adminBlogRoutes.js (/api/admin/blogs).
// router.get("/public", c.listPublished); // keep BEFORE "/:slug"
// router.get("/", c.listPublished);
// router.get("/:slug", c.getPublishedBySlug);

 
// export default router;



import express from "express";
import db from "../config/db.js";

const router = express.Router();

/**
 * GET /api/blogs
 * Get all published blog posts
 */
router.get("/", async (req, res) => {
  try {
    const [posts] = await db.execute(
      `SELECT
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
        seo_title,
        meta_description
      FROM blog_posts
      WHERE status = 'published'
      ORDER BY publication_date DESC, id DESC`
    );

    // Ensure JSON fields are returned as arrays
    const formattedPosts = posts.map((post) => ({
      ...post,

      categories: parseJsonArray(post.categories),

      tags: parseJsonArray(post.tags),
    }));

    return res.status(200).json({
      success: true,
      count: formattedPosts.length,
      posts: formattedPosts,
    });
  } catch (error) {
    console.error("Fetch blogs error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch blog posts.",
    });
  }
});

/**
 * GET /api/blogs/:slug
 * Get a single published blog post
 */
router.get("/:slug", async (req, res) => {
  try {
    const { slug } = req.params;

    const [posts] = await db.execute(
      `SELECT
        id,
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
        seo_title,
        meta_description
      FROM blog_posts
      WHERE slug = ?
      AND status = 'published'
      LIMIT 1`,
      [slug]
    );

    if (posts.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Blog post not found.",
      });
    }

    const post = posts[0];

    return res.status(200).json({
      success: true,
      post: {
        ...post,
        categories: parseJsonArray(post.categories),
        tags: parseJsonArray(post.tags),
      },
    });
  } catch (error) {
    console.error("Fetch single blog error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch blog post.",
    });
  }
});

// Parse MySQL JSON values safely
function parseJsonArray(value) {
  if (Array.isArray(value)) {
    return value;
  }

  if (!value) {
    return [];
  }

  try {
    const parsed =
      typeof value === "string"
        ? JSON.parse(value)
        : value;

    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default router;

 