# Poku Poku Empresas · Subsitio web — Plan W0

> Fase W0: solo documento, sin código. Espera tu visto bueno antes de empezar W1.
> Revisado contra la app (`../2027`, rama `main`, commit `a8db74e`) y contra este repositorio el 29/11/2026.

---

## 0. Lo que encontré y cambia el plan

Antes de entrar en detalle, estos puntos salen de revisar la app y el sitio. Algunos necesitan una decisión tuya (marcados **Decidir**).

| # | Hallazgo | Qué propongo |
|---|---|---|
| 1 | La app ya tiene casi todo lo que el subsitio enseña: menú de 5 secciones, inicio de 4 bloques, «Escribe como hablas» del negocio (parser con 52 pruebas), «Hoy te toca», cobros con Bre-B, «Cerrar el día», Pagos, roles con «Ver como» en el demo y las 9 gráficas (`src/components/graficas`). | Los mockups se construyen con eso desde W1. Casi no hacen falta marcadores. |
| 2 | El demo (`?demo=1&espacio=negocio`) ya trae los dos negocios del prompt: **Tienda Doña Rosa** (miscelánea en Barranquilla) y **Estudio Ejemplo** (servicios), con una persona por rol. | Esos mismos datos alimentan los mockups y las historias de «Para quién». Siempre marcados como ejemplo. |
| 3 | Las calculadoras de la app (`src/lib/calculadoras`) son funciones puras y no importan nada del espacio Negocio. Ya vienen pensadas para llevarlas a la web. Tienen 49 pruebas en vitest. | Se copian con el script de sincronización que ya existe (`npm run sincronizar`), junto con sus pruebas y `parametros-legales.json`. Detalle en el §6. |
| 4 | Los parámetros legales vencen el **31/12/2026** (`vigente_hasta`). El 1 de enero, cada calculadora mostraría «Falta el valor vigente de…». | Una prueba en el sitio que avisa 30 días antes de que venza algún parámetro. Más una tarea anual: actualizar el JSON en la app y volver a sincronizar. |
| 5 | **«Modo temporada / Carnaval» no existe en la app.** Solo existe como accesorio del clóset de los personajes. | **Decidir:** quitarlo de la historia de Doña Rosa, o mostrarlo como «próximamente». Mientras tanto va marcado [CONFIRMAR]. Regla: no prometer nada que la app no haga. |
| 6 | **Check-in del equipo:** la tabla está en el plan de arquitectura de la app, pero no encontré la lógica en `src/lib/negocio`. | Va marcado [CONFIRMAR] en Equipo hasta que lo confirmes. |
| 7 | El texto de tratamiento de datos de la app (`tratamiento.ts`, Ley 1581) sigue en **borrador** (`TRATAMIENTO_ES_BORRADOR = true`). | Seguridad y el formulario de Acceso anticipado lo usan como base. Queda marcado [CONFIRMAR] hasta que lo apruebes. El formulario necesita su propia autorización (ver §8, página 8). |
| 8 | El sitio no dibuja capturas: las pantallas son componentes React propios (`src/pantallas`) dentro de `Iphone`/`Macbook`. Así se ven nítidas y se animan. | Igual para Empresas: `src/pantallas/negocio/*`, que reutilizan las gráficas reales de la app (sincronizadas). Ver §4. |
| 9 | **SEO antes del lanzamiento.** Las calculadoras están pensadas para aparecer en Google, pero el resto de páginas hablan de un producto que aún no se lanza. | **Decidir:** (a) todo indexable desde W1, o (b) solo calculadoras y Seguridad indexables, y el resto `noindex` mientras `EMPRESAS_LANZADO = false`. Recomiendo (b). |
| 10 | Tuerca no tiene un momento «con llave» en la app. Sus momentos actuales son poses de trabajo. | El loader usa un accesorio SVG propio del sitio: una llave con la misma línea y los mismos tokens del arte. No se redibuja a Tuerca. **Decidir:** si prefieres que la llave se agregue al clóset de la app, se hace allá y se sincroniza. |

---

## 1. Base técnica del subsitio

- **Ruta y layout:** `src/app/empresas/` con su propio `layout.tsx`. El header, el pie y el loader cambian, pero son los mismos componentes con una variante, no otros nuevos.
- **Tema cobalto:** `[data-sitio="empresas"]` en el contenedor raíz del layout. Remapea los tokens de acento igual que hace la app con `[data-espacio="negocio"]`:
  - `--color-brand` / `--color-accent` → `--char-cobalt`
  - `--color-brand-soft` → `--char-cobalt-ink` (es color de texto, como en la app)
  - `.seccion-verde` → fondo cobalto con texto `--char-ink`
  - `--serie-1` → cobalto (gráficas)
  - La base no cambia: tinta, crema, arena y canvas.
