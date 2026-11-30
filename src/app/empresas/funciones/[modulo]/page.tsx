import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FUNCIONES_PAGINAS_EMPRESAS, funcionPorSlug } from "~/empresas/funciones/datos";
import { PaginaFuncionEmpresas } from "~/empresas/funciones/PaginaFuncionEmpresas";

export const dynamicParams = false;

export function generateStaticParams() {
  return FUNCIONES_PAGINAS_EMPRESAS.map((f) => ({ modulo: f.slug }));
}

export async function generateMetadata({ params }: PageProps<"/empresas/funciones/[modulo]">): Promise<Metadata> {
  const f = funcionPorSlug((await params).modulo);
  if (!f) return {};
  return { title: f.nombre, description: `${f.linea} ${f.descripcion}` };
}

export default async function FuncionEmpresas({ params }: PageProps<"/empresas/funciones/[modulo]">) {
  const { modulo } = await params;
  if (!funcionPorSlug(modulo)) notFound();
  return <PaginaFuncionEmpresas slug={modulo} />;
}
