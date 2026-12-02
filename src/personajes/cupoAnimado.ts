/**
 * Como máximo 3 personajes animados a la vez en pantalla: piden cupo los que se ven en pantalla (al menos un 15 %),
 * en orden de llegada, y el resto muestra su póster estático hasta que se libere uno (al salir de pantalla
 * o desmontarse). Los íconos pequeños no piden cupo: se quedan quietos.
 */
import { useEffect, useId, useState, useSyncExternalStore, type RefObject } from "react";

export const MAX_ANIMADOS = 3;

const pedidos: string[] = [];
const oyentes = new Set<() => void>();
let version = 0;
const avisar = () => {
  version++;
  oyentes.forEach((o) => o());
};
const suscribir = (o: () => void) => {
  oyentes.add(o);
  return () => oyentes.delete(o);
};

/** true si este personaje tiene cupo para animarse */
export function useCupoAnimado(caja: RefObject<HTMLElement | null>, quiere: boolean): boolean {
  const id = useId();
  const [ala, setAla] = useState(false);
  useEffect(() => {
    const el = caja.current;
    if (!quiere || !el) return;
    const io = new IntersectionObserver(([e]) => setAla(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => {
      io.disconnect();
      setAla(false);
    };
  }, [caja, quiere]);
  const pide = quiere && ala;
  useEffect(() => {
    if (!pide) return;
    pedidos.push(id);
    avisar();
    return () => {
      const i = pedidos.indexOf(id);
      if (i >= 0) pedidos.splice(i, 1);
      avisar();
    };
  }, [id, pide]);
  useSyncExternalStore(suscribir, () => version, () => 0);
  const i = pedidos.indexOf(id);
  return pide && i >= 0 && i < MAX_ANIMADOS;
}
