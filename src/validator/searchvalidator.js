import Joi from "joi";

export const searchSchema = Joi.object({
    search: Joi.string().min(3).max(30).required(),
});