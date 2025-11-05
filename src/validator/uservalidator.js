// validators/userValidator.js
import Joi from "joi";

export const registerSchema = Joi.object({
  name: Joi.string().min(3).max(30).required(),
  email: Joi.string().email().required(),
  phone: Joi.string().min(10).max(15).required(),
});

export const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).max(20).required(),
});

export const approveUserSchema = Joi.object({
  user_id: Joi.number().required(),
});

export const createUserSchema = Joi.object({
  name: Joi.string().min(3).max(30).required(),
  email: Joi.string().email().required(),
  phone: Joi.string().min(10).max(15).required(),
  role: Joi.string().valid("admin", "member", "librarian").required(),
});

export const deleteUserSchema = Joi.object({
  user_id: Joi.number().required(),
});

export const updateUserSchema = Joi.object({
  user_id: Joi.number().required(),
  name: Joi.string().min(3).max(30),
  email: Joi.string().email(),
  phone: Joi.string().min(10).max(15),
  role: Joi.string().valid("admin", "member", "librarian"),
});