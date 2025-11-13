import { HealthLog } from "../models/HealthLog.js";

const toLabel = (date) =>
  date.toLocaleDateString("en-IN", { month: "short", day: "numeric" });

export const getMetrics = async (req, res) => {
  try {
    const logs = await HealthLog.find({ user: req.user._id })
      .sort({ loggedAt: -1 })
      .limit(14);
    const latest = logs[0];
    const healthScore = (() => {
      if (!latest) return 72;
      const hydrationScore = Math.min((latest.waterIntake || 0) / 3 * 25, 25);
      const sleepScore = Math.min((latest.sleepHours || 0) / 8 * 25, 25);
      const calorieScore = latest.calories
        ? 25 - Math.abs(latest.calories - 1800) / 1800 * 15
        : 20;
      const consistencyScore = Math.min(logs.length * 2, 25);
      return Math.round(
        Math.max(
          50,
          hydrationScore + sleepScore + Math.max(calorieScore, 0) + consistencyScore
        )
      );
    })();
    const weightHistory = logs
      .slice()
      .reverse()
      .map((log) => ({
        label: toLabel(log.loggedAt),
        weight: log.weight ?? null,
      }));
    const calorieHistory = logs
      .slice()
      .reverse()
      .map((log) => ({
        label: toLabel(log.loggedAt),
        calories: log.calories ?? null,
      }));

    return res.json({
      healthScore,
      waterIntake: latest?.waterIntake ?? 2.5,
      calories: latest?.calories ?? 1850,
      sleep: latest?.sleepHours ?? 7.2,
      weightHistory,
      calorieHistory,
    });
  } catch (error) {
    console.error("Metrics fetch error:", error);
    return res
      .status(500)
      .json({ message: "Unable to load dashboard metrics." });
  }
};

export const createHealthLog = async (req, res) => {
  try {
    const hydrationScore = Math.min((req.body.waterIntake || 0) / 3 * 25, 25);
    const sleepScore = Math.min((req.body.sleepHours || 0) / 8 * 25, 25);
    const calorieScore = req.body.calories
      ? 25 - Math.abs(req.body.calories - 1800) / 1800 * 15
      : 20;
    const healthScore = Math.round(
      Math.max(hydrationScore + sleepScore + Math.max(calorieScore, 0) + 20, 50)
    );
    const log = await HealthLog.create({
      user: req.user._id,
      waterIntake: req.body.waterIntake,
      calories: req.body.calories,
      sleepHours: req.body.sleepHours,
      weight: req.body.weight,
      healthScore,
      loggedAt: new Date(),
    });
    return res.status(201).json({ log });
  } catch (error) {
    console.error("Log creation error:", error);
    return res
      .status(500)
      .json({ message: "Unable to log stats right now." });
  }
};
