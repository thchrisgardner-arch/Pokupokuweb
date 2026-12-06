/**
 * Las siete funciones del subsitio de empresas (una plantilla, estos datos). Cada bloque es «antes → con
 * Poku Poku» y solo habla de lo que la app ya hace (revisado contra src/lib/negocio y src/modules/negocio).
 * Lo que falta confirmar lleva `confirmar` (se ve solo en desarrollo).
 */
import type { AsistenteId, Momento } from "@/lib/asistentes/tipos";
import type { Vende } from "../demo";
import type { IdPantalla } from "../pantallas/Modulos";

export type GraficaFuncion = "semana" | "cartera" | "caja" | "equipo" | "existencias" | "cobrado" | "fuentes";

export interface BloqueFuncion {
  /** El problema, como se vive hoy (el cuaderno, la libreta, el WhatsApp) */
  antes: string;
  antesDetalle: string;
  /** Cómo lo resuelve Poku Poku */
  despues: string;
  despuesDetalle: string;
  confirmar?: string;
}

export interface FuncionEmpresas {
  slug: string;
  nombre: string;
  linea: string;
  descripcion: string;
  personaje: AsistenteId;
  momento: Momento;
  pantalla: IdPantalla;
  /** Segunda pantalla (más abajo en la página) */
  pantalla2: IdPantalla;
  vende: Vende;
  bloques: BloqueFuncion[];
  grafica: GraficaFuncion;
  tituloGrafica: string;
  textoGrafica: string;
  relacionadas: string[];
}

