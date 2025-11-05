import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import User from "./user.model.js";
import Book from "./book.model.js";

const BorrowedBook = sequelize.define("BorrowedBook", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    bookId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    borrowDate: {
        type: DataTypes.DATE,
        allowNull: false
    },
    returnDate: {
        type: DataTypes.DATE,
        allowNull: true
    },
    isReturned: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false
    },
    returnedDate: {
        type: DataTypes.DATE,
        allowNull: true
    },
    createdBy: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
});

User.hasMany(BorrowedBook, { foreignKey: "createdBy" });
BorrowedBook.belongsTo(User, { foreignKey: "createdBy" });
User.hasMany(BorrowedBook, { foreignKey: "userId" });
BorrowedBook.belongsTo(User, { foreignKey: "userId" });
Book.hasMany(BorrowedBook, { foreignKey: "bookId" });
BorrowedBook.belongsTo(Book, { foreignKey: "bookId" });

export default BorrowedBook;