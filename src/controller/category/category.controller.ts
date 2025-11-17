import { Request, Response } from "express";
import { db } from "../../config/db.ts";

export const createCategory = async (req: Request, res: Response) => {
    const { name } = req.body;

    const [result] = await db.query(
        "INSERT INTO categories (name) VALUES (?)",
        [name]
    );

    res.json({ message:"Create Successfully",categoryname: name });
};

export const getCategories = async (req: Request, res: Response) => {
    const [rows] = await db.query("SELECT * FROM categories");
    res.json({message:rows});
};

export const updateCategory = async (req: Request, res: Response) => {
    const { categoryId } = req.params;
    const { name } = req.body;

    await db.query(
        "UPDATE categories SET name = ? WHERE id = ?",
        [name, categoryId]
    );

    res.json({ message: "Category updated" });
};

export const deleteCategory = async (req: Request, res: Response) => {
    const { categoryId } = req.params;

    const [rows]: any = await db.query(
        "SELECT COUNT(*) AS count FROM services WHERE categoryId = ?",
        [categoryId]
    );

    if (rows[0].count > 0) {
        return res.status(400).json({ message: "Category has services" });
    }

    await db.query("DELETE FROM categories WHERE id = ?", [categoryId]);

    res.json({ message: "Category deleted" });
};
