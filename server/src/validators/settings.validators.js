import { AppError } from "../api/errors.js";
function isRecord(value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}
const timePattern = /^([01]\d|2[0-3]):[0-5]\d$/;
function toMinutes(value) {
    return Number(value.slice(0, 2)) * 60 + Number(value.slice(3, 5));
}
export function validateSettingsUpdate(body) {
    if (!isRecord(body) ||
        typeof body.workStart !== "string" ||
        typeof body.workEnd !== "string" ||
        !timePattern.test(body.workStart) ||
        !timePattern.test(body.workEnd)) {
        throw new AppError("Invalid working hours", 400);
    }
    const startMinutes = toMinutes(body.workStart);
    const endMinutes = toMinutes(body.workEnd);
    if (endMinutes <= startMinutes ||
        typeof body.maxBookingHours !== "number" ||
        !Number.isSafeInteger(body.maxBookingHours) ||
        body.maxBookingHours < 1 ||
        body.maxBookingHours > 12) {
        throw new AppError("Invalid settings values", 400);
    }
    return {
        workStart: body.workStart,
        workEnd: body.workEnd,
        maxBookingHours: body.maxBookingHours,
    };
}
//# sourceMappingURL=settings.validators.js.map