- **Contraste:**
  - Sobre cobalto, siempre `--char-ink` (5,32:1). Sobre cobalto suave, `--char-cobalt-ink`. Blanco nunca, en ningún tamaño menor de 18 px.
  - Lo reviso con axe en cada página.
- **El sitio personal no cambia ni un píxel:**
  - Las reglas nuevas viven bajo `[data-sitio="empresas"]`.
  - Antes de W1 tomo capturas de todas las páginas personales (390 y 1440 px). Al final de cada fase las comparo píxel a píxel con un script nuevo, `scripts/comparar-personal.mjs`.
  - Único cambio visible: «Mi Poku Empresa · Pronto» pasa a ser un enlace a `/empresas`, como pide el prompt.
- **Constantes** (`src/empresas/config.ts`):
  - `NOMBRE_EMPRESAS = "Poku Poku Empresas"`
  - `EMPRESAS_LANZADO = false`
  - `PRECIOS_EMPRESAS` (todo «por definir»)
  - `urlDemo()` → `NEXT_PUBLIC_APP_URL` + `/negocio?demo=1&espacio=negocio`. Nunca fija en el código: sin la variable muestra `#configura-NEXT_PUBLIC_APP_URL`, como hoy.
- **«Probar el demo» a 1 toque:**
  - Escritorio: botón en el header de todas las páginas.
  - Celular: barra fija abajo con «Probar el demo». Reemplaza al botón flotante de WhatsApp dentro de `/empresas`, para que no compitan.

---

## 2. Mapa del sitio y CTA por página

| Ruta | Objetivo | CTA principal | CTA secundario |
|---|---|---|---|
| `/empresas` | Que un dueño de negocio diga «esto es para mí» en 10 s y pruebe el demo | Probar el demo | Quiero acceso anticipado |
| `/empresas/como-funciona` | Quitar el miedo a «otra app difícil»: 5 pasos | Probar el demo | Ver funciones |
| `/empresas/funciones/vender` | Caja del día, venta en 2 toques, cierre del día | Probar el demo | Me deben |
| `/empresas/funciones/me-deben` | Fiado, cuotas, cobro por WhatsApp con Bre-B, semáforo | Probar el demo | Mi plata |
| `/empresas/funciones/mi-plata` | Caja proyectada, pagos de nómina y proveedores, bolsillo de impuestos | Probar el demo | Calculadoras |
| `/empresas/funciones/equipo` | Roles, permisos, contador con vencimiento | Probar el demo | Seguridad |
| `/empresas/funciones/inventario` | Productos, existencias, proveedores | Probar el demo | Vender |
| `/empresas/funciones/cotizaciones` | Cotización → proyecto → cobros (servicios) | Probar el demo | Para servicios |
| `/empresas/para-tiendas` | Historia de un día de Tienda Doña Rosa | Probar el demo (abre la tienda del demo) | Acceso anticipado |
| `/empresas/para-servicios` | Historia de un día de Estudio Ejemplo | Probar el demo (abre el estudio del demo) | Acceso anticipado |
| `/empresas/calculadoras` | Índice de 5 calculadoras gratis, gancho SEO | Abrir una calculadora | Probar el demo |
| `/empresas/calculadoras/[slug]` | Cálculo real sin registro | Guarda este cálculo en tu negocio → Probar el demo | Otra calculadora |
| `/empresas/seguridad` | Confianza: la plata no pasa por Poku Poku | Probar el demo | Preguntas |
| `/empresas/precios` | Estructura de planes, «por definir» | Quiero acceso anticipado (mientras no se lance) | Probar el demo |
| `/empresas/acceso-anticipado` | Lista de espera por WhatsApp, sin guardar datos | Enviar por WhatsApp | Probar el demo |
| `/empresas/preguntas` | Resolver objeciones | Probar el demo | Escríbenos |

**Slugs de las calculadoras:** `precio-de-venta`, `margen-y-markup`, `punto-de-equilibrio`, `seguridad-social-independiente`, `facturacion-electronica`.

**Menú del subsitio:**
- **Escritorio:**
  - Logo «Poku Poku · Empresas» con el isotipo en cobalto.
  - Enlaces: Inicio, Cómo funciona, Funciones ▾ (6, con personaje y una línea, igual que el desplegable actual), Para quién ▾ (2), Calculadoras, Seguridad, Precios.
  - A la derecha: «Quiero acceso anticipado» (secundario) y «Probar el demo» (principal).
  - Arriba del logo, en pequeño: «← Poku Poku personal».
  - Con tantos elementos, el menú completo aparece desde 1280 px (como el personal ahora). Por debajo, menú a pantalla completa.
