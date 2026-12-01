"use client";

/**
 * Cómo funciona: el recorrido en 6 pasos. Cada paso tiene el texto y su personaje señalando a un lado y
 * la pantalla de la App al otro, en el iPhone o en el MacBook según el selector de la página.
 */
import { useRef } from "react";
import type { AsistenteId } from "@/lib/asistentes/tipos";
import { cn } from "@/utils/cn";
import { Personaje } from "~/personajes/Personaje";
import { FICHAS, type Poder } from "~/personajes/fichas";
import { PantallaDe } from "~/personaje-pagina/Poderes";
import { Dispositivo, FormatoProvider, SelectorFormato, useFormatoPagina } from "~/pantallas/formato";
import { useGsap } from "~/motion/useGsap";
import { CURVA, DURACION } from "~/motion/tokens";
import { TextoRevelado } from "~/motion/TextoRevelado";
import { ORDEN_PERSONAJES } from "~/personajes/Personaje";

interface Paso {
  titulo: string;
  texto: string;
  personaje: AsistenteId;
  pantalla: Poder["pantalla"];
}

const PASOS: Paso[] = [
  {
    titulo: "Ábrela o instálala.",
    texto: "Funciona en el navegador del celular y del computador, y se instala como cualquier otra App. Al abrirla te saluda y te pregunta cómo te llamas.",
    personaje: "tic",
    pantalla: "bienvenida",
  },
  {
    titulo: "Elige a tu asistente principal.",
    texto: "Uno de los seis te acompaña en el inicio y te pregunta cómo amaneciste. Los demás siguen pendientes de sus áreas.",
    personaje: "antojo",
    pantalla: "elegir-asistente",
  },
  {
    titulo: "Anota con una frase.",
    texto: "«Almuerzo 25 mil nequi», «Reunión con Ana mañana 3pm». Entiende si es un gasto, un evento, un hábito o una tarea, y lo deja en su lugar. Lo que no tiene fecha queda en Pendientes.",
    personaje: "centavo",
    pantalla: "captura",
  },
  {
    titulo: "Marca tus hábitos.",
    texto: "Eliges los días de cada hábito y lo marcas con un toque, desde Salud y hábitos o desde el inicio. La racha se cuenta sola.",
    personaje: "brote",
    pantalla: "habitos",
  },
  {
    titulo: "Organiza tus proyectos.",
    texto: "Cada proyecto con sus tareas, notas, reuniones y su propio dinero. Siempre sabes cuál es lo siguiente.",
    personaje: "tuerca",
    pantalla: "proyecto",
  },
  {
    titulo: "Mira cómo crecen tú y tus personajes.",
    texto: "Lo que anotas suma XP y sube tu nivel. Y cada personaje crece con su vínculo, del 1 al 10.",
    personaje: "cima",
    pantalla: "progreso",
  },
];

function PasoRecorrido({ paso, i }: { paso: Paso; i: number }) {
  const escritorio = useFormatoPagina()?.formato === "escritorio";
  const ficha = FICHAS[paso.personaje];
  return (
    <li data-paso className={cn("grid items-center gap-10", escritorio ? "lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)]" : "md:grid-cols-[1fr_minmax(0,360px)] lg:gap-20")}>
      <div>
        <p className="num text-[15px] font-bold text-muted">
          <span className="text-fg">0{i + 1}</span>/06
        </p>
        <h2 className="mt-3 text-[clamp(30px,4.2vw,60px)] font-bold leading-[1.02] tracking-[-0.035em]">{paso.titulo}</h2>
        <p className="mt-4 max-w-[46ch] text-[17px] leading-relaxed text-muted">{paso.texto}</p>
        <div className="mt-6 flex items-center gap-3">
          {/* El personaje del paso señala hacia la pantalla */}
          <span data-guia className="w-[150px] shrink-0">
            <Personaje id={paso.personaje} momento="senalando" fluido />
          </span>
          <span className="rounded-full bg-card px-4 py-2 text-[14px]">
            <span className="font-medium">{ficha.nombre}</span> te muestra
          </span>
        </div>
      </div>
      <Dispositivo etiqueta={`${escritorio ? "En el computador" : "En el celular"}: ${paso.titulo}`} className="w-full">
        <PantallaDe poder={{ id: `paso-${i}`, titulo: paso.titulo, texto: paso.texto, momento: "senalando", pantalla: paso.pantalla }} activa />
      </Dispositivo>
    </li>
  );
}

function Pasos() {
  const raiz = useRef<HTMLOListElement>(null);
  useGsap(raiz, (gsap, ScrollTrigger, el) => {
    el.querySelectorAll<HTMLElement>("[data-paso]").forEach((p) => {
      gsap.from(p.querySelectorAll("h2, p, [data-guia]"), {
        y: 40,
        opacity: 0,
        duration: DURACION.largo,
        ease: CURVA.entrada,
        stagger: 0.08,
        scrollTrigger: { trigger: p, start: "top 78%", once: true },
      });
    });
  });
  return (
    <ol ref={raiz} className="contenedor flex flex-col gap-28 py-16 md:gap-40 md:py-24">
      {PASOS.map((p, i) => (
        <PasoRecorrido key={p.titulo} paso={p} i={i} />
      ))}
    </ol>
  );
}

export function Recorrido() {
  return (
    <FormatoProvider>
      <section aria-labelledby="como-titulo" className="seccion-verde pb-16 pt-[120px] md:pt-[150px]">
        <div className="contenedor">
          <h1 id="como-titulo" className="sr-only">
            Así funciona Poku Poku, poco a poco.
          </h1>
          <TextoRevelado como="p" alEntrar={false} lineas={["Así funciona.", "Poco a poco."]} className="titular text-[clamp(52px,11vw,180px)]" />
          <p className="mt-6 max-w-[48ch] text-[clamp(17px,1.6vw,21px)] leading-relaxed text-muted">
            Seis pasos, del primer saludo a ver crecer a tus personajes. Míralos en el celular o en el computador: es la misma App.
          </p>
          <div aria-hidden className="mt-10 flex max-w-[640px] items-end gap-2">
            {ORDEN_PERSONAJES.map((id) => (
              <span key={id} className="w-[16%]">
                <Personaje id={id} momento="saludo" fluido />
              </span>
            ))}
          </div>
        </div>
      </section>
      <div className="relative">
        <SelectorFormato />
        <Pasos />
      </div>
    </FormatoProvider>
  );
}
