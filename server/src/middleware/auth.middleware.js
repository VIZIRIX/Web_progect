import jwt from "jsonwebtoken";
import { prisma } from "../db.js";
import { AppError } from "../api/errors.js";
// Допустимые роли системы
export const USER_ROLES = {
    EMPLOYEE: "employee",
    OFFICE_MANAGER: "office_manager",
    ADMIN: "admin",
};
function isUserRole(role) {
    return Object.values(USER_ROLES).includes(role);
}
/** Офис-менеджеры и администраторы имеют повышенные права. */
export function isManager(role) {
    return role === USER_ROLES.OFFICE_MANAGER || role === USER_ROLES.ADMIN;
}
/** Проверка авторизации пользователя. Бросает AppError при ошибке. */
export async function verifyToken(req, _res, next) {
    try {
        const secret = process.env.JWT_SECRET;
        if (!secret) {
            throw new AppError("Server JWT configuration error", 500);
        }
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            throw new AppError("Authorization token missing", 401);
        }
        const token = authHeader.slice(7);
        let decoded;
        try {
            decoded = jwt.verify(token, secret);
        }
        catch {
            throw new AppError("Invalid or expired token", 403);
        }
        if (typeof decoded === "string") {
            throw new AppError("Invalid token payload", 403);
        }
        const userId = decoded.userId;
        const email = decoded.email;
        if (typeof userId !== "number" || typeof email !== "string") {
            throw new AppError("Invalid token payload", 403);
        }
        // Получаем актуальные данные пользователя из базы
        const user = await prisma.user.findUnique({
            where: {
                id: userId,
            },
            select: {
                id: true,
                email: true,
                role: true,
            },
        });
        if (!user || user.email !== email) {
            throw new AppError("User not found or account changed", 401);
        }
        // Проверяем актуальную роль
        if (!isUserRole(user.role)) {
            throw new AppError("User role is not recognized", 403);
        }
        req.user = {
            userId: user.id,
            email: user.email,
            role: user.role,
        };
        next();
    }
    catch (err) {
        next(err);
    }
}
/** Проверка разрешённых ролей. */
export function requireRole(...allowedRoles) {
    return (req, _res, next) => {
        if (!req.user) {
            throw new AppError("Authentication required", 401);
        }
        if (!allowedRoles.includes(req.user.role)) {
            throw new AppError("You do not have permission to perform this action", 403);
        }
        next();
    };
}
//# sourceMappingURL=auth.middleware.js.map