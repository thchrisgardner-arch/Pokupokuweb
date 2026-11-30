import { Encabezado } from "./Encabezado";
import { Pie } from "./Pie";
import { WhatsApp } from "./WhatsApp";
import { Loader } from "./Loader";

/** Marco del sitio personal (loader, header, pie y WhatsApp). El subsitio de empresas tiene el suyo. */
export function MarcoPersonal({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Loader />
      <Encabezado />
      <div id="contenido">{children}</div>
      <Pie />
      <WhatsApp />
    </>
  );
}
