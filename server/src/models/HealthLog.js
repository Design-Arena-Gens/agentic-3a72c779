import mongoose from "mongoose";

const healthLogSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    healthScore: Number,
    waterIntake: Number,
    calories: Number,
    sleepHours: Number,
    weight: Number,
    loggedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

export const HealthLog =
  mongoose.models.HealthLog || mongoose.model("HealthLog", healthLogSchema);
