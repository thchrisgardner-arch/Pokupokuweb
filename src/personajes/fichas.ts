/**
 * Fichas de los personajes para el sitio. Rasgos y función salen de la app
 * (src/lib/asistentes/definiciones.ts); los poderes son funciones que existen hoy en cada módulo.
 * Colores: el primario de cada personaje (tokens --char-*), con la tinta que da contraste AA encima.
 */
import type { AsistenteId, Momento } from "@/lib/asistentes/tipos";

export interface Poder {
  id: string;
  titulo: string;
  texto: string;
  momento: Momento;
  /** Pantalla del mockup que lo muestra */
  pantalla:
    | "captura"
    | "presupuestos"
    | "pregunta"
    | "en-que-se-va"
    | "meta-ahorro"
    | "habitos"
    | "racha"
    | "entreno"
    | "alimentacion"
    | "lectura"
    | "proyecto"
    | "enfoque"
    | "dinero-proyecto"
    | "nota-voz"
    | "captura-evento"
    | "calendario"
    | "reunion"
    | "dia-lleno"
    | "objetivos"
    | "objetivo-compra"
    | "cumplimiento"
    | "conexion-cima"
    | "captura-deseo"
    | "enlace"
    | "precio-al-dia"
    | "deseo-meta"
    | "cuando-comprar"
    | "bienvenida"
    | "elegir-asistente"
    | "progreso"
    | "pendientes"
    | "nota-menu"
    | "aviso-tuerca";
}

export interface Ficha {
  id: AsistenteId;
  nombre: string;
  animal: string;
  area: string;
  /** Página de la función en el sitio y ruta del módulo en la App */
  funcionHref: string;
  rutaApp: string;
  fondo: string;
  tinta: "fg" | "on-fg";
  frase: string;
  rasgos: string[];
  /** Momento con el que aterriza en su página */
  momentoHero: Momento;
  /** Contenido completo (las demás fichas se completan en la siguiente entrega) */
  personalidad?: string;
  observa?: string[];
  poderes?: Poder[];
  /** Otra función que también cuida (Tuerca: Pendientes) */
  tambien?: { area: string; href: string };
}

