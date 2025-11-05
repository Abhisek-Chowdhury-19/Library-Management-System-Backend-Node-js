import express from "express";
import { validate } from "../middleware/validate.js";
import { authMiddleware } from "../middleware/auth.js";
import { roleMiddleware } from "../middleware/role.js";
import {Approveuser, createUser, deleteUser, updateUser} from "../controller/userController.js";
import { approveUserSchema, createUserSchema, deleteUserSchema, updateUserSchema } from "../validator/uservalidator.js";

const router = express.Router();

router.post("/accept", authMiddleware, roleMiddleware(["admin"]), validate(approveUserSchema), Approveuser);
router.post("/create", authMiddleware, roleMiddleware(["admin"]), validate(createUserSchema), createUser);
router.post("/delete", authMiddleware, roleMiddleware(["admin"]), validate(deleteUserSchema), deleteUser);
router.post("/update", authMiddleware, roleMiddleware(["admin"]), validate(updateUserSchema), updateUser);

export default router;
