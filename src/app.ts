import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes.ts";
import categoryRoutes from "./routes/category.routes.ts";
import serviceRoutes from "./routes/service.routes.ts";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/v1", authRoutes);
app.use("/api/v1", categoryRoutes);
app.use("/api/v1",serviceRoutes);

export default app;
