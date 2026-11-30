/**
 * Configuración del subsitio de empresas: nombre, lanzamiento, enlaces al demo y rutas del menú.
 * El nombre y el estado de lanzamiento se cambian aquí y en ningún otro lugar.
 */
import type { AsistenteId } from "@/lib/asistentes/tipos";

/** Nombre del producto para negocios (se usa en todo el subsitio) */
export const NOMBRE_EMPRESAS = "Poku Poku Empresas";

/** Mientras sea false: insignia «Pronto» en el sitio personal y «Quiero acceso anticipado» en vez de precios */
export const EMPRESAS_LANZADO = false;

/** El demo del negocio en la app. La URL base sale de NEXT_PUBLIC_APP_URL, nunca fija en el código */
export function urlDemo(): string {
  const base = process.env.NEXT_PUBLIC_APP_URL;
  if (!base) return "#configura-NEXT_PUBLIC_APP_URL";
  const url = new URL("/negocio", base);
  url.searchParams.set("demo", "1");
  url.searchParams.set("espacio", "negocio");
  return url.toString();
}

export const RUTA_ACCESO = "/empresas/acceso-anticipado";

export interface EnlaceMenu {
  href: string;
  label: string;
  pista: string;
  personaje: AsistenteId;
}

export const FUNCIONES_EMPRESAS: EnlaceMenu[] = [
  { href: "/empresas/funciones/vender", label: "Vender", pista: "Caja del día y ventas en 2 toques", personaje: "centavo" },
  { href: "/empresas/funciones/me-deben", label: "Me deben", pista: "Fiado, cuotas y cobros por WhatsApp", personaje: "centavo" },
  { href: "/empresas/funciones/mi-plata", label: "Mi plata", pista: "Caja proyectada, pagos e impuestos", personaje: "tic" },
  { href: "/empresas/funciones/equipo", label: "Equipo", pista: "Roles, permisos y tu contador", personaje: "tuerca" },
  { href: "/empresas/funciones/inventario", label: "Inventario y proveedores", pista: "Existencias y a quién le compras", personaje: "tuerca" },
  { href: "/empresas/funciones/cotizaciones", label: "Cotizaciones y proyectos", pista: "Para negocios de servicios", personaje: "cima" },
];

export const PARA_QUIEN: EnlaceMenu[] = [
  { href: "/empresas/para-tiendas", label: "Tiendas y comercios", pista: "Un día en Tienda Doña Rosa", personaje: "centavo" },
  { href: "/empresas/para-servicios", label: "Servicios y agencias", pista: "Un día en Estudio Ejemplo", personaje: "tuerca" },
];

/** Enlaces sueltos del menú (en el orden en que aparecen) */
export const NAV_EMPRESAS = {
  inicio: { href: "/empresas", label: "Inicio" },
  comoFunciona: { href: "/empresas/como-funciona", label: "Cómo funciona" },
  calculadoras: { href: "/empresas/calculadoras", label: "Calculadoras" },
  seguridad: { href: "/empresas/seguridad", label: "Seguridad" },
  precios: { href: "/empresas/precios", label: "Precios" },
  preguntas: { href: "/empresas/preguntas", label: "Preguntas" },
} as const;

/** Las dos frases que siempre están presentes en el subsitio */
export const FRASES_FIJAS = ["No reemplaza a tu contador.", "No mueve ni guarda tu plata."] as const;
