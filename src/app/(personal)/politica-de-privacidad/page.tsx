import type { Metadata } from "next";
import Link from "next/link";
import { PaginaLegal, Pendiente } from "~/sitio/Legal";

export const metadata: Metadata = { title: "Política de privacidad", description: "Política de tratamiento de datos personales de Poku Poku." };

export default function PoliticaPrivacidad() {
  return (
    <PaginaLegal titulo="Política de privacidad" actualizado={<Pendiente>fecha</Pendiente>}>
      <p>
        Si prefieres la versión corta y en palabras simples, está en <Link href="/privacidad" className="font-medium underline underline-offset-4">Privacidad, explicada para humanos</Link>.
      </p>

      <h2>1. Responsable del tratamiento</h2>
      <p>
        <Pendiente>razón social, NIT, dirección, ciudad y correo del responsable</Pendiente>
      </p>

      <h2>2. Qué datos tratamos</h2>
      <p>
        Por defecto, la información que registras en Poku Poku (movimientos, cuentas, hábitos, proyectos, eventos, objetivos y deseos) se guarda en el almacenamiento de tu navegador, en tu dispositivo, y no
        la recibimos. Los extractos bancarios que importas se leen en tu navegador y no se envían.
      </p>
      <p>Solo si activas estas funciones se tratan datos fuera de tu dispositivo:</p>
      <ul>
        <li>
          <strong>Sincronización entre dispositivos:</strong> tus datos se guardan en una base de datos en la nube con acceso restringido a tu cuenta. <Pendiente>proveedor y país del servidor</Pendiente>
        </li>
        <li>
          <strong>Centavo con inteligencia artificial</strong> (apagado por defecto): se envían tu pregunta y un resumen con totales a un proveedor de inteligencia artificial para generar la respuesta.{" "}
          <Pendiente>proveedor y condiciones</Pendiente>
        </li>
        <li>
          <strong>Avisos en el celular:</strong> se guarda la suscripción de tu navegador, las horas elegidas y un resumen mínimo del día (racha y número de pendientes), sin datos financieros.
        </li>
        <li>
          <strong>Lectura de enlaces de productos:</strong> al pegar un enlace en la lista de deseos, la App consulta esa página para obtener nombre, precio e imagen. Al abrir la lista, la vuelve a consultar como máximo una vez al día para actualizar el precio.
        </li>
      </ul>

      <h2>3. Para qué</h2>
      <p>Para prestar las funciones que activas: sincronizar tus datos, responder tus preguntas, enviarte avisos y completar la información de tus deseos. No vendemos ni compartimos tus datos para publicidad.</p>

      <h2>4. Tus derechos</h2>
      <p>De acuerdo con la Ley 1581 de 2012 y sus normas reglamentarias, puedes conocer, actualizar, rectificar y pedir la supresión de tus datos, y revocar la autorización que hayas dado.</p>
      <p>
        Para ejercerlos escribe a <Pendiente>correo para solicitudes de datos personales</Pendiente>. Como la mayoría de tus datos viven en tu dispositivo, también puedes exportarlos o borrarlos tú mismo desde la App.
      </p>

      <h2>5. Este sitio web</h2>
      <p>
        Este sitio no usa cookies de publicidad ni de analítica. Guarda en tu navegador solo dos preferencias: si ya viste la animación de entrada en esta sesión y si prefieres ver la App en celular o en
        escritorio.
      </p>

      <h2>6. Seguridad</h2>
      <p>Aplicamos medidas razonables para proteger la información que tratamos. Los datos guardados en tu dispositivo dependen también de la seguridad de tu equipo.</p>

      <h2>7. Cambios</h2>
      <p>Si cambiamos esta política, actualizaremos la fecha de arriba y, si el cambio es importante, te lo diremos en la App.</p>
    </PaginaLegal>
  );
}
