/**
 * Список ограничений системы, взятых из настроек (SystemSettings).
 */
export interface WorkHours {
    workStart: string;
    workEnd: string;
    maxBookingHours: number;
}
/**
 * Проверяет, что встреча помещается в рабочее время и не превышает максимальную тривалость.
 * Возвращает null, если ок, или текст ошибки.
 * Время валидации — Киев (Europe/Kyiv).
 */
export declare function validateBookingTime(start: Date, end: Date, settings: WorkHours): string | null;
//# sourceMappingURL=booking.utils.d.ts.map