// Copiado de la app Poku Poku (src/utils/cn.ts, commit efdd7c1). No editar aquí: npm run sincronizar
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
