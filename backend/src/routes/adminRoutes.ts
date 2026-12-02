import { Router } from "express";
import { authorizeRoles, verifyToken } from "../middleware/authMiddleware";
import { adminAssemblyDashboardController, adminUsersDashbordController, deleteUserController, modifyUserRoleController } from "../controllers/adminController";

const router = Router();


router.get("/adminassemblydashboard", verifyToken, authorizeRoles("admin"), adminAssemblyDashboardController)

router.get("/adminusersdashboard", verifyToken, authorizeRoles("admin"), adminUsersDashbordController)

router.post("/modifyuserrole", verifyToken, authorizeRoles("admin"), modifyUserRoleController)

router.delete("/deleteUser", verifyToken, authorizeRoles("admin"), deleteUserController)

export default router;