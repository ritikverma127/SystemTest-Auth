import { Router } from "express";
import { verifyToken } from "../middleware/auth.ts";
import {
    createCategory,
    getCategories,
    updateCategory,
    deleteCategory
} from "../controller/category/category.controller.ts"
const router = Router();

router.post("/category", verifyToken, createCategory);
router.get("/categories", verifyToken, getCategories);
router.put("/category/:categoryId", verifyToken, updateCategory);
router.delete("/category/:categoryId", verifyToken, deleteCategory);

export default router;
