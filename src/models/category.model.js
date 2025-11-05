import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import Book from "./book.model.js";

const Category = sequelize.define("Category", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true
    }
});

Book.belongsTo(Category, { foreignKey: "categoryId" });
Category.hasMany(Book, { foreignKey: "categoryId" });

export default Category;