- **Celular:** pantalla completa en cobalto con:
  - Tarjetas para Cómo funciona, Funciones, Para quién y Calculadoras.
  - Una fila con Seguridad, Precios y Preguntas.
  - Los dos CTA fijos abajo.
  - «← Poku Poku personal» al final.

**Personajes por página:**

| Página | Personaje |
|---|---|
| Inicio y Cómo funciona | Tuerca (protagonista) |
| Vender, Me deben, Mi plata | Centavo |
| Equipo, Inventario, Cotizaciones | Tuerca |
| Impuestos y fechas (dentro de Mi plata, Calculadoras de facturación e independiente) | Tic |
| Precios y metas | Cima |

Brote y Antojo no aparecen, salvo en Preguntas, en «¿qué pasa con mi Poku Poku personal?».

---

## 3. Wireframes en texto

Convención:
- **[A]** = animación
- **[M]** = mockup
- **[P]** = personaje

### 3.1 `/empresas` — Inicio

1. **Loader propio** (≤ 1,5 s; se salta si ya se vio en la sesión; con movimiento reducido no aparece)
   - [P] Tuerca sobre crema. [A] Gira una llave y las piezas del isotipo se encajan. Luego un barrido de abajo hacia arriba lo vuelve cobalto y deja ver el hero.
   - Reutiliza: `Loader.tsx` (variante `empresas`), `html[data-loader]`, `marcarEntrada()`.
2. **Hero cobalto**
   - Título gigante en mayúsculas, color tinta: «TU NEGOCIO EN ORDEN. POKU A POKU.» [A] `TextoRevelado` línea a línea.
   - Subtítulo y los dos CTA.
   - [M] `DispositivoDoble`: MacBook con el inicio del negocio (escritorio) + iPhone con el inicio en celular.
   - [P] Tuerca sentado sobre la tapa del MacBook; Centavo asomado detrás del iPhone. [A] Llegan con el vuelo del loader (FLIP), igual que en el home.
3. **«¿Qué vendes?»**
   - Dos pastillas: Productos | Servicios. Se guarda en `?vende=` y en sessionStorage.
   - [A] Los mockups del hero y de las secciones 4–7 cambian con un fundido cruzado: Doña Rosa ↔ Estudio Ejemplo.
   - Abajo, una línea: «Así se ve con los datos de un negocio de ejemplo».
4. **«Escribe como hablas» (negocio)**
   - Fondo negro, como en el home.
   - [M] iPhone con la barra de captura.
   - [A] La frase se escribe sola → vista previa («Venta · $25.000 · Nequi») → ✓.
   - Rota entre 4 frases: venta, fiado, abono, pago a proveedor.
   - Las frases y la vista previa salen del **parser real del negocio** (`lib/negocio/captura/interpretar`, sincronizado). Así nunca muestra algo que la app no entiende.
   - Con «Servicios» cambian las frases (cobro de anticipo, horas, etc.).
5. **«Hoy te toca»**
   - [M] La lista del inicio de la app, ordenada por urgencia.
   - [A] Entran ítem por ítem al hacer scroll. El primero (lo más urgente) late una vez.
   - [P] Tic al lado: «Esto es lo de hoy. Lo demás puede esperar.»
6. **«Cobra sin perseguir a nadie»**
   - [M] iPhone con un chat de WhatsApp genérico (sin el logo de WhatsApp).
   - [A] Llega el mensaje de cobro con la llave Bre-B → «escribiendo…» → «listo, ya te pagué» → al lado, el medidor de cartera pasa de rojo a verde.
   - [P] Centavo celebra cuando llega a verde.
   - Los colores rojo, ámbar y verde del semáforo son los tokens de estado de la app, no colores nuevos.
7. **Gráficas en vivo**
   - Tres tarjetas: `TarjetaProtagonista`, `BarrasPastilla` (la semana) y `MedidorSegmentado` (cartera).
   - [A] Se dibujan al entrar en pantalla con el `Diferido` de la app.
8. **Calculadoras (adelanto)**
   - 3 tarjetas: Precio de venta, Punto de equilibrio, ¿Debo facturar electrónicamente?
   - Cada una con un ejemplo estático calculado con la función real y un enlace a la suya.
