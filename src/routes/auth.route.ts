import { Router } from "express";
import { AuthController } from "../controllers";

const router = Router();

router.post("/register", AuthController.register);
router.post("/super-admin", AuthController.superAdmin);
router.post("/login", AuthController.login);
router.get("/me", AuthController.getMe);
router.get("/users", AuthController.getUsers);

export default router;
