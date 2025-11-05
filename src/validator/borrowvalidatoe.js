import Joi from "joi";

export const CreateBorrowSchema = Joi.object({
    userId: Joi.number().required(),
    bookId: Joi.number().required(),
    returnDate: Joi.date().required(),
});

export const returnBookSchema = Joi.object({
    borrow_id: Joi.number().required(),
});


export const borrowBookdetailsSchema = Joi.object({
    borrow_id: Joi.number().required(),
});