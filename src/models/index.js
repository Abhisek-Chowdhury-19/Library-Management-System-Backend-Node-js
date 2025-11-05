import sequelize from "../config/db.js";
import User from "./user.model.js";
import Book from "./book.model.js";
import Category from "./category.model.js";
import BorrowedBook from "./borrowedBook.model.js";
import { seedDefaultUsers } from "../config/seed.js";

const syncDB = async () => {
    try {
        await sequelize.authenticate();
        console.log("✅ Database connected!");

        // ⚠️ Only use `sync()` in development (not in production)
        await sequelize.sync({ alter: true });
        await seedDefaultUsers();
        console.log("🗂️ Models synchronized!");
    } catch (err) {
        console.error("❌ Database connection failed:", err);
    }
};



export { sequelize, User, Book, Category, BorrowedBook, syncDB };