export const FUNCIONES_PAGINAS_EMPRESAS: FuncionEmpresas[] = [
  {
    slug: "vender",
    nombre: "Vender",
    linea: "La caja del día, ventas en 2 toques y el cierre con Centavo.",
    descripcion: "Abre la caja, registra cada venta con su medio de pago (efectivo, Nequi, Bre-B, tarjeta) y cierra el día con un resumen que puedes compartir por WhatsApp.",
    personaje: "centavo",
    momento: "feliz",
    pantalla: "vender",
    pantalla2: "venta",
    vende: "productos",
    bloques: [
      { antes: "Las ventas en una libreta", antesDetalle: "Rayones, sumas a mano y la duda de si anotaste todo.", despues: "Venta en 2 toques", despuesDetalle: "El valor y el medio de pago. O escríbela: «vendí 25 mil por nequi»." },
      { antes: "La caja que no cuadra", antesDetalle: "Al final del día falta plata y nadie sabe por qué.", despues: "Caja del día por persona", despuesDetalle: "Quién abrió, cuánto entró por cada medio y la diferencia al cerrar." },
      { antes: "El cierre a ojo", antesDetalle: "«Creo que hoy nos fue bien.»", despues: "«Cerrar el día» con Centavo", despuesDetalle: "Cuánto vendiste, contra la semana pasada, y lo que toca pagar mañana." },
    ],
    grafica: "semana",
    tituloGrafica: "¿Cómo va la semana?",
    textoGrafica: "Hoy en cobalto; los días que faltan, con rayas: lo que sueles vender ese día.",
    relacionadas: ["me-deben", "inventario"],
  },
  {
    slug: "me-deben",
    nombre: "Me deben",
    linea: "Fiado, cuotas y cobros por WhatsApp con tu llave Bre-B.",
    descripcion: "Todo lo que te deben en un solo lugar, del más urgente al menos urgente: fiados con cuotas, cobros a clientes y el mensaje listo para mandar.",
    personaje: "centavo",
    momento: "pensativo",
    pantalla: "fiado",
    pantalla2: "cobro",
    vende: "productos",
    bloques: [
      { antes: "El cuaderno del fiado", antesDetalle: "«Don Carlos: 180 mil, abonó 45… ¿o fueron dos abonos?»", despues: "Don Carlos te debe $90.000 · 2 de 4 cuotas", despuesDetalle: "Cada fiado con sus cuotas, sus abonos y cuándo vence la siguiente." },
      { antes: "Cobrar da pena", antesDetalle: "No sabes cómo decirlo sin sonar feo.", despues: "El mensaje, listo", despuesDetalle: "Amable, recordatorio o firme, con la cuota, lo que falta y tu llave Bre-B. Lo mandas por WhatsApp." },
      { antes: "¿Quién está atrasado?", antesDetalle: "Te enteras cuando ya es mucha plata.", despues: "Semáforo de cartera", despuesDetalle: "Al día, por vencer y vencido, siempre con texto además del color." },
    ],
    grafica: "cartera",
    tituloGrafica: "Cartera al día",
    textoGrafica: "Qué tanto de lo que te deben todavía no se ha vencido.",
    relacionadas: ["vender", "mi-plata"],
  },
  {
    slug: "mi-plata",
    nombre: "Mi plata",
    linea: "Caja proyectada, pagos de nómina y proveedores, y el bolsillo de impuestos.",
    descripcion: "Lo que tienes hoy, lo que va a entrar y lo que tienes que pagar. Poku Poku te avisa antes de que te falte, y aparta lo de los impuestos.",
    personaje: "tic",
    momento: "senalando",
    pantalla: "caja",
    pantalla2: "pagos",
    vende: "productos",
    bloques: [
      { antes: "¿Me alcanza el mes?", antesDetalle: "Lo sabes cuando ya no alcanzó.", despues: "Caja proyectada", despuesDetalle: "Los próximos 30 días, con la nómina, el arriendo y lo que te van a pagar." },
      { antes: "Se me pasa la nómina", antesDetalle: "Quincenas, primas y la cuenta de cada proveedor en el WhatsApp.", despues: "Pagos con el neto calculado", despuesDetalle: "«Pagar» copia la llave o la cuenta y abre tu banco. El pago lo haces tú." },
      { antes: "El susto de los impuestos", antesDetalle: "Llega el anticipo y la plata ya se fue.", despues: "Bolsillo de impuestos", despuesDetalle: "Tic aparta una parte de lo que vendes y te avisa las fechas. Confírmalas con tu contador." },
    ],
    grafica: "caja",
    tituloGrafica: "Caja proyectada",
    textoGrafica: "Con lo que entra y lo que tienes que pagar, día por día.",
    relacionadas: ["me-deben", "equipo"],
  },
  {
    slug: "equipo",
    nombre: "Equipo",
    linea: "Roles, permisos y el acceso de tu contador.",
    descripcion: "Invita a tu equipo con su rol. Cada quien ve solo lo suyo, y la base de datos lo protege, no solo la pantalla.",
    personaje: "tuerca",
    momento: "trabajando",
    pantalla: "equipo",
    pantalla2: "vender",
    vende: "productos",
    bloques: [
      { antes: "Todos ven todo", antesDetalle: "O le pasas tu clave al vendedor, o no le pasas nada.", despues: "Cuatro roles", despuesDetalle: "Dueño, Admin, Miembro y Contador. El Miembro puede vender sin ver la plata del negocio." },
      { antes: "La clave del contador", antesDetalle: "Se la diste hace un año y todavía la tiene.", despues: "Acceso con vencimiento", despuesDetalle: "El contador ve los números, no los cambia, y su acceso vence. Se lo quitas cuando quieras." },
      { antes: "Tu sueldo, a la vista", antesDetalle: "El administrador ve cuánto te pagas.", despues: "Ocultar mi sueldo", despuesDetalle: "El dueño puede esconder su sueldo a los administradores." },
    ],
    grafica: "equipo",
    tituloGrafica: "¿Quién vendió hoy?",
    textoGrafica: "Las ventas de la caja del día, por persona.",
    relacionadas: ["vender", "mi-plata"],
  },
  {
    slug: "inventario",
    nombre: "Inventario y proveedores",
    linea: "Lo que te queda, lo que se acaba y a quién se lo compras.",
    descripcion: "Tus productos con su existencia y su mínimo, tus proveedores con su llave o su cuenta, y lo que les debes.",
    personaje: "tuerca",
    momento: "trabajando",
    pantalla: "inventario",
    pantalla2: "pagos",
    vende: "productos",
    bloques: [
      { antes: "Se acabó y no supe", antesDetalle: "El cliente pide arroz y el estante está vacío.", despues: "Aviso de lo que se acaba", despuesDetalle: "Cuando un producto baja de su mínimo, aparece en «Hoy te toca»." },
      { antes: "Los proveedores en el WhatsApp", antesDetalle: "¿Qué día pasa? ¿A qué cuenta le pago?", despues: "Ficha de cada proveedor", despuesDetalle: "Cuándo pasa, su llave Bre-B o su cuenta, y lo que le debes." },
      { antes: "¿Cuánto me deja cada cosa?", antesDetalle: "Vendes mucho y no ves la plata.", despues: "Margen de cada producto", despuesDetalle: "El costo y el precio, para saber cuánto te queda." },
    ],
    grafica: "existencias",
    tituloGrafica: "Se están acabando",
    textoGrafica: "La existencia de cada producto contra su mínimo.",
    relacionadas: ["vender", "mi-plata"],
  },
  {
    slug: "cotizaciones",
    nombre: "Cotizaciones y proyectos",
    linea: "Para negocios de servicios: cotiza, aprueba y cobra por etapas.",
    descripcion: "Cotizaciones con PDF; al aprobarlas se vuelven proyecto con sus tareas, sus horas y sus cobros. Y al final sabes si te salió rentable.",
    personaje: "cima",
    momento: "orgulloso",
    pantalla: "cotizacion",
    pantalla2: "horas",
    vende: "servicios",
    bloques: [
      { antes: "Cotizo en Word", antesDetalle: "Una plantilla vieja y la duda de cuál versión mandaste.", despues: "Cotización con PDF", despuesDetalle: "Numerada, con tus ítems y tu logo, en borrador, enviada o aprobada." },
      { antes: "Aprobada, ¿y ahora?", antesDetalle: "El proyecto vive en tu cabeza y en diez chats.", despues: "De cotización a proyecto", despuesDetalle: "Con un toque: tareas, fechas y los cobros por etapas." },
      { antes: "¿Me salió rentable?", antesDetalle: "Cobraste, pero ¿cuántas horas le metiste?", despues: "Horas y rentabilidad", despuesDetalle: "Cronómetro por persona y el costo por hora del equipo contra lo cobrado." },
    ],
    grafica: "cobrado",
    tituloGrafica: "Cobrado por mes",
    textoGrafica: "Lo que cobraste en los últimos meses; el mes en curso, con rayas.",
    relacionadas: ["me-deben", "equipo"],
  },
  {
    slug: "fuentes",
    nombre: "Nuevas fuentes de ingreso",
    linea: "Ideas para ganar más con lo que ya sabes hacer, y un plan para lanzarlas.",
    descripcion: "Cuéntale a Centavo qué sabes hacer, cuántas horas tienes y cuánto quieres ganar. Te propone ideas que encajan contigo, arma el plan del producto y el de contenido, y mide cada fuente contra tu meta.",
    personaje: "centavo",
    momento: "orgulloso",
    pantalla: "ideas",
    pantalla2: "mis-fuentes",
    vende: "servicios",
    bloques: [
      { antes: "«Debería emprender algo»", antesDetalle: "Mil ideas sueltas y ninguna con números.", despues: "Ideas que encajan contigo", despuesDetalle: "Con tu perfil, ideas ordenadas por rapidez, costo, crecimiento y trabajo, con lo que pueden dejar al mes." },
      { antes: "Empiezo y lo dejo tirado", antesDetalle: "Sin pasos claros, la idea se queda en la libreta.", despues: "Plan de producto por semanas", despuesDetalle: "Los pasos para lanzarlo, el precio y cuántas ventas necesitas para llegar a tu meta." },
      { antes: "Publico cuando me acuerdo", antesDetalle: "Redes a ratos y nadie se entera de lo que vendes.", despues: "Sistema de contenido", despuesDetalle: "Dónde publicar y cada cuánto, cómo reutilizar cada pieza y el camino hasta la venta." },
    ],
    grafica: "fuentes",
    tituloGrafica: "¿Cuánto dejan tus fuentes?",
    textoGrafica: "Lo de este mes en cada fuente contra su meta. Las ventas del negocio se suman solas.",
    relacionadas: ["mi-plata", "cotizaciones"],
  },
];

export const funcionPorSlug = (slug: string) => FUNCIONES_PAGINAS_EMPRESAS.find((f) => f.slug === slug);
