"use client";

/**
 * Pantallas de cada módulo del negocio para los mockups (iPhone 402 × 874), con los datos del demo:
 * crear negocio, ¿qué vendes?, equipo, vender (+ venta), me deben, detalle de fiado, mensaje de cobro,
 * caja proyectada, pagos, inventario y proveedores, cotización → proyecto, cierre del día y nuevas fuentes de
 * ingreso (ideas y mis fuentes).
 * Son ilustración (inert). Lo que no existe en la app no se dibuja.
 */
import type { ReactNode } from "react";
import { Check, ChevronRight, Copy, FileText, HandCoins, Lock, NotebookPen, Package, ReceiptText, Timer, Truck, UserPlus, Wallet } from "lucide-react";
import { cn } from "@/utils/cn";
import { BarraApilada, BarrasHorizontales, LineaArea, ProgresoCuotas, pesosLargos } from "@/components/graficas";
import { formatoMonto, mensajeCobro } from "@/lib/negocio/cartera";
import { mensajeFiado } from "@/lib/negocio/fiado";
import { FIADO_DON_CARLOS, NEGOCIOS, type Vende } from "../demo";
import { BarraCapturaNegocio, CabeceraNegocioCelular, InicioNegocioCelular, NavNegocioCelular } from "./Negocio";

export type IdPantalla =
  | "inicio"
  | "crear"
  | "que-vendes"
  | "equipo"
  | "captura"
  | "vender"
  | "venta"
  | "me-deben"
  | "fiado"
  | "cobro"
  | "caja"
  | "pagos"
  | "impuestos"
  | "inventario"
  | "cotizacion"
  | "horas"
  | "cierre"
  | "ideas"
  | "mis-fuentes";

/** Marco común: cabecera, título de la sección, pastillas y menú inferior */
function Marco({ vende = "productos", titulo, pastillas, activa = 0, nav = 0, children, sinNav }: { vende?: Vende; titulo: string; pastillas?: string[]; activa?: number; nav?: number; children: ReactNode; sinNav?: boolean }) {
  return (
    <div className="relative h-full bg-canvas">
      <CabeceraNegocioCelular negocio={NEGOCIOS[vende].nombre} />
      <div className="px-4 pt-5">
        <p className="text-[26px] font-bold leading-tight tracking-[-0.02em]">{titulo}</p>
        {pastillas ? (
          <div className="mt-3 flex gap-1.5">
            {pastillas.map((p, i) => (
              <span key={p} className={cn("rounded-full px-3.5 py-2 text-[13px] font-medium", i === activa ? "bg-fg text-on-fg" : "bg-card")}>
                {p}
              </span>
            ))}
          </div>
        ) : null}
        <div className="mt-4 flex flex-col gap-3">{children}</div>
      </div>
      {sinNav ? null : <NavNegocioCelular activo={nav} />}
    </div>
  );
}

function Tarjeta({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("rounded-[22px] bg-bg p-4", className)}>{children}</div>;
}

function Campo({ etiqueta, valor, activo }: { etiqueta: string; valor: string; activo?: boolean }) {
  return (
    <div>
      <p className="mb-1 text-[12.5px] font-medium text-muted">{etiqueta}</p>
      <p className={cn("flex h-12 items-center rounded-[14px] bg-card px-4 text-[15px]", activo && "ring-2 ring-[var(--char-cobalt)]")}>{valor}</p>
    </div>
  );
}

function Estado({ tono, children }: { tono: "ok" | "warn" | "late"; children: ReactNode }) {
  return (
    <span className="shrink-0 rounded-full px-2.5 py-1 text-[12px] font-bold" style={{ background: `var(--status-${tono}-soft)`, color: `var(--status-${tono}-ink)` }}>
      {children}
    </span>
  );
}

function Fila({ icono, titulo, detalle, derecha }: { icono: ReactNode; titulo: string; detalle: string; derecha?: ReactNode }) {
  return (
    <li className="flex items-center gap-3 rounded-[16px] bg-bg px-3 py-3">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-card">{icono}</span>
      <span className="min-w-0 flex-1">
        <span className="block text-[14.5px] font-medium leading-snug">{titulo}</span>
        <span className="block text-[12.5px] text-muted">{detalle}</span>
      </span>
      {derecha}
    </li>
  );
}

