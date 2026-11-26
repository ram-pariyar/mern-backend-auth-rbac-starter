import express from "express";
import config from "./config/config.js";
import authRouter from "./routes/auth.routes.js";
import connectDB from "./config/database.js";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(cookieParser());

// DB Connection
connectDB();

//Test Route
app.get("/", async (req, res) => {
  res.json({
    status: "OK",
    name: "Inventory Management System",
    version: "0.1.0",
    port: config.port,
  });
});

//routes

app.use("/api/auth", authRouter);
app.listen(config.port, () => {
  console.log(`Server Running at Port: ${config.port}`);
});
