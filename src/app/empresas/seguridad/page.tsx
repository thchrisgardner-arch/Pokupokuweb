import type { Metadata } from "next";
import { Check, Lock } from "lucide-react";
import { puede, type Accion } from "@/lib/negocio/permisos";
import type { Rol } from "@/lib/negocio/tipos";
import { PersonajeCliente } from "~/sitio/PersonajeCliente";
import { Confirmar } from "~/sitio/Confirmar";
import { CierreEmpresas } from "~/empresas/inicio/Secciones";

export const metadata: Metadata = {
  title: "Seguridad",
  description: "Poku Poku Business organiza la plata de tu negocio, pero no la mueve ni la guarda. Cada rol ve solo lo suyo y tu contador entra con fecha de vencimiento.",
  alternates: { canonical: "/empresas/seguridad" },
  robots: { index: true, follow: true },
};

const ROLES: { rol: Rol; nombre: string }[] = [
  { rol: "dueno", nombre: "Dueño" },
  { rol: "admin", nombre: "Admin" },
  { rol: "miembro", nombre: "Miembro" },
  { rol: "contador", nombre: "Contador" },
];

/** Filas de la tabla: cada una es un permiso de la app (lib/negocio/permisos.ts, espejo de la seguridad de la base de datos) */
const FILAS: { texto: string; permiso: Accion | "vender" }[] = [
  { texto: "Registrar ventas", permiso: "vender" },
  { texto: "Ver la caja, la cartera y los impuestos", permiso: "ver_dinero" },
  { texto: "Cambiar gastos, pagos y cobros", permiso: "editar_dinero" },
  { texto: "Ver la rentabilidad", permiso: "ver_rentabilidad" },
  { texto: "Invitar y cambiar roles", permiso: "gestionar_equipo" },
  { texto: "Configurar el negocio", permiso: "ver_configuracion" },
  { texto: "Borrar el negocio", permiso: "borrar_negocio" },
];

// Vender: dueño y admin siempre; el miembro solo con «Puede registrar ventas»
const tiene = (rol: Rol, p: Accion | "vender") => (p === "vender" ? (rol === "miembro" ? "con permiso" : rol !== "contador") : puede(rol, p));

const BLOQUES = [
  {
    titulo: "Tu plata no pasa por Poku Poku.",
    texto: "Cuando cobras, el mensaje lleva tu llave Bre-B y el cliente te paga directo a tu cuenta. Cuando pagas, Poku Poku copia la llave del proveedor y abre tu banco: el pago lo haces tú, en tu banco. Poku Poku no tiene acceso a tus cuentas.",
  },
  {
    titulo: "Tu contador, con fecha de vencimiento.",
    texto: "Lo invitas con el rol Contador: ve los números del negocio, pero no los cambia. Su acceso vence en la fecha que elijas y se lo puedes quitar antes, cuando quieras.",
  },
  {
    titulo: "Los datos del negocio, en la nube. Los tuyos, en tu celular.",
    texto: "Los datos del negocio se guardan en la nube para que tu equipo los comparta, con los permisos de cada rol aplicados en la base de datos, no solo en la pantalla. Tu Poku Poku personal sigue aparte, con sus datos en tu dispositivo: no se mezclan.",
  },
];

