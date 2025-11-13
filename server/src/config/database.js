import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import { MONGODB_URI } from "./env.js";

let memoryServer;

export const connectDatabase = async () => {
  mongoose.set("strictQuery", false);
  try {
    await mongoose.connect(MONGODB_URI, {
      autoIndex: true,
    });
    console.log("✅ Connected to MongoDB");
  } catch (error) {
    if (process.env.NODE_ENV === "production") {
      console.error("❌ MongoDB connection error:", error.message);
      throw error;
    }
    console.warn(
      "⚠️ MongoDB connection failed. Falling back to in-memory database."
    );
    memoryServer = await MongoMemoryServer.create();
    await mongoose.connect(memoryServer.getUri());
    console.log("🧪 Connected to in-memory MongoDB.");
  }
};

export const disconnectDatabase = async () => {
  await mongoose.connection.close();
  if (memoryServer) {
    await memoryServer.stop();
  }
};
