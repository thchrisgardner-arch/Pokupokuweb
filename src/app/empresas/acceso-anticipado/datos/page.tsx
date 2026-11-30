import type { Metadata } from "next";
import { PaginaLegal, Pendiente } from "~/sitio/Legal";

export const metadata: Metadata = {
  title: "Autorización de tratamiento de datos · acceso anticipado",
  description: "Cómo tratamos los datos que nos mandas para la lista de acceso anticipado de Poku Poku Business.",
  robots: { index: false },
};

// Texto base (borrador): lo revisa la persona dueña del producto y un profesional del derecho antes de publicar
export default function DatosAccesoAnticipado() {
  return (
    <PaginaLegal titulo="Tus datos en la lista" actualizado={<Pendiente>fecha</Pendiente>}>
      <h2>Qué datos nos mandas</h2>
      <p>Tu nombre, qué vende tu negocio, tu ciudad, el tamaño de tu equipo y tu número de WhatsApp.</p>
      <h2>Cómo nos llegan</h2>
      <p>El formulario no guarda nada en nuestros servidores: arma un mensaje y abre WhatsApp. Si decides mandarlo, nos llega como cualquier mensaje.</p>
      <h2>Para qué los usamos</h2>
      <p>Solo para escribirte sobre el acceso anticipado de Poku Poku Business: cuándo abrimos, cómo entrar y, si aplica, el precio fundador. No los vendemos ni los compartimos con terceros.</p>
      <h2>Tus derechos (Ley 1581 de 2012)</h2>
      <p>Puedes pedirnos conocer, corregir o borrar tus datos, o que dejemos de escribirte, en cualquier momento, por el mismo WhatsApp.</p>
      <h2>Responsable</h2>
      <p>
        <Pendiente>razón social, NIT, dirección y correo del responsable del tratamiento</Pendiente>
      </p>
    </PaginaLegal>
  );
}
