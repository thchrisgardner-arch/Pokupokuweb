import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  // src/app-poku/ es una copia de la app (npm run sincronizar): se revisa allá
  globalIgnores([".next/**", "out/**", "next-env.d.ts", "src/app-poku/**"]),
]);
