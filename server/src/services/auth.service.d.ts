export declare function registerUser(name: string, email: string, pass: string, departmentId: number): Promise<{
    id: number;
    name: string;
    email: string;
    passwordHash: string;
    role: string;
    departmentId: number;
}>;
export declare function loginUser(email: string, pass: string): Promise<{
    id: number;
    name: string;
    email: string;
    passwordHash: string;
    role: string;
    departmentId: number;
}>;
//# sourceMappingURL=auth.service.d.ts.map