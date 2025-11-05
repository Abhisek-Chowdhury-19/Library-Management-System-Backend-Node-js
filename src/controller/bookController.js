
import { Book } from "../models/index.js";

export const createBook = async (req, res) => {
    try {
        const { title, author, description, image, categoryId, publicationYear, totalCopies, availableCopies, status } = req.body;
        const newBook = await Book.create({
            title,
            author,
            description,
            image,
            categoryId,
            publicationYear,
            totalCopies,
            availableCopies,
            status
        });
        res.status(201).json(newBook);
    } catch (error) {
        console.error("Error creating book:", error);
        res.status(500).json({ error: "Failed to create book" });
    }
};

export const getBooks = async (req, res) => {
    try {
        const books = await Book.findAll();
        res.json(books);
    } catch (error) {
        console.error("Error fetching books:", error);
        res.status(500).json({ error: "Failed to fetch books" });
    }
};


export const getBookById = async (req, res) => {
    try {
        const { id } = req.params;
        const book = await Book.findByPk(id);
        if (!book) {
            return res.status(404).json({ error: "Book not found" });
        }
        res.json(book);
    } catch (error) {
        console.error("Error fetching book:", error);
        res.status(500).json({ error: "Failed to fetch book" });
    }
};

export const updateBook = async (req, res) => {
    try {
    
        const { book_id, title, author, description, image, categoryId, publicationYear, totalCopies, availableCopies, status } = req.body;
        const book = await Book.findByPk(book_id);
        if (!book) {
            return res.status(404).json({ error: "Book not found" });
        }
        await book.update({ title, author, description, image, categoryId, publicationYear, totalCopies, availableCopies, status });
        res.json(book);
    } catch (error) {
        console.error("Error updating book:", error);
        res.status(500).json({ error: "Failed to update book" });
    }
};

export const deleteBook = async (req, res) => {
    try {
        const { book_id } = req.body;
        const book = await Book.findByPk(book_id);
        if (!book) {
            return res.status(404).json({ error: "Book not found" });
        }
        await book.destroy();
        res.json({ message: "Book deleted successfully" });
    } catch (error) {
        console.error("Error deleting book:", error);
        res.status(500).json({ error: "Failed to delete book" });
    }
};