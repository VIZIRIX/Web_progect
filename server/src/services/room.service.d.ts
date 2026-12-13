export declare function assertEquipmentExists(ids: number[]): Promise<void>;
export declare function listEquipment(): Promise<{
    id: number;
    name: string;
}[]>;
export declare function listRoomsForManagement(): Promise<({
    equipment: ({
        equipment: {
            id: number;
            name: string;
        };
    } & {
        roomId: number;
        equipmentId: number;
    })[];
} & {
    id: number;
    name: string;
    capacity: number;
    isBlocked: boolean;
})[]>;
export declare function createRoom(input: {
    name: string;
    capacity: number;
    equipmentIds: number[];
}): Promise<{
    equipment: ({
        equipment: {
            id: number;
            name: string;
        };
    } & {
        roomId: number;
        equipmentId: number;
    })[];
} & {
    id: number;
    name: string;
    capacity: number;
    isBlocked: boolean;
}>;
export declare function updateRoom(id: number, input: {
    name?: string;
    capacity?: number;
    equipmentIds?: number[];
}): Promise<{
    equipment: ({
        equipment: {
            id: number;
            name: string;
        };
    } & {
        roomId: number;
        equipmentId: number;
    })[];
} & {
    id: number;
    name: string;
    capacity: number;
    isBlocked: boolean;
}>;
export declare function deleteRoom(id: number): Promise<{
    id: number;
}>;
export declare function setRoomBlocked(id: number, isBlocked: boolean): Promise<{
    id: number;
    name: string;
    capacity: number;
    isBlocked: boolean;
}>;
export declare function updateEquipment(id: number, name: string): Promise<{
    id: number;
    name: string;
}>;
export declare function getAvailableRooms(start: Date, end: Date, opts: {
    capacity?: number | undefined;
    equipmentIds: number[];
}): Promise<({
    equipment: ({
        equipment: {
            id: number;
            name: string;
        };
    } & {
        roomId: number;
        equipmentId: number;
    })[];
} & {
    id: number;
    name: string;
    capacity: number;
    isBlocked: boolean;
})[]>;
//# sourceMappingURL=room.service.d.ts.map