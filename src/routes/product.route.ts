import { Router } from "express";
import { ProductController } from "../controllers";
import { Auth, CheckRole } from "../middlewares";
import { ROLES } from "../constants";

const router = Router();

router.post(
  "/add",
  Auth,
  CheckRole(ROLES.SUPER_ADMIN),
  ProductController.createProduct
);
router.put(
  "/update/:id",
  Auth,
  CheckRole(ROLES.SUPER_ADMIN),
  ProductController.updateProduct
);
router.delete(
  "/delete/:id",
  Auth,
  CheckRole(ROLES.SUPER_ADMIN),
  ProductController.deleteProduct
);
router.get("/all", ProductController.getAllProducts);
router.get("/:id", ProductController.getSingleProduct);

export default router;
