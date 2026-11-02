import { Router } from "express";
import { productController, productImageController, productImagesController } from "../controllers/productController";
import { upload } from "../middleware/upload";


const router = Router();

router.get("/product/:productCode", productController)

router.post("/product/:productCode/image", upload.single("image"), productImageController)

router.post("/product/:productCode/images", upload.any(), productImagesController)

export default router