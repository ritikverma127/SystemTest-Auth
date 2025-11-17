import { Router } from "express";
import { login } from "../controller/user/auth.controller.ts"

const router = Router();

router.post("/login", login);

export default router;
