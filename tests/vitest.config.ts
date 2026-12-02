import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const prismaClient = fileURLToPath(new URL("../server/node_modules/@prisma/client", import.meta.url));

export default defineConfig({
    root,
    test: {
        globals: true,
        // Один централизованный запуск, два проекта: backend и frontend.
        projects: [
            {
                resolve: { alias: [{ find: "@prisma/client", replacement: prismaClient }], dedupe: ["@prisma/client"] },
                test: { name: "backend", environment: "node", include: ["tests/backend/**/*.test.ts"] },
            },
            {
                test: { name: "frontend", environment: "node", include: ["tests/frontend/**/*.test.{ts,js}"], passWithNoTests: true },
            },
        ],
    },
});
