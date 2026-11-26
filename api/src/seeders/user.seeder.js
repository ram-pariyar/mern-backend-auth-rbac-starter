import mongoose from "mongoose";
import bcrypt from "bcrypt";
import User from "../models/user.model.js";
import Role from "../models/role.model.js";
import connectDB from "../config/database.js";

const seedUsers = async () => {
  try {
    // 1. Connect to MongoDB
    connectDB();
    console.log("MongoDB connected.");

    // 2. Find required roles
    const managerRole = await Role.findOne({ name: "MANAGER" });
    const staffRole = await Role.findOne({ name: "STAFF" });

    if (!managerRole || !staffRole) {
      throw new Error(
        "MANAGER or STAFF role not found. Run the role seeder first.",
      );
    }

    if (!managerRole.isActive || !staffRole.isActive) {
      throw new Error("Cannot seed users with inactive roles.");
    }

    // 3. Define initial users
    const users = [
      {
        name: "IMS Manager",
        email: "manager01@ims.com",
        phone: "9800000101",
        address: {
          city: "Pokhara",
          province: "Gandaki",
          country: "Nepal",
        },
        role: managerRole._id,
      },
      {
        name: "IMS Staff One",
        email: "staff01@ims.com",
        phone: "9800000201",
        address: {
          city: "Pokhara",
          province: "Gandaki",
          country: "Nepal",
        },
        role: staffRole._id,
      },
      {
        name: "IMS Staff Two",
        email: "staff02@ims.com",
        password: process.env.STAFF_TWO_PASSWORD,
        phone: "9800000203",
        address: {
          city: "Pokhara",
          province: "Gandaki",
          country: "Nepal",
        },
        role: staffRole._id,
      },
    ];

    // 4. Create users if they do not already exist
    for (const userData of users) {
      const existingUser = await User.findOne({
        $or: [{ email: userData.email }, { phone: userData.phone }],
      });

      if (existingUser) {
        console.log(`User already exists: ${userData.email}`);
        continue;
      }

      // Hash password
      const hashedPassword = await bcrypt.hash("Test@1234", 10);

      // Create user
      await User.create({
        ...userData,
        password: hashedPassword,
      });

      console.log(`User created: ${userData.email}`);
    }

    console.log("User seeding completed.");
  } catch (error) {
    console.error("User seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
    console.log("MongoDB disconnected.");
  }
};

seedUsers();

//npm run seed:roles (always use this seeder before using user seeder)
//npm run seed:users