9. **Equipo y roles**
   - 4 avatares: Dueño, Admin, Miembro, Contador.
   - [M] Un inicio del negocio simplificado.
   - [A] Al pasar el cursor (o tocar, en celular) por un rol, se «apaga» (opacidad 0,25 con candado) lo que ese rol no ve. Los permisos salen de `lib/negocio/permisos.ts` (sincronizado), no se escriben a mano.
10. **Seguridad en una frase**
    - Fondo cobalto suave: «Poku Poku organiza la plata de tu negocio. No la mueve ni la guarda.» + enlace a Seguridad.
11. **Preguntas frecuentes**
    - Las 5 primeras de `/empresas/preguntas`, con el mismo acordeón de `Preguntas.tsx`.
12. **Cierre**
    - [P] Tuerca. «Bueno, ya fue mucha página. Prueba el demo.» (mismo `Cierre.tsx`, en 2 líneas en celular) + CTA.
    - Siempre visibles en el pie: «No reemplaza a tu contador» y «No mueve ni guarda tu plata».

### 3.2 `/empresas/como-funciona`

Reutiliza `Recorrido.tsx`: sección fija, el mockup cambia por paso, selector celular/escritorio.

| Paso | [P] | Texto (una línea) | [M] y [A] |
|---|---|---|---|
| 1. Crea tu negocio | Tuerca | «Nombre, tipo y listo. Tu Poku Poku personal sigue aparte.» | Pantalla `crear` → los campos se llenan solos |
| 2. Dile qué vendes | Tuerca | «Productos, servicios o las dos. La app se arma según eso.» | Pastillas → aparecen los módulos que aplican (`modulosPorTipo`) |
| 3. Invita a tu equipo | Tuerca | «Cada uno ve solo lo suyo.» | Equipo → llegan 3 avatares con su rol |
| 4. Anota como hablas | Centavo | «"Vendí 25 mil por Nequi" y ya.» | Barra de captura → vista previa → ✓ |
| 5. Cobra y mira tu caja | Centavo | «Lo que te deben y lo que viene, en una sola mirada.» | Me deben → caja proyectada que se dibuja |

### 3.3 `/empresas/funciones/*` — una plantilla

Variante `empresas` de `PaginaFuncion.tsx`, con los datos en `src/empresas/funciones.ts`.

1. Hero: nombre en mayúsculas, una línea, [P] personaje y [M] el módulo en iPhone o MacBook.
2. Tres bloques «antes → con Poku Poku». [A] El «antes» (un cuaderno o una nota de papel, en grises) se transforma en la tarjeta de la app. Ejemplos:

| Página | Bloques |
|---|---|
| Vender | Ventas en una libreta → venta en 2 toques · Caja que no cuadra → caja del día · Cierre a ojo → «Cerrar el día» con el resumen de Centavo |
| Me deben | «El cuaderno del fiado» → «Don Carlos te debe $90.000 · 2 de 4 cuotas» (`ProgresoCuotas`) · Cobrar da pena → mensaje listo con llave Bre-B · No sé quién está atrasado → semáforo de cartera |
| Mi plata | ¿Me alcanza el mes? → caja proyectada (`LineaArea`) · Se me pasa la nómina → Pagos con el neto calculado · El susto de los impuestos → bolsillo de impuestos (Tic) |
| Equipo | Todos ven todo → roles · Le paso la clave al contador → acceso del contador con fecha de vencimiento · ¿Quién vino hoy? → check-in [CONFIRMAR] |
| Inventario | Se acabó y no supe → existencias bajas · Proveedores en el WhatsApp → lista de proveedores con su llave |
| Cotizaciones | Cotizo en Word → cotización con PDF · Aprobada, ¿y ahora? → proyecto, tareas y cobros · ¿Me salió rentable? → horas con cronómetro y rentabilidad |

3. Una gráfica animada del módulo (de las 9 de la app).
4. Funciones relacionadas (2 tarjetas) + Cierre con CTA.

### 3.4 `/empresas/para-tiendas` y `/empresas/para-servicios`

- Hero con el nombre del negocio de ejemplo y la etiqueta «Negocio de ejemplo · nombres ficticios».
- **Línea de tiempo vertical** fija a la izquierda (hora). A la derecha, el mockup cambia por hora. [A] Un punto avanza por la línea con el scroll.
- **Tienda Doña Rosa:**

| Hora | Momento |
|---|---|
| 7 a. m. | Abre caja |
| 9 a. m. | Ventas en 2 toques |
| 11 a. m. | Fiado a un vecino |
| 2 p. m. | Pedido al distribuidor |
| 7 p. m. | Cierre del día con el resumen de Centavo |

  Modo Carnaval: ver hallazgo 5.

