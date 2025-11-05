// src/config/seed.js
import bcrypt from "bcrypt";
import { User } from "../models/index.js";

export const seedDefaultUsers = async () => {
  try {
    const defaultUsers = [
      {
        name: "Admin User",
        email: "admin@lms.com",
        password: "Admin@123",
        phone: "1234567890",
        role: "Admin",
        status: "active"
      },
      {
        name: "Librarian User",
        email: "librarian@lms.com",
        password: "Librarian@123",
        phone: "1234567890",
        role: "Librarian",
        status: "active"
      },
      {
        name: "Member User",
        email: "member@lms.com",
        password: "Member@123",
        phone: "1234567890",
        role: "Member",
        status: "active"
      },
    ];

    for (const userData of defaultUsers) {
      const existing = await User.findOne({ where: { email: userData.email } });
      if (!existing) {
        const hashedPassword = await bcrypt.hash(userData.password, 10);
        await User.create({
          ...userData,
          password: hashedPassword,
        });
        console.log(`✅ Created default ${userData.role} (${userData.email})`);
      } else {
        console.log(`ℹ️  ${userData.email} already exists`);
      }
    }

    console.log("✅ Default users seeded successfully!");
  } catch (error) {
    console.error("❌ Error seeding users:", error);
  }
};