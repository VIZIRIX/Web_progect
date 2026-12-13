import type { UtilizationFilter } from "../services/report.service.js";
/** Парсинг необязательных параметров диапазона: from, to (ISO-дата). */
export declare function parseUtilizationFilter(query: Record<string, unknown>): UtilizationFilter;
export declare function validateReportBody(body: unknown): {
    from?: Date;
    to?: Date;
};
//# sourceMappingURL=report.validators.d.ts.map