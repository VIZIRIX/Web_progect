export interface DepartmentCreateInput {
    name: string;
}
export interface DepartmentUpdateInput {
    name?: string;
}
export declare function listDepartments(): Promise<{
    id: number;
    name: string;
}[]>;
export declare function createDepartment(input: DepartmentCreateInput): Promise<{
    id: number;
    name: string;
}>;
export declare function updateDepartment(id: number, input: DepartmentUpdateInput): Promise<{
    id: number;
    name: string;
}>;
export declare function deleteDepartment(id: number): Promise<{
    message: string;
}>;
//# sourceMappingURL=department.service.d.ts.map