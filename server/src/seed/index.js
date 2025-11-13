import { Food } from "../models/Food.js";
import { DEFAULT_FOODS } from "./foods.js";

export const seedFoods = async () => {
  const count = await Food.estimatedDocumentCount();
  if (count > 0) {
    return;
  }
  await Food.insertMany(DEFAULT_FOODS);
  console.log("🌾 Seeded Ayurvedic foods collection");
};
