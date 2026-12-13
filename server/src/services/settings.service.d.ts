import type { SystemSettings } from "@prisma/client";
import type { SettingsUpdateInput } from "../validators/settings.validators.js";
export declare function getSettings(): Promise<SystemSettings>;
export declare function updateSettings(input: SettingsUpdateInput): Promise<SystemSettings>;
//# sourceMappingURL=settings.service.d.ts.map