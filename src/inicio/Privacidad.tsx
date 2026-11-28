"use client";

/**
 * Privacidad: solo lo que la App hace hoy (verificado en el código): guarda en el dispositivo, abre sin
 * conexión, los extractos se leen en el navegador y se pueden exportar los datos. Lo que depende de
 * funciones en la nube (sincronización, IA de Centavo, avisos push) va marcado CONFIRMAR y no se publica.
 */
import { useRef } from "react";
import { HardDrive, FileSpreadsheet, WifiOff, Download } from "lucide-react";
import { Personaje } from "~/personajes/Personaje";
import { useGsap } from "~/motion/useGsap";
import { CURVA, DURACION } from "~/motion/tokens";
import { Confirmar } from "~/sitio/Confirmar";

const PUNTOS = [
  { Icono: HardDrive, titulo: "Se guarda en tu dispositivo", texto: "Lo que anotas queda en tu celular o tu computador." },
  { Icono: WifiOff, titulo: "Funciona sin internet", texto: "Una vez la abres, sigue andando sin conexión." },
  { Icono: FileSpreadsheet, titulo: "Tus extractos no se suben", texto: "El archivo del banco se lee en tu navegador, ahí mismo." },
  { Icono: Download, titulo: "Te los llevas cuando quieras", texto: "Exporta todos tus datos en un archivo." },
];

export function Privacidad() {
  const raiz = useRef<HTMLElement>(null);

  useGsap(raiz, (gsap, ScrollTrigger, el) => {
    const arco = el.querySelector("[data-arco]");
    // El candado se cierra al entrar en pantalla
    gsap.fromTo(
      arco,
      { y: -26 },
      { y: 0, duration: DURACION.medio, ease: CURVA.rebote, scrollTrigger: { trigger: el.querySelector("[data-candado]"), start: "top 75%", once: true } },
    );
  });

  return (
    <section ref={raiz} aria-labelledby="privacidad-titulo" className="overflow-hidden bg-fg py-24 text-on-fg md:py-36">
      <div className="contenedor grid items-center gap-14 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-on-fg/60">Privacidad</p>
          <h2 id="privacidad-titulo" className="titular mt-4 text-[clamp(40px,6.4vw,100px)]">
            Tus datos viven en tu dispositivo.
          </h2>
          <p className="mt-6 max-w-[44ch] text-[18px] leading-relaxed text-on-fg/75">
            Tu plata, tus hábitos y tus planes son tuyos. Por eso Poku Poku los guarda donde tú los tienes: en tu celular o en tu computador.
          </p>
          <Confirmar nota="¿La sincronización (Supabase), Pregúntale a Centavo con IA y los avisos push están activos en producción? Explicarlo con honestidad.">
            <p className="mt-4 max-w-[44ch] text-[15px] leading-relaxed text-on-fg/60">
              Si activas la sincronización entre dispositivos o le preguntas algo a Centavo con IA, solo viaja lo necesario para eso, y te lo decimos antes.
            </p>
          </Confirmar>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2">
            {PUNTOS.map(({ Icono, titulo, texto }) => (
              <li key={titulo} className="flex gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-on-fg/10">
                  <Icono size={18} className="text-brand" aria-hidden />
                </span>
                <span>
                  <span className="block text-[15.5px] font-bold">{titulo}</span>
                  <span className="mt-0.5 block text-[14px] leading-snug text-on-fg/65">{texto}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Candado con Tuerca cerrándolo y Centavo asomado */}
        <div data-candado aria-hidden className="relative mx-auto w-full max-w-[420px]">
          <svg viewBox="0 0 200 220" className="w-full" fill="none">
            <g data-arco>
              <path d="M58 104V72a42 42 0 0 1 84 0v32" stroke="var(--color-line-strong)" strokeWidth="18" strokeLinecap="round" />
            </g>
            <rect x="26" y="96" width="148" height="116" rx="30" fill="var(--color-brand)" />
            <circle cx="100" cy="146" r="13" fill="var(--color-fg)" />
            <rect x="94" y="150" width="12" height="30" rx="6" fill="var(--color-fg)" />
          </svg>
          <div className="absolute -left-[14%] bottom-[-2%] w-[44%]">
            <Personaje id="tuerca" momento="trabajando" fluido />
          </div>
          <div className="absolute -right-[6%] top-[30%] w-[34%]">
            <Personaje id="centavo" momento="orgulloso" fluido />
          </div>
        </div>
      </div>
    </section>
  );
}
