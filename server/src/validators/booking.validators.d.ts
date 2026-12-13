export interface NormalizedCreateBooking {
    userId: number;
    roomId: number;
    title: string;
    start: Date;
    end: Date;
    participantIds: number[];
    isRecurring: boolean;
    recurrenceCount: number;
}
/** Парсинг параметров `from`/`to` в GET /api/bookings. */
export declare function parseDateRangeQuery(query: Record<string, unknown>): {
    from?: Date;
    to?: Date;
};
export declare function parseBookingIdParam(value: unknown): number;
export interface BookingsListFilter {
    from?: Date | undefined;
    to?: Date | undefined;
    limit?: number | undefined;
    offset?: number | undefined;
    sort?: "startTime" | "-startTime" | undefined;
}
/** Парсинг query для GET /api/bookings: from, to + опционально limit/offset/sort. */
export declare function parseBookingsListQuery(query: Record<string, unknown>): BookingsListFilter;
export declare function validateCreateBookingInput(body: unknown, actorId: number): NormalizedCreateBooking;
export declare function validateRescheduleInput(body: unknown): {
    start: Date;
    end: Date;
};
//# sourceMappingURL=booking.validators.d.ts.map