import type { NextFunction, Request, Response } from "express";
export declare const USER_ROLES: {
    readonly EMPLOYEE: "employee";
    readonly OFFICE_MANAGER: "office_manager";
    readonly ADMIN: "admin";
};
export type UserRole = (typeof USER_ROLES)[keyof typeof USER_ROLES];
export interface JwtPayloadPayload {
    userId: number;
    email: string;
    role: UserRole;
}
declare global {
    namespace Express {
        interface Request {
            user?: JwtPayloadPayload;
        }
    }
}
/** Офис-менеджеры и администраторы имеют повышенные права. */
export declare function isManager(role: UserRole): boolean;
/** Проверка авторизации пользователя. Бросает AppError при ошибке. */
export declare function verifyToken(req: Request, _res: Response, next: NextFunction): Promise<void>;
/** Проверка разрешённых ролей. */
export declare function requireRole(...allowedRoles: UserRole[]): (req: Request, _res: Response, next: NextFunction) => void;
//# sourceMappingURL=auth.middleware.d.ts.map