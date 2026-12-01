"use client";

/**
 * Guía de instalación (PWA) en iPhone, Android y computador. Cada sistema tiene 3 pasos; el mockup los
 * recorre solo (se puede elegir el paso) y marca con un aro lo que hay que tocar. Pantallas genéricas de
 * navegador: sin logos ni interfaces de marcas.
 */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Download, MoreVertical, Plus, Share, SquarePlus, Star } from "lucide-react";
import { Segmented } from "@/components/ui/misc";
import { Isotipo } from "@/components/layout/Isotipo";
import { cn } from "@/utils/cn";
import { Iphone } from "~/dispositivos/Iphone";
import { Macbook } from "~/dispositivos/Macbook";
import { useEnPantalla } from "~/motion/hooks";
import { useMotion } from "~/motion/MotionProvider";
import { Personaje } from "~/personajes/Personaje";
import { MarcoEscritorio } from "~/pantallas/piezas";

type Sistema = "iphone" | "android" | "computador";

const PASOS: Record<Sistema, { titulo: string; texto: string }[]> = {
  iphone: [
    { titulo: "Ábrela en Safari", texto: "Entra al enlace de Poku Poku y toca el botón Compartir, abajo en la barra." },
    { titulo: "Agregar a inicio", texto: "Baja en el menú y toca «Agregar a inicio». Confirma con «Agregar»." },
    { titulo: "Ya está en tu inicio", texto: "Ábrela desde su ícono: a pantalla completa, como cualquier otra App." },
  ],
  android: [
    { titulo: "Ábrela en Chrome", texto: "Entra al enlace de Poku Poku y toca el menú de los tres puntos, arriba a la derecha." },
    { titulo: "Toca «Instalar App»", texto: "Elige «Instalar App» y confirma. La App también te ofrece su propio botón «Instalar App»." },
    { titulo: "Ya está en tu inicio", texto: "Queda con tu ícono y tus otras apps. Ábrela sin abrir el navegador." },
  ],
  computador: [
    { titulo: "Ábrela en Chrome o Edge", texto: "En la barra de direcciones aparece el ícono de instalar, al lado derecho." },
    { titulo: "Confirma «Instalar»", texto: "El navegador te pregunta si quieres instalarla. Toca «Instalar»." },
    { titulo: "Se abre en su ventana", texto: "Queda como una App más del computador, con su propia ventana." },
  ],
};

/** Aro que marca dónde tocar */
function Aro({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("pointer-events-none absolute", className)}>
      <span className="aro-instalar absolute inset-0 rounded-full ring-4 ring-brand" />
    </span>
  );
}

function PaginaApp() {
  // La App vista dentro del navegador (contenido de fondo de los pasos 1 y 2)
  return (
    <div className="px-5 pt-4">
      <div className="flex items-center gap-2">
        <Isotipo size={30} />
        <span className="text-[17px] font-bold">Poku Poku</span>
      </div>
      <p className="mt-6 text-[32px] font-bold leading-none tracking-[-0.03em]">Buenos días, Alex</p>
      <div className="card mt-5 flex items-center gap-3 p-4">
        <Personaje id="centavo" momento="saludo" size={64} interactivo={false} />
        <p className="text-[14px] leading-snug">
          <span className="font-medium">Centavo:</span> Ya van tres días. ¿Me instalas? Abro más rápido y funciono sin internet.
        </p>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <div className="card-inverse card h-[120px] p-4">
          <p className="text-[13px] font-bold">Dinero disponible</p>
          <p className="figure mt-4 text-[28px]">$21,9 M</p>
        </div>
        <div className="card h-[120px] p-4">
          <p className="text-[13px] font-bold">Hábitos de hoy</p>
          <p className="figure mt-4 text-[28px]">2 / 4</p>
        </div>
      </div>
    </div>
  );
}

