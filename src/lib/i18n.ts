export type Lang = "es" | "en";

export interface Step {
  t: string;
  d: string;
}

export interface Feature {
  eyebrow: string;
  title: string;
  desc: string;
  bullets: string[];
}

export interface ProofStat {
  n: string;
  label: string;
}

export interface Plan {
  name: string;
  price: string;
  per: string;
  features: string[];
  cta: string;
  popular: boolean;
}

/** Textos del widget de chat. Todo lo que el visitante lee ahi dentro. */
export interface ChatDict {
  launcherAria: string;
  titulo: string;
  subtitulo: string;
  saludoBurbuja: string;
  tabHome: string;
  tabMensajes: string;
  tabAyuda: string;
  homeHola: string;
  homeSub: string;
  homeCta: string;
  homeAtajos: string;
  estadoEnLinea: string;
  estadoFuera: string;
  vuelveAhora: string;
  vuelveHoy: string;
  vuelveManana: string;
  vuelveLunes: string;
  botSiempre: string;
  placeholder: string;
  enviar: string;
  escribiendo: string;
  errorGenerico: string;
  reintentar: string;
  vacioMensajes: string;
  pedirAsesor: string;
  ayudaTitulo: string;
  ayudaBuscar: string;
  ayudaSinResultados: string;
  ayudaPreguntarBot: string;
  ayudaEnlaces: string;
  cerrar: string;
}

export interface FeatureGroup {
  role: string;
  items: string[];
}

export interface Faq {
  q: string;
  a: string;
}

export interface Dict {
  navServ: string;
  navProc: string;
  navProy: string;
  navPre: string;
  navCont: string;
  navCta: string;
  h1: string;
  sub: string;
  cta1: string;
  cta2: string;
  tiny: string;
  heroEmailPh: string;
  heroEmailCta: string;
  heroSent: string;
  botName: string;
  botStat: string;
  botBiz: string;
  bm1: string;
  bm2: string;
  bm3: string;
  bm4: string;
  botLeadTitle: string;
  botLeadName: string;
  botLeadInterest: string;
  trustLab: string;
  techTitle: string;
  featsEy: string;
  featsTitle: string;
  servEy: string;
  servTitle: string;
  servSub: string;
  svc1t: string;
  svc1d: string;
  svc2t: string;
  svc2d: string;
  svc3t: string;
  svc3d: string;
  svc4t: string;
  svc4d: string;
  svc5t: string;
  svc5d: string;
  svc6t: string;
  svc6d: string;
  procEy: string;
  procTitle: string;
  projEy: string;
  projTitle: string;
  projSub: string;
  featBadge: string;
  featName: string;
  featTag: string;
  featDesc: string;
  playSmall: string;
  playAlt: string;
  heroPlayNote: string;
  repartyaSiteCta: string;
  alts: Record<string, string>;
  mapCredit: string;
  repartyaGroups: FeatureGroup[];
  caseBadge: string;
  caseName: string;
  caseText: string;
  foodBadge: string;
  foodName: string;
  foodDesc: string;
  foodCta: string;
  dentalBadge: string;
  dentalName: string;
  dentalCta: string;
  dentalDesc: string;
  dentalItems: string[];
  botsTag: string;
  botsTry: string;
  botsTrial: string;
  botsPlans: string;
  botsProof: string;
  botsSignupAlt: string;
  botsWidgetAlt: string;
  botsGroups: FeatureGroup[];
  proj3Name: string;
  proj3Desc: string;
  proj3Cta: string;
  proj4Badge: string;
  proj4Name: string;
  proj4Desc: string;
  tmEy: string;
  tmTitle: string;
  proofEy: string;
  proofTitle: string;
  proofSub: string;
  priceEy: string;
  priceTitle: string;
  priceSub: string;
  popular: string;
  priceNote: string;
  faqEy: string;
  faqTitle: string;
  ctaTitle: string;
  ctaSub: string;
  ctaBtn: string;
  ctaWa: string;
  contEy: string;
  contTitle: string;
  contSub: string;
  fName: string;
  fEmail: string;
  fCompany: string;
  fMsg: string;
  fSend: string;
  fSent: string;
  methodEmail: string;
  methodWa: string;
  methodCal: string;
  footTag: string;
  footComp: string;
  footLegal: string;
  footPriv: string;
  footTerms: string;
  footRights: string;
  footLegalName: string;
  steps: Step[];
  feats: Feature[];
  proofStats: ProofStat[];
  proofFacts: string[];
  plans: Plan[];
  faqs: Faq[];
  chat: ChatDict;
}

