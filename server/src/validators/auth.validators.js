import { AppError } from "../api/errors.js";
function isRecord(value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}
// Минимальная политика паролей: 8+ символов, хотя бы одна цифра и заглавная.
const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
export function validatePassword(value) {
    if (!passwordPattern.test(value)) {
        throw new AppError("Password must be at least 8 characters long and contain a digit and an uppercase letter", 400);
    }
}
export function validateRegisterInput(body) {
    if (!isRecord(body) ||
        typeof body.name !== "string" ||
        typeof body.email !== "string" ||
        typeof body.password !== "string" ||
        typeof body.departmentId !== "number" ||
        !Number.isSafeInteger(body.departmentId) ||
        body.departmentId <= 0) {
        throw new AppError("All fields are required", 400);
    }
    validatePassword(body.password);
    return {
        name: body.name.trim(),
        email: body.email.trim().toLowerCase(),
        password: body.password,
        departmentId: body.departmentId,
    };
}
export function validateLoginInput(body) {
    if (!isRecord(body) ||
        typeof body.email !== "string" ||
        typeof body.password !== "string" ||
        !body.email ||
        !body.password) {
        throw new AppError("Email and password are required", 400);
    }
    return {
        email: body.email.trim().toLowerCase(),
        password: body.password,
    };
}
//# sourceMappingURL=auth.validators.js.map