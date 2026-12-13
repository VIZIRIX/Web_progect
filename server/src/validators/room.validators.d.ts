export declare function isRecord(value: unknown): value is Record<string, unknown>;
export declare function isEquipmentIdArray(value: unknown): value is number[];
/** Проверка существования оборудования в БД. */
export declare function equipmentExists(ids: number[]): Promise<boolean>;
export declare function isUniqueConstraintError(error: unknown): boolean;
export declare function isNotFoundError(error: unknown): boolean;
export declare function parseRoomIdParam(value: unknown): number;
export declare function validateRoomCreateInput(body: unknown): {
    name: string;
    capacity: number;
    equipmentIds: number[];
};
export declare function validateRoomUpdateInput(body: unknown): {
    name?: string;
    capacity?: number;
    equipmentIds?: number[];
};
export declare function validateRoomBlockInput(body: unknown): boolean;
export declare function validateEquipmentCreateInput(body: unknown): string;
export declare function parseEquipmentIdParam(value: unknown): number;
export interface AvailableRoomsFilter {
    start: Date;
    end: Date;
    capacity: number | undefined;
    equipmentIds: number[];
}
/** Парсинг параметров поиска свободных комнат: startTime, endTime, capacity, equipmentIds. */
export declare function parseAvailableRoomsQuery(query: Record<string, unknown>): AvailableRoomsFilter;
//# sourceMappingURL=room.validators.d.ts.map