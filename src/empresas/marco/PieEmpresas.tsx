import Link from "next/link";
import { LEGAL } from "~/sitio/rutas";
import { FRASES_FIJAS, FUNCIONES_EMPRESAS, NAV_EMPRESAS, PARA_QUIEN, RUTA_ACCESO } from "../config";
import { LogoEmpresas } from "./EncabezadoEmpresas";
import { EnlaceSitio } from "./Barrido";

const COLUMNAS = [
  {
    titulo: "Empresas",
    enlaces: [NAV_EMPRESAS.inicio, NAV_EMPRESAS.comoFunciona, NAV_EMPRESAS.calculadoras, NAV_EMPRESAS.seguridad, NAV_EMPRESAS.precios, NAV_EMPRESAS.preguntas],
  },
  { titulo: "Funciones", enlaces: FUNCIONES_EMPRESAS },
  { titulo: "Para quién", enlaces: [...PARA_QUIEN, { href: RUTA_ACCESO, label: "Acceso anticipado" }] },
  { titulo: "Legal", enlaces: LEGAL },
];

/** Pie del subsitio: mismo diseño que el del sitio personal, con las dos frases que siempre están presentes */
export function PieEmpresas() {
  return (
    // En celular deja aire abajo para la barra fija de «Probar el demo»
    <footer className="bg-fg pb-20 text-on-fg md:pb-0">
      <div className="contenedor grid grid-cols-2 gap-x-6 gap-y-10 py-14 text-center md:grid-cols-[1.4fr_repeat(4,1fr)] md:text-left">
        <div className="col-span-2 flex flex-col items-center md:col-span-1 md:items-start">
          <LogoEmpresas grande />
          <ul className="mt-4 flex flex-col gap-1 text-[14.5px] leading-relaxed text-on-fg/80">
            {FRASES_FIJAS.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
        {COLUMNAS.map((c) => (
          <nav key={c.titulo} aria-label={c.titulo}>
            <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-on-fg/60">{c.titulo}</p>
            <ul className="mt-4 flex flex-col gap-2.5">
              {c.enlaces.map((e) => (
                <li key={e.href}>
                  <Link href={e.href} className="rounded-[6px] text-[14.5px] text-on-fg/85 transition-colors hover:text-[var(--char-cobalt)]">
                    {e.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="contenedor flex flex-wrap justify-center gap-x-4 gap-y-1 border-t border-on-fg/15 py-6 text-center text-[13px] text-on-fg/60 md:justify-between">
        <p>© {new Date().getFullYear()} Poku Poku</p>
        <EnlaceSitio href="/" hacia="personal" className="rounded-[6px] transition-colors hover:text-on-fg">
          ← Poku Poku personal
        </EnlaceSitio>
      </div>
    </footer>
  );
}
