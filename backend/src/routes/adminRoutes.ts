import { Router } from "express";
import { authorizeRoles, verifyToken } from "../middleware/authMiddleware";
import { adminAssemblyDashboardController } from "../controllers/adminController";

const router = Router();

router.post("/modifyuser", verifyToken, authorizeRoles("admin"))

router.get("/adminassemblydashboard", verifyToken, authorizeRoles("admin"), adminAssemblyDashboardController)

export default router;