import type { NextFunction, Request, Response } from "express";
/** Логирует каждый HTTP-запрос: метод, путь, статус, длительность, requestId. */
export declare function loggerMiddleware(req: Request, res: Response, next: NextFunction): void;
//# sourceMappingURL=logger.middleware.d.ts.map