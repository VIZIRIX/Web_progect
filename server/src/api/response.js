/** Унифицированный ответ: { status: 'success', ...data } */
export function sendSuccess(res, status, data) {
    res.status(status).json({ status: "success", ...data });
}
//# sourceMappingURL=response.js.map