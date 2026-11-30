"use client";

/**
 * Lista de acceso anticipado. Por ahora NO se guarda nada en ningún servidor: al enviar, se abre WhatsApp
 * (NEXT_PUBLIC_WHATSAPP) con el mensaje prellenado y la persona decide si lo manda.
 * Casilla obligatoria de autorización de tratamiento de datos. Validación en el navegador, errores
 * accesibles y foco en el primer error.
 */
import { useId, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/utils/cn";
import { NOMBRE_EMPRESAS } from "../config";

const TIPOS = ["Productos", "Servicios", "Las dos"] as const;
const TAMANOS = ["Solo yo", "2 a 5 personas", "6 a 15 personas", "Más de 15"] as const;

interface Errores {
  nombre?: string;
  tipo?: string;
  ciudad?: string;
  tamano?: string;
  whatsapp?: string;
  autorizo?: string;
}

const soloDigitos = (s: string) => s.replace(/\D/g, "");

export function FormularioAcceso() {
  const numero = soloDigitos(process.env.NEXT_PUBLIC_WHATSAPP ?? "");
  const id = useId();
  const forma = useRef<HTMLFormElement>(null);
  const [errores, setErrores] = useState<Errores>({});
  const [listo, setListo] = useState(false);

  const enviar = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const v = {
      nombre: String(d.get("nombre") ?? "").trim(),
      tipo: String(d.get("tipo") ?? ""),
      ciudad: String(d.get("ciudad") ?? "").trim(),
      tamano: String(d.get("tamano") ?? ""),
      whatsapp: String(d.get("whatsapp") ?? "").trim(),
      autorizo: d.get("autorizo") === "si",
    };
    const err: Errores = {};
    if (v.nombre.length < 2) err.nombre = "Escribe tu nombre.";
    if (!v.tipo) err.tipo = "Elige qué vendes.";
    if (v.ciudad.length < 2) err.ciudad = "Escribe tu ciudad.";
    if (!v.tamano) err.tamano = "Elige el tamaño de tu equipo.";
    if (soloDigitos(v.whatsapp).length < 10) err.whatsapp = "Escribe tu WhatsApp con 10 dígitos (por ejemplo, 300 123 4567).";
    if (!v.autorizo) err.autorizo = "Necesitamos tu autorización para escribirte.";
    setErrores(err);
    if (Object.keys(err).length) {
      // Foco en el primer campo con error
      const primero = (["nombre", "tipo", "ciudad", "tamano", "whatsapp", "autorizo"] as const).find((k) => err[k]);
      forma.current?.querySelector<HTMLElement>(`[name="${primero}"]`)?.focus();
      return;
    }
    const mensaje = [
      `Hola, quiero acceso anticipado a ${NOMBRE_EMPRESAS}.`,
      `Nombre: ${v.nombre}`,
      `Vendo: ${v.tipo.toLowerCase()}`,
      `Ciudad: ${v.ciudad}`,
      `Equipo: ${v.tamano.toLowerCase()}`,
      `Mi WhatsApp: ${v.whatsapp}`,
      "Autorizo el tratamiento de mis datos para que me contacten sobre el acceso anticipado.",
    ].join("\n");
    if (!numero) {
      setListo(true);
      return;
    }
    window.open(`https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`, "_blank", "noopener");
    setListo(true);
  };

  const campo = "h-14 w-full rounded-[16px] bg-bg px-4 text-[16px] outline-none ring-0 transition-shadow focus-visible:shadow-[0_0_0_3px_var(--char-cobalt)] aria-[invalid=true]:shadow-[0_0_0_2px_var(--status-late)]";
  const mensajeError = (k: keyof Errores) =>
    errores[k] ? (
      <p id={`${id}-${k}-e`} className="mt-1.5 text-[14px] font-medium" style={{ color: "var(--status-late-ink)" }}>
        {errores[k]}
      </p>
    ) : null;
  const aria = (k: keyof Errores) => ({ "aria-invalid": !!errores[k] || undefined, "aria-describedby": errores[k] ? `${id}-${k}-e` : undefined });

  return (
    <form ref={forma} onSubmit={enviar} noValidate className="flex flex-col gap-5 rounded-[32px] bg-card p-6 md:p-8">
      <div>
        <label htmlFor={`${id}-nombre`} className="mb-1.5 block text-[15px] font-bold">
          Tu nombre
        </label>
        <input id={`${id}-nombre`} name="nombre" autoComplete="name" className={campo} {...aria("nombre")} />
        {mensajeError("nombre")}
      </div>
      <fieldset aria-describedby={errores.tipo ? `${id}-tipo-e` : undefined}>
        <legend className="mb-1.5 text-[15px] font-bold">¿Qué vendes?</legend>
        <div className="flex flex-wrap gap-2">
          {TIPOS.map((t) => (
            <label key={t} className="cursor-pointer">
              <input type="radio" name="tipo" value={t} className="peer sr-only" />
              <span className="inline-flex h-12 items-center rounded-full bg-bg px-5 text-[15px] font-medium transition-colors peer-checked:bg-fg peer-checked:text-on-fg peer-focus-visible:shadow-[0_0_0_3px_var(--char-cobalt)]">{t}</span>
            </label>
          ))}
        </div>
        {mensajeError("tipo")}
      </fieldset>
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor={`${id}-ciudad`} className="mb-1.5 block text-[15px] font-bold">
            Ciudad
          </label>
          <input id={`${id}-ciudad`} name="ciudad" autoComplete="address-level2" className={campo} {...aria("ciudad")} />
          {mensajeError("ciudad")}
        </div>
        <div>
          <label htmlFor={`${id}-tamano`} className="mb-1.5 block text-[15px] font-bold">
            Tamaño del equipo
          </label>
          <select id={`${id}-tamano`} name="tamano" defaultValue="" className={cn(campo, "cursor-pointer")} {...aria("tamano")}>
            <option value="" disabled>
              Elige una opción
            </option>
            {TAMANOS.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
          {mensajeError("tamano")}
        </div>
      </div>
      <div>
        <label htmlFor={`${id}-whatsapp`} className="mb-1.5 block text-[15px] font-bold">
          Tu WhatsApp
        </label>
        <input id={`${id}-whatsapp`} name="whatsapp" type="tel" inputMode="tel" autoComplete="tel" placeholder="300 123 4567" className={campo} {...aria("whatsapp")} />
        {mensajeError("whatsapp")}
      </div>
      <div>
        <label className="flex cursor-pointer items-start gap-3 text-[15px] leading-snug">
          <input type="checkbox" name="autorizo" value="si" className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-[var(--char-ink)]" {...aria("autorizo")} />
          <span>
            Autorizo el tratamiento de mis datos para que me contacten sobre el acceso anticipado, según la{" "}
            <Link href="/empresas/acceso-anticipado/datos" className="font-bold underline underline-offset-4">
              autorización de tratamiento de datos
            </Link>
            .
          </span>
        </label>
        {mensajeError("autorizo")}
      </div>
      <button type="submit" className="focus-ring inline-flex h-14 cursor-pointer items-center justify-center gap-2.5 rounded-full bg-fg px-7 text-[16px] font-bold text-on-fg transition-colors hover:bg-fg/85">
        Enviar por WhatsApp <ArrowUpRight size={18} aria-hidden />
      </button>
      <p className="text-[13.5px] text-muted">No guardamos tus datos en ningún servidor: se abre WhatsApp con tu mensaje y tú decides si lo mandas.</p>
      <p role="status" className="text-[15px] font-medium">
        {listo ? (numero ? "Listo: se abrió WhatsApp con tu mensaje. Si no se abrió, revisa que tu navegador permita ventanas nuevas." : "Falta configurar el número de WhatsApp del sitio (NEXT_PUBLIC_WHATSAPP).") : ""}
      </p>
    </form>
  );
}
