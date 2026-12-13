import { randomUUID } from "node:crypto";
/** Служебный идентификатор запроса: в заголовок ответа и в логи. */
export function requestIdMiddleware(req, res, next) {
    const requestId = randomUUID();
    req.requestId = requestId;
    res.setHeader("x-request-id", requestId);
    next();
}
//# sourceMappingURL=requestId.middleware.js.map