import Link from "next/link";
import { Isotipo } from "@/components/layout/Isotipo";
import { AYUDA, FUNCIONES, LEGAL, NAV_PRINCIPAL } from "./rutas";

const COLUMNAS = [
  { titulo: "Poku Poku", enlaces: [{ href: "/", label: "Inicio" }, ...NAV_PRINCIPAL] },
  { titulo: "Funciones", enlaces: FUNCIONES },
  { titulo: "Ayuda", enlaces: AYUDA },
  { titulo: "Legal", enlaces: LEGAL },
];

export function Pie() {
  return (
    <footer className="bg-fg text-on-fg">
      {/* En celular, todo centrado: el logo arriba a todo el ancho y los enlaces en dos columnas */}
      <div className="contenedor grid grid-cols-2 gap-x-6 gap-y-10 py-14 text-center md:text-left md:grid-cols-[1.4fr_repeat(4,1fr)]">
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center justify-center gap-2 md:justify-start">
            <Isotipo size={64} className="h-auto w-[52px] md:w-[64px]" />
            <span className="text-[26px] font-bold tracking-[0.01em] md:text-[32px]">Poku Poku</span>
          </div>
          <p className="mx-auto mt-4 max-w-[30ch] text-[14.5px] md:mx-0 leading-relaxed text-on-fg/70">Tu vida en orden, poco a poco. Hecha en Colombia, con tus datos en tu dispositivo.</p>
        </div>
        {COLUMNAS.map((c) => (
          <nav key={c.titulo} aria-label={c.titulo}>
            <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-on-fg/60">{c.titulo}</p>
            <ul className="mt-4 flex flex-col gap-2.5">
              {c.enlaces.map((e) => (
                <li key={e.href}>
                  <Link href={e.href} className={e.href === "/poku-care" ? "rounded-[6px] text-[14.5px] font-medium text-brand transition-colors hover:text-on-fg" : "rounded-[6px] text-[14.5px] text-on-fg/85 transition-colors hover:text-brand"}>
                    {e.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="contenedor flex flex-wrap justify-center gap-x-4 gap-y-1 border-t text-center md:justify-between border-on-fg/15 py-6 text-[13px] text-on-fg/60">
        <p>© {new Date().getFullYear()} Poku Poku</p>
        <p>Sin afán, pero hoy.</p>
      </div>
    </footer>
  );
}
