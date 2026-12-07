/**
 * Banner de descarga en las tiendas (App Store y Google Play). Los enlaces salen de
 * NEXT_PUBLIC_APP_STORE_URL y NEXT_PUBLIC_PLAY_STORE_URL, nunca fijos en el código. Sin enlace de App Store, su
 * botón apunta a un ancla de aviso; sin enlace de Google Play, su botón sale como «Próximamente» (no es enlace).
 * Glifos de las marcas en un solo color (blanco o negro), dentro de botones propios del sitio.
 */
import type { ReactNode } from "react";
import { cn } from "@/utils/cn";
import { PersonajeCliente } from "~/sitio/PersonajeCliente";

function GlifoApple({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
    </svg>
  );
}

function GlifoPlay({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d="M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594zM1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973zm0 2.067l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z" />
    </svg>
  );
}

const FORMA_BOTON =
  "inline-flex h-[64px] w-[min(100%,290px)] items-center justify-center sm:w-auto sm:justify-start sm:min-w-[210px] gap-3.5 rounded-[18px] pl-5 pr-7";

function ContenidoBoton({ glifo, arriba, abajo }: { glifo: ReactNode; arriba: string; abajo: string }) {
  return (
    <>
      <span className="grid h-8 w-8 shrink-0 place-items-center">{glifo}</span>
      <span className="flex flex-col items-start leading-none">
        <span className="text-[12px] font-medium opacity-70">{arriba}</span>
        <span className="mt-1 text-[21px] font-bold tracking-[-0.02em]">{abajo}</span>
      </span>
    </>
  );
}

/** Tienda donde la App aún no está: mismo botón, apagado y sin enlace */
function BotonProximamente({ glifo, abajo }: { glifo: ReactNode; abajo: string }) {
  return (
    <span
      role="note"
      aria-label={`Próximamente en ${abajo}`}
      className={cn(FORMA_BOTON, "cursor-default border border-on-fg/25 text-on-fg/70")}
    >
      <ContenidoBoton glifo={glifo} arriba="Próximamente en" abajo={abajo} />
    </span>
  );
}

function BotonTienda({ href, glifo, arriba, abajo }: { href: string; glifo: ReactNode; arriba: string; abajo: string }) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noopener"
      aria-label={`${arriba} ${abajo} (se abre en otra pestaña)`}
      className={cn(
        FORMA_BOTON,
        "focus-ring group bg-canvas text-fg",
        "transition-[background-color,transform] duration-300 ease-(--ease-os) hover:-translate-y-0.5 hover:bg-brand",
      )}
    >
      <ContenidoBoton glifo={glifo} arriba={arriba} abajo={abajo} />
    </a>
  );
}

export function BannerTiendas() {
  const appStore = process.env.NEXT_PUBLIC_APP_STORE_URL ?? "";
  const playStore = process.env.NEXT_PUBLIC_PLAY_STORE_URL ?? "";

  const banner = (
    <section aria-labelledby="tiendas-titulo" className="py-16 md:py-24">
      <div className="contenedor">
        <div className="relative overflow-hidden rounded-[40px] bg-fg px-6 pb-0 pt-12 text-on-fg md:px-14 md:pt-16 lg:pb-16">
          <div className="relative z-10 max-w-[560px] text-center lg:text-left">
            <h2 id="tiendas-titulo" className="titular text-[clamp(40px,5.4vw,84px)]">
              Descárgala
              <br />
              donde prefieras.
            </h2>
            <p className="mx-auto mt-5 max-w-[44ch] text-[clamp(16px,1.4vw,19px)] leading-relaxed opacity-75 lg:mx-0">
              La misma App, con los seis personajes y tus datos en tu dispositivo. Búscala como Poku Poku.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
              <BotonTienda href={appStore || "#configura-NEXT_PUBLIC_APP_STORE_URL"} glifo={<GlifoApple className="h-7 w-7" />} arriba="Descárgala en el" abajo="App Store" />
              {playStore ? (
                <BotonTienda href={playStore} glifo={<GlifoPlay className="h-6 w-6" />} arriba="Disponible en" abajo="Google Play" />
              ) : (
                <BotonProximamente glifo={<GlifoPlay className="h-6 w-6" />} abajo="Google Play" />
              )}
            </div>
          </div>

          {/* Personajes asomados por el borde inferior */}
          {/* En escritorio ocupan la mitad derecha y se montan un poco entre sí para no dejar aire */}
          <div aria-hidden className="pointer-events-none mx-auto mt-10 flex w-full max-w-[520px] items-end justify-center gap-2 lg:absolute lg:bottom-0 lg:right-4 lg:mt-0 lg:w-[54%] lg:max-w-[780px] lg:gap-0">
            <div className="w-[32%] shrink-0 translate-y-[12%] lg:w-[34%] lg:translate-y-[10%]">
              <PersonajeCliente id="antojo" momento="enamorado" />
            </div>
            <div className="relative z-10 -mx-[6%] w-[56%] shrink-0 translate-y-[4%] lg:-mx-[9%] lg:w-[62%] lg:translate-y-[3%]">
              <PersonajeCliente id="centavo" momento="celebrando" />
            </div>
            <div className="w-[32%] shrink-0 translate-y-[12%] lg:w-[34%] lg:translate-y-[10%]">
              <PersonajeCliente id="tic" momento="senalando" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  // La App va en App Store y Google Play (decisión del 2026-12-04): el banner sale siempre. Mientras no estén
  // los enlaces reales, los botones apuntan a un ancla de aviso.
  return banner;
}
