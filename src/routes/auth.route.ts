import { Router } from "express";
import { AuthController } from "../controllers";
import { Auth, CheckRole } from "../middlewares";
import { ROLES } from "../constants";

const router = Router();

router.post("/register", AuthController.register);
router.post("/super-admin", AuthController.superAdmin);
router.post("/login", AuthController.login);
router.put("/update/:id", Auth, AuthController.updateUser);
router.get("/me", Auth, AuthController.getMe);
router.get(
  "/users",
  Auth,
  CheckRole(ROLES.SUPER_ADMIN),
  AuthController.getUsers
);

export default router;
