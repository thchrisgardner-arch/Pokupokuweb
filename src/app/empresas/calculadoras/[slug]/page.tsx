import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CALCULADORAS, calculadoraPorSlug } from "~/empresas/calculadoras/datos";
import { PaginaCalculadora } from "~/empresas/calculadoras/PaginaCalculadora";

export const dynamicParams = false;

export function generateStaticParams() {
  return CALCULADORAS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/empresas/calculadoras/[slug]">): Promise<Metadata> {
  const c = calculadoraPorSlug((await params).slug);
  if (!c) return {};
  return {
    title: `${c.titulo}: calculadora gratis`,
    description: c.descripcion,
    alternates: { canonical: `/empresas/calculadoras/${c.slug}` },
    // Las calculadoras se indexan desde ya (son herramientas gratis), aunque el subsitio no esté lanzado
    robots: { index: true, follow: true },
  };
}

export default async function Calculadora({ params }: PageProps<"/empresas/calculadoras/[slug]">) {
  const { slug } = await params;
  if (!calculadoraPorSlug(slug)) notFound();
  return <PaginaCalculadora slug={slug} />;
}
