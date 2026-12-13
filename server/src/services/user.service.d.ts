import type { UserRole } from "../middleware/auth.middleware.js";
import type { CreateUserInput } from "../validators/user.validators.js";
export declare function listUsersForManagement(): Promise<{
    department: {
        id: number;
        name: string;
    };
    departmentId: number;
    email: string;
    id: number;
    name: string;
    role: string;
}[]>;
export declare function createUser(input: CreateUserInput): Promise<{
    department: {
        id: number;
        name: string;
    };
    departmentId: number;
    email: string;
    id: number;
    name: string;
    role: string;
}>;
export declare function setUserRole(userId: number, role: UserRole): Promise<{
    id: number;
    name: string;
    email: string;
    passwordHash: string;
    role: string;
    departmentId: number;
}>;
export declare function setUserDepartment(userId: number, departmentId: number): Promise<{
    id: number;
    name: string;
    email: string;
    passwordHash: string;
    role: string;
    departmentId: number;
}>;
//# sourceMappingURL=user.service.d.ts.map