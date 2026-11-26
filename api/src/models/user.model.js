import mongoose from "mongoose";
import { emailRegex } from "../constants/regex.js";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Username is required"],
      minLength: 3,
      maxLength: 50,
    },
    email: {
      type: String,
      required: [true, "Email address is required"],
      minLength: 5,
      maxLength: 30,
      unique: true,
      lowercase: true,
      validate: {
        validator: (value) => {
          return emailRegex.test(value);
        },
        message: "Invalid email address.",
      },
    },
    password: {
      type: String,
      required: [true, "Password is required"],
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
      maxLength: 15,
      minLength: 6,
      unique: true,
    },

    address: {
      city: {
        type: String,
        required: true,
      },
      province: {
        type: String,
      },
      country: {
        type: String,
        default: "Nepal",
      },
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    profileImageUrl: {
      type: String,
    },
    role: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Role",
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model("User", userSchema);
