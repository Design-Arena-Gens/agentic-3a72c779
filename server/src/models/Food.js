import mongoose from "mongoose";

const foodSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: { type: String, required: true },
    dosha: { type: String, required: true },
    benefits: { type: String, required: true },
    nutrients: { type: [String], default: [] },
    slug: { type: String, unique: true },
  },
  { timestamps: true }
);

export const Food =
  mongoose.models.Food || mongoose.model("Food", foodSchema);
