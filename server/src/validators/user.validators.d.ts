import { type UserRole } from "../middleware/auth.middleware.js";
export declare function parseUserIdParam(value: unknown): number;
export declare function validateRoleInput(body: unknown): UserRole;
export declare function validateDepartmentInput(body: unknown): number;
export interface CreateUserInput {
    name: string;
    email: string;
    password: string;
    departmentId: number;
    role: UserRole;
}
export declare function validateCreateUserInput(body: unknown): CreateUserInput;
//# sourceMappingURL=user.validators.d.ts.map