const ES: Dict = {
  navServ: "Servicios",
  navProc: "Proceso",
  navProy: "Proyectos",
  navPre: "Precios",
  navCont: "Contacto",
  navCta: "Empieza gratis",
  h1: "Software a la medida e integraciones para tu negocio.",
  sub: "Desarrollamos lo que te falta, conectamos tus sistemas (ERP, facturación, WhatsApp, apps móviles) y operamos productos propios.",
  cta1: "Agenda una llamada",
  cta2: "Ver proyectos",
  tiny: "Sin compromiso · Respuesta en 24 h",
  heroEmailPh: "Tu correo",
  heroEmailCta: "Agenda una llamada",
  heroSent: "Gracias. Te contactamos en menos de 24 horas.",
  botName: "Jeshua Software",
  botStat: "en línea",
  botBiz: "Cuenta de empresa",
  // Conversación real del bot (las preguntas son textuales de una charla de prueba).
  bm1: "Hola, ¿cuánto cuesta el plan básico?",
  bm2: "¡Hola! El plan básico cuesta $1,500 MXN al mes e incluye respuestas automáticas con la información de tu negocio y captura de clientes potenciales. ¿Te gustaría que te contactemos?",
  bm3: "Me interesa para mi negocio de plomería, ¿me pueden contactar? Soy Josh",
  bm4: "¡Listo, Josh! Registré tu interés y un asesor te contacta hoy mismo. 🙌",
  botLeadTitle: "Cliente potencial capturado",
  botLeadName: "Josh",
  botLeadInterest: "Plan de bots para negocio de plomería",
  trustLab: "CONSTRUIMOS CON TECNOLOGÍA DE PRIMER NIVEL",
  techTitle: "CONSTRUIMOS CON TECNOLOGÍA DE PRIMER NIVEL",
  featsEy: "Servicios estrella",
  featsTitle: "Lo que mejor sabemos hacer",
  servEy: "Servicios",
  servTitle: "Lo que necesites de sistemas, en un solo equipo",
  servSub: "Un sistema nuevo, una integración o un ajuste a lo que ya usas: web, apps, bots y software a la medida.",
  svc1t: "Páginas y sitios web",
  svc1d: "Sitios rápidos, modernos y optimizados para convertir visitantes en clientes.",
  svc2t: "Bots y automatización",
  svc2d: "Bots de atención por WhatsApp y automatización de tareas con IA.",
  svc3t: "Apps móviles",
  svc3d: "Apps nativas multiplataforma con React Native, listas para las tiendas.",
  svc4t: "Software a medida e integraciones",
  svc4d: "Conectamos tu ERP, facturación, WhatsApp y apps móviles, o construimos el sistema que te falta.",
  svc5t: "Consultoría tecnológica",
  svc5d: "Arquitectura de software, selección de stack y roadmap técnico.",
  svc6t: "Cloud & DevOps",
  svc6d: "Azure y Google Cloud: infraestructura escalable, CI/CD y monitoreo.",
  procEy: "Proceso",
  procTitle: "De la idea a producción, sin fricción",
  projEy: "Proyectos",
  projTitle: "Trabajo que habla por nosotros",
  projSub: "Productos propios que hemos construido, en producción y en desarrollo.",
  featBadge: "En producción",
  featName: "Repartya",
  featTag: "Ventas, rutas y cobranza en campo",
  featDesc: "Sistema para distribuidoras y equipos que venden en ruta: app Android para el vendedor y panel web para la oficina. La app trabaja sin señal y sincroniza al volver la red.",
  playSmall: "Disponible en",
  playAlt: "Repartya en Google Play",
  heroPlayNote: "Repartya, nuestra app de venta en ruta",
  repartyaSiteCta: "Conoce Repartya",
  alts: {
    "dental": "Agenda semanal de Dental Office, con datos de demostración",
    "heroWeb": "Panel de Repartya: vendedores en vivo sobre el mapa, con datos de demostración",
    "heroApp": "App de Repartya: inicio del día del vendedor, con datos de demostración",
    "web-tablero": "Tablero del panel: ventas, cobrado y vendedores en ruta",
    "app-hoy": "App: inicio del vendedor con la siguiente parada",
    "app-ruta": "App: recorrido del día con las paradas visitadas",
    "app-cobrar": "App: cartera y saldos por cliente",
    "app-vender": "App: productos de una venta directa",
    "app-catalogo": "App: catálogo con precio y existencia",
    "app-carga": "App: carga de la camioneta",
    "app-cobro-venta": "App: revisión y cobro de la venta",
    "app-ticket": "App: ticket listo para imprimir",
    "food": "Repartya Food: portada para pedir a domicilio",
  },
  mapCredit: "Mapas:",
  repartyaGroups: [
    {
      role: "Vendedor en ruta",
      items: [
        "Preventa y venta directa desde la camioneta",
        "Cobranza y crédito por cliente",
        "Facturación CFDI 4.0 desde el panel web y, al activarla por empresa, desde la app del vendedor",
        "Devoluciones, gastos y ticket impreso",
        "Funciona sin señal y sincroniza después",
      ],
    },
    {
      role: "Supervisor",
      items: [
        "Mapa en vivo de los vendedores",
        "Actividad del equipo",
        "Rutas y cargas de camioneta",
        "Corte de cada ruta",
      ],
    },
    {
      role: "Dueño y administración",
      items: [
        "Panel web con pedidos, clientes y productos",
        "Inventario y existencias",
        "Cartera por cobrar y facturación",
        "Reportes y metas de venta",
      ],
    },
  ],
  caseBadge: "Cliente en producción",
  caseName: "Productos Caseros Jeyma",
  caseText: "Opera con sus vendedores en ruta sobre Repartya.",
  foodBadge: "En lanzamiento",
  foodName: "Repartya Food",
  foodDesc: "Pedidos a domicilio en Los Mochis: web para que el cliente pida, panel para el restaurante y app para repartidores.",
  foodCta: "Ver sitio",
  dentalBadge: "En desarrollo",
  dentalName: "Dental Office",
  dentalCta: "Conócelo",
  dentalDesc: "Sistema para consultorios dentales, hoy en desarrollo y en pruebas.",
  botsTag: "WhatsApp y chat en tu sitio web",
  botsTry: "Prueba gratis",
  botsTrial: "14 días gratis, sin tarjeta. Regístrate con el correo de tu negocio.",
  botsPlans: "Ver planes",
  botsProof: "El chat de esta página es nuestro bot. Ábrelo abajo a la derecha y pregúntale.",
  botsSignupAlt: "Registro en línea de los bots de Jeshua Software",
  botsWidgetAlt: "Widget de chat de Jeshua Software",
  botsGroups: [
    {
      role: "Para tus clientes",
      items: [
        "Bot de WhatsApp con IA",
        "Chat para tu sitio web con una línea de código",
        "Respuestas con la información de tu negocio",
        "Paso a una persona cuando hace falta",
      ],
    },
    {
      role: "Para tu equipo",
      items: [
        "Bandeja de conversaciones",
        "Captura de clientes potenciales",
        "Usuarios para tu equipo",
      ],
    },
    {
      role: "Puesta en marcha",
      items: [
        "Registro en línea",
        "Asistente de configuración en 4 pasos",
        "Widget con tu nombre, color y logo",
        "Funciona solo en los dominios que registres",
      ],
    },
  ],
  dentalItems: [
    "Agenda por día y semana, con recordatorios",
    "Expediente del paciente, notas e imágenes",
    "Odontograma y planes de tratamiento",
    "Presupuestos en PDF, pagos y caja",
    "Recetas y consentimientos con firma",
    "Agenda en línea para que el paciente reserve",
    "Inventario, laboratorios y reportes",
    "Facturación CFDI 4.0 (en validación)",
  ],
  proj3Name: "Tu proyecto aquí",
  proj3Desc: "El siguiente caso de éxito puede ser el tuyo. Cuéntanos tu idea.",
  proj3Cta: "Hablemos",
  proj4Badge: "En vivo",
  proj4Name: "Bots con IA",
  proj4Desc: "Plataforma propia de bots de WhatsApp y chat web: responden con la información de cada negocio, capturan clientes potenciales y pasan la conversación a una persona.",
  tmEy: "Testimonios",
  tmTitle: "Lo que dicen nuestros clientes",
  proofEy: "Resultados reales",
  proofTitle: "Software en producción, no promesas",
  proofSub: "Datos verificables de lo que ya construimos y operamos hoy.",
  priceEy: "Precios",
  priceTitle: "Planes claros, sin sorpresas",
  priceSub: "Precios de referencia. Cada proyecto se cotiza a la medida de tus necesidades.",
  popular: "Más popular",
  priceNote: "Todos los planes incluyen reuniones de seguimiento y soporte post-lanzamiento.",
  faqEy: "Preguntas frecuentes",
  faqTitle: "Resolvemos tus dudas",
  ctaTitle: "¿Qué necesita resolver tu negocio?",
  ctaSub: "Un sistema, una integración o una app. Agenda una llamada sin compromiso: respondemos en menos de 24 horas.",
  ctaBtn: "Agenda una llamada",
  ctaWa: "Escríbenos por WhatsApp",
  contEy: "Contacto",
  contTitle: "Hablemos de tu proyecto",
  contSub: "Cuéntanos qué necesitas y te contactamos con una propuesta.",
  fName: "Nombre",
  fEmail: "Correo",
  fCompany: "Empresa (opcional)",
  fMsg: "¿Qué necesitas?",
  fSend: "Enviar mensaje",
  fSent: "¡Gracias! Recibimos tu mensaje y te contactaremos muy pronto.",
  methodEmail: "Escríbenos",
  methodWa: "WhatsApp directo",
  methodCal: "Agenda una llamada",
  footTag: "Consultoría y desarrollo de software a medida. Web, bots, apps y más.",
  footComp: "Empresa",
  footLegal: "Legal",
  footPriv: "Privacidad",
  footTerms: "Términos",
  footRights: "© 2026 Jeshua Software. Todos los derechos reservados.",
  footLegalName: "Jeshua Software es un nombre comercial de Josué Mendoza Segovia.",
  steps: [
    {
      t: "Descubrimiento",
      d: "Entendemos tu negocio, objetivos y usuarios antes de escribir una línea de código.",
    },
    {
      t: "Diseño & arquitectura",
      d: "Definimos la experiencia, el stack y el plan técnico del proyecto.",
    },
    {
      t: "Desarrollo",
      d: "Construimos con código limpio y entregas continuas que puedes revisar.",
    },
    {
      t: "Lanzamiento & soporte",
      d: "Desplegamos en producción y damos mantenimiento y mejoras.",
    },
  ],
  feats: [
    {
      eyebrow: "Web",
      title: "Sitios web que convierten",
      desc: "Diseñamos y desarrollamos sitios rápidos, modernos y optimizados para que tus visitantes se conviertan en clientes.",
      bullets: [
        "Diseño a medida y 100% responsive",
        "Optimización SEO y velocidad de carga",
        "Formularios y pagos integrados",
        "Analítica y píxeles de conversión",
      ],
    },
    {
      eyebrow: "Bots e IA",
      title: "Atención automatizada con IA",
      desc: "Bots de WhatsApp y flujos con inteligencia artificial que atienden a tus clientes las 24 horas.",
      bullets: [
        "Bot de WhatsApp con IA",
        "Respuestas con el contexto de tu negocio",
        "Integración con tu CRM y catálogo",
        "Panel de control y métricas",
      ],
    },
    {
      eyebrow: "Software a medida",
      title: "Software a medida e integraciones",
      desc: "Construimos sistemas multi-tenant, apps móviles e integraciones a la medida de tu operación.",
      bullets: [
        "Apps móviles con React Native",
        "Backend .NET y PostgreSQL",
        "Integración con ERP, facturación y pagos",
        "Cloud, CI/CD y monitoreo",
      ],
    },
  ],
  proofStats: [
    { n: "4", label: "productos propios en producción y desarrollo" },
    { n: "8+", label: "tecnologías de primer nivel" },
    { n: "24h", label: "tiempo de respuesta" },
    { n: "ES/EN", label: "atención bilingüe" },
  ],
  proofFacts: [
    "Facturación CFDI real ante el SAT",
    "App Android en Google Play que trabaja sin señal",
    "Plataforma multi-tenant en producción",
    "Bots de WhatsApp con IA",
  ],
  plans: [
    {
      name: "Sitio web",
      price: "$8,900",
      per: "MXN · proyecto",
      features: [
        "Diseño a medida",
        "100% responsive",
        "SEO básico incluido",
        "Hasta 5 secciones",
        "Entrega en 2 a 3 semanas",
      ],
      cta: "Cotizar",
      popular: false,
    },
    {
      // Precios REALES del bot en vivo (RAG del tenant demo): basico 1500, premium 3500, setup 5000.
      name: "Bots con IA",
      price: "$1,500",
      per: "MXN · mensual",
      features: [
        "Bot de WhatsApp con IA",
        "Respuestas con la información de tu negocio",
        "Captura de clientes potenciales",
        "Panel de control",
        "Premium $3,500: integra tus sistemas y reportes",
      ],
      cta: "Cotizar",
      popular: true,
    },
    {
      name: "Software a medida",
      price: "Cotización",
      per: "según el alcance",
      features: [
        "Consultoría & arquitectura",
        "Desarrollo full-stack",
        "Cloud & DevOps",
        "App móvil opcional",
        "Soporte y mejoras continuas",
      ],
      cta: "Agenda una llamada",
      popular: false,
    },
  ],
  faqs: [
    {
      q: "¿Cuánto tarda un proyecto?",
      a: "Un sitio web toma de 2 a 3 semanas; un software a medida, de 1 a 3 meses según el alcance. Te damos un cronograma claro desde el inicio.",
    },
    {
      q: "¿Trabajan con clientes fuera de México?",
      a: "Sí. Trabajamos de forma remota con clientes en toda Latinoamérica y Estados Unidos, en español e inglés.",
    },
    {
      q: "¿Ofrecen mantenimiento y soporte?",
      a: "Sí. Todos nuestros proyectos incluyen soporte post-lanzamiento y ofrecemos planes de mantenimiento continuo.",
    },
    {
      q: "¿Qué tecnologías usan?",
      a: "React, Next.js, React Native, .NET, PostgreSQL, Azure y Google Cloud, entre otras. Elegimos el stack según tu proyecto.",
    },
    {
      q: "¿Cómo funcionan los pagos?",
      a: "Normalmente 50% para iniciar y 50% a la entrega. Aceptamos transferencia y pagos con tarjeta vía Stripe.",
    },
  ],
  chat: {
    launcherAria: "Abrir el chat con el asistente",
    titulo: "Jeshua Software",
    subtitulo: "Estás hablando con nuestro bot. Sí, uno de los que vendemos.",
    saludoBurbuja: "¿Te ayudo con algo? Pregúntame precios, tiempos o lo que quieras.",
    tabHome: "Inicio",
    tabMensajes: "Mensajes",
    tabAyuda: "Ayuda",
    homeHola: "Hola 👋",
    homeSub: "Pregúntale al bot lo que quieras. Responde al instante, a cualquier hora.",
    homeCta: "Iniciar conversación",
    homeAtajos: "O empieza por aquí:",
    estadoEnLinea: "Respondemos ahora",
    estadoFuera: "Fuera de horario",
    vuelveAhora: "Hay alguien del equipo en línea.",
    vuelveHoy: "El equipo entra hoy a las 9:00.",
    vuelveManana: "El equipo vuelve mañana a las 9:00.",
    vuelveLunes: "El equipo vuelve el lunes a las 9:00.",
    botSiempre: "El bot te responde igual, 24/7.",
    placeholder: "Escribe tu pregunta",
    enviar: "Enviar",
    escribiendo: "Escribiendo",
    errorGenerico: "No pude responder. ¿Lo intentas de nuevo?",
    reintentar: "Reintentar",
    vacioMensajes: "Aquí aparecerán tus conversaciones.",
    pedirAsesor: "Hablar con una persona",
    ayudaTitulo: "Preguntas frecuentes",
    ayudaBuscar: "Buscar en la ayuda",
    ayudaSinResultados: "No encontré nada sobre eso.",
    ayudaPreguntarBot: "Preguntarle al asistente",
    ayudaEnlaces: "Ir a la página",
    cerrar: "Cerrar el chat",
  },
};

