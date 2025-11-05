import express from "express";
import { registerUser, loginUser } from "../controller/authController.js";
import { validate } from "../middleware/validate.js";
import { registerSchema, loginSchema } from "../validator/uservalidator.js";
const router = express.Router();

router.post("/register",validate(registerSchema), registerUser);
router.post("/login", validate(loginSchema), loginUser);

export default router;
