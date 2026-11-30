"use client";

/**
 * Coordinación entre el loader y lo que entra después (hero, personajes que caen a su sitio).
 * Un script en <head> decide antes de pintar si hay loader (primera visita de la sesión) y lo marca en
 * <html data-loader="si|no">. Cuando el loader termina, avisa con el evento "poku:entrada".
 */
import { useEffect, useState } from "react";

export const EVENTO_ENTRADA = "poku:entrada";
export const CLAVE_SESION = "poku-loader-visto";

declare global {
  interface Window {
    __pokuEntrada?: boolean;
    /** Personajes que el loader llevó volando hasta su puesto en el hero (entran sin animación propia) */
    __pokuVuelo?: string[];
  }
}

/** El subsitio de empresas tiene su propio loader y su propia "primera visita" (clave aparte) */
export const CLAVE_SESION_EMPRESAS = "poku-empresas-loader-visto";

/** Script que va en <head>: decide si se muestra el loader antes del primer pintado */
export const SCRIPT_LOADER = `(function(){var d=document.documentElement,v="no",k=location.pathname.indexOf("/empresas")===0?"${CLAVE_SESION_EMPRESAS}":"${CLAVE_SESION}";try{if(!sessionStorage.getItem(k))v="si"}catch(e){}d.dataset.loader=v;if(v==="si")d.classList.add("cargando")})();`;

export function marcarEntrada() {
  window.__pokuEntrada = true;
  window.dispatchEvent(new Event(EVENTO_ENTRADA));
}

/** true cuando el sitio ya "entró": al terminar el loader o de inmediato si no hubo loader */
export function useEntrada(): boolean {
  const [lista, setLista] = useState(false);
  useEffect(() => {
    const ver = () => setLista(true);
    if (window.__pokuEntrada || document.documentElement.dataset.loader !== "si") {
      ver();
      return;
    }
    window.addEventListener(EVENTO_ENTRADA, ver, { once: true });
    return () => window.removeEventListener(EVENTO_ENTRADA, ver);
  }, []);
  return lista;
}
