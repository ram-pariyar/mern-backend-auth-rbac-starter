import mongoose from "mongoose";
import Role from "../models/role.model.js";
import permissions from "../constants/permissions.js";
import connectDB from "../config/database.js";

const defaultRoles = [
  {
    name: "ADMIN",
    description: "Full access to all system features.",
    permissions: Object.values(permissions),
    isSystemRole: true,
  },
  {
    name: "MANAGER",
    description: "Manage daily shop operations.",
    permissions: [
      permissions.DASHBOARD_READ,

      permissions.PRODUCT_CREATE,
      permissions.PRODUCT_READ,
      permissions.PRODUCT_UPDATE,

      permissions.CATEGORY_CREATE,
      permissions.CATEGORY_READ,
      permissions.CATEGORY_UPDATE,

      permissions.SUPPLIER_CREATE,
      permissions.SUPPLIER_READ,
      permissions.SUPPLIER_UPDATE,

      permissions.CUSTOMER_CREATE,
      permissions.CUSTOMER_READ,
      permissions.CUSTOMER_UPDATE,

      permissions.PURCHASE_CREATE,
      permissions.PURCHASE_READ,

      permissions.SALE_CREATE,
      permissions.SALE_READ,
      permissions.SALE_CANCEL,

      permissions.INVENTORY_READ,
      permissions.INVENTORY_ADJUST,

      permissions.REPORT_READ,
    ],
    isSystemRole: true,
  },
  {
    name: "STAFF",
    description: "Handle regular shop sales.",
    permissions: [
      permissions.DASHBOARD_READ,
      permissions.PRODUCT_READ,
      permissions.CATEGORY_READ,
      permissions.CUSTOMER_CREATE,
      permissions.CUSTOMER_READ,
      permissions.SALE_CREATE,
      permissions.SALE_READ,
    ],
    isSystemRole: true,
  },
];

const seedRoles = async () => {
  try {
    connectDB();
    for (const role of defaultRoles) {
      await Role.findOneAndUpdate(
        { name: role.name },
        { $set: role },
        {
          upsert: true,
          returnDocument: "after",
          runValidators: true,
        },
      );
    }
  } catch (error) {
    console.error("Role seeding failed", error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seedRoles();

//npm run seed:roles (always use this seeder before using user seeder)