- **Estudio Ejemplo:**

| Hora | Momento |
|---|---|
| 8 a. m. | «Hoy te toca» |
| 10 a. m. | Cotización aprobada → proyecto |
| 1 p. m. | Horas con cronómetro |
| 4 p. m. | Cobro del anticipo por WhatsApp |
| 6 p. m. | Caja proyectada del mes |

- Al final, «Probar el demo» abre ese mismo negocio del demo. **Decidir/confirmar en W2:** si el demo acepta un parámetro para elegir el negocio de entrada. Hoy tiene selector, pero no confirmé que haya un parámetro en la URL.

### 3.5 `/empresas/calculadoras` y `/[slug]`

- **Índice:** 5 tarjetas con el nombre, la pregunta que resuelve («¿A cuánto lo vendo?») y [P] (Centavo, o Tic en facturación e independiente).
- **Cada calculadora:**
  1. Título en mayúsculas.
  2. La calculadora (los mismos campos y resultados que la app, con el estilo del sitio).
  3. «Cómo se calcula», con los parámetros vigentes y su fuente (sale de `parametros-legales.json`: decreto o resolución y fecha de verificación).
  4. Aviso: «Es una guía para decidir. Confírmalo con tu contador.»
  5. «Guarda este cálculo en tu negocio → Probar el demo».
- Sin registro. Funciona 100 % en el navegador y no envía nada.

### 3.6 `/empresas/seguridad`

1. Hero: «LA PLATA NO PASA POR POKU POKU.»
2. Cuatro bloques en lenguaje simple:
   - **Tu plata:** no mueve ni guarda dinero. Los cobros abren tu banco o tu billetera, y Pagos copia la llave y abre el banco.
   - **Cada rol ve lo suyo:** tabla visual de 4 columnas (roles) por 6 filas (ventas, caja, cartera, nómina, configuración, contabilidad), con ✓ y candado. La tabla se genera desde `permisos.ts`.
   - **El contador:** entra con fecha de vencimiento y se le puede quitar el acceso cuando quieras.
   - **Dónde viven los datos:** los del negocio, en la nube, para que el equipo los comparta (con permisos por rol en la base de datos). Los de tu vida personal siguen en tu dispositivo, aparte. Aquí no se usa «tus datos viven en tu dispositivo».
3. Datos de tus clientes (Ley 1581): el dueño es el responsable y Poku Poku el encargado (texto de `tratamiento.ts`, [CONFIRMAR] mientras sea borrador).
4. Qué funciona sin conexión y qué no (tabla del §6 del plan de arquitectura). Solo lo que la app ya hace.
5. Cierre con CTA.

### 3.7 `/empresas/precios`

1. Hero: [P] Cima. Título «UN PRECIO JUSTO PARA EMPEZAR.» [CONFIRMAR el texto]
2. Tres tarjetas: Gratis · Negocio · Precio fundador. Los valores salen de `PRECIOS_EMPRESAS`. Mientras no estén, dicen «Por definir» con [CONFIRMAR].
3. Comparador simple: filas de funciones con ✓ por plan, también en constantes y marcado [CONFIRMAR].
4. Preguntas de facturación (método de pago, factura, cancelar). Respuestas [CONFIRMAR].
5. CTA: «Quiero acceso anticipado» mientras `EMPRESAS_LANZADO = false`.

### 3.8 `/empresas/acceso-anticipado`

- Formulario corto:
  - Nombre
  - Tipo de negocio (productos / servicios / las dos)
  - Ciudad
  - Tamaño del equipo (solo yo / 2–5 / 6–15 / más de 15)
  - WhatsApp
- Casilla obligatoria de autorización de tratamiento de datos, con enlace a la política.
- **Al enviar:** abre `wa.me/<NEXT_PUBLIC_WHATSAPP>?text=…` con el mensaje prellenado. No hay servidor, ni base de datos, ni analítica con esos datos.
- Sin la variable, el botón queda desactivado con un aviso en desarrollo.
- Validación en el navegador, mensajes de error accesibles y foco en el primer error.
- **Decidir:** la casilla enlaza a una política. La actual (`/politica-de-privacidad`) habla de la app personal. Propongo una sección nueva, «Lista de acceso anticipado», en esa misma política. El texto lo apruebas tú. [CONFIRMAR]

### 3.9 `/empresas/preguntas`

