import { Request, Response, NextFunction } from "express";
import { adminAssemblyDashboardService } from "../services/adminServices";

export const adminAssemblyDashboardController = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const result = await adminAssemblyDashboardService();
        // Wraps perfectly into your standard JSON payload format
        res.json({ success: true, data: result });
    } catch (error) {
        console.log("Error :", error);
        next(error);
    }
};
