/**
 * Las calculadoras de la web usan los mismos componentes y funciones de la app (sus 49 pruebas corren en
 * src/app-poku/lib/calculadoras/calculadoras.test.ts). Aquí se revisa lo propio de la web:
 * que cada una tenga todos sus valores legales vigentes hoy, y que ninguno venza en los próximos 30 días
 * (si esta prueba falla en diciembre: actualizar parametros-legales.json en la app y `npm run sincronizar`).
 */
import { describe, expect, it } from "vitest";
import { addDays } from "@/utils/dates";
import { parametrosEnFecha, type FilaParametro } from "@/lib/calculadoras/parametros";
import { calcularPrecio } from "@/lib/calculadoras/precio";
import datos from "@/datos/parametros-legales.json";
import { CALCULADORAS, hoyBogota } from "./datos";

const LISTA = datos.parametros as FilaParametro[];
const hoy = hoyBogota();

describe("calculadoras de la web", () => {
  for (const c of CALCULADORAS) {
    it(`${c.slug}: tiene sus valores legales vigentes hoy`, () => {
      expect(parametrosEnFecha(LISTA, c.claves, hoy).faltan).toEqual([]);
    });
    it(`${c.slug}: ningún valor legal vence en los próximos 30 días`, () => {
      expect(parametrosEnFecha(LISTA, c.claves, addDays(hoy, 30)).faltan).toEqual([]);
    });
  }
  it("el ejemplo del inicio (costo $2.000, 30 %) da $2.900, como en la app", () => {
    expect(calcularPrecio({ costo: 2_000, margenPct: 30, comisionPct: 0, ivaPct: 0 }).precioSugerido).toBe(2_900);
  });
});
