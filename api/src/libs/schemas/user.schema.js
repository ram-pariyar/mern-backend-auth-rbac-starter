import * as z from "zod";
import { passwordRegex } from "../../constants/regex.js";

// Address validation
const addressSchema = z.object({
  city: z
    .string({ error: "City is required." })
    .trim()
    .min(1, "City is required."),

  province: z.string().trim().optional(),

  country: z.string().trim().default("Nepal"),
});

// User registration validation
const userSchema = z.object({
  name: z
    .string({ error: "Name is required." })
    .trim()
    .min(3, "Name must contain at least 3 characters.")
    .max(50, "Name cannot exceed 50 characters."),

  email: z
    .email({ error: "Please provide a valid email address." })
    .trim()
    .min(5, "Email must contain at least 5 characters.")
    .max(100, "Email cannot exceed 100 characters.")
    .transform((value) => value.toLowerCase()),

  password: z
    .string({ error: "Password is required." })
    .min(8, "Password must contain at least 8 characters.")
    .max(100, "Password cannot exceed 100 characters.")
    .regex(passwordRegex, {
      error:
        "Password must contain uppercase, lowercase, number and special characters.",
    }),

  phone: z
    .string({ error: "Phone number is required." })
    .trim()
    .min(6, "Phone number must contain at least 6 characters.")
    .max(15, "Phone number cannot exceed 15 characters."),

  address: addressSchema,

  role: z
    .string({ error: "Role is required." })
    .regex(/^[0-9a-fA-F]{24}$/, "Invalid role ID."),

  isActive: z.boolean().optional(),

  profileImageUrl: z.string().trim().optional(),
});

// Update password validation
const updatePasswordSchema = z.object({
  currentPassword: z
    .string({ error: "Current password is required." })
    .min(1, "Current password is required."),

  newPassword: z
    .string({ error: "New password is required." })
    .min(8, "Password must contain at least 8 characters.")
    .max(100, "Password cannot exceed 100 characters.")
    .regex(passwordRegex, {
      error:
        "Password must contain uppercase, lowercase, number and special characters.",
    }),
});

export default { userSchema, addressSchema, updatePasswordSchema };
