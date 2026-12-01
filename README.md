# Poku Poku · sitio web

Sitio multipágina de Poku Poku: enseña cómo funciona la app en celular y en escritorio, con los seis
personajes como protagonistas. Next.js 16 (App Router), React 19, Tailwind 4, GSAP + ScrollTrigger y Lenis.

## Ejecutar

```bash
npm install
cp .env.example .env.local   # y completa NEXT_PUBLIC_APP_URL
npm run dev                  # http://localhost:5231
```

Kit de fundaciones (solo en desarrollo): http://localhost:5231/dev/kit

## Arte compartido con la app

Los personajes, el parser de la captura rápida, botones, chips, segmented control, utilidades y tokens de
color **no se redibujan aquí**: se copian de la app con

```bash
npm run sincronizar                     # busca la app en ../2027
POKU_APP_DIR=/ruta/a/la/app npm run sincronizar
```

Quedan en `src/app-poku/` con la misma ruta que en la app (el alias `@/` apunta ahí) y con el commit de
origen en `src/app-poku/ORIGEN.json`. No se editan a mano: si algo cambia en la app, se vuelve a sincronizar.

### Personajes: dónde viven y cómo reemplazarlos

Ninguna página dibuja un personaje por su cuenta. Todo pasa por estos lugares:

| Qué | Dónde | Cómo se cambia |
|---|---|---|
| El dibujo (SVG por capas, momentos, crecimiento) | `src/app-poku/components/asistentes/` | Se moderniza **en la app** y aquí `npm run sincronizar` |
| El componente que usan todas las páginas | `src/personajes/Personaje.tsx` (`<Personaje id momento />`) | Solo si cambia la forma de animarlos |
| Nombre, animal y área | `PERSONAJES` en `src/personajes/Personaje.tsx` | Editar ahí |
| Ficha (frase, rasgos, poderes, colores, `tambien`) | `src/personajes/fichas.ts` | Editar ahí |
| Imágenes para compartir (OG) | `src/og/personajes/<id>-<momento>.svg` | Con el servidor corriendo: `node scripts/svg-personajes.mjs` |

Con los personajes nuevos en la app basta con sincronizar y volver a exportar los SVG de las imágenes para compartir.

## Estructura

```
src/
  app/            rutas (App Router)
  app-poku/       copia sincronizada de la app (no editar)
  motion/         sistema de motion: tokens, GSAP, Lenis, reduced motion, animaciones de personaje
  personajes/     <Personaje>: el Asistente de la app + capa de motion (saltos, celebraciones)
  dispositivos/   <Iphone>, <Macbook>, <DispositivoDoble>, <Pantalla> (marcos propios en CSS)
  pantallas/      pantallas vivas de la app para los mockups (con datos de ejemplo)
  ui/             componentes base (botón píldora, tarjeta, chip, segmented)
docs/             derivados de color, capturas y videos de cada fase
scripts/          sincronizar-app, capturas de revisión, detector de desbordes
```

## Revisión de fases

`node scripts/capturas.mjs fase1` (con el servidor corriendo) guarda capturas en 375, 768 y 1440 y videos
de las animaciones en `docs/fase1/`.

## Variables de entorno (Vercel)

Van en `.env.local` y en las variables de entorno de Vercel, nunca en el código ni en los commits. Están todas en `.env.example`.

| Variable | Para qué | Sin ella |
|---|---|---|
| `NEXT_PUBLIC_APP_URL` | «Abrir Poku Poku» y «Probar el demo» (`/negocio?demo=1&espacio=negocio`) | Los botones llevan a `#configura-NEXT_PUBLIC_APP_URL` |
| `NEXT_PUBLIC_WHATSAPP` | Botón flotante y formulario de acceso anticipado | El botón lleva a `#configura-NEXT_PUBLIC_WHATSAPP` y el formulario avisa que falta |
| `NEXT_PUBLIC_SITE_URL` | Metadatos, imágenes para compartir y sitemap | Se usa la URL de Vercel |
| `NEXT_PUBLIC_APP_STORE_URL`, `NEXT_PUBLIC_PLAY_STORE_URL` | Banner de tiendas en /instalar | El banner no se publica |

Después de cambiarlas en Vercel hay que hacer **Redeploy** (son variables `NEXT_PUBLIC_`: se fijan al construir).

## Subsitio Poku Poku Empresas (`/empresas`)

- **Plan y decisiones:** `docs/web-empresas/PLAN.md`.
- **Estructura:** `src/app/(personal)` es el sitio de siempre; `src/app/empresas` tiene su propio marco (header, pie, loader de Tuerca y barra «Probar el demo» en celular). El código del subsitio vive en `src/empresas/`.
- **Tema cobalto:** todo bajo `[data-sitio="empresas"]` en `globals.css`, igual que la app con `[data-espacio="negocio"]`. El sitio personal no cambia: `node scripts/comparar-personal.mjs base` guarda la referencia y `node scripts/comparar-personal.mjs` compara píxel a píxel.
- **Nombre y lanzamiento:** `NOMBRE_EMPRESAS`, `EMPRESAS_LANZADO` y `PRECIOS_EMPRESAS` en `src/empresas/config.ts`. Con `EMPRESAS_LANZADO = false`: insignia «Pronto» en el menú personal, CTA «Quiero acceso anticipado» en Precios y solo las calculadoras y Seguridad se indexan en Google.

### Calculadoras: iguales a las de la app

Las calculadoras de la web son los **mismos** componentes y funciones de la app, copiados con `npm run sincronizar` (junto con sus pruebas y `parametros-legales.json`):

1. Cualquier cambio se hace **en la app** (`src/lib/calculadoras`, `src/components/calculadoras`, `supabase/datos/parametros-legales.json`).
2. En el sitio: `npm run sincronizar` y luego `npm test`. Corren las 49 pruebas de la app, las 52 del intérprete del negocio y las propias del sitio.
3. **Cada diciembre** hay que actualizar los parámetros legales en la app y sincronizar: la prueba `calculadoras-web.test.ts` falla 30 días antes de que venza alguno. Si se pasa la fecha, la calculadora muestra «Estamos actualizando los valores legales» en vez de calcular mal.
