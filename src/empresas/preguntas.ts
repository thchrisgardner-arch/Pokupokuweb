/**
 * Preguntas frecuentes del subsitio de empresas. Cada respuesta sale de lo que la app hace hoy
 * (entre paréntesis, dónde está en el código de la app). Lo que falta confirmar va con `confirmar`:
 * se ve en desarrollo y no se publica (soloPublicadas).
 */
import type { Pregunta } from "~/inicio/preguntas-datos";
import { soloPublicadas } from "~/inicio/preguntas-datos";

const TODAS: Pregunta[] = [
  {
    // Cobros: lib/negocio/cobrar.ts y fiado.ts (el mensaje lleva tu llave Bre-B); Pagos: copia la llave y abre el banco
    p: "¿Poku Poku mueve o guarda mi plata?",
    r: "No. Poku Poku organiza la plata de tu negocio, pero no la mueve ni la guarda. Cuando cobras, el mensaje lleva tu llave Bre-B y el cliente te paga directo a tu cuenta. Cuando pagas, Poku Poku copia la llave del proveedor y abre tu banco: el pago lo haces tú.",
  },
  {
    // permisos.ts: el Miembro no tiene ver_dinero; ocultar_sueldo (dueño) esconde su sueldo a los administradores
    p: "¿Mis empleados ven cuánto gano?",
    r: "No. Con el rol Miembro, tu equipo vende y ve lo suyo, pero no la caja, la cartera ni la nómina. Y si tienes un administrador, puedes ocultarle tu sueldo.",
  },
  {
    // Rol contador: ver_dinero sin editar_dinero; invitación con contador_vence_en y revocación
    p: "¿Puedo invitar a mi contador?",
    r: "Sí. Lo invitas con el rol Contador: ve los números del negocio, pero no los cambia. Su acceso tiene fecha de vencimiento y se lo puedes quitar cuando quieras.",
  },
  {
    // La app no emite facturas electrónicas; la calculadora usa los topes de parametros-legales.json
    p: "¿Sirve si no facturo electrónicamente?",
    r: "Sí. Poku Poku no emite facturas electrónicas: te ayuda a llevar ventas, fiados, cobros y pagos. Si no sabes si estás obligado a facturar, la calculadora «¿Debo facturar electrónicamente?» te orienta con los topes vigentes. Confírmalo con tu contador.",
  },
  {
    // Espacio Negocio separado de Personal (esquema negocio, sin mezcla)
    p: "¿Qué pasa con mi Poku Poku personal?",
    r: "Sigue igual y aparte. Tu plata personal se queda en tu dispositivo, como siempre; el negocio es otro espacio, con sus propios datos en la nube para que tu equipo los comparta. No se mezclan.",
  },
  {
    // Plan de arquitectura §6: modo sin conexión del negocio. No encontré la sincronización en src/lib/negocio
    p: "¿Funciona sin internet?",
    r: "Los datos del negocio viven en la nube para que tu equipo los vea al tiempo, así que necesitas conexión para registrar y sincronizar.",
    confirmar: "El plan de la app describe un modo sin conexión para el negocio, pero no lo encontré en el código. ¿Ya funciona sin internet?",
  },
  {
    p: "¿Cuánto cuesta?",
    r: "Todavía estamos definiendo los precios. Si te apuntas al acceso anticipado, te avisamos primero y con precio de fundador.",
    confirmar: "Precios y precio fundador por definir.",
  },
];

export const PREGUNTAS_EMPRESAS = soloPublicadas(TODAS);
/** Las cinco del inicio */
export const PREGUNTAS_INICIO_EMPRESAS = PREGUNTAS_EMPRESAS.slice(0, 5);
