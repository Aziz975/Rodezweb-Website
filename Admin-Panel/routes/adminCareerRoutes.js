import { Router } from "express";
import * as careers from "../controllers/careerController.js";
import { requireAdmin } from "../middleware/auth.js";

// ADMIN careers API, mounted at /api/admin/careers. Every route needs a valid admin session.
const router = Router();
router.use(requireAdmin);

router.param("id", (req, res, next, id) => {
  if (!/^\d+$/.test(id)) return res.status(404).json({ message: "Not found." });
  next();
});

// Vacancies
router.get("/jobs", careers.adminListJobs);
router.post("/jobs", careers.createJob);
router.put("/jobs/:id", careers.updateJob);
router.delete("/jobs/:id", careers.deleteJob);

// Applications (export route BEFORE "/:id" routes)
router.get("/applications/export", careers.exportApplications);
router.get("/applications", careers.listApplications);
router.get("/applications/:id/resume", careers.downloadResume);
router.patch("/applications/:id", careers.updateApplicationStatus);
router.delete("/applications/:id", careers.deleteApplication);

export default router;
