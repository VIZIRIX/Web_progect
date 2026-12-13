import type { NextFunction, Request, Response } from "express";
/**
 * Ошибка, выбрасываемая сервером с конкретным HTTP-статусом.
 * В ответе клиенту уходит RFC 9457 problem+json.
 */
export declare class AppError extends Error {
    readonly status: number;
    readonly title: string;
    constructor(message: string, status?: number);
}
export interface ProblemDetails {
    type: string;
    title: string;
    status: number;
    detail: string;
    instance?: string;
}
/** Единственный обработчик всех ошибок (финальный middleware). */
export declare function errorHandler(err: unknown, req: Request, res: Response, _next: NextFunction): void;
//# sourceMappingURL=errors.d.ts.map