const EN: Dict = {
  navServ: "Services",
  navProc: "Process",
  navProy: "Projects",
  navPre: "Pricing",
  navCont: "Contact",
  navCta: "Start free",
  h1: "Custom software and integrations for your business.",
  sub: "We build what you are missing, connect your systems (ERP, invoicing, WhatsApp, mobile apps) and run our own products.",
  cta1: "Book a call",
  cta2: "See projects",
  tiny: "No commitment · Reply within 24h",
  heroEmailPh: "Your email",
  heroEmailCta: "Book a call",
  heroSent: "Thanks. We'll reach out within 24 hours.",
  botName: "Jeshua Software",
  botStat: "online",
  botBiz: "Business account",
  // Real bot conversation (the questions are verbatim from a test chat).
  bm1: "Hi, how much is the basic plan?",
  bm2: "Hi! The basic plan is $1,500 MXN per month and includes automatic replies with your business info and lead capture. Would you like us to contact you?",
  bm3: "I'm interested for my plumbing business, can you contact me? I'm Josh",
  bm4: "Done, Josh! I saved your request and an advisor will reach out today. 🙌",
  botLeadTitle: "Lead captured",
  botLeadName: "Josh",
  botLeadInterest: "Bot plan for a plumbing business",
  trustLab: "BUILT WITH WORLD-CLASS TECHNOLOGY",
  techTitle: "BUILT WITH WORLD-CLASS TECHNOLOGY",
  featsEy: "Flagship services",
  featsTitle: "What we do best",
  servEy: "Services",
  servTitle: "Whatever your systems need, one team",
  servSub: "A new system, an integration or a change to what you already use: web, apps, bots and custom software.",
  svc1t: "Websites & landing pages",
  svc1d: "Fast, modern sites optimized to turn visitors into customers.",
  svc2t: "Bots & automation",
  svc2d: "WhatsApp support bots and AI-powered task automation.",
  svc3t: "Mobile apps",
  svc3d: "Cross-platform native apps with React Native, store-ready.",
  svc4t: "Custom software and integrations",
  svc4d: "We connect your ERP, invoicing, WhatsApp and mobile apps, or build the system you are missing.",
  svc5t: "Tech consulting",
  svc5d: "Software architecture, stack selection and technical roadmap.",
  svc6t: "Cloud & DevOps",
  svc6d: "Azure and Google Cloud: scalable infrastructure, CI/CD and monitoring.",
  procEy: "Process",
  procTitle: "From idea to production, without friction",
  projEy: "Projects",
  projTitle: "Work that speaks for itself",
  projSub: "Our own products, in production and in development.",
  featBadge: "In production",
  featName: "Repartya",
  featTag: "Field sales, routes and collections",
  featDesc: "A system for distributors and route sales teams: an Android app for the seller and a web panel for the office. The app works offline and syncs when the signal returns.",
  playSmall: "Get it on",
  playAlt: "Repartya on Google Play",
  heroPlayNote: "Repartya, our route sales app",
  repartyaSiteCta: "Explore Repartya",
  alts: {
    "dental": "Dental Office weekly schedule, demo data (screen in Spanish)",
    "heroWeb": "Repartya web panel: live sellers on the map, demo data (screen in Spanish)",
    "heroApp": "Repartya app: the seller's day at a glance, demo data (screen in Spanish)",
    "web-tablero": "Web dashboard: sales, collections and sellers on route (screen in Spanish)",
    "app-hoy": "App: seller home with the next stop (screen in Spanish)",
    "app-ruta": "App: today's route with visited stops (screen in Spanish)",
    "app-cobrar": "App: customer balances (screen in Spanish)",
    "app-vender": "App: products in a direct sale (screen in Spanish)",
    "app-catalogo": "App: catalog with price and stock (screen in Spanish)",
    "app-carga": "App: truck load (screen in Spanish)",
    "app-cobro-venta": "App: sale review and payment (screen in Spanish)",
    "app-ticket": "App: receipt ready to print (screen in Spanish)",
    "food": "Repartya Food: home page to order delivery (screen in Spanish)",
  },
  mapCredit: "Maps:",
  repartyaGroups: [
    {
      role: "Route seller",
      items: [
        "Pre-sales and direct sales from the truck",
        "Collections and customer credit",
        "CFDI 4.0 invoicing from the web dashboard and, once enabled per company, from the rep's app",
        "Returns, expenses and printed tickets",
        "Works offline and syncs later",
      ],
    },
    {
      role: "Supervisor",
      items: [
        "Live map of sellers",
        "Team activity",
        "Routes and truck loads",
        "End-of-route cash close",
      ],
    },
    {
      role: "Owner and back office",
      items: [
        "Web panel with orders, customers and products",
        "Inventory and stock",
        "Receivables and invoicing",
        "Reports and sales targets",
      ],
    },
  ],
  caseBadge: "Client in production",
  caseName: "Productos Caseros Jeyma",
  caseText: "Its sales team uses Repartya on the road.",
  foodBadge: "Launching",
  foodName: "Repartya Food",
  foodDesc: "Food delivery in Los Mochis: a web app for customers, a panel for restaurants and an app for couriers.",
  foodCta: "Visit site",
  dentalBadge: "In development",
  dentalName: "Dental Office",
  dentalCta: "Learn more",
  dentalDesc: "A system for dental practices, currently in development and testing.",
  botsTag: "WhatsApp and chat on your website",
  botsTry: "Free trial",
  botsTrial: "14 days free, no card required. Sign up with your business email.",
  botsPlans: "See plans",
  botsProof: "The chat on this page is our bot. Open it at the bottom right and ask it something.",
  botsSignupAlt: "Online sign-up for Jeshua Software bots",
  botsWidgetAlt: "Jeshua Software chat widget",
  botsGroups: [
    {
      role: "For your customers",
      items: [
        "AI-powered WhatsApp bot",
        "Website chat with one line of code",
        "Answers with your business information",
        "Hand-off to a person when needed",
      ],
    },
    {
      role: "For your team",
      items: [
        "Conversation inbox",
        "Lead capture",
        "User accounts for your team",
      ],
    },
    {
      role: "Getting started",
      items: [
        "Online sign-up",
        "Four-step setup wizard",
        "Widget with your name, color and logo",
        "Runs only on the domains you register",
      ],
    },
  ],
  dentalItems: [
    "Daily and weekly schedule with reminders",
    "Patient records, notes and images",
    "Odontogram and treatment plans",
    "PDF estimates, payments and cash register",
    "Prescriptions and signed consent forms",
    "Online booking for patients",
    "Inventory, dental labs and reports",
    "CFDI 4.0 invoicing (being validated)",
  ],
  proj3Name: "Your project here",
  proj3Desc: "The next success story could be yours. Tell us your idea.",
  proj3Cta: "Let's talk",
  proj4Badge: "Live",
  proj4Name: "AI bots",
  proj4Desc: "Our own WhatsApp and web chat bot platform: it answers with each business's own information, captures leads and hands the conversation to a person.",
  tmEy: "Testimonials",
  tmTitle: "What our clients say",
  proofEy: "Real results",
  proofTitle: "Software in production, not promises",
  proofSub: "Verifiable facts about what we already build and run today.",
  priceEy: "Pricing",
  priceTitle: "Clear plans, no surprises",
  priceSub: "Reference prices. Every project is quoted to fit your needs.",
  popular: "Most popular",
  priceNote: "All plans include follow-up meetings and post-launch support.",
  faqEy: "FAQ",
  faqTitle: "Answering your questions",
  ctaTitle: "What does your business need to solve?",
  ctaSub: "A system, an integration or an app. Book a no-commitment call: we reply in under 24 hours.",
  ctaBtn: "Book a call",
  ctaWa: "Message us on WhatsApp",
  contEy: "Contact",
  contTitle: "Let's talk about your project",
  contSub: "Tell us what you need and we'll get back to you with a proposal.",
  fName: "Name",
  fEmail: "Email",
  fCompany: "Company (optional)",
  fMsg: "What do you need?",
  fSend: "Send message",
  fSent: "Thanks! We got your message and will be in touch very soon.",
  methodEmail: "Email us",
  methodWa: "Direct WhatsApp",
  methodCal: "Book a call",
  footTag: "Consulting and custom software development. Web, bots, apps and more.",
  footComp: "Company",
  footLegal: "Legal",
  footPriv: "Privacy",
  footTerms: "Terms",
  footRights: "© 2026 Jeshua Software. All rights reserved.",
  footLegalName: "Jeshua Software is a trade name of Josué Mendoza Segovia.",
  steps: [
    {
      t: "Discovery",
      d: "We understand your business, goals and users before writing a single line of code.",
    },
    {
      t: "Design & architecture",
      d: "We define the experience, the stack and the technical plan.",
    },
    {
      t: "Development",
      d: "We build with clean code and continuous deliveries you can review.",
    },
    {
      t: "Launch & support",
      d: "We deploy to production and provide maintenance and improvements.",
    },
  ],
  feats: [
    {
      eyebrow: "Web",
      title: "Websites that convert",
      desc: "We design and build fast, modern sites optimized to turn your visitors into customers.",
      bullets: [
        "Custom design and 100% responsive",
        "SEO and load-speed optimization",
        "Integrated forms and payments",
        "Analytics and conversion pixels",
      ],
    },
    {
      eyebrow: "Bots & AI",
      title: "AI-powered automated support",
      desc: "WhatsApp bots and AI-driven flows that serve your customers around the clock.",
      bullets: [
        "AI-powered WhatsApp bot",
        "Answers with your business context",
        "Integration with your CRM and catalog",
        "Control panel and metrics",
      ],
    },
    {
      eyebrow: "Custom software",
      title: "Custom software and integrations",
      desc: "We build multi-tenant systems, mobile apps and integrations tailored to your operation.",
      bullets: [
        "Mobile apps with React Native",
        ".NET backend and PostgreSQL",
        "ERP, invoicing and payment integrations",
        "Cloud, CI/CD and monitoring",
      ],
    },
  ],
  proofStats: [
    { n: "4", label: "own products in production and development" },
    { n: "8+", label: "world-class technologies" },
    { n: "24h", label: "response time" },
    { n: "ES/EN", label: "bilingual support" },
  ],
  proofFacts: [
    "Real CFDI invoicing with the SAT",
    "Android app on Google Play that works offline",
    "Multi-tenant platform in production",
    "AI-powered WhatsApp bots",
  ],
  plans: [
    {
      name: "Website",
      price: "$8,900",
      per: "MXN · project",
      features: [
        "Custom design",
        "100% responsive",
        "Basic SEO included",
        "Up to 5 sections",
        "Delivery in 2 to 3 weeks",
      ],
      cta: "Get a quote",
      popular: false,
    },
    {
      // Real pricing from the live bot's RAG: basic 1500, premium 3500, setup 5000.
      name: "AI bots",
      price: "$1,500",
      per: "MXN · monthly",
      features: [
        "WhatsApp bot with AI",
        "Answers with your business info",
        "Lead capture",
        "Control panel",
        "Premium $3,500: integrations and reports",
      ],
      cta: "Get a quote",
      popular: true,
    },
    {
      name: "Custom software",
      price: "Custom",
      per: "based on scope",
      features: [
        "Consulting & architecture",
        "Full-stack development",
        "Cloud & DevOps",
        "Optional mobile app",
        "Ongoing support & improvements",
      ],
      cta: "Book a call",
      popular: false,
    },
  ],
  faqs: [
    {
      q: "How long does a project take?",
      a: "A website takes 2 to 3 weeks; custom software, 1 to 3 months depending on scope. We give you a clear timeline from the start.",
    },
    {
      q: "Do you work with clients outside Mexico?",
      a: "Yes. We work remotely with clients across Latin America and the United States, in Spanish and English.",
    },
    {
      q: "Do you offer maintenance and support?",
      a: "Yes. All our projects include post-launch support and we offer ongoing maintenance plans.",
    },
    {
      q: "What technologies do you use?",
      a: "React, Next.js, React Native, .NET, PostgreSQL, Azure and Google Cloud, among others. We choose the stack for your project.",
    },
    {
      q: "How do payments work?",
      a: "Usually 50% to start and 50% on delivery. We accept bank transfer and card payments via Stripe.",
    },
  ],
  chat: {
    launcherAria: "Open chat with the assistant",
    titulo: "Jeshua Software",
    subtitulo: "You are talking to our bot. Yes, one of the ones we sell.",
    saludoBurbuja: "Need a hand? Ask me about pricing, timelines or anything else.",
    tabHome: "Home",
    tabMensajes: "Messages",
    tabAyuda: "Help",
    homeHola: "Hi 👋",
    homeSub: "Ask the bot anything. It answers instantly, any time.",
    homeCta: "Start a conversation",
    homeAtajos: "Or start here:",
    estadoEnLinea: "We reply now",
    estadoFuera: "Outside business hours",
    vuelveAhora: "Someone from the team is online.",
    vuelveHoy: "The team starts today at 9:00.",
    vuelveManana: "The team is back tomorrow at 9:00.",
    vuelveLunes: "The team is back on Monday at 9:00.",
    botSiempre: "The bot answers anyway, 24/7.",
    placeholder: "Type your question",
    enviar: "Send",
    escribiendo: "Typing",
    errorGenerico: "I could not reply. Want to try again?",
    reintentar: "Try again",
    vacioMensajes: "Your conversations will show up here.",
    pedirAsesor: "Talk to a person",
    ayudaTitulo: "Frequently asked questions",
    ayudaBuscar: "Search help",
    ayudaSinResultados: "I found nothing about that.",
    ayudaPreguntarBot: "Ask the assistant",
    ayudaEnlaces: "Go to the page",
    cerrar: "Close chat",
  },
};

export const dictionaries: Record<Lang, Dict> = { es: ES, en: EN };

export const PLAY_URL = "https://play.google.com/store/apps/details?id=com.repartya.app";
export const SIGNUP_URL = "https://admin.jeshuasoftware.com/signup";
export const REPARTYA_URL = "https://repartya.com";
export const FOOD_URL = "https://repartyafood.com";

export const WHATSAPP_URL =
  "https://wa.me/526681396431?text=" +
  encodeURIComponent("Hola, quiero cotizar un proyecto con Jeshua Software.");
