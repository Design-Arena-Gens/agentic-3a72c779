import { Router } from "express";
import authRoutes from "./authRoutes.js";
import chatRoutes from "./chatRoutes.js";
import foodsRoutes from "./foodsRoutes.js";
import healthRoutes from "./healthRoutes.js";

const router = Router();

router.use("/auth", authRoutes);
router.use("/chatbot", chatRoutes);
router.use("/foods", foodsRoutes);
router.use("/health", healthRoutes);

export default router;