function PantallaInicioCelular({ android }: { android?: boolean }) {
  return (
    <div className="relative h-full bg-gradient-to-b from-elev to-line-strong px-7 pt-[90px]">
      <div className="grid grid-cols-4 gap-x-5 gap-y-7">
        {Array.from({ length: 11 }, (_, i) => (
          <span key={i} className="flex flex-col items-center gap-1.5">
            <span className={cn("h-[62px] w-[62px] bg-bg/70", android ? "rounded-full" : "rounded-[16px]")} />
            <span className="h-2 w-10 rounded-full bg-bg/60" />
          </span>
        ))}
        <span className="relative flex flex-col items-center gap-1.5">
          <span className={cn("grid h-[62px] w-[62px] place-items-center bg-bg", android ? "rounded-full" : "rounded-[16px]")}>
            <Isotipo size={44} />
          </span>
          <span className="text-[12px] font-medium text-fg">Poku Poku</span>
          <Aro className="-inset-2 top-[-8px] h-[78px]" />
        </span>
      </div>
      <div className="absolute inset-x-6 bottom-[120px] flex items-center gap-3 rounded-[22px] bg-bg p-3">
        <Personaje id="centavo" momento="celebrando" size={56} interactivo={false} />
        <p className="text-[14px] leading-snug">
          <span className="font-medium">Centavo:</span> Listo. Ya la tienes en tu inicio.
        </p>
      </div>
    </div>
  );
}

