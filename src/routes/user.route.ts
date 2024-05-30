import { Router } from "express";
import { UserController } from "../controllers";
import { Auth, CheckRole } from "../middlewares";
import { ROLES } from "../constants";

const router = Router();

router.get("/", Auth, CheckRole(ROLES.SUPER_ADMIN), UserController.getUsers);
router.get("/:id", Auth, CheckRole(ROLES.SUPER_ADMIN), UserController.getUser);
router.put("/update/:id", Auth, UserController.updateUser);
router.delete(
  "/delete/:id",
  Auth,
  CheckRole(ROLES.SUPER_ADMIN),
  UserController.deleteUser
);

export default router;
