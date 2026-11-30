// Copiado de la app Poku Poku (src/utils/cn.ts, commit a8db74e). No editar aquí: npm run sincronizar
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
