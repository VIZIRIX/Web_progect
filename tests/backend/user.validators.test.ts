import { describe, expect, it } from "vitest";

import { AppError } from "../../server/src/api/errors.js";
import { validateCreateUserInput } from "../../server/src/validators/user.validators.js";

describe("validateCreateUserInput", () => {
    const base = {
        name: "  Ivan Ivanov  ",
        email: " IVAN@Example.com ",
        password: "Pass123!",
        departmentId: 3,
        role: "office_manager",
    };

    it("normalizes valid input", () => {
        expect(validateCreateUserInput(base)).toEqual({
            name: "Ivan Ivanov",
            email: "ivan@example.com",
            password: "Pass123!",
            departmentId: 3,
            role: "office_manager",
        });
    });

    it("rejects missing fields, invalid email, weak password and invalid role", () => {
        expect(() => validateCreateUserInput(null)).toThrow(AppError);
        expect(() => validateCreateUserInput({ ...base, name: "   " })).toThrow(AppError);
        expect(() => validateCreateUserInput({ ...base, email: "not-an-email" })).toThrow(AppError);
        expect(() => validateCreateUserInput({ ...base, password: "weak" })).toThrow(AppError);
        expect(() => validateCreateUserInput({ ...base, departmentId: 0 })).toThrow(AppError);
        expect(() => validateCreateUserInput({ ...base, role: "superadmin" })).toThrow(AppError);
    });
});