- Acordeón con datos estructurados FAQPage.
- **Grupos:** Plata · Equipo · Datos · Funciones · Precios.
- **Preguntas obligatorias:**
  - ¿mueven mi plata?
  - ¿sirve si no facturo electrónicamente?
  - ¿mis empleados ven cuánto gano?
  - ¿funciona sin internet?
  - ¿qué pasa con mi Poku Poku personal?
  - ¿puedo invitar a mi contador?
- Cada respuesta se escribe a partir de lo que la app hace hoy, y cito dónde está en el código para que la revises.

---

## 4. Mockups: pantallas que necesito

Se construyen como componentes del sitio (`src/pantallas/negocio/`) con los datos del demo (`lib/negocio/demo.ts`). No son capturas.

| # | Pantalla | Productos | Servicios | Base en la app | Estado |
|---|---|---|---|---|---|
| 1 | Inicio (4 bloques) | ✓ | ✓ | `app/negocio/page.tsx` | Lista en la app |
| 2 | Vender + modal de venta | ✓ | — | `ventas`, `caja` | Lista |
| 3 | Me deben: lista + detalle de fiado | ✓ | ✓ | `me-deben`, `fiado` | Lista |
| 4 | Mensaje de cobro por WhatsApp | ✓ | ✓ | `cobrar` (texto real del mensaje) | Lista |
| 5 | Caja proyectada | ✓ | ✓ | `caja` + `LineaArea` | Lista |
| 6 | Pagos (nómina y proveedores) | ✓ | ✓ | `pagos` | Lista |
| 7 | Equipo con roles | ✓ | ✓ | `equipo` | Lista |
| 8 | Una calculadora | — | — | `herramientas/[slug]` | Lista |
| 9 | Cierre del día | ✓ | — | «Cerrar el día» | Lista |
| 10 | Crear negocio | — | — | `crear` | Lista (para Cómo funciona) |
| 11 | Inventario y proveedores | ✓ | — | `inventario`, `proveedores` | Lista |
| 12 | Cotización → proyecto | — | ✓ | `cotizaciones`, `proyectos` | Lista |
| 13 | Check-in | — | — | — | **Marcador** hasta confirmar (hallazgo 6) |
| 14 | Modo temporada | ✓ | — | — | **Marcador** o se quita (hallazgo 5) |

En W4 comparo cada mockup con la app real abierta en el demo, uno al lado del otro, y ajusto las diferencias.

---

## 5. Componentes: reutilizados y nuevos

**Reutilizados tal cual o con una variante `empresas`:**
- Estructura y menú:
  - `Encabezado` (variante con su propio menú y CTA), `MenuFunciones` (lista configurable)
  - `Pie` (variante con las dos frases fijas), `Loader` (variante Tuerca)
- Dispositivos y pantallas:
  - `Iphone`, `Macbook`, `DispositivoDoble`, `Pantalla`, `MarcoEscritorio`/`MarcoLibre`
  - `useFormatoPantalla`, `piezas.tsx` de pantallas
- Animación y scroll:
  - `TextoRevelado`, `Magnetico`, `MotionProvider` (movimiento reducido)
  - `useGsap`/`gsap` (lazy), Lenis, `entrada.ts`
- Páginas:
  - `Recorrido` (Cómo funciona), `PaginaFuncion`, `Preguntas` + `preguntas-datos`, `Cierre`
  - `EscribeComoHablas` (variante negocio), `Transicion` (barrido de color)
- Varios:
  - `Personaje` / `PersonajeCliente`, `Confirmar`, `Legal`, `WhatsApp`, `og.tsx`

**De la app, por sincronización** (se agregan a `scripts/sincronizar-app.mjs`):
- `lib/calculadoras/*` + `calculadoras.test.ts`
- `supabase/datos/parametros-legales.json` → `src/app-poku/datos/`
- `components/graficas/*` + `graficas.css`
- `lib/negocio/captura/interpretar` (+ su prueba)
- `lib/negocio/permisos.ts`
- Lo necesario de `lib/negocio/tipos.ts`
- Los datos del demo que usan los mockups: solo funciones puras. Si `demo.ts` arrastra el adaptador, saco una copia de solo datos en `src/empresas/demo-datos.ts` y lo anoto en `docs/derivados.md`.

**Nuevos:**

