import { Router } from "express";
import type { Request, Response } from "express";
import {
    requireRole,
    USER_ROLES,
    verifyToken,
} from "../middleware/auth.middleware.js";
import { sendSuccess } from "../api/response.js";
import { createUser, listUsersForManagement, setUserDepartment, setUserRole } from "../services/user.service.js";
import { parseUserIdParam, validateCreateUserInput, validateDepartmentInput, validateRoleInput } from "../validators/user.validators.js";

const router: Router = Router();

// Список сотрудников с ролями и відділами (только администратор)
router.get(
    "/",
    verifyToken,
    requireRole(USER_ROLES.ADMIN),
    async (_req: Request, res: Response) => {
        const users = await listUsersForManagement();

        sendSuccess(res, 200, { count: users.length, users });
    },
);

// Створення нового користувача з відділом, паролем та правами (тільки адміністратор)
router.post(
    "/",
    verifyToken,
    requireRole(USER_ROLES.ADMIN),
    async (req: Request, res: Response) => {
        const input = validateCreateUserInput(req.body);
        const user = await createUser(input);

        sendSuccess(res, 201, {
            message: "User created",
            user,
        });
    },
);

// Зміна ролі сотрудника (только администратор)
router.patch(
    "/:id/role",
    verifyToken,
    requireRole(USER_ROLES.ADMIN),
    async (req: Request, res: Response) => {
        const userId = parseUserIdParam(req.params.id);
        const role = validateRoleInput(req.body);

        const user = await setUserRole(userId, role);

        sendSuccess(res, 200, {
            message: "User role updated",
            user: { id: user.id, role: user.role },
        });
    },
);

// Зміна відділу співробітника (тільки адміністратор)
router.patch(
    "/:id/department",
    verifyToken,
    requireRole(USER_ROLES.ADMIN),
    async (req: Request, res: Response) => {
        const userId = parseUserIdParam(req.params.id);
        const departmentId = validateDepartmentInput(req.body);

        const user = await setUserDepartment(userId, departmentId);

        sendSuccess(res, 200, {
            message: "User department updated",
            user: { id: user.id, departmentId: user.departmentId },
        });
    },
);

export default router;
