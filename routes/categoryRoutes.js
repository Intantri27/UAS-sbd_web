import express from "express";
import { getCategories, saveCategory, getCategoryById, updateCategory, deleteCategory, productCategoriesById } from "../controllers/categoryController.js";

const router = express.Router();

router.get("/", getCategories);
router.post("/", saveCategory);
router.get("/:id", getCategoryById);
router.put("/:id", updateCategory);
router.delete("/:id", deleteCategory);
router.get("/products/:id", productCategoriesById);

export default router;