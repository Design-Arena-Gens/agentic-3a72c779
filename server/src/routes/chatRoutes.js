import { Router } from "express";
import { askChatbot } from "../controllers/chatController.js";
import { optionalAuth } from "../middleware/optionalAuth.js";

const router = Router();

router.post("/ask", optionalAuth, askChatbot);

export default router;
