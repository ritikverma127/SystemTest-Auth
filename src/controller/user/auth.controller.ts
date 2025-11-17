import { Request, Response } from "express";
import jwt from "jsonwebtoken";

export const login = (req: Request, res: Response) => {
    const { email, password } = req.body;

    if (email !== "admin@codesfortomorrow.com" || password !== "Admin123!@#") {
        return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
        { email },
        process.env.JWT_SECRET!,
        { expiresIn: "1d" }
    );

    return res.json({ token });
};