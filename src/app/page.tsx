import Link from "next/link";

// Inicio provisional (Fase 1). El Inicio real llega en la Fase 2.
export default function Inicio() {
  return (
    <main className="contenedor flex min-h-dvh flex-col justify-center gap-6 py-16">
      <h1 className="titular text-[clamp(48px,11vw,160px)]">
        Tu vida en orden.
        <br />
        Poku a poku.
      </h1>
      <p className="max-w-[52ch] text-[17px] text-muted">Sitio en construcción. Las fundaciones (tokens, componentes, motion y mockups) están en el kit.</p>
      {process.env.NODE_ENV !== "production" ? (
        <Link href="/dev/kit" className="focus-ring inline-flex h-11 w-fit items-center rounded-full bg-fg px-5 text-[14px] font-medium text-on-fg">
          Ver el kit
        </Link>
      ) : null}
    </main>
  );
}
