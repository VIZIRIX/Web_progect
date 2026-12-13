export interface UtilizationFilter {
    from?: Date;
    to?: Date;
}
export interface RoomUtilization {
    roomId: number;
    roomName: string;
    capacity: number;
    isBlocked: boolean;
    totalBookings: number;
    busyMs: number;
    freeMs: number;
    utilizationPercent: number;
}
/**
 * Звіт завантаженості кімнат: по кожній кімнаті — кількість бронювань,
 * сумарний зайнятий час і частка зайнятості відносно відпрацьованого періоду.
 * Діапазон: from..to, по замовчуванню — поточний місяць (локальний час).
 */
export declare function getRoomUtilization(filter: UtilizationFilter): Promise<RoomUtilization[]>;
//# sourceMappingURL=report.service.d.ts.map