function PantallaIphone({ paso }: { paso: number }) {
  if (paso === 2) return <PantallaInicioCelular />;
  return (
    <div className="relative h-full bg-canvas pt-[54px]">
      <PaginaApp />
      {/* Barra del navegador abajo (genérica) */}
      <div className="absolute inset-x-0 bottom-0 bg-bg px-6 pb-8 pt-3">
        <div className="mx-auto mb-3 flex h-10 items-center justify-center rounded-[12px] bg-card text-[14px] text-muted">Poku Poku</div>
        <div className="flex items-center justify-between text-fg">
          <span className="text-[22px]">‹</span>
          <span className="text-[22px] text-dim">›</span>
          <span className="relative">
            <Share size={24} aria-hidden />
            {paso === 0 ? <Aro className="-inset-3" /> : null}
          </span>
          <span className="h-5 w-5 rounded-[4px] border-2 border-fg" />
          <span className="h-5 w-6 rounded-[4px] border-2 border-fg" />
        </div>
      </div>
      {paso === 1 ? (
        <div className="absolute inset-0 flex items-end bg-fg/35">
          <div className="w-full rounded-t-[24px] bg-bg px-5 pb-10 pt-5">
            <p className="text-center text-[13px] text-muted">Poku Poku</p>
            <ul className="mt-4 flex flex-col gap-1 text-[16px]">
              {["Copiar", "Agregar a favoritos", "Agregar a inicio", "Buscar en la página"].map((t) => (
                <li key={t} className={cn("relative flex items-center justify-between rounded-[14px] px-4 py-3.5", t === "Agregar a inicio" ? "bg-card font-medium" : "")}>
                  {t}
                  {t === "Agregar a inicio" ? <SquarePlus size={20} aria-hidden /> : <Star size={18} className="text-dim" aria-hidden />}
                  {t === "Agregar a inicio" ? <Aro className="inset-0 [&>span]:rounded-[14px]" /> : null}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function PantallaAndroid({ paso }: { paso: number }) {
  if (paso === 2) return <PantallaInicioCelular android />;
  return (
    <div className="relative h-full bg-canvas pt-[54px]">
      {/* Barra del navegador arriba (genérica) */}
      <div className="flex items-center gap-3 bg-bg px-4 py-3">
        <span className="flex h-10 flex-1 items-center rounded-full bg-card px-4 text-[14px] text-muted">Poku Poku</span>
        <span className="relative">
          <MoreVertical size={22} aria-hidden />
          {paso === 0 ? <Aro className="-inset-2.5" /> : null}
        </span>
      </div>
      <PaginaApp />
      {paso === 1 ? (
        <div className="absolute right-3 top-[110px] w-[240px] rounded-[16px] bg-bg py-2 shadow-[var(--sombra-suave)]">
          {["Nueva pestaña", "Historial", "Instalar App", "Compartir…", "Configuración"].map((t) => (
            <p key={t} className={cn("relative flex items-center gap-3 px-4 py-3 text-[15px]", t === "Instalar App" && "bg-card font-medium")}>
              {t === "Instalar App" ? <Download size={17} aria-hidden /> : <span className="w-[17px]" />}
              {t}
              {t === "Instalar App" ? <Aro className="inset-1 [&>span]:rounded-[12px]" /> : null}
            </p>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function PantallaComputador({ paso }: { paso: number }) {
  if (paso === 2) {
    return (
      <div className="flex h-full flex-col bg-canvas">
        <div className="flex h-9 items-center gap-2 bg-bg px-4 text-[13px]">
          <Isotipo size={18} />
          <span className="font-medium">Poku Poku</span>
          <span className="ml-auto flex gap-2">
            <span className="h-3 w-3 rounded-full bg-line-strong" />
            <span className="h-3 w-3 rounded-full bg-line-strong" />
            <span className="h-3 w-3 rounded-full bg-line-strong" />
          </span>
        </div>
        <div className="relative min-h-0 flex-1">
          <MarcoEscritorio activo="inicio">
            <div className="px-8 pt-7">
              <p className="text-[44px] font-bold leading-none tracking-[-0.03em]">Buenos días, Alex</p>
              <div className="mt-6 flex max-w-[640px] items-center gap-4 rounded-[24px] bg-card p-5">
                <Personaje id="centavo" momento="celebrando" size={90} interactivo={false} />
                <p className="text-[18px]">
                  <span className="font-medium">Centavo:</span> Listo. Ya la tienes en tu computador.
                </p>
              </div>
            </div>
          </MarcoEscritorio>
        </div>
      </div>
    );
  }
  return (
    <div className="relative flex h-full flex-col bg-canvas">
      {/* Navegador genérico */}
      <div className="flex items-center gap-3 bg-elev px-4 py-2.5">
        <span className="flex gap-1.5">
          <span className="h-3 w-3 rounded-full bg-line-strong" />
          <span className="h-3 w-3 rounded-full bg-line-strong" />
          <span className="h-3 w-3 rounded-full bg-line-strong" />
        </span>
        <span className="flex h-9 flex-1 items-center rounded-full bg-bg px-4 text-[14px] text-muted">
          Poku Poku
          <span className="relative ml-auto">
            <Download size={18} className="text-fg" aria-hidden />
            {paso === 0 ? <Aro className="-inset-2.5" /> : null}
          </span>
        </span>
      </div>
      <div className="relative min-h-0 flex-1">
        <MarcoEscritorio activo="inicio">
          <div className="px-8 pt-7">
            <p className="text-[44px] font-bold leading-none tracking-[-0.03em]">Buenos días, Alex</p>
          </div>
        </MarcoEscritorio>
        {paso === 1 ? (
          <div className="absolute right-6 top-3 w-[380px] rounded-[20px] bg-bg p-6 shadow-[var(--sombra-dispositivo)]">
            <div className="flex items-center gap-3">
              <Isotipo size={40} />
              <div>
                <p className="text-[17px] font-bold">¿Instalar App?</p>
                <p className="text-[13px] text-muted">Poku Poku</p>
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-2">
              <span className="rounded-full px-4 py-2 text-[14px]">Cancelar</span>
              <span className="relative rounded-full bg-fg px-5 py-2 text-[14px] font-medium text-on-fg">
                Instalar
                <Aro className="-inset-1.5" />
              </span>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export function GuiaInstalar() {
  const [sistema, setSistema] = useState<Sistema>("iphone");
  const [paso, setPaso] = useState(0);
  const [manual, setManual] = useState(false);
  const caja = useRef<HTMLDivElement>(null);
  const visible = useEnPantalla(caja, "0px");
  const { reducido } = useMotion();

  // Recorre los pasos solo mientras se ve (y hasta que la persona elige uno)
  useEffect(() => {
    if (!visible || reducido || manual) return;
    const t = setInterval(() => setPaso((p) => (p + 1) % 3), 2800);
    return () => clearInterval(t);
  }, [visible, reducido, manual, sistema]);

  const cambiarSistema = (s: Sistema) => {
    setSistema(s);
    setPaso(0);
    setManual(false);
  };

  const pantalla: ReactNode =
    sistema === "iphone" ? <PantallaIphone paso={paso} /> : sistema === "android" ? <PantallaAndroid paso={paso} /> : <PantallaComputador paso={paso} />;
  const etiqueta = `${sistema === "computador" ? "En el computador" : sistema === "android" ? "En Android" : "En iPhone"}, paso ${paso + 1}: ${PASOS[sistema][paso].titulo}`;

  return (
    // En una sola vista: título, selector y pasos a la izquierda; el equipo a la derecha, a la altura de la pantalla
    <section aria-labelledby="guia-titulo" className="flex min-h-dvh items-center py-16 md:py-10">
      <div ref={caja} className={cn("contenedor grid items-center gap-10", sistema === "computador" ? "lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.5fr)]" : "md:grid-cols-[1fr_auto] lg:gap-20")}>
        <div>
        <div className="flex flex-col items-start gap-5">
          <h2 id="guia-titulo" className="max-w-[16ch] text-[clamp(30px,4vw,56px)] font-bold leading-[1.02] tracking-[-0.035em]">
            Elige tu equipo y sigue tres pasos.
          </h2>
          <Segmented
            label="Equipo"
            size="md"
            value={sistema}
            onChange={cambiarSistema}
            options={[
              { value: "iphone", label: "iPhone" },
              { value: "android", label: "Android" },
              { value: "computador", label: "Computador" },
            ]}
          />
        </div>

          <ol className="mt-8 flex flex-col gap-2">
            {PASOS[sistema].map((p, i) => (
              <li key={p.titulo}>
                <button
                  type="button"
                  aria-current={i === paso ? "step" : undefined}
                  onClick={() => {
                    setPaso(i);
                    setManual(true);
                  }}
                  className={cn("focus-ring flex w-full gap-4 rounded-[22px] p-5 text-left transition-colors", i === paso ? "bg-fg text-on-fg" : "bg-card hover:bg-elev")}
                >
                  <span className={cn("grid h-10 w-10 shrink-0 place-items-center rounded-full text-[16px] font-bold", i === paso ? "bg-brand text-fg" : "bg-bg")}>{i + 1}</span>
                  <span>
                    <span className="block text-[19px] font-bold tracking-[-0.02em]">{p.titulo}</span>
                    <span className={cn("mt-1 block text-[15px] leading-relaxed", i === paso ? "text-on-fg/75" : "text-muted")}>{p.texto}</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
          <div aria-live="polite" className="mx-auto w-full">
            {sistema === "computador" ? (
              <Macbook etiqueta={etiqueta} className="mx-auto w-[min(100%,calc((100dvh-96px)*1.6))]">
                {pantalla}
              </Macbook>
            ) : (
              // El celular completo siempre cabe en la altura de la pantalla (no se ve cortado)
              <Iphone etiqueta={etiqueta} android={sistema === "android"} className="mx-auto w-[min(380px,calc((100dvh-96px)*0.48),calc(100vw-32px))]">
                {pantalla}
              </Iphone>
            )}
          </div>
      </div>
    </section>
  );
}

/** Accesos directos reales del manifiesto de la App (mantener presionado el ícono) */
export function AccesosDirectos() {
  const accesos = [
    { t: "Registrar gasto", d: "Abre la captura rápida", Icono: Plus },
    { t: "Marcar hábitos", d: "Tus hábitos de hoy", Icono: SquarePlus },
    { t: "Ver hoy", d: "Tu día de un vistazo", Icono: Star },
  ];
  return (
    <section aria-labelledby="accesos-titulo" className="seccion-verde py-20 md:py-28">
      <div className="contenedor grid items-center gap-12 md:grid-cols-2">
        <div>
          <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-muted">Un truco</p>
          <h2 id="accesos-titulo" className="mt-3 text-[clamp(30px,4vw,56px)] font-bold leading-[1.02] tracking-[-0.035em]">
            Mantén presionado el ícono.
          </h2>
          <p className="mt-4 max-w-[44ch] text-[17px] leading-relaxed text-muted">
            Una vez instalada, mantén presionado el ícono de Poku Poku y vas directo a lo que más usas.
          </p>
        </div>
        <div className="flex items-end gap-4">
          <Personaje id="tic" momento="senalando" size={150} />
          <ul className="flex-1 rounded-[24px] bg-bg p-2">
            {accesos.map(({ t, d, Icono }) => (
              <li key={t} className="flex items-center gap-3 rounded-[18px] px-4 py-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-card">
                  <Icono size={18} aria-hidden />
                </span>
                <span>
                  <span className="block text-[16px] font-medium">{t}</span>
                  <span className="block text-[13px] text-muted">{d}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