const BotonGrande = ({ children, claro }: { children: ReactNode; claro?: boolean }) => (
  <span className={cn("flex h-13 items-center justify-center gap-2 rounded-full py-3.5 text-[15px] font-bold", claro ? "bg-card" : "bg-fg text-on-fg")}>{children}</span>
);

/* ═════════ Pantallas ═════════ */

function Crear() {
  return (
    <Marco titulo="Crea tu negocio" sinNav>
      <Tarjeta className="flex flex-col gap-3">
        <Campo etiqueta="Nombre del negocio" valor="Tienda Doña Rosa" activo />
        <Campo etiqueta="Ciudad" valor="Barranquilla" />
        <Campo etiqueta="Tu llave Bre-B (para cobrar)" valor="3011234567" />
      </Tarjeta>
      <p className="px-1 text-[12.5px] leading-snug text-muted">Tu Poku Poku personal sigue aparte. Los datos del negocio se guardan en la nube para que tu equipo los comparta.</p>
      <BotonGrande>Crear mi negocio</BotonGrande>
    </Marco>
  );
}

function QueVendesPantalla({ vende }: { vende: Vende }) {
  const modulos =
    vende === "productos"
      ? [
          { t: "Caja del día", d: "Ventas en 2 toques y cierre del día", I: ReceiptText },
          { t: "Fiado", d: "Cuotas y abonos de tus clientes", I: NotebookPen },
          { t: "Inventario y proveedores", d: "Existencias y a quién le compras", I: Package },
        ]
      : [
          { t: "Cotizaciones y proyectos", d: "Cotiza, aprueba y cobra por etapas", I: FileText },
          { t: "Horas", d: "Cronómetro y rentabilidad", I: Timer },
          { t: "Cobros", d: "Mensajes con tu llave Bre-B", I: HandCoins },
        ];
  return (
    <Marco vende={vende} titulo="¿Qué vendes?" sinNav>
      <div className="flex gap-1.5">
        {["Productos", "Servicios", "Las dos"].map((p, i) => (
          <span key={p} className={cn("flex-1 rounded-full py-2.5 text-center text-[14px] font-bold", (vende === "productos" ? 0 : 1) === i ? "bg-[var(--char-cobalt)] text-[var(--char-ink)]" : "bg-card")}>
            {p}
          </span>
        ))}
      </div>
      <p className="px-1 text-[13px] text-muted">Se encienden los módulos que te sirven. Los demás quedan en «Más».</p>
      <ul className="flex flex-col gap-2">
        {modulos.map((m) => (
          <Fila key={m.t} icono={<m.I size={18} aria-hidden />} titulo={m.t} detalle={m.d} derecha={<Check size={18} aria-hidden className="text-[var(--status-ok-ink)]" />} />
        ))}
      </ul>
    </Marco>
  );
}

function Equipo() {
  const personas = [
    { n: "Rosa", r: "Dueña", d: "Ve y decide todo" },
    { n: "Marta", r: "Admin", d: "El día a día y el equipo" },
    { n: "Yeison", r: "Miembro", d: "Puede registrar ventas" },
    { n: "Camilo", r: "Contador", d: "Acceso hasta el 31 de marzo" },
  ];
  return (
    <Marco titulo="Equipo" nav={4}>
      <ul className="flex flex-col gap-2">
        {personas.map((p) => (
          <li key={p.n} className="flex items-center gap-3 rounded-[16px] bg-bg px-3 py-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-[var(--char-cobalt-soft)] text-[15px] font-bold text-[var(--char-cobalt-ink)]">{p.n[0]}</span>
            <span className="min-w-0 flex-1">
              <span className="block text-[14.5px] font-medium">{p.n}</span>
              <span className="block text-[12.5px] text-muted">{p.d}</span>
            </span>
            <span className="rounded-full bg-card px-3 py-1 text-[12.5px] font-medium">{p.r}</span>
          </li>
        ))}
      </ul>
      <BotonGrande>
        <UserPlus size={18} aria-hidden /> Invitar a alguien
      </BotonGrande>
    </Marco>
  );
}