export const FICHAS: Record<AsistenteId, Ficha> = {
  centavo: {
    id: "centavo",
    nombre: "Centavo",
    animal: "Hámster",
    area: "Finanzas",
    funcionHref: "/funciones/finanzas",
    rutaApp: "/finanzas",
    fondo: "var(--char-yellow)",
    tinta: "fg",
    frase: "Cada peso cuenta. Literal: yo los cuento.",
    rasgos: ["Acaparador", "Cauteloso", "Humor seco con la plata"],
    momentoHero: "euforico",
    personalidad:
      "Guarda todo en los cachetes, hasta los centavos que tú ya diste por perdidos. No te regaña cuando gastas: te dice cuánto queda, cuándo sale el próximo pago y si vas bien con el ahorro. Con humor seco, eso sí.",
    observa: ["Movimientos", "Cuentas", "Metas de ahorro"],
    poderes: [
      {
        id: "captura",
        titulo: "Captura rápida",
        texto: "Escribes «Almuerzo 25 mil nequi» y él lo anota con monto, categoría, cuenta y fecha. Sin formularios.",
        momento: "aprobando",
        pantalla: "captura",
      },
      {
        id: "presupuestos",
        titulo: "Presupuestos que avisan al 80 %",
        texto: "Le pones un tope al mes a cada categoría. Al 80 % la barra se pone amarilla y te dice cuánto te queda por día.",
        momento: "preocupado",
        pantalla: "presupuestos",
      },
      {
        id: "pregunta",
        titulo: "Pregúntale a Centavo",
        texto: "«¿Cuánto gasté en Rappi?», «¿Gasté más que el mes pasado?». Responde con tus cifras, ahí mismo en tu dispositivo.",
        momento: "pensativo",
        pantalla: "pregunta",
      },
      {
        id: "en-que-se-va",
        titulo: "¿En qué se va tu plata?",
        texto: "Los conceptos que más se llevan, con su monto, cuántas veces y si subieron frente al mes pasado.",
        momento: "sorprendido",
        pantalla: "en-que-se-va",
      },
      {
        id: "meta-ahorro",
        titulo: "Metas de ahorro con plan",
        texto: "Le dices a qué quieres llegar y cada cuánto aportas. Él calcula cuándo llegas y te muestra los aportes que tienes pendientes.",
        momento: "orgulloso",
        pantalla: "meta-ahorro",
      },
    ],
  },
  brote: {
    id: "brote",
    nombre: "Brote",
    animal: "Tortuga",
    area: "Salud y hábitos",
    funcionHref: "/funciones/habitos",
    rutaApp: "/salud",
    // Cuerpo verde claro: fondo en su detalle lima
    fondo: "var(--char-lime)",
    tinta: "fg",
    frase: "Sin afán, pero hoy.",
    rasgos: ["Calmado", "Paciente", "De pocas palabras"],
    momentoHero: "feliz",
    personalidad:
      "Calmado, paciente y de pocas palabras. No le interesa que hagas todo hoy: le interesa que vuelvas mañana. Celebra las rachas largas y, si una está por romperse, te avisa a tiempo.",
    observa: ["Hábitos","Registros diarios"],
    poderes: [
      { id: "habitos", titulo: "Hábitos por días", texto: "Eliges los días en que quieres cumplir cada hábito y lo marcas desde ahí o desde el inicio. Un toque y listo.", momento: "feliz", pantalla: "habitos" },
      { id: "racha", titulo: "Rachas que se reparan", texto: "Cada día cumplido suma a tu racha y los hitos (3, 7, 14, 30 días…) dan XP. ¿Se te pasó uno? La racha se repara con XP.", momento: "en-racha", pantalla: "racha" },
      { id: "entreno", titulo: "Semana de entrenamiento", texto: "Marcas cada día Fui, No fui o Pausa, también en semanas anteriores. «Tu balance» te muestra las últimas 8 semanas, sin culpa.", momento: "trabajando", pantalla: "entreno" },
      { id: "alimentacion", titulo: "Alimentación", texto: "Calorías, proteína, carbohidratos, grasas y agua, calculados según tu perfil físico.", momento: "aprobando", pantalla: "alimentacion" },
      { id: "lectura", titulo: "Lectura por capítulos", texto: "Buscas el libro y trae la portada, las páginas y los capítulos. Al terminar cada capítulo lo calificas con estrellas, y al cerrar el libro ves lo más destacado.", momento: "feliz", pantalla: "lectura" },
    ],
  },
  tuerca: {
    id: "tuerca",
    nombre: "Tuerca",
    animal: "Castor",
    area: "Proyectos",
    funcionHref: "/funciones/proyectos",
    rutaApp: "/proyectos",
    // Cuerpo arena: fondo en su detalle carbón
    fondo: "var(--char-charcoal)",
    tinta: "on-fg",
    frase: "Lo siguiente. Sin rodeos.",
    rasgos: ["Práctico", "Constructor", "Algo gruñón"],
    momentoHero: "trabajando",
    personalidad:
      "Práctico, constructor y algo gruñón. Odia los proyectos estancados y las listas eternas: te dice cuál es lo siguiente y te ayuda a partir lo grande en tareas que sí se terminan. También cuida tus pendientes y te avisa cuando uno lleva mucho tiempo ahí, sin regañar.",
    observa: ["Proyectos","Tareas","Fechas de entrega","Pendientes"],
    tambien: { area: "Pendientes", href: "/funciones/pendientes" },
    poderes: [
      { id: "proyecto", titulo: "Paneles del proyecto", texto: "Tareas, notas, reuniones, imágenes y dinero de cada proyecto en un solo lugar, con la siguiente tarea siempre a la vista.", momento: "senalando", pantalla: "proyecto" },
      { id: "enfoque", titulo: "Modo enfoque", texto: "Bloques de trabajo y descanso (25/5) unidos a una tarea. Cada bloque completo suma XP y horas al proyecto.", momento: "trabajando", pantalla: "enfoque" },
      { id: "dinero-proyecto", titulo: "El dinero del proyecto", texto: "Cuánto cuesta, cuánto deja y si va dentro del presupuesto, con los mismos movimientos de Finanzas. Al 80 %, Centavo avisa.", momento: "pensativo", pantalla: "dinero-proyecto" },
      { id: "nota-voz", titulo: "Notas de voz", texto: "Grabas, se transcribe mientras hablas y las fechas, montos y acciones quedan destacados para volverlos tareas.", momento: "aprobando", pantalla: "nota-voz" },
    ],
  },
  tic: {
    id: "tic",
    nombre: "Tic",
    animal: "Pingüino",
    area: "Calendario",
    funcionHref: "/funciones/calendario",
    rutaApp: "/calendario",
    // Cuerpo carbón: fondo en su color secundario, blanco
    fondo: "var(--char-white)",
    tinta: "fg",
    frase: "En punto. Siempre.",
    rasgos: ["Puntual", "Mandón", "Intenso"],
    momentoHero: "senalando",
    personalidad:
      "Puntual, mandón e intenso. Si algo tiene hora, él lo sabe. Ve la agenda del día, los vencimientos y los días que se están llenando de más, y te lo dice antes de que sea tarde.",
    observa: ["Eventos","Tareas con fecha"],
    poderes: [
      { id: "captura-evento", titulo: "Agenda en una frase", texto: "«Reunión con Ana mañana 3pm» y queda en el calendario, con fecha y hora.", momento: "aprobando", pantalla: "captura-evento" },
      { id: "calendario", titulo: "Todo en un calendario", texto: "Eventos, entrenamientos, pagos, vencimientos, tareas y metas, en vista de mes, semana o día.", momento: "senalando", pantalla: "calendario" },
      { id: "reunion", titulo: "Reuniones", texto: "Con cuenta regresiva y «Unirse». Notas y acuerdos que se vuelven tarea en un toque, unidas a su proyecto.", momento: "senalando", pantalla: "reunion" },
      { id: "dia-lleno", titulo: "Días que se llenan de más", texto: "Si un día ya está lleno de eventos y además tiene tareas, Tic y Tuerca te proponen mover alguna.", momento: "preocupado", pantalla: "dia-lleno" },
    ],
  },
  cima: {
    id: "cima",
    nombre: "Cima",
    animal: "Cabra de montaña",
    area: "Objetivos",
    funcionHref: "/funciones/objetivos",
    rutaApp: "/objetivos",
    // Cuerpo crema: fondo arena oscura (de su detalle arena)
    fondo: "var(--char-sand-shade)",
    tinta: "fg",
    frase: "Paso a paso se llega arriba.",
    rasgos: ["Terca", "Determinada", "Motivadora exigente"],
    momentoHero: "orgulloso",
    personalidad:
      "Terca, determinada y motivadora exigente. Mira tus objetivos del año por áreas de vida y no te deja olvidar para qué empezaste. Paso a paso, pero hacia arriba.",
    observa: ["Objetivos anuales","Avance por área"],
    poderes: [
      { id: "objetivos", titulo: "Objetivos por áreas de vida", texto: "Finanzas, profesional, salud, personal, aprendizaje y experiencias: tu plan del año, con el avance de cada objetivo.", momento: "orgulloso", pantalla: "objetivos" },
      { id: "objetivo-compra", titulo: "Objetivos que avanzan solos", texto: "Si tu objetivo es una compra, se une a su meta de ahorro: cada vez que abonas en Finanzas, el objetivo sube.", momento: "celebrando", pantalla: "objetivo-compra" },
      { id: "cumplimiento", titulo: "Cumplimiento del año", texto: "Cuánto llevas del año entre todas tus áreas, y cuál está quedando atrás.", momento: "pensativo", pantalla: "cumplimiento" },
      { id: "conexion-cima", titulo: "Con Centavo, el plan", texto: "Cima y Centavo te dicen cuándo llegas a tu meta al ritmo actual y cuánto más necesitarías para llegar antes.", momento: "aprobando", pantalla: "conexion-cima" },
    ],
  },
  antojo: {
    id: "antojo",
    nombre: "Antojo",
    animal: "Mapache",
    area: "Wishlist",
    funcionHref: "/funciones/wishlist",
    rutaApp: "/wishlist",
    // Cuerpo gris claro: fondo gris medio
    fondo: "var(--char-gray)",
    tinta: "fg",
    frase: "Lo quiero. Pero primero, el plan.",
    rasgos: ["Pícaro", "Tentador", "Honesto"],
    momentoHero: "enamorado",
    personalidad:
      "Pícaro, tentador y honesto. Le encanta lo que quieres comprar tanto como a ti, pero no te deja tocar el ahorro: te dice cuándo sí se puede, sin culpa.",
    observa: ["Wishlist","Dinero disponible","Ahorro"],
    poderes: [
      { id: "captura-deseo", titulo: "Deseos en una frase", texto: "«Quiero unos audífonos de 300 mil» y quedan en tu wishlist con su precio.", momento: "enamorado", pantalla: "captura-deseo" },
      { id: "enlace", titulo: "Pega el enlace", texto: "Pegas el enlace del producto y lee el nombre, el precio y la imagen.", momento: "enamorado", pantalla: "enlace" },
      { id: "precio-al-dia", titulo: "Precios al día", texto: "Al abrir la wishlist, vuelve a leer los enlaces de tus deseos una vez al día y te dice si el precio bajó o subió.", momento: "celebrando", pantalla: "precio-al-dia" },
      { id: "deseo-meta", titulo: "Cada deseo con su meta", texto: "Unes tus deseos a una meta de ahorro; si varios comparten la misma, el ahorro se reparte por prioridad.", momento: "pensativo", pantalla: "deseo-meta" },
      { id: "cuando-comprar", titulo: "Cuándo sí se puede", texto: "Antojo y Centavo te dicen cuándo puedes comprar algo de la wishlist sin tocar el ahorro.", momento: "feliz", pantalla: "cuando-comprar" },
    ],
  },
};

/** Personajes con página publicada */
export const CON_PAGINA: AsistenteId[] = ["centavo", "brote", "tuerca", "tic", "cima", "antojo"];

/** Orden de los personajes (para server components: Personaje.tsx es de cliente) */
export const PERSONAJES_EN_ORDEN: AsistenteId[] = ["centavo", "brote", "tuerca", "tic", "cima", "antojo"];
