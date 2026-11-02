import { Router } from "express"
import { loginController, registerController } from "../controllers/authController";

const router = Router()

router.post("/login", loginController)
router.post("/register", registerController)


export default router;

// // Route that requires a user to be logged in (any valid role)
// router.get("/profile", verifyToken, (req, res) => {
//     res.status(200).json({ message: "Profile data fetched", user: req.user });
// });

// // Route restricted to SUPERVISORS and ADMINS only
// router.post("/upload-image", verifyToken, authorizeRoles("supervisor", "admin"), (req, res) => {
//     res.status(200).json({ message: "Image uploaded successfully." });
// });

// // Route restricted to ADMINS only
// router.get("/dashboard-stats", verifyToken, authorizeRoles("admin"), (req, res) => {
//     res.status(200).json({ message: "Admin analytics data payload." });
// });

