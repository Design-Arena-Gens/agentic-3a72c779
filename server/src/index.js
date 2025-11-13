import cors from "cors";
import express from "express";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import { connectDatabase } from "./config/database.js";
import { PORT } from "./config/env.js";
import router from "./routes/index.js";
import { seedFoods } from "./seed/index.js";

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL?.split(",") ?? ["http://localhost:5173"],
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());
app.use(morgan("dev"));

app.get("/api/health-check", (_req, res) => {
  res.json({ status: "ok", message: "AnnapurnaAI API is thriving." });
});

app.use("/api", router);

app.use((err, _req, res, _next) => {
  console.error("Unhandled error:", err);
  res.status(500).json({ message: "Something went wrong." });
});

const start = async () => {
  try {
    await connectDatabase();
    await seedFoods();
    app.listen(PORT, () => {
      console.log(`🚀 AnnapurnaAI API running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

start();
