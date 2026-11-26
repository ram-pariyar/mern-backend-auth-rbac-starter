import express from "express";
import authControllers from "../controllers/auth.controllers.js";
import validate from "../middlewares/validator.js";
import userValidations from "../libs/schemas/user.schema.js";
import loginValidations from "../libs/schemas/login.schema.js";

const router = express.Router();

router.get("/test", authControllers.test);

router.post(
  "/register",
  validate(userValidations.userSchema),
  authControllers.register,
);

router.post(
  "/login",
  validate(loginValidations.loginSchema),
  authControllers.login,
);

router.post("/logout", authControllers.logout);

export default router;
