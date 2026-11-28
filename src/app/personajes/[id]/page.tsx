import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { AsistenteId } from "@/lib/asistentes/tipos";
import { CON_PAGINA, FICHAS } from "~/personajes/fichas";
import { HeroPersonaje } from "~/personaje-pagina/HeroPersonaje";
import { Personalidad, Poderes } from "~/personaje-pagina/Poderes";
import { ComoCrece, CtaPersonaje, EnTusDispositivos, Galeria, NavPersonajes } from "~/personaje-pagina/Secciones";

// Solo los personajes con página aprobada se generan; los demás dan 404 hasta su entrega
export const dynamicParams = false;
export function generateStaticParams() {
  return CON_PAGINA.map((id) => ({ id }));
}

export async function generateMetadata(props: PageProps<"/personajes/[id]">): Promise<Metadata> {
  const { id } = await props.params;
  const f = FICHAS[id as AsistenteId];
  if (!f) return {};
  return {
    title: `${f.nombre}, ${f.animal.toLowerCase()} de ${f.area.toLowerCase()}`,
    description: `${f.frase} Conoce a ${f.nombre}, el personaje de ${f.area.toLowerCase()} de Poku Poku: su personalidad, sus poderes y cómo crece contigo.`,
  };
}

export default async function PaginaPersonaje(props: PageProps<"/personajes/[id]">) {
  const { id } = await props.params;
  const ficha = FICHAS[id as AsistenteId];
  if (!ficha || !CON_PAGINA.includes(ficha.id)) notFound();
  return (
    <main>
      <HeroPersonaje ficha={ficha} />
      {/* Hidratación por partes (un límite de Suspense por sección) */}
      <Suspense>
        <Personalidad ficha={ficha} />
      </Suspense>
      <Suspense>
        <Poderes ficha={ficha} />
      </Suspense>
      <Suspense>
        <EnTusDispositivos ficha={ficha} />
      </Suspense>
      <Suspense>
        <Galeria ficha={ficha} />
      </Suspense>
      <Suspense>
        <ComoCrece ficha={ficha} />
      </Suspense>
      <Suspense>
        <CtaPersonaje ficha={ficha} />
      </Suspense>
      <Suspense>
        <NavPersonajes ficha={ficha} />
      </Suspense>
    </main>
  );
}
