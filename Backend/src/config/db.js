import mongoose from "mongoose";
import Config from "./config.js";

const connectDB = async () => {
  try {
    await mongoose.connect(Config.MONGO_URI, {});
    console.log("Connected to MongoDB");
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
    throw error;
  }
};

export default connectDB;
