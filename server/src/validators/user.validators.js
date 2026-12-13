import { AppError } from "../api/errors.js";
import { USER_ROLES } from "../middleware/auth.middleware.js";
import { validatePassword } from "./auth.validators.js";
function isRecord(value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}
export function parseUserIdParam(value) {
    if (typeof value !== "string") {
        throw new AppError("Invalid user ID", 400);
    }
    const userId = Number(value);
    if (!Number.isSafeInteger(userId) || userId <= 0) {
        throw new AppError("Invalid user ID", 400);
    }
    return userId;
}
export function validateRoleInput(body) {
    if (!isRecord(body) ||
        typeof body.role !== "string" ||
        !Object.values(USER_ROLES).includes(body.role)) {
        throw new AppError("Invalid role", 400);
    }
    return body.role;
}
export function validateDepartmentInput(body) {
    if (!isRecord(body) || !Number.isSafeInteger(body.departmentId) || body.departmentId <= 0) {
        throw new AppError("Invalid department ID", 400);
    }
    return body.departmentId;
}
// Минимальная проверка формы email; уникальность проверяется в базе.
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export function validateCreateUserInput(body) {
    if (!isRecord(body) ||
        typeof body.name !== "string" ||
        typeof body.email !== "string" ||
        typeof body.password !== "string" ||
        !Number.isSafeInteger(body.departmentId) ||
        body.departmentId <= 0 ||
        typeof body.role !== "string" ||
        !Object.values(USER_ROLES).includes(body.role)) {
        throw new AppError("All fields are required", 400);
    }
    const name = body.name.trim();
    const email = body.email.trim().toLowerCase();
    if (!name) {
        throw new AppError("Name is required", 400);
    }
    if (!emailPattern.test(email)) {
        throw new AppError("Invalid email", 400);
    }
    validatePassword(body.password);
    return {
        name,
        email,
        password: body.password,
        departmentId: body.departmentId,
        role: body.role,
    };
}
//# sourceMappingURL=user.validators.js.map