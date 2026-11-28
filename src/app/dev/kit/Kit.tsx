"use client";

/**
 * /dev/kit: todas las fundaciones del sitio en una página (solo desarrollo).
 * Tokens, tipografía, componentes base, sistema de motion, personajes y mockups con pantalla viva.
 */
import { useRef, useState, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { CHAR_COLORS } from "@/lib/asistentes/tipos";
import { BotonEnlace, Button, Chip, Isotipo, Segmented, Tarjeta, urlApp } from "~/ui";
import { Magnetico } from "~/motion/Magnetico";
import { TextoRevelado } from "~/motion/TextoRevelado";
import { CURVA, MS } from "~/motion/tokens";
import { useMotion } from "~/motion/MotionProvider";
import { ORDEN_PERSONAJES, PERSONAJES, Personaje, type PersonajeHandle } from "~/personajes/Personaje";
import { DemoCaptura } from "~/pantallas/DemoCaptura";

const COLORES_APP = [
  ["canvas", "Fondo exterior"],
  ["bg", "Fondo de la App"],
  ["card", "Tarjeta"],
  ["elev", "Barras, inputs"],
  ["warm", "Tarjeta cálida"],
  ["line-strong", "Línea fuerte"],
  ["fg", "Texto y botón primario"],
  ["muted", "Texto secundario"],
  ["brand", "Verde marca"],
  ["brand-soft", "Verde sobre claro"],
  ["warn-fill", "Amarillo"],
  ["danger", "Error"],
] as const;

function Seccion({ titulo, nota, children }: { titulo: string; nota?: string; children: ReactNode }) {
  return (
    <section className="border-t border-line py-12 md:py-16">
      <h2 className="text-[13px] font-bold uppercase tracking-[0.08em] text-muted">{titulo}</h2>
      {nota ? <p className="mt-2 max-w-[70ch] text-[14.5px] text-muted">{nota}</p> : null}
      <div className="mt-8">{children}</div>
    </section>
  );
}

function FilaPersonajes() {
  const refs = useRef<Record<string, PersonajeHandle | null>>({});
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      {ORDEN_PERSONAJES.map((id, i) => (
        <div key={id} className="card flex flex-col items-center gap-3 p-4">
          <Personaje
            ref={(r) => {
              refs.current[id] = r;
            }}
            id={id}
            size={96}
            momento={["saludo", "feliz", "trabajando", "senalando", "pensativo", "euforico"][i] as never}
            etiqueta={`${PERSONAJES[id].nombre}, ${PERSONAJES[id].area}`}
          />
          <div className="text-center">
            <p className="text-[15px] font-bold">{PERSONAJES[id].nombre}</p>
            <p className="text-[12.5px] text-muted">
              {PERSONAJES[id].animal} · {PERSONAJES[id].area}
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-1.5">
            <Button size="sm" className="bg-bg" onClick={() => refs.current[id]?.saltar()}>
              Saltar
            </Button>
            <Button size="sm" className="bg-bg" onClick={() => refs.current[id]?.celebrar()}>
              Celebrar
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}

export function Kit() {
  const [disp, setDisp] = useState<"celular" | "escritorio">("celular");
  const motion = useMotion();

  return (
    <main className="contenedor pb-24">
      <header className="flex flex-wrap items-center justify-between gap-4 py-6">
        <div className="flex items-center gap-2">
          <Isotipo size={34} />
          <span className="text-[17px] font-bold tracking-[0.02em]">Poku Poku</span>
          <Chip className="ml-2">Kit · solo desarrollo</Chip>
        </div>
        <p className="text-[13px] text-muted">
          Motion: {motion.reducido ? "reducido" : motion.gamaBaja ? "básico (gama baja)" : "completo"} · {motion.tactil ? "táctil" : "cursor"}
        </p>
      </header>

      <Seccion titulo="Tipografía" nota="Inter, la de la App. Titulares en 900, mayúsculas, interlineado 0,88 y tracking −0,045 em, revelados por líneas con máscara.">
        <TextoRevelado
          como="p"
          alEntrar={false}
          lineas={["Tu vida en orden.", "Poku a poku."]}
          className="titular text-[clamp(44px,10.5vw,168px)]"
        />
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <p className="text-[clamp(28px,4vw,48px)] font-bold leading-[1.05] tracking-[-0.03em]">Título de sección, 700</p>
          <p className="text-[18px] leading-relaxed text-muted">
            Subtítulo y texto corrido en 400, color muted. Tu plata, tus hábitos, tus proyectos y tus metas en una sola App.
          </p>
          <p className="figure text-[64px]">$25.000</p>
        </div>
      </Seccion>

      <Seccion titulo="Colores" nota="Exactamente los tokens de la App (src/app-poku/tokens.css, sincronizados). Abajo, los colores de los personajes (--char-*).">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
          {COLORES_APP.map(([t, n]) => (
            <div key={t} className="card overflow-hidden p-0">
              <div className="h-20" style={{ background: `var(--color-${t})`, boxShadow: "inset 0 -1px 0 var(--color-line)" }} />
              <div className="p-3">
                <p className="text-[13px] font-bold">--color-{t}</p>
                <p className="text-[12px] text-muted">{n}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {CHAR_COLORS.map((c) => (
            <span key={c} className="flex items-center gap-2 rounded-full bg-card py-1 pl-1 pr-3 text-[12.5px]">
              <span className="h-6 w-6 rounded-full ring-1 ring-line-strong" style={{ background: `var(--char-${c})` }} />
              {c}
            </span>
          ))}
        </div>
      </Seccion>

      <Seccion titulo="Componentes base" nota="Botón píldora, chip y segmented control son los de la App tal cual; la tarjeta usa la misma clase .card.">
        <div className="flex flex-wrap items-center gap-3">
          <BotonEnlace href={urlApp()} variante="primary" tamano="lg">
            Abrir Poku Poku <ArrowUpRight size={18} aria-hidden />
          </BotonEnlace>
          <BotonEnlace href="/como-funciona" tamano="lg">
            Ver cómo funciona
          </BotonEnlace>
          <Button variant="primary">Primario (App)</Button>
          <Button>Secundario (App)</Button>
          <Button variant="ghost">Fantasma</Button>
          <Chip>Chip</Chip>
          <Chip tone="brand" dot>
            Racha de 3 días
          </Chip>
        </div>
        <div className="mt-6">
          <Segmented
            label="Dispositivo"
            value={disp}
            onChange={setDisp}
            options={[
              { value: "celular", label: "Celular" },
              { value: "escritorio", label: "Escritorio" },
            ]}
          />
        </div>
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          <Tarjeta>
            <p className="text-[16px] font-bold">Tarjeta</p>
            <p className="mt-1 text-[14px] text-muted">Plano gris, radio 24, sin borde ni sombra.</p>
          </Tarjeta>
          <Tarjeta variante="inverse">
            <p className="text-[16px] font-bold">Tarjeta inversa</p>
            <p className="mt-1 text-[14px] opacity-70">Máximo una por pantalla.</p>
          </Tarjeta>
          <Tarjeta variante="warm">
            <p className="text-[16px] font-bold">Tarjeta cálida</p>
            <p className="mt-1 text-[14px] text-muted">Para los momentos de los personajes.</p>
          </Tarjeta>
        </div>
      </Seccion>

      <Seccion
        titulo="Sistema de motion"
        nota="Duraciones y curvas únicas para todo el sitio. Los personajes saltan con anticipación, squash & stretch (0,92 / 1,06 / 1) y aterrizaje elástico; miran el cursor y respiran con el sistema de la App."
      >
        <div className="mb-8 flex flex-wrap gap-2">
          {Object.entries(MS).map(([k, v]) => (
            <Chip key={k}>
              {k} · {v} ms
            </Chip>
          ))}
          {Object.entries(CURVA).map(([k, v]) => (
            <Chip key={k} tone="neutral">
              {k} · {v}
            </Chip>
          ))}
          <Magnetico>
            <span className="inline-flex h-9 items-center rounded-full bg-fg px-4 text-[13px] font-medium text-on-fg">Pasa el cursor: magnético</span>
          </Magnetico>
        </div>
        <FilaPersonajes />
      </Seccion>

      <Seccion
        titulo="Mockups con pantalla viva"
        nota="Marcos propios en CSS. Adentro, la pantalla de Finanzas con la captura rápida: se escriben solas tres frases, el parser real de la App las interpreta, el asistente confirma y el gasto entra a la lista. Al final, «Ahora tú»: escribe tu frase (o haz clic en el campo en cualquier momento)."
      >
        <div className="grid items-end gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)]">
          <div className="mx-auto w-full max-w-[360px] pt-[18%]">
            <DemoCaptura
              dispositivo="celular"
              adornosCelular={
                <Personaje id="centavo" momento="asomado" fluido className="pointer-events-none absolute -top-[15%] left-[8%] w-[44%]" />
              }
            />
          </div>
          <div className="pt-[10%]">
            <DemoCaptura
              dispositivo="escritorio"
              adornosEscritorio={
                <Personaje id="antojo" momento="saludo" fluido className="pointer-events-none absolute -top-[13.5%] right-[12%] w-[14%]" />
              }
            />
          </div>
        </div>
        <div className="mt-20">
          <p className="mb-6 text-[15px] font-bold">Dispositivo doble (mismo estado en los dos)</p>
          <DemoCaptura dispositivo="doble" />
        </div>
      </Seccion>
    </main>
  );
}
