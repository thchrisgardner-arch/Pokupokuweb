import type { Metadata } from "next";
import { BotonEnlace } from "~/ui";
import { PersonajeCliente } from "~/sitio/PersonajeCliente";
import { MarcoPersonal } from "~/sitio/MarcoPersonal";

export const metadata: Metadata = { title: "Página no encontrada", robots: { index: false } };

// 404: Tic, el del reloj, mirando la hora
// Está fuera de los grupos de rutas, así que trae el marco del sitio personal
export default function NoEncontrada() {
  return (
    <MarcoPersonal>
    <main className="seccion-verde flex min-h-dvh items-center pb-16 pt-[110px]">
      <div className="contenedor grid items-center gap-10 md:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="num text-[15px] font-bold">Error 404</p>
          <h1 className="titular mt-3 text-[clamp(52px,10vw,160px)]">
            Aquí no
            <br />
            hay nada.
          </h1>
          <p className="mt-6 max-w-[34ch] text-[clamp(18px,1.8vw,24px)] leading-snug">
            <span className="font-bold">Tic:</span> Llegaste a una página que no existe. Pasa.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <BotonEnlace href="/" variante="primary" tamano="lg">
              Volver al inicio
            </BotonEnlace>
            <BotonEnlace href="/personajes" tamano="lg">
              Conocer a los personajes
            </BotonEnlace>
          </div>
        </div>
        <div className="mx-auto w-[min(70vw,400px)]">
          <PersonajeCliente id="tic" momento="senalando" etiqueta="Tic, señalando su reloj" />
        </div>
      </div>
    </main>
    </MarcoPersonal>
  );
}
