import authServices from "../services/auth.services.js";
import jwt from "../utils/jwt.js";
import config from "../config/config.js";

const register = async (req, res) => {
  try {
    // Call service
    const data = await authServices.register(req.body);

    // Generate JWT using user ID
    const token = jwt.generateToken({
      userId: data._id,
    });

    // Store token in cookie
    res.cookie("authToken", token, {
      httpOnly: true,
      secure: config.nodeEnv === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(201).json({
      success: true,
      message: "Registration successful.",
      data,
      token,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message,
    });
  }
};

const login = async (req, res) => {
  try {
    const data = await authServices.login(req.body);

    // Generate JWT using user ID
    const token = jwt.generateToken({
      userId: data._id,
    });

    // Store token in HTTP-only cookie
    res.cookie("authToken", token, {
      httpOnly: true,
      secure: config.nodeEnv === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      success: true,
      message: "Login successful.",
      data,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message,
    });
  }
};

const logout = async (req, res) => {
  try {
    const data = await authServices.logout();

    res.clearCookie("authToken", {
      httpOnly: true,
      secure: config.nodeEnv === "production",
      sameSite: "lax",
    });

    return res.status(200).json({
      success: true,
      message: data.message,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message,
    });
  }
};

const test = async (req, res) => {
  const response = await authServices.test();
  res.status(200).json(response);
};

export default { test, register, login, logout };
