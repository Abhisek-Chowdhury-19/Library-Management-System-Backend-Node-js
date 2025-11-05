import Joi from "joi";


export const CreateBookSchema = Joi.object({
    title: Joi.string().min(3).max(30).required(),
    author: Joi.string().min(3).max(30).required(),
    description: Joi.string().min(3).max(400).required(),
    image: Joi.required(),
    categoryId: Joi.number().required(),
    publicationYear: Joi.number().required(),
    totalCopies: Joi.number().required(),
    totalCopies: Joi.number().required(),
    availableCopies: Joi.number().required(),
    status: Joi.string().valid("available", "borrowed").required(),
});


export const DeleteBookSchema = Joi.object({
    book_id: Joi.number().required(),
});

export const UpdateBookSchema = Joi.object({
    book_id: Joi.number().required(),
    title: Joi.string().min(3).max(30).required(),
    author: Joi.string().min(3).max(30).required(),
    description: Joi.string().min(3).max(400).required(),
    image: Joi.string().required(),
    categoryId: Joi.number().required(),
    publicationYear: Joi.number().required(),
    totalCopies: Joi.number().required(),
    availableCopies: Joi.number().required(),
    status: Joi.string().valid("available", "borrowed").required(),
});

export const GetBookSchema = Joi.object({
    book_id: Joi.number().required(),
});