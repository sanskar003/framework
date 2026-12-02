import { Request, Response, NextFunction } from "express";
import { adminAssemblyDashboardService, adminUserDashboardService, deleteUserService, modifyUserRoleService } from "../services/adminServices";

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

export const adminUsersDashbordController = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const result = await adminUserDashboardService();
        res.json({ success: true, data: result })
    } catch (error) {
        console.log("Error :", error);
        next(error);
    }
}

export const modifyUserRoleController = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { userId, newRole } = req.body;
        if (!userId || !newRole) {
            return res.status(400).json({
                success: false, message: "userId and Role is required"
            })
        }

        const updatedUser = await modifyUserRoleService(userId, newRole)

        res.json({ success: true, data: updatedUser })
    } catch (error: any) {
        console.log("Error modifying user role :", error)

        const knownErrors = [
            "Invalid role specified",
            "User not found",
            "Cannot change an Admin's role!"
        ];

        if (knownErrors.includes(error.message)) {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        next(error)
    }
}

export const deleteUserController = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { userId } = req.body;
        if (!userId || typeof userId !== "string") {
            return res.status(400).json({
                success: false, message: "userId and userRole required"
            })
        }

        const isDeleted = await deleteUserService(userId);

        if (!isDeleted) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "User deleted successfully"
        });

    } catch (error) {
        console.log("Error :", error);
        next(error);
    }
}