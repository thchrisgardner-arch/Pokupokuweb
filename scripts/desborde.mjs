// Busca elementos que se salen del ancho de la ventana (scroll horizontal).
//   node scripts/desborde.mjs /ruta 375
import { chromium } from "playwright-core";
import { readdirSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const dir = join(homedir(), "AppData", "Local", "ms-playwright");
const hs = readdirSync(dir).filter((d) => /^chromium_headless_shell-\d+$/.test(d)).sort().pop();
const b = await chromium.launch({
  executablePath: process.env.CHROME_PATH ?? join(dir, hs, "chrome-headless-shell-win64", "chrome-headless-shell.exe"),
});
const ancho = Number(process.argv[3] ?? 375);
const p = await b.newPage({ viewport: { width: ancho, height: 800 }, reducedMotion: process.env.REDUCIDO ? "reduce" : "no-preference" });
const errores = [];
p.on("console", (m) => m.type() === "error" && errores.push(m.text()));
p.on("pageerror", (e) => errores.push(String(e)));
await p.addInitScript(() => sessionStorage.setItem("poku-loader-visto", "1"));
await p.goto(`${process.env.SITIO_URL ?? "http://localhost:5231"}${process.argv[2] ?? "/"}`, { waitUntil: "load" });
await p.waitForTimeout(2000);
// Baja por toda la página (algunas animaciones mueven cosas al entrar en pantalla)
const alto = await p.evaluate(() => document.documentElement.scrollHeight);
let peor = 0;
for (let y = 0; y < alto; y += 600) {
  await p.evaluate((y) => window.scrollTo(0, y), y);
  await p.waitForTimeout(250);
  const sw = await p.evaluate(() => document.documentElement.scrollWidth);
  if (sw > peor) peor = sw;
}
console.log("scrollWidth máximo al bajar:", peor);
const r = await p.evaluate((w) => {
  const fuera = [];
  // Ignora lo que está dentro de un contenedor que recorta (overflow hidden/clip) y no se sale él mismo
  const recortado = (el) => {
    for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) {
      const o = getComputedStyle(a).overflowX;
      if ((o === "hidden" || o === "clip" || o === "auto" || o === "scroll") && a.getBoundingClientRect().right <= w + 1) return true;
    }
    return false;
  };
  for (const el of document.querySelectorAll("body *")) {
    const q = el.getBoundingClientRect();
    if (q.right > w + 1 && q.width > 0 && !recortado(el)) fuera.push(`${el.tagName.toLowerCase()}.${String(el.className).slice(0, 70)} → ${Math.round(q.right)}`);
  }
  return { scrollWidth: document.documentElement.scrollWidth, ventana: w, fuera: fuera.slice(0, 12) };
}, ancho);
console.log(JSON.stringify({ ...r, errores }, null, 2));
await b.close();
