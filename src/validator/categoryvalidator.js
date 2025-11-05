import Joi from "joi";

export const CreateCategorySchema = Joi.object({
    name: Joi.string().min(3).max(30).required(),
    description: Joi.string().min(3).max(400).required(),
});

export const UpdateCategorySchema = Joi.object({
    category_id: Joi.number().required(),
    name: Joi.string().min(3).max(30).required(),
    description: Joi.string().min(3).max(400).required(),
});

export const DeleteCategorySchema = Joi.object({
    category_id: Joi.number().required(),
});


