import dotenv from "dotenv";

dotenv.config();

const config = {
  port: process.env.PORT || 4000,
  mongoDbUrl: process.env.MONGODB_URL || "",
  jwtSecret: process.env.JWT_SECRET || "",
};

export default config;
