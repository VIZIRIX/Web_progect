import bcrypt from "bcryptjs";
import { prisma } from "../db.js";
import { AppError } from "../api/errors.js";
export async function listUsersForManagement() {
    return prisma.user.findMany({
        select: {
            id: true,
            name: true,
            email: true,
            role: true,
            departmentId: true,
            department: { select: { id: true, name: true } },
        },
        orderBy: { name: "asc" },
    });
}
export async function createUser(input) {
    const department = await prisma.department.findUnique({
        where: { id: input.departmentId },
        select: { id: true },
    });
    if (!department) {
        throw new AppError("Department not found", 404);
    }
    const existing = await prisma.user.findUnique({
        where: { email: input.email },
        select: { id: true },
    });
    if (existing) {
        throw new AppError("User with this email already exists", 409);
    }
    const passwordHash = await bcrypt.hash(input.password, 10);
    return prisma.user.create({
        data: {
            name: input.name,
            email: input.email,
            passwordHash,
            role: input.role,
            departmentId: input.departmentId,
        },
        select: {
            id: true,
            name: true,
            email: true,
            role: true,
            departmentId: true,
            department: { select: { id: true, name: true } },
        },
    });
}
export async function setUserRole(userId, role) {
    const existing = await prisma.user.findUnique({
        where: { id: userId },
        select: { id: true },
    });
    if (!existing) {
        throw new AppError("User not found", 404);
    }
    return prisma.user.update({ where: { id: userId }, data: { role } });
}
export async function setUserDepartment(userId, departmentId) {
    const existing = await prisma.user.findUnique({
        where: { id: userId },
        select: { id: true },
    });
    if (!existing) {
        throw new AppError("User not found", 404);
    }
    const department = await prisma.department.findUnique({
        where: { id: departmentId },
        select: { id: true },
    });
    if (!department) {
        throw new AppError("Department not found", 404);
    }
    return prisma.user.update({
        where: { id: userId },
        data: { departmentId },
    });
}
//# sourceMappingURL=user.service.js.map