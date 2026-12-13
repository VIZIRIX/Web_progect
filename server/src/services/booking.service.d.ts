import type { Booking } from "@prisma/client";
import { type UserRole } from "../middleware/auth.middleware.js";
import type { BookingsListFilter, NormalizedCreateBooking } from "../validators/booking.validators.js";
export interface BookingListAccess {
    actorId: number;
    isManager: boolean;
}
export declare function listBookings(filter: BookingsListFilter, access: BookingListAccess): Promise<{
    bookings: Booking[];
    totalCount: number;
}>;
export declare function listUsers(): Promise<{
    department: {
        name: string;
    };
    email: string;
    id: number;
    name: string;
}[]>;
export declare function createBooking(input: NormalizedCreateBooking): Promise<{
    bookings: {
        id: number;
        title: string;
        startTime: Date;
        endTime: Date;
        isRecurring: boolean;
        seriesId: string | null;
        roomId: number;
        userId: number;
    }[];
    recurring: boolean;
}>;
export declare function rescheduleBooking(id: number, times: {
    start: Date;
    end: Date;
}, opts: {
    actorId: number;
    isManager: boolean;
}): Promise<Booking>;
export declare function cancelBooking(id: number, opts: {
    actorId: number;
    role: UserRole;
}): Promise<{
    notificationsCount: number;
}>;
//# sourceMappingURL=booking.service.d.ts.map