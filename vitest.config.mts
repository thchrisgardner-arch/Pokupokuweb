import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

// Pruebas del sitio: las que vienen de la app (src/app-poku, sin cambios) y las propias (src/**/*.test.ts)
export default defineConfig({
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src/app-poku", import.meta.url)),
      "~": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  test: { include: ["src/**/*.test.ts"] },
});
