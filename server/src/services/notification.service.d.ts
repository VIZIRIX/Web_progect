import type { Prisma } from '@prisma/client';
/**
 * Створює уведомлення о скасуванні броні (вызывается внутри транзакцію).
 * Учасники та організатор отримують уведомлення — список з одержувачів.
 * Повідомлення містить тему бронювання, назву кімнати, дату бронювання
 * та ім'я того, хто скасував бронь.
 */
export declare function notifyBookingCancelled(tx: Prisma.TransactionClient, booking: {
    id: number;
    title: string;
    roomName: string;
    startTime: Date;
    cancellerName: string;
}, recipientIds: number[]): Promise<number>;
export declare function listNotifications(userId: number, filter?: {
    limit?: number | undefined;
    offset?: number | undefined;
}): Promise<{
    id: number;
    userId: number;
    type: string;
    message: string;
    bookingId: number | null;
    isRead: boolean;
    createdAt: Date;
}[]>;
/** Помечает уведомление как прочитанное. Возвращает {count} (0, если чужое). */
export declare function markAsRead(userId: number, notificationId: number): Promise<{
    count: number;
}>;
/** Удаляет уведомление пользователя. Возвращает {count} (0, если чужое/не найдено). */
export declare function deleteNotification(userId: number, notificationId: number): Promise<{
    count: number;
}>;
//# sourceMappingURL=notification.service.d.ts.map