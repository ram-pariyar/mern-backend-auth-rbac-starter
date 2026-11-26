import mongoose from "mongoose";
import config from "./config.js";

async function connectDB(params) {
  try {
    await mongoose.connect(config.mongoDbUrl);
    console.log(`MongoDB Connected....`);
  } catch (error) {
    console.log("MongoDB Connection Failed: ", error.message);
    process.exit(1); // stops the app if db connections fails
  }
}

export default connectDB;