| Componente | Para qué |
|---|---|
| `TemaEmpresas` | El contenedor `[data-sitio="empresas"]` |
| `SelectorVende` | El contexto «Productos / Servicios» que comparten las secciones |
| `ChatCobro` | WhatsApp animado |
| `SemaforoCartera` | Usa `MedidorSegmentado` |
| `HoyTeToca` | La lista animada |
| `RolesInteractivos` | Los 4 avatares que apagan lo que cada rol no ve |
| `TablaPermisos` | La tabla de Seguridad |
| `LineaDia` | Historia por horas de «Para quién» |
| `Calculadora*` | 5 envoltorios web de las funciones de la app |
| `FormularioAcceso` | El formulario de acceso anticipado |
| `BarraDemoMovil` | Barra fija «Probar el demo» en celular |
| `LlaveTuerca` | El accesorio SVG del loader |

Además:
- `og-empresas`: imagen OG en cobalto con Tuerca.
- `scripts/comparar-personal.mjs`.

---

## 6. Calculadoras: cómo se mantienen iguales a la app

1. `npm run sincronizar` copia `src/lib/calculadoras/` (funciones + `calculadoras.test.ts`) y `parametros-legales.json`. Cada archivo copiado lleva en la cabecera el commit de origen, como hoy.
2. El sitio agrega `vitest` como dependencia de desarrollo y un script `npm test`. Corre **las mismas 49 pruebas** de la app, sin cambiarlas, más dos del sitio:
   - Cada calculadora web da el mismo resultado que la función para los casos de ejemplo.
   - Ningún parámetro vence en los próximos 30 días.
3. Se documenta en el README:
   - Las calculadoras se cambian **solo en la app**. Luego `npm run sincronizar` y `npm test` en el sitio.
   - Cada diciembre se actualiza `parametros-legales.json` en la app.

---

## 7. Motion y rendimiento

- **Mismo lenguaje que el home:** GSAP + ScrollTrigger cargados bajo demanda, Lenis, `TextoRevelado`, personajes que reaccionan al scroll.
  - Tuerca gira la llave en el loader y en Cómo funciona.
  - Centavo celebra con el cobro en verde.
- **Barrido de verde a cobalto** al entrar desde el sitio personal: lo hace el `Transicion` actual, con el cobalto como color de la máscara, solo `transform`.
- **Movimiento reducido:** sin loader ni barrido. Chat, lista y gráficas aparecen en su estado final, legibles. Escribe-como-hablas muestra las 4 frases ya resueltas.
- **Rendimiento:**
  - Solo `transform` y `opacity`.
  - Las secciones bajo el pliegue montan sus animaciones con `IntersectionObserver`.
  - Mockups pesados con `dynamic()`.
  - El hero se pinta sin JavaScript (el loader no bloquea el primer render).
  - Meta: Lighthouse en celular ≥ 90 en rendimiento y accesibilidad, medido con `scripts/lighthouse.mjs` en cada fase.

---

## 8. SEO y técnica

- **Metadatos:**
  - `metadata` por página con `NOMBRE_EMPRESAS`.
  - Imagen OG por página (1200 × 630, cobalto con el personaje de esa página).
- **Indexación y datos estructurados:**
  - `sitemap.ts` incluye `/empresas/**` según la decisión del hallazgo 9.
  - `FAQPage` en Preguntas y en la sección del Inicio.
  - `SoftwareApplication` sin precio hasta que haya precios.
- **Rutas:** en español y estáticas. Las calculadoras con `generateStaticParams`.
- **Variables de entorno en el README:**
  - Hay que ponerlas en Vercel: `NEXT_PUBLIC_APP_URL`, `NEXT_PUBLIC_WHATSAPP` (también `NEXT_PUBLIC_SITE_URL` y las de tiendas, que ya existen).
  - Sin ellas, los enlaces salen como `#configura-…`.
  - Nunca se escriben en el código ni en los commits.

---

## 9. Estimación por fase

Las horas son de trabajo efectivo. Cada fase termina con capturas (390 y 1440 px), axe, revisión de desborde y comparación del sitio personal, y se detiene hasta tu visto bueno.

| Fase | Contenido | Estimación |
|---|---|---|
| **W0** | Este plan | Hecho |
| **W1** | Tema cobalto, layout, header y menú (escritorio y celular), loader de Tuerca, barrido, barra del demo en celular, sincronización ampliada e Inicio completo (12 secciones) | 14–18 h |
| **W2** | Cómo funciona (5 pasos) + 6 páginas de Funciones + Para tiendas + Para servicios | 12–16 h |
| **W3** | 5 calculadoras con pruebas compartidas + Seguridad + Precios + Acceso anticipado + Preguntas | 12–15 h |
| **W4** | Comparación de mockups con la app real, OG por página, sitemap y datos estructurados, accesibilidad, Lighthouse y capturas de todas las páginas | 8–10 h |
| **Total** | | **46–59 h** |

---

## 10. Decisiones que necesito antes de W1

