import express from "express";
import userRoutes from "./src/routes/user.routes.js";
import { syncDB } from "./src/models/index.js";
import dotenv from "dotenv";
import authRoutes from "./src/routes/auth.routes.js";
import categoryRoutes from "./src/routes/category.routes.js";
import bookRoutes from "./src/routes/book.routes.js";
import borrowRoutes from "./src/routes/borrow.routes.js";
import searchRoutes from "./src/routes/search.routes.js";
dotenv.config();
const app = express();
app.use(express.json());
syncDB();

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/category", categoryRoutes);
app.use("/api/book", bookRoutes);
app.use("/api/borrow", borrowRoutes);
app.use("/api/search", searchRoutes);

app.listen(process.env.PORT || 3000, async () => {
    console.log(`Server running on port ${process.env.PORT || 3000}`);
});
