import { Router } from "express";
import { register, login } from "../controllers/auth.controller.js";
import { requireRole, USER_ROLES, verifyToken } from "../middleware/auth.middleware.js";

const router: Router = Router();

// Створення користувача лише адміністратором; публічна самостійна реєстрація відключена.
router.post("/register", verifyToken, requireRole(USER_ROLES.ADMIN), register);
router.post("/login", login);

export default router;
