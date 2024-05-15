import { Router } from "express";
import { ProductController } from "../controllers";

const router = Router();

router.post("/create", ProductController.createProduct);
router.get("/all", ProductController.getAllProducts);
router.get("/product/:id", ProductController.getSingleProduct);
router.put("/update/:id", ProductController.updateProduct);
router.delete("/delete/:id", ProductController.deleteProduct);

export default router;
