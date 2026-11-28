/**
 * Exporta los personajes como SVG autónomos para las imágenes Open Graph (servidor corriendo).
 *   node scripts/svg-personajes.mjs
 * Abre /dev/svg, toma el SVG real de cada personaje (el mismo componente de la app) y copia como
 * atributos los estilos calculados (colores, opacidad, visibilidad), así el SVG no depende de CSS.
 * Salida: src/og/personajes/<id>-<momento>.svg
 */
import { chromium } from "playwright-core";
import { mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join, resolve } from "node:path";

const base = process.env.SITIO_URL ?? "http://localhost:5231";
const salida = resolve("src", "og", "personajes");
mkdirSync(salida, { recursive: true });

const dir = join(homedir(), "AppData", "Local", "ms-playwright");
const hs = readdirSync(dir).filter((d) => /^chromium_headless_shell-\d+$/.test(d)).sort().pop();
const b = await chromium.launch({ executablePath: process.env.CHROME_PATH ?? join(dir, hs, "chrome-headless-shell-win64", "chrome-headless-shell.exe") });
const p = await b.newPage({ viewport: { width: 1400, height: 1200 }, reducedMotion: "reduce" });
await p.goto(`${base}/dev/svg`, { waitUntil: "load" });
await p.waitForTimeout(2500);

const svgs = await p.evaluate(() => {
  const PROPS = ["fill", "stroke", "stroke-width", "stroke-linecap", "stroke-linejoin", "opacity", "fill-opacity", "stroke-opacity"];
  const out = {};
  for (const caja of document.querySelectorAll("[data-exportar]")) {
    const svg = caja.querySelector("svg");
    const copia = svg.cloneNode(true);
    const orig = [svg, ...svg.querySelectorAll("*")];
    const dest = [copia, ...copia.querySelectorAll("*")];
    orig.forEach((el, i) => {
      const d = dest[i];
      const cs = getComputedStyle(el);
      if (cs.display === "none" || cs.visibility === "hidden") {
        d.setAttribute("display", "none");
        return;
      }
      for (const prop of PROPS) {
        const v = cs.getPropertyValue(prop);
        if (v && v !== "normal") d.setAttribute(prop, v);
      }
      // Transformaciones aplicadas por CSS (no las del atributo): se pasan como matriz
      if (el instanceof SVGGraphicsElement && cs.transform && cs.transform !== "none" && !el.getAttribute("transform")) {
        d.setAttribute("transform", cs.transform.replace(/px/g, ""));
      }
      d.removeAttribute("class");
      d.removeAttribute("style");
    });
    copia.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    copia.setAttribute("width", "400");
    copia.setAttribute("height", "400");
    out[caja.getAttribute("data-exportar")] = copia.outerHTML;
  }
  return out;
});

for (const [nombre, svg] of Object.entries(svgs)) writeFileSync(join(salida, `${nombre}.svg`), svg);
await b.close();
console.log(`Listo: ${Object.keys(svgs).length} SVG en src/og/personajes/`);
