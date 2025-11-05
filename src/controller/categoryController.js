import {Book, Category} from "../models/index.js"

export const createCategory = async (req, res) => {
    try {
        const { name, description } = req.body;
        const category = await Category.create({ name, description });
        res.status(201).json(category);
    } catch (error) {
        res.status(500).json({ error: "Error creating category" });
    }
};
export const getCategories = async (req, res) => {
    try {
        const categories = await Category.findAll();
        res.json(categories);
    } catch (error) {
        res.status(500).json({ error: "Error fetching categories" });
    }
};

export const getCategoryById = async (req, res) => {
    try {
        const { id } = req.params;
        const category = await Category.findByPk(id);
        if (!category) {
            return res.status(404).json({ error: "Category not found" });
        }
        res.json(category);
    } catch (error) {
        res.status(500).json({ error: "Error fetching category" });
    }
};

export const updateCategory = async (req, res) => {
    try {
        const { category_id } = req.body;
        const { name, description } = req.body;
        const category = await Category.findByPk(category_id);
        if (!category) {
            return res.status(404).json({ error: "Category not found" });
        }
        await category.update({ name, description });
        res.json(category);
    } catch (error) {
        res.status(500).json({ error: "Error updating category" });
    }
};

export const deleteCategory = async (req, res) => {
    try {
        const { category_id } = req.body;
        const category = await Category.findByPk(category_id);
        if (!category) {
            return res.status(404).json({ error: "Category not found" });
        }
        await category.destroy();
        res.json({ message: "Category deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: "Error deleting category" });
    }
};