function Captura({ vende }: { vende: Vende }) {
  const f = NEGOCIOS[vende].frases[0];
  return (
    <Marco vende={vende} titulo="Anota como hablas">
      <BarraCapturaNegocio texto={f} vista={vende === "productos" ? "Venta · $25.000 · Nequi" : "Venta · Café La Loma · $850.000 · Bre-B"} listo />
      <p className="px-1 text-[13px] text-muted">Entiende ventas, fiados, abonos, gastos y pagos a proveedores. Tú solo confirmas.</p>
    </Marco>
  );
}

function Vender({ conVenta }: { conVenta?: boolean }) {
  const medios = [
    { m: "Efectivo", v: 241_500 },
    { m: "Nequi", v: 162_000 },
    { m: "Bre-B", v: 83_000 },
  ];
  return (
    <div className="relative h-full">
      <Marco titulo="Vender" pastillas={["Caja del día", "Cobrar", "Cotizar"]} nav={1}>
        <Tarjeta>
          <p className="text-[13px] font-bold">Caja 1 · abierta por Yeison</p>
          <p className="figure mt-1 text-[38px] font-bold leading-none">$486.500</p>
          <p className="mt-1 text-[12.5px] text-muted">27 ventas hoy</p>
          <div className="mt-3">
            <BarraApilada espacio="negocio" resumen="Ventas de hoy por medio de pago" partes={medios.map((x, i) => ({ etiqueta: x.m, valor: x.v, tono: (["acento", "tinta", "gris"] as const)[i] }))} alto={14} />
          </div>
        </Tarjeta>
        <div className="grid grid-cols-2 gap-2">
          <BotonGrande>
            <ReceiptText size={18} aria-hidden /> Vender
          </BotonGrande>
          <BotonGrande claro>
            <NotebookPen size={18} aria-hidden /> Fiado
          </BotonGrande>
        </div>
      </Marco>
      {conVenta ? (
        <div className="absolute inset-0 z-40 flex items-end bg-fg/35">
          <div className="w-full rounded-t-[30px] bg-bg px-5 pb-10 pt-6">
            <p className="text-[20px] font-bold">Nueva venta</p>
            <p className="figure mt-3 text-[44px] font-bold leading-none">$25.000</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {["Efectivo", "Nequi", "Bre-B", "Tarjeta"].map((m) => (
                <span key={m} className={cn("rounded-full px-4 py-2 text-[14px] font-medium", m === "Nequi" ? "bg-[var(--char-cobalt)] font-bold text-[var(--char-ink)]" : "bg-card")}>
                  {m}
                </span>
              ))}
            </div>
            <div className="mt-5">
              <BotonGrande>Registrar venta</BotonGrande>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function MeDeben({ vende }: { vende: Vende }) {
  const filas =
    vende === "productos"
      ? [
          { n: "Don Carlos", d: "Fiado · 2 de 4 cuotas", v: 9_000_000, t: "late" as const, e: "Vencido" },
          { n: "Colegio San Roque", d: "El pedido de útiles", v: 68_000_000, t: "ok" as const, e: "En 6 días" },
          { n: "Doña Ana", d: "Fiado · empieza en 6 días", v: 6_000_000, t: "ok" as const, e: "Al día" },
          { n: "Señora Luz", d: "Fiado · cuando pueda", v: 2_500_000, t: "warn" as const, e: "Sin fecha" },
        ]
      : [
          { n: "Tienda Mora", d: "La tienda en línea", v: 210_000_000, t: "late" as const, e: "45 días" },
          { n: "Clínica Sonrisa", d: "El rediseño de marca", v: 240_000_000, t: "late" as const, e: "12 días" },
          { n: "Ferretería Norte", d: "El catálogo impreso", v: 120_000_000, t: "warn" as const, e: "En 4 días" },
          { n: "Café La Loma", d: "El plan mensual de redes", v: 85_000_000, t: "ok" as const, e: "En 20 días" },
        ];
  const n = NEGOCIOS[vende];
  return (
    <Marco vende={vende} titulo="Me deben" pastillas={["Todo", "Cobros", "Fiado"]} nav={2}>
      <Tarjeta>
        <p className="text-[13px] font-bold">Te deben</p>
        <p className="figure mt-1 text-[36px] font-bold leading-none">{formatoMonto(n.meDeben.total)}</p>
        <p className="mt-1 text-[12.5px] font-medium" style={{ color: "var(--status-late-ink)" }}>
          {formatoMonto(n.meDeben.vencido)} ya vencido
        </p>
      </Tarjeta>
      <ul className="flex flex-col gap-2">
        {filas.map((f) => (
          <Fila key={f.n} icono={<span className="text-[15px] font-bold">{f.n[0]}</span>} titulo={`${f.n} · ${formatoMonto(f.v)}`} detalle={f.d} derecha={<Estado tono={f.t}>{f.e}</Estado>} />
        ))}
      </ul>
    </Marco>
  );
}

function FiadoDetalle() {
  const f = FIADO_DON_CARLOS;
  return (
    <Marco titulo="Don Carlos" nav={2}>
      <Tarjeta>
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-[13px] font-bold">Mercado del mes · $180.000</p>
            <p className="figure mt-1 text-[34px] font-bold leading-none">Te debe {formatoMonto(f.saldo)}</p>
          </div>
          <Estado tono="late">5 días</Estado>
        </div>
        <div className="mt-4">
          <ProgresoCuotas espacio="negocio" cuotas={f.cuotas} formatoLargo={(v) => `$${v.toLocaleString("es-CO")}`} />
        </div>
      </Tarjeta>
      <ul className="flex flex-col gap-2">
        <Fila icono={<Wallet size={18} aria-hidden />} titulo="Abono de $45.000" detalle="Hace 12 días · efectivo" />
        <Fila icono={<Wallet size={18} aria-hidden />} titulo="Abono de $45.000" detalle="Hace 19 días · efectivo" />
      </ul>
      <div className="grid grid-cols-2 gap-2">
        <BotonGrande>
          <HandCoins size={18} aria-hidden /> Cobrar
        </BotonGrande>
        <BotonGrande claro>Abonó</BotonGrande>
      </div>
    </Marco>
  );
}

function Cobro({ vende }: { vende: Vende }) {
  const n = NEGOCIOS[vende];
  const f = FIADO_DON_CARLOS;
  const texto =
    vende === "productos"
      ? mensajeFiado("amable", { negocio: n.nombre, cliente: f.cliente, concepto: f.concepto.toLowerCase(), saldo: formatoMonto(f.saldo), cuota: formatoMonto(f.cuota), diasAtraso: f.diasAtraso, llaveBreb: n.llaveBreb })
      : mensajeCobro("recordatorio", { negocio: n.nombre, cliente: "Clínica Sonrisa", concepto: "el rediseño de marca", monto: formatoMonto(240_000_000), vence: null, mora: 12, llaveBreb: n.llaveBreb, tieneQr: false });
  return (
    <Marco vende={vende} titulo="Cobrar por WhatsApp" pastillas={["Amable", "Recordatorio", "Firme"]} activa={vende === "productos" ? 0 : 1} nav={2}>
      <Tarjeta>
        <p className="whitespace-pre-line text-[14.5px] leading-snug">{texto}</p>
      </Tarjeta>
      <BotonGrande>Enviar por WhatsApp</BotonGrande>
      <p className="px-1 text-[12.5px] text-muted">La plata llega directo a tu cuenta. Poku Poku no la toca.</p>
    </Marco>
  );
}

/** Caja proyectada: 30 días (ilustrativos), con la nómina y el arriendo marcados */
const CAJA = Array.from({ length: 31 }, (_, i) => {
  const base = 6_200_000 + i * 95_000;
  const v = base - (i >= 14 ? 2_600_000 : 0) - (i >= 25 ? 1_900_000 : 0) + (i >= 20 ? 1_200_000 : 0);
  return { etiqueta: i % 5 === 0 ? `${i + 1}` : "", valor: v, detalle: `Día ${i + 1}` };
});

function Caja() {
  return (
    <Marco titulo="Mi plata" pastillas={["Caja", "Pagos", "Costos", "Impuestos"]} nav={3}>
      <Tarjeta>
        <LineaArea espacio="negocio" titulo="Caja proyectada · 30 días" resumen="Con lo que entra y lo que tienes que pagar, la caja no baja de cero este mes." puntos={CAJA} indiceHoy={0} marcadores={[{ indice: 14, texto: "Nómina" }, { indice: 25, texto: "Arriendo" }]} alto={190} />
      </Tarjeta>
      <ul className="flex flex-col gap-2">
        <Fila icono={<Wallet size={18} aria-hidden />} titulo="Disponible hoy: $6.200.000" detalle="Sin el bolsillo de impuestos" />
        <Fila icono={<Lock size={18} aria-hidden />} titulo="Bolsillo de impuestos: $1.150.000" detalle="Apartado para el anticipo del Régimen Simple" />
      </ul>
    </Marco>
  );
}

function Pagos() {
  return (
    <Marco titulo="Pagos" pastillas={["Lo que viene", "Nómina", "Proveedores"]} nav={3}>
      <Tarjeta className="bg-[var(--char-cobalt-soft)] text-[var(--char-cobalt-ink)]">
        <p className="text-[14px] font-bold">Centavo: esta semana te toca pagar $2.920.000. Con lo que tienes, te alcanza.</p>
      </Tarjeta>
      <ul className="flex flex-col gap-2">
        <Fila icono={<Truck size={18} aria-hidden />} titulo="Distribuidora El Prado · $320.000" detalle="Mañana · llave @elprado" derecha={<span className="flex items-center gap-1 rounded-full bg-card px-3 py-1.5 text-[12.5px] font-medium"><Copy size={13} aria-hidden /> Pagar</span>} />
        <Fila icono={<Wallet size={18} aria-hidden />} titulo="Quincena de Yeison · $875.000" detalle="Viernes · pago neto calculado" derecha={<span className="rounded-full bg-card px-3 py-1.5 text-[12.5px] font-medium">Pagar</span>} />
        <Fila icono={<Truck size={18} aria-hidden />} titulo="Huevos La Granja · $185.000" detalle="En 5 días · Davivienda ahorros" derecha={<span className="rounded-full bg-card px-3 py-1.5 text-[12.5px] font-medium">Pagar</span>} />
      </ul>
      <p className="px-1 text-[12.5px] text-muted">«Pagar» copia la llave o la cuenta y abre tu banco. El pago lo haces tú.</p>
    </Marco>
  );
}

function Impuestos() {
  return (
    <Marco titulo="Impuestos" pastillas={["Caja", "Pagos", "Costos", "Impuestos"]} activa={3} nav={3}>
      <Tarjeta>
        <p className="text-[13px] font-bold">Bolsillo de impuestos</p>
        <p className="figure mt-1 text-[36px] font-bold leading-none">$1.150.000</p>
        <p className="mt-1 text-[12.5px] text-muted">Apartado de lo que vas vendiendo</p>
      </Tarjeta>
      <ul className="flex flex-col gap-2">
        <Fila icono={<FileText size={18} aria-hidden />} titulo="Anticipo bimestral del Régimen Simple" detalle="En 4 días · revisa el día exacto con tu NIT" derecha={<Estado tono="warn">Pronto</Estado>} />
        <Fila icono={<FileText size={18} aria-hidden />} titulo="Declaración anual del Régimen Simple" detalle="En 140 días" />
      </ul>
      <p className="px-1 text-[12.5px] text-muted">Es una guía para no olvidar fechas. Confírmalas con tu contador.</p>
    </Marco>
  );
}

function Inventario() {
  return (
    <Marco titulo="Inventario" pastillas={["Productos", "Proveedores"]} nav={4}>
      <Tarjeta>
        <BarrasHorizontales
          espacio="negocio"
          titulo="Se están acabando"
          resumen="El arroz y la panela están por debajo del mínimo."
          nombreReferencia="Mínimo"
          filas={[
            { etiqueta: "Arroz Diana 500 g", valor: 6, referencia: 12, tono: "late", texto: "6 de 12 un." },
            { etiqueta: "Panela", valor: 4, referencia: 10, tono: "late", texto: "4 de 10 un." },
            { etiqueta: "Aceite 1 L", valor: 14, referencia: 8, tono: "acento", texto: "14 de 8 un." },
            { etiqueta: "Huevos (cubeta)", valor: 9, referencia: 6, tono: "acento", texto: "9 de 6 un." },
          ]}
        />
      </Tarjeta>
      <ul className="flex flex-col gap-2">
        <Fila icono={<Truck size={18} aria-hidden />} titulo="Distribuidora El Prado" detalle="Pasa los martes y viernes · @elprado" derecha={<ChevronRight size={18} aria-hidden />} />
      </ul>
    </Marco>
  );
}

function Cotizacion() {
  return (
    <Marco vende="servicios" titulo="Cotización COT-0012" pastillas={["Borrador", "Enviada", "Aprobada"]} activa={2} nav={1}>
      <Tarjeta>
        <p className="text-[13px] font-bold">Café La Loma · Marca</p>
        <ul className="mt-3 flex flex-col gap-1.5 text-[14px]">
          {[
            ["Identidad visual", "$2.400.000"],
            ["Manual de marca", "$900.000"],
            ["Fotos del menú", "$450.000"],
          ].map(([a, b]) => (
            <li key={a} className="flex justify-between gap-3">
              <span>{a}</span>
              <span className="font-bold">{b}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 flex justify-between border-t border-line pt-3 text-[16px] font-bold">
          <span>Total</span>
          <span>$3.750.000</span>
        </p>
      </Tarjeta>
      <div className="grid grid-cols-2 gap-2">
        <BotonGrande>Crear proyecto</BotonGrande>
        <BotonGrande claro>PDF</BotonGrande>
      </div>
      <p className="px-1 text-[12.5px] text-muted">Al aprobarla se vuelve proyecto, con sus tareas y sus cobros por etapas.</p>
    </Marco>
  );
}

function Horas() {
  return (
    <Marco vende="servicios" titulo="Web Clínica Sonrisa" pastillas={["Tareas", "Horas", "Cobros"]} activa={1} nav={4}>
      <Tarjeta className="flex items-center justify-between">
        <div>
          <p className="text-[13px] font-bold">Cronómetro · Sofi</p>
          <p className="figure mt-1 text-[36px] font-bold leading-none">01:24:10</p>
        </div>
        <span className="grid h-12 w-12 place-items-center rounded-full bg-fg text-on-fg">
          <Timer size={20} aria-hidden />
        </span>
      </Tarjeta>
      <Tarjeta>
        <BarrasHorizontales
          espacio="negocio"
          titulo="Rentabilidad"
          resumen="Llevas 38 de 60 horas presupuestadas."
          nombreReferencia="Presupuesto"
          filas={[
            { etiqueta: "Horas", valor: 38, referencia: 60, tono: "acento", texto: "38 de 60 h" },
            { etiqueta: "Cobrado (%)", valor: 50, referencia: 100, tono: "tinta", texto: "50 %" },
          ]}
        />
      </Tarjeta>
    </Marco>
  );
}

function Cierre() {
  return (
    <Marco titulo="Cerrar el día" nav={1}>
      <Tarjeta className="bg-[var(--char-cobalt-soft)] text-[var(--char-cobalt-ink)]">
        <p className="text-[13px] font-bold">Centavo</p>
        <p className="mt-1 text-[15px] font-medium leading-snug">Hoy vendiste $486.500, un 12 % más que el jueves pasado. La caja cuadró. Mañana toca pagarle a Distribuidora El Prado: con lo que tienes, te alcanza.</p>
      </Tarjeta>
      <Tarjeta>
        <ul className="flex flex-col gap-1.5 text-[14px]">
          {[
            ["Efectivo", "$241.500"],
            ["Nequi", "$162.000"],
            ["Bre-B", "$83.000"],
          ].map(([a, b]) => (
            <li key={a} className="flex justify-between">
              <span>{a}</span>
              <span className="font-bold">{b}</span>
            </li>
          ))}
        </ul>
      </Tarjeta>
      <BotonGrande>Cerrar y compartir por WhatsApp</BotonGrande>
    </Marco>
  );
}

/** Nuevas fuentes de ingreso · 2 · Ideas, ordenadas «Para ti» (ejemplos del demo de la App) */
function Ideas() {
  const ideas = [
    { titulo: "Kit de identidad para emprendimientos", tipo: "Servicio", semanas: "1 semana", costo: "$50.000", rango: "$800.000 – $2,4 M", para: true },
    { titulo: "Plantillas de Instagram para restaurantes", tipo: "Producto digital", semanas: "3 semanas", costo: "$80.000", rango: "$300.000 – $1,5 M" },
    { titulo: "Curso corto: tu marca en Canva", tipo: "Producto digital", semanas: "6 semanas", costo: "$250.000", rango: "$400.000 – $3 M" },
  ];
  return (
    <Marco vende="servicios" titulo="Nuevas fuentes" pastillas={["Para ti", "Más rápida", "Más barata"]} nav={4}>
      <ul className="flex flex-col gap-2">
        {ideas.map((i) => (
          <li key={i.titulo} className="rounded-[18px] bg-bg p-3.5">
            <p className="flex items-start justify-between gap-2">
              <span className="text-[14.5px] font-bold leading-snug">{i.titulo}</span>
              {i.para ? <Estado tono="ok">Para ti</Estado> : null}
            </p>
            <p className="mt-1 text-[12.5px] text-muted">
              {i.tipo} · lista en {i.semanas} · empiezas con {i.costo}
            </p>
            <p className="mt-2 text-[13px]">
              <span className="text-muted">Al mes: </span>
              <span className="font-bold">{i.rango}</span>
            </p>
          </li>
        ))}
      </ul>
      <BotonGrande>Armar el plan de producto</BotonGrande>
    </Marco>
  );
}

/** Nuevas fuentes de ingreso · 5 · Mis fuentes: lo de este mes contra la meta */
function MisFuentes() {
  return (
    <Marco vende="servicios" titulo="Mis fuentes" pastillas={["Este mes", "6 meses"]} nav={4}>
      <Tarjeta>
        <p className="text-[13px] font-bold">Diciembre</p>
        <p className="figure mt-1 text-[34px] font-bold leading-none">$1.180.000</p>
        <p className="mt-1 text-[12.5px] text-muted">59 % de tu meta de $2.000.000 al mes</p>
      </Tarjeta>
      <Tarjeta>
        <BarrasHorizontales
          espacio="negocio"
          titulo="Por fuente"
          resumen="Diseño lleva $780.000 de $1.000.000; Plantillas, $400.000 de $400.000; Curso, $0 de $600.000."
          nombreReferencia="Meta"
          filas={[
            { etiqueta: "Diseño (ventas)", valor: 780_000, referencia: 1_000_000, tono: "acento", texto: "$780.000" },
            { etiqueta: "Plantillas", valor: 400_000, referencia: 400_000, tono: "tinta", texto: "$400.000" },
            { etiqueta: "Curso", valor: 0, referencia: 600_000, tono: "late", texto: "$0" },
          ]}
        />
      </Tarjeta>
      <p className="px-1 text-[12.5px] text-muted">El curso lleva 2 meses quieto. ¿Le damos un empujón o lo pausamos?</p>
    </Marco>
  );
}

export function PantallaModulo({ id, vende = "productos" }: { id: IdPantalla; vende?: Vende }) {
  switch (id) {
    case "inicio":
      return <InicioNegocioCelular vende={vende} />;
    case "crear":
      return <Crear />;
    case "que-vendes":
      return <QueVendesPantalla vende={vende} />;
    case "equipo":
      return <Equipo />;
    case "captura":
      return <Captura vende={vende} />;
    case "vender":
      return <Vender />;
    case "venta":
      return <Vender conVenta />;
    case "me-deben":
      return <MeDeben vende={vende} />;
    case "fiado":
      return <FiadoDetalle />;
    case "cobro":
      return <Cobro vende={vende} />;
    case "caja":
      return <Caja />;
    case "pagos":
      return <Pagos />;
    case "impuestos":
      return <Impuestos />;
    case "inventario":
      return <Inventario />;
    case "cotizacion":
      return <Cotizacion />;
    case "horas":
      return <Horas />;
    case "cierre":
      return <Cierre />;
    case "ideas":
      return <Ideas />;
    case "mis-fuentes":
      return <MisFuentes />;
  }
}

export const ETIQUETA_PANTALLA: Record<IdPantalla, string> = {
  inicio: "El inicio del negocio",
  crear: "Crear el negocio",
  "que-vendes": "Elegir qué vendes",
  equipo: "El equipo con sus roles",
  captura: "Escribe como hablas",
  vender: "La caja del día",
  venta: "Registrar una venta",
  "me-deben": "Me deben",
  fiado: "El fiado de Don Carlos",
  cobro: "El mensaje de cobro por WhatsApp",
  caja: "La caja proyectada",
  pagos: "Pagos",
  impuestos: "El bolsillo de impuestos",
  inventario: "Inventario y proveedores",
  cotizacion: "Una cotización aprobada",
  horas: "Horas y rentabilidad",
  cierre: "Cerrar el día",
  ideas: "Ideas de nuevas fuentes de ingreso",
  "mis-fuentes": "Mis fuentes de ingreso contra la meta",
};

export { pesosLargos };
