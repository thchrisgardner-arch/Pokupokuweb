import type { MetadataRoute } from "next";
import { CON_PAGINA } from "~/personajes/fichas";
import { FUNCIONES_PAGINAS } from "~/funciones/datos";
import { URL_SITIO } from "~/sitio/seo";
import { EMPRESAS_LANZADO } from "~/empresas/config";
import { CALCULADORAS } from "~/empresas/calculadoras/datos";
import { FUNCIONES_PAGINAS_EMPRESAS } from "~/empresas/funciones/datos";

// Todas las páginas públicas (las de /dev no entran)
export default function sitemap(): MetadataRoute.Sitemap {
  const rutas = [
    { r: "/", p: 1 },
    { r: "/como-funciona", p: 0.9 },
    { r: "/funciones", p: 0.9 },
    ...FUNCIONES_PAGINAS.map((f) => ({ r: `/funciones/${f.slug}`, p: 0.8 })),
    { r: "/personajes", p: 0.8 },
    ...CON_PAGINA.map((id) => ({ r: `/personajes/${id}`, p: 0.7 })),
    { r: "/instalar", p: 0.8 },
    { r: "/privacidad", p: 0.6 },
    { r: "/preguntas", p: 0.6 },
    { r: "/poku-care", p: 0.7 },
    { r: "/ruta-de-crisis", p: 0.6 },
    { r: "/terminos", p: 0.3 },
    { r: "/politica-de-privacidad", p: 0.3 },
    // Empresas: antes del lanzamiento solo se indexan las calculadoras y Seguridad (las demás llevan noindex)
    { r: "/empresas/calculadoras", p: 0.8 },
    ...CALCULADORAS.map((c) => ({ r: `/empresas/calculadoras/${c.slug}`, p: 0.8 })),
    { r: "/empresas/seguridad", p: 0.6 },
    ...(EMPRESAS_LANZADO
      ? [
          { r: "/empresas", p: 0.9 },
          { r: "/empresas/como-funciona", p: 0.8 },
          ...FUNCIONES_PAGINAS_EMPRESAS.map((f) => ({ r: `/empresas/funciones/${f.slug}`, p: 0.7 })),
          { r: "/empresas/para-tiendas", p: 0.7 },
          { r: "/empresas/para-servicios", p: 0.7 },
          { r: "/empresas/precios", p: 0.7 },
          { r: "/empresas/preguntas", p: 0.6 },
          { r: "/empresas/acceso-anticipado", p: 0.5 },
        ]
      : []),
  ];
  return rutas.map(({ r, p }) => ({ url: new URL(r, URL_SITIO).toString(), changeFrequency: "monthly", priority: p }));
}
