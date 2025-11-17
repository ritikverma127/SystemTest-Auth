import { Router } from "express";
import { verifyToken } from "../middleware/auth.ts";
import {
    addService,
    getServices,
    updateService,
    deleteService
} from "../controller/service/service.controller.ts";

const router = Router();

router.post("/category/:categoryId/service", verifyToken, addService);
router.get("/category/:categoryId/services", verifyToken, getServices);
router.put("/category/:categoryId/service/:serviceId", verifyToken, updateService);
router.delete("/category/:categoryId/service/:serviceId", verifyToken, deleteService);

export default router;
