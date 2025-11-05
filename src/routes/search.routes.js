import express from "express";
import { authMiddleware } from "../middleware/auth.js";
import { roleMiddleware } from "../middleware/role.js";
import { search } from "../controller/searchController.js";
import { validate } from "../middleware/validate.js";
import { searchSchema } from "../validator/searchvalidator.js";

const router = express.Router();


router.post("/", authMiddleware, roleMiddleware(["admin", "librarian", "member"]),validate(searchSchema), search);


export default router;

