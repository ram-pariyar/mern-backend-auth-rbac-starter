import bcrypt from "bcrypt";
import User from "../models/user.model.js";
import Role from "../models/role.model.js";

const register = async (input) => {
  // 1. Check whether email or phone already exists
  const existingUser = await User.findOne({
    $or: [{ email: input.email }, { phone: input.phone }],
  });

  if (existingUser) {
    const error = new Error(
      existingUser.email === input.email
        ? "Email is already registered."
        : "Phone number is already registered.",
    );

    error.statusCode = 409;
    throw error;
  }

  // 2. Check whether the requested role exists
  const role = await Role.findById(input.role);

  if (!role || !role.isActive) {
    const error = new Error("Invalid or inactive role.");
    error.statusCode = 400;
    throw error;
  }

  // 3. Prevent ADMIN assignment through ordinary registration
  if (role.name === "ADMIN") {
    const error = new Error("You cannot register with the ADMIN role.");
    error.statusCode = 403;
    throw error;
  }

  // 4. Hash password
  const hashedPassword = await bcrypt.hash(input.password, 10);

  // 5. Create user
  const user = await User.create({
    name: input.name,
    email: input.email,
    password: hashedPassword,
    phone: input.phone,
    address: input.address,
    role: role._id,
    profileImageUrl: input.profileImageUrl,
  });

  // 6. Return selected user information
  return {
    _id: user._id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    address: user.address,
    role: {
      _id: role._id,
      name: role.name,
    },
    isActive: user.isActive,
    profileImageUrl: user.profileImageUrl,
  };
};

const login = async (input) => {
  // Find user using email or phone
  const conditions = [];

  if (input.email) {
    conditions.push({ email: input.email });
  }

  if (input.phone) {
    conditions.push({ phone: input.phone });
  }

  const user = await User.findOne({
    $or: conditions,
  }).populate("role", "name permissions isActive");

  // Check whether user exists
  if (!user) {
    const error = new Error("Invalid email/phone or password.");
    error.statusCode = 401;
    throw error;
  }

  // Check user account status
  if (!user.isActive) {
    const error = new Error(
      "Your account is disabled. Please contact the administrator.",
    );
    error.statusCode = 403;
    throw error;
  }

  // Check whether role exists and is active
  if (!user.role || !user.role.isActive) {
    const error = new Error(
      "Your assigned role is inactive. Please contact the administrator.",
    );
    error.statusCode = 403;
    throw error;
  }

  // Compare entered password with hashed password
  const isPasswordMatch = await bcrypt.compare(input.password, user.password);

  if (!isPasswordMatch) {
    const error = new Error("Invalid email/phone or password.");
    error.statusCode = 401;
    throw error;
  }

  // Return safe user information
  return {
    _id: user._id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    address: user.address,
    role: {
      _id: user.role._id,
      name: user.role.name,
      permissions: user.role.permissions,
    },
    isActive: user.isActive,
    profileImageUrl: user.profileImageUrl,
  };
};

const logout = async () => {
  return {
    message: "Logout successful.",
  };
};

const test = async (req, res) => {
  return { test: "working" };
};

// POSTMAN (REGISTER-JSON)
// {
//   "name": "Staff1",
//   "email": "staff1@gmail.com",
//   "password": "Test@1234",
//   "phone": "9825161001",
//   "address": {
//     "city": "Pokhara",
//     "province": "Gandaki",
//     "country": "Nepal"
//   },
//   "role": "6b083dcdc03883c7efd2b7b8"
// }

//(LOGIN-JSON)
// {
//   "email": "staff01@ims.com",
//   "password": "Test@1234"
// }

export default { test, register, login, logout };
