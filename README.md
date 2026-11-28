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
