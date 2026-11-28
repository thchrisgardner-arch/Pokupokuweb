/**
 * Lighthouse móvil y escritorio sobre la build de producción (npm run build && npx next start -p 5240).
 *   node scripts/lighthouse.mjs [ruta ...]
 * Guarda los informes en docs/fase6/lighthouse/ y muestra una tabla con las 4 categorías y las métricas.
 */
import lighthouse from "lighthouse";
import * as chromeLauncher from "chrome-launcher";
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const base = process.env.SITIO_URL ?? "http://localhost:5240";
const rutas = process.argv.slice(2).length ? process.argv.slice(2) : ["/", "/personajes/centavo", "/funciones/finanzas"];
const formatos = (process.env.FORMATOS ?? "mobile,desktop").split(",");
const salida = resolve("docs", "fase6", "lighthouse");
mkdirSync(salida, { recursive: true });

const chrome = await chromeLauncher.launch({
  chromePath: process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe",
  chromeFlags: ["--headless=new", "--no-first-run", "--disable-extensions"],
});

const filas = [];
for (const ruta of rutas) {
  for (const formato of formatos) {
    const config = formato === "desktop" ? (await import("lighthouse/core/config/desktop-config.js")).default : undefined;
    const r = await lighthouse(base + ruta, { port: chrome.port, output: ["json", "html"], logLevel: "error", formFactor: formato === "desktop" ? "desktop" : "mobile" }, config);
    const lhr = r.lhr;
    const nombre = `${ruta === "/" ? "inicio" : ruta.replace(/\//g, "-").replace(/^-/, "")}-${formato}`;
    writeFileSync(join(salida, `${nombre}.json`), r.report[0]);
    writeFileSync(join(salida, `${nombre}.html`), r.report[1]);
    const c = lhr.categories;
    const a = lhr.audits;
    const fallos = Object.values(a)
      .filter((x) => x.score !== null && x.score < 0.9 && x.scoreDisplayMode !== "informative" && x.scoreDisplayMode !== "notApplicable" && x.scoreDisplayMode !== "manual")
      .sort((x, y) => (x.score ?? 0) - (y.score ?? 0))
      .slice(0, 8)
      .map((x) => `${x.id} (${Math.round((x.score ?? 0) * 100)})`);
    filas.push({
      pagina: ruta,
      formato,
      rendimiento: Math.round(c.performance.score * 100),
      accesibilidad: Math.round(c.accessibility.score * 100),
      practicas: Math.round(c["best-practices"].score * 100),
      seo: Math.round(c.seo.score * 100),
      LCP: a["largest-contentful-paint"].displayValue,
      CLS: a["cumulative-layout-shift"].displayValue,
      TBT: a["total-blocking-time"].displayValue,
      fallos: fallos.join(", "),
    });
    console.log(JSON.stringify(filas.at(-1)));
  }
}
await chrome.kill();
writeFileSync(join(salida, "resumen.json"), JSON.stringify(filas, null, 2));
