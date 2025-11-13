import { Router } from "express";
import {
  createHealthLog,
  getMetrics,
} from "../controllers/healthController.js";
import { authenticate } from "../middleware/auth.js";

const router = Router();

router.get("/metrics", authenticate, getMetrics);
router.post("/logs", authenticate, createHealthLog);

export default router;
