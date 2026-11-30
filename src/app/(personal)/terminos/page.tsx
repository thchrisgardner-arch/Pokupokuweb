import type { Metadata } from "next";
import { PaginaLegal, Pendiente } from "~/sitio/Legal";

export const metadata: Metadata = { title: "Términos de uso", description: "Términos de uso de Poku Poku." };

export default function Terminos() {
  return (
    <PaginaLegal titulo="Términos de uso" actualizado={<Pendiente>fecha</Pendiente>}>
      <h2>1. Quiénes somos</h2>
      <p>
        Poku Poku es una aplicación personal para organizar finanzas, hábitos, proyectos, calendario, objetivos y una lista de deseos. La ofrece{" "}
        <Pendiente>razón social y NIT o nombre del responsable</Pendiente>, con domicilio en <Pendiente>ciudad, Colombia</Pendiente>.
      </p>

      <h2>2. Uso de la app</h2>
      <p>Al usar Poku Poku aceptas estos términos. Puedes usarla para fines personales y no comerciales. No está permitido usarla para actividades ilegales ni intentar afectar su funcionamiento.</p>

      <h2>3. Tus datos y tu información</h2>
      <p>
        Por defecto, lo que registras se guarda en tu propio dispositivo. Eres responsable de la información que anotas y de guardar copias: puedes exportar tus datos en cualquier momento desde
        Configuración. El tratamiento de datos personales se explica en la Política de privacidad.
      </p>

      <h2>4. Lo que la App no hace</h2>
      <ul>
        <li>No mueve dinero, no hace pagos ni compras, y no se conecta a tus cuentas bancarias.</li>
        <li>No da asesoría financiera, legal, médica ni nutricional. Las cifras, recomendaciones y mensajes de los personajes son orientativos.</li>
      </ul>

      <h2>5. Precio</h2>
      <p>
        <Pendiente>modelo de precio: gratis, pago único o suscripción, y condiciones</Pendiente>
      </p>

      <h2>6. Propiedad intelectual</h2>
      <p>La marca Poku Poku, sus personajes (Centavo, Brote, Tuerca, Tic, Cima y Antojo), su diseño y su código pertenecen a sus titulares. No se pueden usar sin autorización.</p>

      <h2>7. Enlaces y contenido de terceros</h2>
      <p>Cuando guardas enlaces de productos o tiendas, ese contenido pertenece a sus dueños. Poku Poku no responde por precios, disponibilidad ni por lo que ofrezcan otros sitios.</p>

      <h2>8. Disponibilidad y cambios</h2>
      <p>Hacemos lo posible para que la App funcione siempre, pero puede tener fallas o cambios. Podemos actualizar estos términos; cuando lo hagamos, cambiará la fecha de arriba.</p>

      <h2>9. Ley aplicable</h2>
      <p>Estos términos se rigen por las leyes de la República de Colombia.</p>

      <h2>10. Contacto</h2>
      <p>
        Escríbenos a <Pendiente>correo de contacto</Pendiente>.
      </p>
    </PaginaLegal>
  );
}
