import { BorrowedBook,Book } from "../models/index.js";

export const createBorrowedBook = async (req, res) => {
    try {
        const { userId, bookId, returnDate } = req.body;
        let createdBy=0;
        if(userId == req.user.id){
             createdBy = userId
        }else{
             createdBy = req.user.id
        }
        //check the book is available for borrow or not 
        const bookdata = await Book.findByPk(bookId);
        if (!bookdata) {
            return res.status(404).json({ error: "Book not found" });
        }
        if (bookdata.availableCopies <= 0) {
            return res.status(400).json({ error: "Book is not available for borrow" });
        }
        bookdata.availableCopies = bookdata.availableCopies - 1;
        await bookdata.save();
        const borrowedBook = await BorrowedBook.create({
            userId: userId,
            bookId: bookId,
            borrowDate: new Date(),
            returnDate: returnDate,
            isReturned: false,
            createdBy: createdBy
            
        });
        res.status(201).json(borrowedBook);
    } catch (error) {
        console.error("❌ Error creating borrowed book:", error);
        res.status(500).json({ error: "Error creating borrowed book" });
    }
};

export const getBorrowedBooks = async (req, res) => {
    console.log("here i am");
    try {
        const borrowedBooks = await BorrowedBook.findAll();
        return res.status(201).json(borrowedBooks);
    } catch (error) {
        console.error("❌ Error fetching borrowed books:", error);
        return res.status(500).json({ error: "Error fetching borrowed books" });
    }
};

export const getBorrowedBookById = async (req, res) => {
    try {
        const { id } = req.params;
        const borrowedBook = await BorrowedBook.findByPk(id);
        console.log(borrowedBook);
        if (!borrowedBook) {
            return res.status(404).json({ error: "Borrowed book not found" });
        }
        res.json(borrowedBook);
    } catch (error) {
        console.error("❌ Error fetching borrowed book:", error);
        res.status(500).json({ error: "Error fetching borrowed book" });
    }
}

export const returnBorrowedBook = async (req, res) => {
    try {
        const { borrow_id } = req.body;
        const borrowedBook = await BorrowedBook.findByPk(borrow_id);
        if (!borrowedBook) {
            return res.status(404).json({ error: "Borrowed book not found" });
        }
        await borrowedBook.update({ isReturned: true, returnedDate: new Date() });
        res.json(borrowedBook);
    } catch (error) {
        console.error("❌ Error returning borrowed book:", error);
        res.status(500).json({ error: "Error returning borrowed book" });
    }
}