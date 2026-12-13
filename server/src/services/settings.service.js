import { prisma } from "../db.js";
/** Дефолты, если настройки ещё не созданы. */
const DEFAULT_SETTINGS = {
    id: 1,
    workStart: "08:00",
    workEnd: "20:00",
    maxBookingHours: 4,
};
export async function getSettings() {
    return (await prisma.systemSettings.findFirst({ where: { id: 1 } })) ?? DEFAULT_SETTINGS;
}
export async function updateSettings(input) {
    return prisma.systemSettings.upsert({
        where: { id: 1 },
        update: input,
        create: { id: 1, ...input },
    });
}
//# sourceMappingURL=settings.service.js.map