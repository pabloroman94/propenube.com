export const NAV_LINKS = [
  { href: "#nosotros", label: "Nosotros" },
  { href: "#soluciones", label: "Soluciones" },
  { href: "#contacto", label: "Contacto" },
];

export const TRUST_ITEMS = [
  { number: "48 hs", label: "Para estar operando" },
  { number: "Ilimitadas", label: "Propiedades por cuenta" },
  { number: "0", label: "Instalaciones necesarias" },
];

export const BENEFITS = [
  {
    iconKey: "clipboard" as const,
    title: "Menos papeles",
    description:
      "Digitalizá contratos, reservas y documentación. Todo en un solo lugar, accesible siempre.",
  },
  {
    iconKey: "clock" as const,
    title: "Más tiempo",
    description:
      "Automatizá las tareas repetitivas y enfocate en lo que importa: cerrar operaciones.",
  },
  {
    iconKey: "chart" as const,
    title: "Visibilidad total",
    description:
      "Sabé en qué estado está cada propiedad, cada consulta y cada operación, en tiempo real.",
  },
  {
    iconKey: "shield" as const,
    title: "Datos seguros",
    description:
      "Tu información en la nube, protegida y respaldada. Accedé desde cualquier dispositivo.",
  },
];

export const PRODUCTS = [
  {
    id: "propflow" as const,
    badge: "Para inmobiliarias",
    name: "PropFlow",
    subtitle: "Tu sitio web inmobiliario profesional, listo para operar.",
    description:
      "Una plataforma completa que le da a tu inmobiliaria su propio sitio web con buscador de propiedades, fichas detalladas, contacto por WhatsApp y tasaciones online. Todo listo para que tus clientes encuentren su propiedad ideal.",
    features: [
      "Sitio web propio con buscador avanzado por zona, tipo y operación",
      "Fichas de propiedades con fotos, precios y amenities",
      "Contacto directo por WhatsApp integrado",
      "Tasaciones gratuitas y formulario de consultas",
    ],
    cta: "Ver PropFlow en acción",
    href: "https://facuprop.vercel.app/",
  },
  {
    id: "pozzo" as const,
    badge: "Para desarrolladoras",
    name: "Pozzo",
    subtitle: "El control total de tus proyectos desde el pozo.",
    description:
      "Gestioná cada unidad, seguí el avance de obra, cerrá reservas y boletos, y dales a tus compradores e inversores un portal donde vean todo el progreso de su inversión.",
    features: [
      "Administrá unidades y lotes de cada proyecto",
      "Controlá el avance de obra con actualizaciones visuales",
      "Gestioná reservas, boletos y estado de pagos",
      "Portal para inversores y compradores con acceso directo",
    ],
    cta: "Quiero una demo de Pozzo",
    href: "#contacto",
  },
];

export const STEPS = [
  {
    iconKey: "chat" as const,
    title: "Charlamos 30 min",
    description:
      "Hacemos una videollamada para entender tu operación, tus procesos y qué necesitás resolver primero.",
  },
  {
    iconKey: "gear" as const,
    title: "En 48 hs, todo listo",
    description:
      "Configuramos tus portales, cargamos tus propiedades o proyectos y dejamos la plataforma lista para operar.",
  },
  {
    iconKey: "rocket" as const,
    title: "Operás desde el día 1",
    description:
      "Accedés desde el navegador y listo. Te acompañamos durante las primeras semanas hasta que le agarres la mano.",
  },
];

// TODO: reemplazar con testimonios reales cuando estén disponibles
export const TESTIMONIALS = [
  {
    quote:
      "Antes tardaba 2 horas cargando en cada portal. Ahora hago click y listo.",
    name: "María López",
    company: "Inmobiliaria del Centro",
    location: "CABA",
    product: "propflow" as const,
  },
  {
    quote:
      "El portal de inversores nos ahorró las llamadas de los viernes. Ven todo online.",
    name: "Carlos Méndez",
    company: "Grupo Patagonia Desarrollos",
    location: "Rosario",
    product: "pozzo" as const,
  },
];

export const INTEREST_OPTIONS = [
  { value: "", label: "Seleccioná una opción", disabled: true },
  { value: "propflow", label: "PropFlow — Para inmobiliarias" },
  { value: "pozzo", label: "Pozzo — Para desarrolladoras" },
  { value: "ambas", label: "Me interesan ambas" },
  { value: "otro", label: "Tengo otra consulta" },
];
