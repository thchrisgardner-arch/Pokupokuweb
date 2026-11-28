"use client";

/**
 * Pantalla viva de Finanzas con la captura rápida encima, en versión celular (402 × 874) y escritorio
 * (1440 × 936). Las dos reciben el mismo estado de captura, así el par celular/escritorio muestra la
 * misma función al mismo tiempo.
 */
import { Plus } from "lucide-react";
import { cn } from "@/utils/cn";
import { RESUMEN_FINANZAS as R } from "./datos";
import type { EstadoCaptura } from "./captura";
import {
  AvisoGuardado,
  CabeceraCelular,
  FilaAsistente,
  HojaCaptura,
  ListaMovimientos,
  MarcoEscritorio,
  NavCelular,
  Pestanas,
  TarjetaKpi,
} from "./piezas";

const MENSAJE = "Vas mejor que en octubre: gastaste menos en domicilios.";

export function FinanzasCelular({ c, captura = true }: { c: EstadoCaptura; captura?: boolean }) {
  const hojaAbierta = captura && c.fase !== "guardado";
  return (
    <div className="relative h-full overflow-hidden bg-canvas">
      <CabeceraCelular />
      <div className="px-5 pt-6">
        <p className="text-[34px] font-bold leading-none tracking-[-0.03em]">Finanzas</p>
        <p className="mt-2 text-[15px] text-muted">Ingresos, gastos, cuentas, ahorros y deudas.</p>
        <div className="mt-5">
          <FilaAsistente mensaje={MENSAJE} salud={53} />
        </div>
        <div className="mt-5">
          <Pestanas opciones={["Resumen", "Movimientos", "Cuentas"]} />
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <TarjetaKpi titulo="Dinero disponible" valor={R.disponible} nota="Todas las cuentas" inversa />
          <TarjetaKpi titulo="Gastos del mes" valor={R.gastosMes} nota="Noviembre 2026" />
        </div>
        <div className="card mt-3 p-2">
          <p className="px-3 pb-1 pt-2 text-[14px] font-bold">Últimos movimientos</p>
          <ListaMovimientos movimientos={c.movimientos.slice(0, 3)} compacta />
        </div>
      </div>
      <NavCelular />

      {/* Fondo oscurecido mientras la hoja está abierta */}
      <div
        aria-hidden
        className={cn("absolute inset-0 z-30 bg-fg/35 transition-opacity duration-500", hojaAbierta ? "opacity-100" : "pointer-events-none opacity-0")}
      />
      {captura ? <HojaCaptura c={c} variante="hoja" /> : null}
      {captura ? <AvisoGuardado c={c} className="left-1/2 top-[64px] -translate-x-1/2 whitespace-nowrap" /> : null}
    </div>
  );
}

export function FinanzasEscritorio({ c, captura = true }: { c: EstadoCaptura; captura?: boolean }) {
  const ventanaAbierta = captura && c.fase !== "guardado";
  return (
    <div className="relative h-full">
      <MarcoEscritorio>
        <div className="flex min-h-0 flex-1 gap-6 px-8 pt-7">
          <div className="min-w-0 flex-1">
            <p className="text-[44px] font-bold leading-none tracking-[-0.03em]">Finanzas</p>
            <p className="mt-2.5 text-[15px] text-muted">Ingresos, gastos, cuentas, ahorros y deudas.</p>
            <div className="mt-5 max-w-[560px]">
              <FilaAsistente mensaje={MENSAJE} salud={53} />
            </div>
            <div className="mt-6 flex items-center justify-between">
              <Pestanas opciones={["Resumen", "Movimientos", "Cuentas", "Ahorros", "Deudas", "Gastos fijos"]} />
              <span className="flex h-11 items-center gap-2 rounded-full bg-fg px-5 text-[14px] font-medium text-on-fg">
                <Plus size={17} aria-hidden /> Nuevo movimiento
              </span>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3">
              <TarjetaKpi titulo="Dinero disponible" valor={R.disponible} nota="Todas las cuentas, ya restada la deuda de tarjetas" inversa />
              <TarjetaKpi titulo="Ingresos del mes" valor={R.ingresosMes} nota="Noviembre 2026" />
              <TarjetaKpi titulo="Gastos del mes" valor={R.gastosMes} nota="Noviembre 2026" />
              <TarjetaKpi titulo="Balance neto" valor={R.balance} nota="Ingresos − gastos" />
              <TarjetaKpi titulo="Ahorro acumulado" valor={R.ahorro} nota="En tus metas" />
              <TarjetaKpi titulo="Deuda en tarjetas" valor={R.deudaTarjetas} nota="Saldo de tarjetas" />
            </div>
          </div>
          <div className="card w-[380px] shrink-0 self-start p-2">
            <p className="px-3 pb-1 pt-3 text-[15px] font-bold">Últimos movimientos</p>
            <ListaMovimientos movimientos={c.movimientos.slice(0, 6)} />
          </div>
        </div>
      </MarcoEscritorio>

      <div
        aria-hidden
        className={cn("absolute inset-0 z-30 bg-fg/30 transition-opacity duration-500", ventanaAbierta ? "opacity-100" : "pointer-events-none opacity-0")}
      />
      {captura ? <HojaCaptura c={c} variante="ventana" /> : null}
      {captura ? <AvisoGuardado c={c} className="bottom-10 left-1/2 -translate-x-1/2 whitespace-nowrap" /> : null}
    </div>
  );
}
