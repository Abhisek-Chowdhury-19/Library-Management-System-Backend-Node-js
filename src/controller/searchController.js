import { Category, Book } from "../models/index.js";
import { Op } from "sequelize";

export const search = async (req, res) => {
  try {
    const { search } = req.body;

    if (!search || search.trim() === "") {
      return res.status(400).json({ error: "Search term is required" });
    }

    const categories = await Category.findAll({
      where: {
        name: {
          [Op.like]: `%${search}%`,
        },
      },
    });

    const categoryIds = categories.map((category) => category.id);

    const books = await Book.findAll({
      where: {
        [Op.or]: [
          { title: { [Op.like]: `%${search}%` } },
          ...(categoryIds.length > 0
            ? [{ categoryId: { [Op.in]: categoryIds } }]
            : []),
        ],
      },
      include: [{ model: Category, as: "Category" }], 
    });

    res.json({
      success: true,
      search,
      categories,
      books,
    });
  } catch (error) {
    console.error("❌ Error searching for books:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};
