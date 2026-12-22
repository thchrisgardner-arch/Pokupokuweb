import type { Metadata } from "next";
import Link from "next/link";
import { Bell, Cloud, Download, FileSpreadsheet, HardDrive, Link2, Sparkles, WifiOff } from "lucide-react";
import { Privacidad as BloquePrivacidad } from "~/inicio/Privacidad";
import { Confirmar } from "~/sitio/Confirmar";
import { PersonajeCliente } from "~/sitio/PersonajeCliente";

export const metadata: Metadata = {
  title: "Privacidad, explicada para humanos",
  description: "Qué guarda Poku Poku, dónde lo guarda y qué no sale de tu dispositivo. Sin letra pequeña.",
};

// Lo que la App hace hoy (verificado en su código)
const EN_TU_EQUIPO = [
  { Icono: HardDrive, t: "Lo que anotas vive en tu dispositivo", d: "Movimientos, hábitos, proyectos, metas y deseos se guardan en el almacenamiento de tu navegador, en tu celular o tu computador." },
  { Icono: WifiOff, t: "Funciona sin internet", d: "Como los datos están ahí mismo, la App abre y funciona sin conexión." },
  { Icono: FileSpreadsheet, t: "Tus extractos no se suben", d: "Cuando importas el extracto del banco (CSV o Excel), el archivo se lee en tu navegador y no se envía a ningún lado." },
  { Icono: Sparkles, t: "Pregúntale a Centavo responde ahí mismo", d: "Las respuestas salen de tus cifras, calculadas en el dispositivo, sin enviarlas." },
  { Icono: Download, t: "Te llevas todo cuando quieras", d: "Desde Configuración exportas todos tus datos en un archivo." },
];

// Funciones que sí usan internet, y qué envían exactamente (según el código de la App)
const ENLACE = {
  Icono: Link2,
  t: "Leer un enlace de la wishlist",
  d: "Cuando pegas el enlace de un producto, la App consulta esa página para traer el nombre, el precio y la imagen. Después, al abrir la wishlist, la vuelve a leer una vez al día para ver si cambió el precio.",
};

const OPCIONALES = [
  {
    Icono: Cloud,
    t: "Sincronizar entre dispositivos",
    d: "Si la activas, tus datos se guardan también en una base de datos en la nube, protegida para que cada persona vea solo lo suyo, y así los ves en tu celular y en tu computador.",
  },
  {
    Icono: Sparkles,
    t: "Centavo con inteligencia artificial",
    d: "Viene apagado. Si lo activas, para responder envía tu pregunta y un resumen con totales (no tus movimientos uno por uno).",
  },
  {
    Icono: Bell,
    t: "Avisos en tu celular",
    d: "En las apps de iPhone y Android, el mismo teléfono los programa: no se envía nada. En el navegador, si los activas, se guarda la suscripción, las horas que elegiste y un resumen mínimo del día (tu racha, cuántos pendientes tienes y si ya anotaste algo hoy). Ningún valor ni movimiento.",
  },
];

function Tarjeta({ Icono, t, d }: { Icono: typeof Link2; t: string; d: string }) {
  return (
    <li className="flex gap-4 rounded-[24px] bg-card p-6">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-bg">
        <Icono size={20} aria-hidden />
      </span>
      <span>
        <span className="block text-[18px] font-bold tracking-[-0.02em]">{t}</span>
        <span className="mt-1.5 block text-[15px] leading-relaxed text-muted">{d}</span>
      </span>
    </li>
  );
}

export default function Privacidad() {
  return (
    <main>
      <section aria-labelledby="priv-titulo" className="seccion-verde overflow-hidden pb-16 pt-[110px] md:pb-24 md:pt-[150px]">
        <div className="contenedor grid items-center gap-10 md:grid-cols-[1.4fr_1fr]">
          <div>
            <h1 id="priv-titulo" className="titular text-[clamp(48px,9vw,148px)]">
              Tus datos
              <br />
              son tuyos.
            </h1>
            <p className="mt-6 max-w-[46ch] text-[clamp(17px,1.6vw,21px)] leading-relaxed text-muted">
              Privacidad explicada para humanos: qué guarda Poku Poku, dónde lo guarda y qué pasa si activas algo que usa internet. Sin letra pequeña.
            </p>
          </div>
          <div className="mx-auto w-[min(60vw,340px)]">
            <PersonajeCliente id="tuerca" momento="trabajando" />
          </div>
        </div>
      </section>

      <section aria-labelledby="en-tu-equipo" className="py-20 md:py-28">
        <div className="contenedor">
          <h2 id="en-tu-equipo" className="text-[clamp(30px,4vw,56px)] font-bold leading-[1.02] tracking-[-0.035em]">
            Lo que pasa en tu dispositivo.
          </h2>
          <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {EN_TU_EQUIPO.map(({ Icono, t, d }) => (
              <li key={t} className="card p-6">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-brand">
                  <Icono size={20} aria-hidden />
                </span>
                <p className="mt-5 text-[19px] font-bold tracking-[-0.02em]">{t}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="opcionales" className="bg-bg py-20 md:py-28">
        <div className="contenedor">
          <h2 id="opcionales" className="max-w-[18ch] text-[clamp(30px,4vw,56px)] font-bold leading-[1.02] tracking-[-0.035em]">
            Lo que usa internet, solo cuando tú lo usas.
          </h2>
          <p className="mt-4 max-w-[56ch] text-[17px] leading-relaxed text-muted">Algunas funciones necesitan conexión. Te contamos exactamente qué envía cada una.</p>
          <ul className="mt-12 grid gap-4 md:grid-cols-2">
            <Tarjeta {...ENLACE} />
          </ul>
          <Confirmar nota="Confirmar qué funciones opcionales están disponibles en producción (sincronización, IA de Centavo, avisos push) antes de publicar esta sección." bloque>
            <ul className="mt-4 grid gap-4 md:grid-cols-2">
              {OPCIONALES.map((o) => (
                <Tarjeta key={o.t} {...o} />
              ))}
            </ul>
          </Confirmar>
          <p className="mt-10 text-[15px] text-muted">
            ¿Quieres el detalle formal? Lee la{" "}
            <Link href="/politica-de-privacidad" className="font-medium text-fg underline underline-offset-4">
              política de privacidad
            </Link>
            .
          </p>
        </div>
      </section>

      <BloquePrivacidad />
    </main>
  );
}
