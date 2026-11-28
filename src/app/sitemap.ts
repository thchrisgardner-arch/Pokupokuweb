import type { MetadataRoute } from "next";
import { CON_PAGINA } from "~/personajes/fichas";
import { FUNCIONES_PAGINAS } from "~/funciones/datos";
import { URL_SITIO } from "~/sitio/seo";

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
    { r: "/terminos", p: 0.3 },
    { r: "/politica-de-privacidad", p: 0.3 },
  ];
  return rutas.map(({ r, p }) => ({ url: new URL(r, URL_SITIO).toString(), changeFrequency: "monthly", priority: p }));
}
