import { Router } from "express";
import * as careers from "../controllers/careerController.js";
import resumeUpload from "../middleware/resumeUpload.js";
import { applyLimiter } from "../middleware/rateLimiters.js";

// PUBLIC careers API, mounted at /api/careers
const router = Router();

router.get("/", careers.listOpenJobs);
router.get("/:slug", careers.getOpenJob);
// Rate-limited before multer so spam never reaches the disk
router.post("/:slug/apply", applyLimiter, resumeUpload.single("resume"), careers.apply);

export default router;
