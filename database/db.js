import mongoose from "mongoose";
import "dotenv/config";

export const connectDB = async () => {
  if (mongoose.connection.readyState >= 1) {
    return;
  }

  try {
    const MONGODB_URI = process.env.MONGODBURI;

    if (!MONGODB_URI) {
      throw new Error("❌ MONGODBURI is not defined in environment variables");
    }

    await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 30000,
      socketTimeoutMS: 45000,
    });

    console.log("✅ MongoDB connected...");
  } catch (error) {
    console.error("❌ MongoDB connection error:", error);
    throw error;
  }
};
