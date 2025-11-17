import { Request, Response } from "express";
import { db} from "../../config/db.ts"

export const addService = async (req: Request, res: Response) => {
    const { categoryId } = req.params;
    const { serviceName, type, priceOptions } = req.body;

    const [result]: any = await db.query(
        "INSERT INTO services (categoryId, serviceName, type) VALUES (?, ?, ?)",
        [categoryId, serviceName, type]
    );

    const serviceId = result.insertId;

    for (const p of priceOptions) {
        await db.query(
            "INSERT INTO service_price_options (serviceId, duration, price, type) VALUES (?, ?, ?, ?)",
            [serviceId, p.duration, p.price, p.type]
        );
    }

    res.json({ message: "Service created", serviceId });
};

export const getServices = async (req: Request, res: Response) => {
    const { categoryId } = req.params;

    const [services]: any = await db.query(
        "SELECT * FROM services WHERE categoryId = ?",
        [categoryId]
    );

    for (const s of services) {
        const [options] = await db.query(
            "SELECT * FROM service_price_options WHERE serviceId = ?",
            [s.id]
        );
        s.priceOptions = options;
    }

    res.json(services);
};

export const updateService = async (req: Request, res: Response) => {
    const { serviceId } = req.params;
    const { serviceName, type, priceOptions } = req.body;

    await db.query(
        "UPDATE services SET serviceName=?, type=? WHERE id=?",
        [serviceName, type, serviceId]
    );

    await db.query(
        "DELETE FROM service_price_options WHERE serviceId=?",
        [serviceId]
    );

    for (const p of priceOptions) {
        await db.query(
            "INSERT INTO service_price_options (serviceId, duration, price, type) VALUES (?, ?, ?, ?)",
            [serviceId, p.duration, p.price, p.type]
        );
    }

    res.json({ message: "Service updated" });
};

export const deleteService = async (req: Request, res: Response) => {
    const { serviceId } = req.params;

    await db.query("DELETE FROM services WHERE id = ?", [serviceId]);

    res.json({ message: "Service deleted" });
};
