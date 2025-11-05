import express from "express";

import { authMiddleware } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { borrowBookdetailsSchema, CreateBorrowSchema, returnBookSchema } from "../validator/borrowvalidatoe.js";
import { roleMiddleware } from "../middleware/role.js";
import { createBorrowedBook, getBorrowedBookById, getBorrowedBooks, returnBorrowedBook } from "../controller/borrowedController.js";
import { getBookById } from "../controller/bookController.js";

const router = express.Router();


router.post("/create", authMiddleware, roleMiddleware(["admin", "librarian", "member"]), validate(CreateBorrowSchema), createBorrowedBook);

router.post("/return", authMiddleware, roleMiddleware(["admin", "librarian", "member"]), validate(returnBookSchema), returnBorrowedBook);

router.get("/", authMiddleware, roleMiddleware(["admin", "librarian"]), getBorrowedBooks);

router.get("/:id", authMiddleware, roleMiddleware(["admin", "librarian"]), getBorrowedBookById);



export default router;