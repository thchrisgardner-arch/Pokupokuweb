/**
 * Páginas de funciones: una por módulo de la App. Los pasos son los poderes de su personaje
 * (src/personajes/fichas.ts); las conexiones son las reglas reales de la app
 * (src/lib/asistentes/conexiones.ts, textos del modo demo) y las preguntas solo dicen lo que la App hace hoy.
 */
import type { AsistenteId, Momento } from "@/lib/asistentes/tipos";
import type { Poder } from "~/personajes/fichas";
import { soloPublicadas } from "~/inicio/preguntas-datos";

export interface Funcion {
  slug: string;
  personaje: AsistenteId;
  modulo: string;
  titulo: string;
  subtitulo: string;
  conexiones: { par: [AsistenteId, AsistenteId]; texto: string }[];
  preguntas: { p: string; r: string; confirmar?: string }[];
  /** Pasos de «Así funciona» (si no se dan, los poderes del personaje) */
  pasos?: Poder[];
  /** Título para buscadores, si el de la página no sirve tal cual */
  tituloSeo?: string;
  /** Momento del personaje en la tarjeta del índice (si no, el de su ficha) */
  momento?: Momento;
  /** Enlaces del final de la página (si no se dan, todas las demás funciones) */
  relacionados?: string[];
}

const TODAS: Funcion[] = [
  {
    slug: "pendientes",
    personaje: "tuerca",
    modulo: "Pendientes",
    titulo: "Pendientes sin fecha.",
    subtitulo: "Lo que tienes que hacer algún día, en una nota. Sin calendario y sin culpa.",
    conexiones: [],
    preguntas: [
      { p: "¿Cuál es la diferencia entre un pendiente y una tarea de proyecto?", r: "Un pendiente es algo suelto y sin fecha. Si crece, lo pasas a un proyecto en un toque y queda como tarea, con su mini lista como subtareas." },
      { p: "¿Puedo hacer listas dentro de una nota?", r: "Sí. Cada nota puede tener su mini lista, y cada ítem se tacha por separado." },
    ],
    tituloSeo: "Pendientes: notas sin fecha y sin culpa",
    momento: "senalando",
    pasos: [
      {
        id: "notas",
        titulo: "Notas de 4 colores",
        texto: "Verde suave, verde, gris claro o gris oscuro. Con etiqueta, fijadas arriba y una mini lista si la necesitas.",
        momento: "trabajando",
        pantalla: "pendientes",
      },
      {
        id: "nota-menu",
        titulo: "Todo desde el «⋮»",
        texto: "Ponerle fecha, pasarla a un proyecto, mandarla a la wishlist, cambiar el color, fijarla o archivarla.",
        momento: "senalando",
        pantalla: "nota-menu",
      },
      {
        id: "aviso-tuerca",
        titulo: "Tuerca avisa, sin culpa",
        texto: "Si una nota lleva más de 30 días, Tuerca te pregunta si le ponemos fecha. También puedes archivarla o decirle «Ahora no».",
        momento: "pensativo",
        pantalla: "aviso-tuerca",
      },
    ],
    relacionados: ["calendario", "proyectos", "wishlist"],
  },
  {
    slug: "finanzas",
    personaje: "centavo",
    modulo: "Finanzas",
    titulo: "Sabe en qué se va tu plata sin hacer cuentas.",
    subtitulo: "Gastos, ingresos, cuentas, ahorros y deudas. Anotas en una frase y Centavo hace el resto.",
    conexiones: [
      { par: ["antojo", "centavo"], texto: "Si esperas al 15, compras los audífonos sin tocar el ahorro." },
      { par: ["centavo", "tuerca"], texto: "Monni lleva 60 % del presupuesto y 30 % de las tareas. Vale la pena revisar." },
    ],
    preguntas: [
      { p: "¿Se conecta a mi banco?", r: "No. Anotas con una frase o importas el extracto de tu banco en CSV o Excel. El archivo se lee en tu navegador: no se sube a ningún lado." },
      { p: "¿Puedo manejar varias cuentas?", r: "Sí: Nequi, cuentas de banco, efectivo y tarjetas de crédito, cada una con su saldo. También cuentas en dólares o euros, que se suman a tus pesos con la tasa que tú escribes. Las que ya no usas se archivan sin perder su historial." },
      { p: "¿Sirve para los gastos fijos?", r: "Sí. «Arriendo 1.200.000 el 5 de cada mes» queda como gasto fijo y cada mes te lo deja pendiente para confirmar. Con etiquetas (casa, trabajo…) ves cuánto se va en cada grupo." },
      { p: "¿Y si me sube el arriendo o un servicio?", r: "Cambias el monto del gasto fijo y el pendiente de este mes se actualiza solo. Lo que ya pagaste no se toca." },
      { p: "¿Cómo anoto el pago de la tarjeta de crédito?", r: "Escribe «pagué la tarjeta 500 mil». Queda como una transferencia desde tu cuenta: la deuda de la tarjeta baja y tus compras no se cuentan dos veces." },
      { p: "¿Puedo guardar la foto del recibo?", r: "Sí, hasta 4 fotos por movimiento. Se guardan comprimidas en tu dispositivo (y en tu copia en la nube, si la tienes activa)." },
      { p: "¿Me ayuda a salir de deudas?", r: "Sí. Pones cuánto puedes pagar al mes y Centavo compara bola de nieve, avalancha y una mezcla de las dos: cuál pagar primero, cuánto pagas en intereses y en qué mes terminas." },
      { p: "¿Cómo sabe cuánto necesito en el fondo de emergencia?", r: "Con tus gastos esenciales de los últimos meses (vivienda, servicios, comida, transporte, salud…), por 3, 4 o 6 meses. Tú eliges cuántos." },
      { p: "¿Me recomienda en qué invertir?", r: "No. Centavo te ayuda a ordenar, ahorrar y pagar deudas, pero no recomienda inversiones ni productos financieros." },
    ],
  },
  {
    slug: "habitos",
    personaje: "brote",
    modulo: "Salud y hábitos",
    titulo: "Hábitos que se quedan, sin presión.",
    subtitulo: "Hábitos por días, rachas, entrenamiento, alimentación y lectura. Brote no te apura: te espera mañana.",
    conexiones: [
      { par: ["brote", "tuerca"], texto: "Las semanas que cumples el gym terminas un 30 % más de tareas." },
      { par: ["brote", "centavo"], texto: "Este mes gastaste 40 % menos en domicilios desde que cocinas 3 veces por semana." },
    ],
    preguntas: [
      { p: "¿Qué pasa si fallo un día?", r: "Nada grave. La racha se puede reparar con XP, y Brote te avisa cuando una está por romperse." },
      { p: "¿Puedo elegir qué días hacer cada hábito?", r: "Sí. Cada hábito tiene sus días, y lo marcas desde Salud y hábitos o desde el inicio." },
      { p: "¿Qué pasa si no fui al gym un día?", r: "Lo marcas como «No fui» o «Pausa», también en semanas anteriores. La pausa (por ejemplo, si estás enfermo o de viaje) no rompe tu racha." },
      { p: "¿Cómo calcula la alimentación?", r: "Con tu perfil físico: calorías, proteína, carbohidratos, grasas y agua para tu día." },
      { p: "¿Cómo sabe cuántos capítulos tiene mi libro?", r: "Lo busca en el catálogo de libros y, si no trae el índice, lo consulta con inteligencia artificial. Si tu edición es distinta, lo ajustas a mano." },
      { p: "¿Puedo leer varios libros a la vez?", r: "Sí. Cada libro lleva su propio avance, capítulos y reseñas, y el hábito «Leer» se marca con el que avances ese día." },
    ],
  },
  {
    slug: "proyectos",
    personaje: "tuerca",
    modulo: "Proyectos",
    titulo: "Tus proyectos, con la siguiente tarea siempre a la vista.",
    subtitulo: "Tareas, notas, reuniones, imágenes y dinero de cada proyecto en un solo lugar.",
    conexiones: [
      { par: ["centavo", "tuerca"], texto: "Monni lleva 60 % del presupuesto y 30 % de las tareas. Vale la pena revisar." },
      { par: ["tuerca", "tic"], texto: "Tienes 3 tareas para el viernes y el viernes ya está lleno de eventos." },
    ],
    preguntas: [
      { p: "¿Puedo ver cuánto me cuesta un proyecto?", r: "Sí. El panel de dinero usa los mismos movimientos de Finanzas que asignas al proyecto: cuánto cuesta, cuánto deja y si va dentro del presupuesto." },
      { p: "¿Cómo veo todos mis proyectos juntos?", r: "En un tablero Kanban, con una columna por estado. Si prefieres verlos uno debajo del otro, cambias a la lista en un toque." },
      { p: "¿El presupuesto bloquea plata de mis cuentas?", r: "No. Es informativo: no separa ni bloquea dinero de ninguna cuenta." },
      { p: "¿Qué es el modo enfoque?", r: "Bloques de trabajo y descanso (25 y 5 minutos) unidos a una tarea. Cada bloque completo suma XP y horas al proyecto." },
    ],
  },
  {
    slug: "calendario",
    personaje: "tic",
    modulo: "Calendario",
    titulo: "Todo lo que tiene hora, en un solo lugar.",
    subtitulo: "Eventos, entrenamientos, pagos, vencimientos, tareas y metas, en vista de mes, semana o día.",
    conexiones: [
      { par: ["tic", "centavo"], texto: "Mañana sale el arriendo y la cuenta tiene $80.000 menos de lo necesario." },
      { par: ["tuerca", "tic"], texto: "Tienes 3 tareas para el viernes y el viernes ya está lleno de eventos." },
    ],
    preguntas: [
      { p: "¿Las reuniones de mis proyectos salen en el calendario?", r: "Sí. Cada reunión es un evento del calendario: lo que cambies en uno se ve en el otro." },
      { p: "¿Aparecen los pagos?", r: "Sí: pagos, vencimientos, entrenamientos y metas, junto con tus eventos y tareas." },
      { p: "¿Me avisa antes de un evento?", r: "Sí, Tic te avisa antes de cada evento.", confirmar: "Avisos push activos en producción" },
    ],
  },
  {
    slug: "objetivos",
    personaje: "cima",
    modulo: "Objetivos",
    titulo: "Tus metas del año, paso a paso hacia arriba.",
    subtitulo: "Tu planificación anual por áreas de vida: finanzas, profesional, salud, personal, aprendizaje y experiencias.",
    conexiones: [{ par: ["cima", "centavo"], texto: "Al ritmo actual, tu meta de viaje llega en marzo. Con $50.000 más al mes, en enero." }],
    preguntas: [
      { p: "¿Qué áreas de vida hay?", r: "Seis: finanzas, profesional, salud, personal, aprendizaje y experiencias." },
      { p: "¿Los objetivos se actualizan solos?", r: "Los que son una compra sí: se unen a su meta de ahorro y avanzan cada vez que abonas en Finanzas." },
      { p: "¿Cumplir objetivos da algo?", r: "XP para ti y para Cima, y logros como «Primera cumbre»." },
    ],
  },
  {
    slug: "wishlist",
    personaje: "antojo",
    modulo: "Wishlist",
    titulo: "Compra lo que quieres sin tocar el ahorro.",
    subtitulo: "Tu biblioteca de compras y deseos: productos, viajes o experiencias, cada uno con su precio y su meta.",
    conexiones: [{ par: ["antojo", "centavo"], texto: "Si esperas al 15, compras los audífonos sin tocar el ahorro." }],
    preguntas: [
      { p: "¿La App compra por mí?", r: "No. La App no compra ni mueve dinero: te ayuda a saber cuándo puedes comprar sin tocar el ahorro." },
      { p: "¿Cómo lee el enlace de un producto?", r: "Al pegar el enlace, la App consulta esa página para traer el nombre, el precio y la imagen." },
      { p: "¿Qué pasa si cambia el precio?", r: "Al abrir la wishlist, la App vuelve a leer los enlaces de tus deseos pendientes, una vez al día. Si la tienda cambió el precio, lo actualiza y te dice cuánto bajó o subió. Si la tienda no deja leer la página, el precio queda como estaba." },
      { p: "¿Puedo guardar viajes o experiencias?", r: "Sí: productos, viajes o experiencias, con su precio y su meta de ahorro." },
    ],
  },
];

/** En el mismo orden del menú de la App */
const ORDEN = ["pendientes", "calendario", "finanzas", "habitos", "proyectos", "objetivos", "wishlist"];

export const FUNCIONES_PAGINAS: Funcion[] = [...TODAS].sort((a, b) => ORDEN.indexOf(a.slug) - ORDEN.indexOf(b.slug)).map((f) => ({ ...f, preguntas: soloPublicadas(f.preguntas) }));

export const FUNCION_POR_SLUG = Object.fromEntries(FUNCIONES_PAGINAS.map((f) => [f.slug, f])) as Record<string, Funcion>;
