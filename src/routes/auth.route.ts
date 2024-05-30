import { Router } from "express";
import { AuthController } from "../controllers";
import { Auth } from "../middlewares";

const router = Router();

router.post("/register", AuthController.register);
router.post("/super-admin", AuthController.superAdmin);
router.post("/login", AuthController.login);
router.get("/me", Auth, AuthController.getMe);

export default router;
