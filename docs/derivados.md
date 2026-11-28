# Colores derivados

El sitio usa solo los tokens de la app (`src/app-poku/tokens.css`, sincronizados con `npm run sincronizar`)
y los colores de los personajes (`--char-*`). Cuando un efecto necesita un tono intermedio, se deriva de un
token con opacidad o mezcla. Esta es la lista completa; nada fuera de ella.

| Token del sitio | Cómo se deriva | Para qué |
|---|---|---|
| `--sombra-dispositivo` | `--color-fg` al 35 % y al 25 % | Sombra de los mockups (la app no usa sombras; aquí los dispositivos necesitan apoyarse en la página) |
| `--sombra-suave` | `--color-fg` al 30 % | Barra de navegación flotante del celular y base del MacBook |
| `--borde-dispositivo` | 70 % `--color-fg` + 30 % `--color-line-strong` | Canto y botones del iPhone |
| `--reflejo` | `--color-bg` al 14 % | Reflejo del vidrio en las pantallas |
| `bg-fg/35`, `bg-fg/30` | `--color-fg` con opacidad | Fondo oscurecido detrás de la captura rápida (igual que el modal de la app) |
| Base del MacBook | degradado entre `--color-elev` y `--color-line-strong` | Aluminio |
| Texto secundario en secciones verdes | `--color-fg` al 78 % | `--color-muted` sobre `--color-brand` no llega a contraste AA |
