import { Food } from "../models/Food.js";
import { DISEASE_REMEDIES, REMEDY_OF_THE_DAY } from "../utils/remedies.js";

export const getFeaturedFoods = async (_req, res) => {
  try {
    const foods = await Food.find().sort({ createdAt: -1 }).limit(12);
    return res.json(foods);
  } catch (error) {
    console.error("Food fetch error:", error);
    return res.status(500).json({ message: "Unable to load foods." });
  }
};

export const getRemedyOfTheDay = async (_req, res) => {
  return res.json(REMEDY_OF_THE_DAY);
};

export const getDiseaseRecommendations = async (req, res) => {
  const { disease } = req.query;
  if (!disease) {
    return res
      .status(400)
      .json({ message: "Select a disease to fetch recommendations." });
  }
  const recommendations = DISEASE_REMEDIES[disease];
  if (!recommendations) {
    return res
      .status(404)
      .json({ message: "No recommendations available for this condition yet." });
  }
  return res.json({ recommendations });
};