1. **Modo temporada (Carnaval):** ¿lo quito o va como «próximamente»?
2. **Check-in del equipo:** ¿existe en la app? Si no, lo quito de Equipo.
3. **SEO antes del lanzamiento:** ¿(a) todo indexable o (b) solo Calculadoras y Seguridad? Recomiendo (b).
4. **Llave de Tuerca:** ¿accesorio solo del sitio o se agrega al clóset de la app?
5. **Política de la lista de acceso anticipado:** ¿agrego la sección a `/politica-de-privacidad`? Te paso el borrador para aprobar.
6. **En celular,** dentro de `/empresas`, ¿la barra «Probar el demo» reemplaza al botón de WhatsApp? Recomiendo que sí.

---

## 11. Estado al cerrar W1–W4 (29/11/2026)

Hecho de corrido, sin pausas entre fases, como pediste. Todo está en commits locales y **sin subir**.

### Decisiones que tomé por defecto (revísalas)

| # | Decisión | Qué hice |
|---|---|---|
| 1 | Modo temporada / Carnaval | No existe como modo en la app. Sí existe «Varios locales» con el **Puesto del Carnaval** en el demo de la tienda. En «Para tiendas» se cuenta así, como un local aparte con su propia caja. |
| 2 | Check-in del equipo | No lo encontré en el código, así que no aparece en ninguna página. |
| 3 | SEO antes del lanzamiento | Opción (b): solo se indexan las calculadoras y Seguridad. El resto lleva `noindex`, y el sitemap se amplía solo cuando `EMPRESAS_LANZADO = true`. |
| 4 | Llave de Tuerca | Accesorio SVG propio del sitio (en `LoaderEmpresas.tsx`), con los tokens del arte. No se tocó el clóset de la app. |
| 5 | Política de la lista | La política personal no se tocó. Hay una página aparte, `/empresas/acceso-anticipado/datos`, con un texto base marcado [CONFIRMAR] (razón social, NIT y fecha). |
| 6 | Celular | Dentro de `/empresas`, la barra fija «Probar el demo» reemplaza al botón de WhatsApp. |

### Verificación

- **Sitio personal:** idéntico en 19 de las 20 capturas (390 y 1440 px).
  - La otra (inicio a 390 px) difiere en 43 píxeles dentro del mockup animado del hero: la frase que se está escribiendo queda un instante más adelante o más atrás. No hay ningún cambio de diseño.
  - Único cambio a propósito: «Mi Poku Empresa · Pronto» ahora lleva a `/empresas`.
- **Pruebas:** `npm test` corre 120 pruebas y todas pasan:
  - 49 de las calculadoras de la app.
  - 52 del intérprete del negocio.
  - 8 de las frases de «Escribe como hablas».
  - 11 propias de las calculadoras web.
- **Calidad del código:** `tsc`, `eslint` y `next build` sin errores.
- **Accesibilidad (axe, WCAG 2.1 AA):** las páginas de empresas pasan, con dos excepciones:
  - Avisos que solo existen en desarrollo, por los envoltorios de `<Confirmar>` (en producción no salen).
  - `nested-interactive` en `BarrasPastilla`, que es un componente de la app: hay que corregirlo allá, porque viene sincronizado.
- **Lighthouse (build de producción, en este equipo):**
  - Escritorio: 95–98 de rendimiento y 100 de accesibilidad.
  - Celular: 55–76 de rendimiento, con mucha variación entre corridas. El inicio personal da 66–68 en este mismo equipo, así que la meta de 90 no se puede comprobar aquí. Hay que medirlo en el sitio publicado (PageSpeed).
  - La calculadora de precio es la más pesada en celular (62).
  - SEO da 63 en las páginas con `noindex`, por la decisión 3.

### Pendiente

- Confirmar los textos marcados [CONFIRMAR]: precios, preguntas de facturación, modo sin conexión, tratamiento de datos (borrador de la app) y la página de datos de la lista.
- Poner `NEXT_PUBLIC_APP_URL` y `NEXT_PUBLIC_WHATSAPP` en Vercel y hacer Redeploy. Sin ellas, «Probar el demo» y el formulario no abren nada.
- ¿El demo acepta un parámetro para abrir directamente la tienda o el estudio? Hoy los dos botones abren el demo general.
- Rendimiento en celular: medir en producción y, si hace falta, cargar más tarde las secciones de abajo.
- Comparar cada mockup con la app abierta en el demo (W4 del plan): los mockups usan los datos y las piezas reales, pero no los revisé uno por uno contra la app en vivo.
