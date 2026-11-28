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
      {/* En celular, los enlaces en dos columnas; el logo arriba a todo el ancho */}
      <div className="contenedor grid grid-cols-2 gap-x-6 gap-y-10 py-14 md:grid-cols-[1.4fr_repeat(4,1fr)]">
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2">
            <Isotipo size={64} className="h-auto w-[52px] md:w-[64px]" />
            <span className="text-[26px] font-bold tracking-[0.01em] md:text-[32px]">Poku Poku</span>
          </div>
          <p className="mt-5 max-w-[30ch] text-[17px] font-bold leading-snug text-on-fg/85 md:text-[18px]">Tu vida en orden, poco a poco. Hecha en Colombia, con tus datos en tu dispositivo.</p>
        </div>
        {COLUMNAS.map((c) => (
          <nav key={c.titulo} aria-label={c.titulo}>
            <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-on-fg/60">{c.titulo}</p>
            <ul className="mt-4 flex flex-col gap-2.5">
              {c.enlaces.map((e) => (
                <li key={e.href}>
                  <Link href={e.href} className="rounded-[6px] text-[14.5px] text-on-fg/85 transition-colors hover:text-brand">
                    {e.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="contenedor flex flex-wrap justify-between gap-2 border-t border-on-fg/15 py-6 text-[13px] text-on-fg/60">
        <p>© {new Date().getFullYear()} Poku Poku</p>
        <p>Sin afán, pero hoy.</p>
      </div>
    </footer>
  );
}
