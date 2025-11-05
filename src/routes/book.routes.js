import express from "express";
import { Book } from "../models/index.js";
import { validate } from "../middleware/validate.js";
import { CreateBookSchema, DeleteBookSchema, UpdateBookSchema } from "../validator/bookvalidator.js";
import { authMiddleware } from "../middleware/auth.js";
import { roleMiddleware } from "../middleware/role.js";
import { createBook, deleteBook, getBookById, getBooks, updateBook } from "../controller/bookController.js";

const router = express.Router();

router.post("/create",authMiddleware, roleMiddleware(["admin"]) ,validate(CreateBookSchema), createBook);

router.get("/",authMiddleware, roleMiddleware(["admin", "librarian", "member"]), getBooks );

router.get("/:id",authMiddleware, roleMiddleware(["admin", "librarian", "member"]), getBookById);

router.post("/delete",authMiddleware, roleMiddleware(["admin"]), validate(DeleteBookSchema), deleteBook);

router.post('/update', authMiddleware, roleMiddleware(["admin"]), validate(UpdateBookSchema), updateBook);


export default router;