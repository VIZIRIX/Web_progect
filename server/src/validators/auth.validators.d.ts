export interface RegisterInput {
    name: string;
    email: string;
    password: string;
    departmentId: number;
}
export interface LoginInput {
    email: string;
    password: string;
}
export declare function validatePassword(value: string): void;
export declare function validateRegisterInput(body: unknown): RegisterInput;
export declare function validateLoginInput(body: unknown): LoginInput;
//# sourceMappingURL=auth.validators.d.ts.map