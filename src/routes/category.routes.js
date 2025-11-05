import express from "express";
import { createCategory, deleteCategory, getCategories, getCategoryById, updateCategory } from "../controller/categoryController.js";
import { authMiddleware } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { CreateCategorySchema, DeleteCategorySchema, UpdateCategorySchema } from "../validator/categoryvalidator.js";
import { roleMiddleware } from "../middleware/role.js";


const router = express.Router();

router.post("/create", authMiddleware, roleMiddleware(["admin"]), validate(CreateCategorySchema), createCategory);

router.get("/", authMiddleware, roleMiddleware(["admin", "librarian", "member"]), getCategories);

router.get("/:id", authMiddleware, roleMiddleware(["admin", "librarian", "member"]),  getCategoryById);


router.post("/delete", authMiddleware, roleMiddleware(["admin"]), validate(DeleteCategorySchema), deleteCategory);

router.post("/update", authMiddleware, roleMiddleware(["admin"]), validate(UpdateCategorySchema), updateCategory);



export default router;