export default function Seguridad() {
  return (
    <main>
      <section aria-labelledby="seguridad" className="seccion-verde pb-20 pt-[140px] md:pt-[170px]">
        <div className="contenedor grid items-center gap-10 md:grid-cols-[1.3fr_1fr]">
          <div>
            <h1 id="seguridad" className="titular text-[clamp(44px,7.6vw,124px)]">
              La plata no pasa
              <br />
              por Poku Poku.
            </h1>
            <p className="mt-6 max-w-[46ch] text-[clamp(17px,1.6vw,21px)] leading-relaxed">Poku Poku organiza la plata de tu negocio. No la mueve ni la guarda. Así cuidamos lo demás, en palabras simples.</p>
          </div>
          <div className="mx-auto w-[min(72vw,340px)] md:w-full md:max-w-[480px]">
            <PersonajeCliente id="tic" momento="aprobando" etiqueta="Tic, aprobando" />
          </div>
        </div>
      </section>

      <section aria-label="Cómo te cuidamos" className="contenedor grid gap-4 py-20 md:grid-cols-3 md:py-28">
        {BLOQUES.map((b) => (
          <article key={b.titulo} className="rounded-[28px] bg-white p-7">
            <h2 className="text-[24px] font-bold leading-tight tracking-[-0.02em]">{b.titulo}</h2>
            <p className="mt-3 text-[16px] leading-relaxed text-muted">{b.texto}</p>
          </article>
        ))}
      </section>

      <section aria-labelledby="roles" className="bg-fg py-20 text-on-fg md:py-28">
        <div className="contenedor">
          <h2 id="roles" className="titular text-[clamp(36px,5.4vw,84px)]">
            Cada rol ve
            <br />
            solo lo suyo.
          </h2>
          <p className="mt-5 max-w-[48ch] text-[clamp(17px,1.5vw,20px)] leading-relaxed text-on-fg/75">Los mismos permisos que usa la app. La base de datos los aplica: aunque alguien cambie la pantalla, no ve lo que su rol no puede ver.</p>
          <div tabIndex={0} role="region" aria-label="Tabla de permisos por rol (se puede desplazar)" className="focus-ring relative mt-10 overflow-x-auto rounded-[28px] bg-bg text-fg">
            <table className="w-full min-w-[560px] text-left text-[15px]">
              <caption className="sr-only">Qué puede hacer cada rol</caption>
              <thead>
                <tr className="border-b border-line">
                  <th scope="col" className="p-4 font-bold">
                    Puede…
                  </th>
                  {ROLES.map((r) => (
                    <th key={r.rol} scope="col" className="p-4 text-center font-bold">
                      {r.nombre}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {FILAS.map((f) => (
                  <tr key={f.texto} className="border-b border-line last:border-0">
                    <th scope="row" className="p-4 font-medium">
                      {f.texto}
                    </th>
                    {ROLES.map((r) => {
                      const v = tiene(r.rol, f.permiso);
                      return (
                        <td key={r.rol} className="p-4 text-center">
                          {v === "con permiso" ? (
                            <span className="text-[13px] font-medium text-muted">Si se lo das</span>
                          ) : v ? (
                            <span className="inline-grid h-8 w-8 place-items-center rounded-full bg-[var(--char-cobalt)] text-[var(--char-ink)]">
                              <Check size={16} aria-hidden />
                              <span className="sr-only">Sí</span>
                            </span>
                          ) : (
                            <span className="inline-grid h-8 w-8 place-items-center rounded-full bg-card text-muted">
                              <Lock size={14} aria-hidden />
                              <span className="sr-only">No</span>
                            </span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-center text-[14px] text-on-fg/70">El dueño, además, puede ocultar su sueldo a los administradores.</p>
        </div>
      </section>

      <section aria-labelledby="clientes" className="seccion-cobalto-suave py-20 md:py-28">
        <div className="contenedor grid gap-8 md:grid-cols-[1fr_1.3fr]">
          <h2 id="clientes" className="titular text-[clamp(34px,4.6vw,72px)]">
            Los datos de
            <br />
            tus clientes.
          </h2>
          <div className="flex flex-col gap-4 text-[17px] leading-relaxed">
            <p>En tu negocio vas a guardar datos de tus clientes: nombres, WhatsApp, correos y, si quieres, su NIT o cédula. La Ley 1581 de 2012 (Habeas Data) dice cómo se cuidan.</p>
          <Confirmar nota="El texto de tratamiento de datos de la app (tratamiento.ts) sigue en borrador. Revisar antes de publicar." bloque>
            <div className="flex flex-col gap-4">

              <p>Tú, como dueño del negocio, eres el responsable de esos datos: decides qué guardas y para qué, y le respondes a tus clientes si piden conocerlos, corregirlos o borrarlos.</p>
              <p>Poku Poku es el encargado: los guarda y los procesa solo para que la app funcione. No los vende, no los comparte con terceros y no los usa para su propia publicidad.</p>
            </div>
          </Confirmar>
          </div>
        </div>
      </section>
      <CierreEmpresas />
    </main>
  );
}
