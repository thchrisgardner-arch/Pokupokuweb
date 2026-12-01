import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FUNCION_POR_SLUG, FUNCIONES_PAGINAS } from "~/funciones/datos";
import { PaginaFuncion } from "~/funciones/PaginaFuncion";

export const dynamicParams = false;
export function generateStaticParams() {
  return FUNCIONES_PAGINAS.map((f) => ({ modulo: f.slug }));
}

export async function generateMetadata(props: PageProps<"/funciones/[modulo]">): Promise<Metadata> {
  const { modulo } = await props.params;
  const f = FUNCION_POR_SLUG[modulo];
  if (!f) return {};
  return { title: f.tituloSeo ?? `${f.modulo}: ${f.titulo.replace(/\.$/, "").toLowerCase()}`, description: f.subtitulo };
}

export default async function PaginaModulo(props: PageProps<"/funciones/[modulo]">) {
  const { modulo } = await props.params;
  const f = FUNCION_POR_SLUG[modulo];
  if (!f) notFound();
  return (
    <main>
      <PaginaFuncion f={f} />
    </main>
  );
}
