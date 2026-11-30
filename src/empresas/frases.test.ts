/**
 * Las frases de «Escribe como hablas» del subsitio deben entenderse completas con el intérprete REAL del
 * negocio (sincronizado de la app). Si la app cambia el intérprete y deja de entender una, esta prueba falla.
 */
import { describe, expect, it } from "vitest";
import { interpretarNegocio } from "@/lib/negocio/captura/interpretar";
import { CONTEXTO_CAPTURA, NEGOCIOS } from "./demo";

describe("frases de «Escribe como hablas»", () => {
  for (const [vende, n] of Object.entries(NEGOCIOS)) {
    for (const frase of n.frases) {
      it(`${vende}: «${frase}»`, () => {
        const p = interpretarNegocio(frase, CONTEXTO_CAPTURA);
        expect(p.tipo).not.toBeNull();
        expect(p.monto).toBeGreaterThan(0);
        expect(p.completa).toBe(true);
      });
    }
  }
});
