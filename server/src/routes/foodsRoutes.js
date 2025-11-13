import { Router } from "express";
import {
  getDiseaseRecommendations,
  getFeaturedFoods,
  getRemedyOfTheDay,
} from "../controllers/foodsController.js";

const router = Router();

router.get("/featured", getFeaturedFoods);
router.get("/remedy-of-the-day", getRemedyOfTheDay);
router.get("/recommendations", getDiseaseRecommendations);

export default router;
