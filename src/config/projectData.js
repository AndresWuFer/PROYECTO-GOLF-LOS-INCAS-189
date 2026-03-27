// ============================================================
// ARCHIVO CENTRAL DE CONFIGURACION
// Edita aqui toda la informacion comercial, contacto y media.
// ============================================================
export const projectData = {
  seo: {
    title: "Golf Los Incas | Proyecto Inmobiliario Premium en Surco",
    description:
      "Descubre Golf Los Incas, un proyecto inmobiliario premium ubicado en Av. Club Golf Los Incas 189, Surco. Solicita informacion, agenda una visita y conoce esta gran oportunidad para vivir o invertir.",
  },
  project: {
    name: "Conjunto Residencial Multifamiliar Golf Los Incas",
    shortName: "Golf Los Incas",
    address: "Av. Club Golf Los Incas 189, Santiago de Surco, Lima, Peru",
    summaryAddress: "Av. Club Golf Los Incas 189, Surco",
    landArea: "6,000 m2 aprox.",
    builtArea: "30,500 m2 proyectados",
    towers: "7 torres",
    basements: "2 sotanos",
    technicalRoom: "Cuarto de bombas",
    focus: "Vivienda multifamiliar premium",
    target:
      "Familias, inversionistas y compradores que buscan plusvalia, ubicacion estrategica y calidad de vida",
  },
  // ============================================================
  // DATOS EDITABLES DE CONTACTO (PRIORIDAD DE EDICION)
  // ============================================================
  contact: {
    contactName: "Andres Wu",
    contactPhone: "+51926984429",
    contactEmail: "andres.wu@outlook.com",
    whatsappNumber: "+51926984429",
    whatsappMessage:
      "Hola, deseo informacion sobre el proyecto Golf Los Incas.",
    projectAddress: "Av. Club Golf Los Incas 189, Santiago de Surco, Lima, Peru",
  },
  hero: {
    headline: "Vive la exclusividad en una de las mejores zonas de Surco",
    subheadline:
      "Proyecto residencial premium de gran escala con ubicacion estrategica, conectividad y alto potencial de valorizacion para vivir o invertir con confianza.",
    ctaPrimary: "Solicitar informacion",
    ctaSecondary: "Agendar visita",
    ctaTertiary: "Ver recorrido",
    quickBenefits: [
      "Ubicacion privilegiada",
      "Alta valorizacion",
      "Diseno moderno",
      "Espacios pensados para tu estilo de vida",
    ],
    backgroundImage: "/media/hero-fachada-dia.jpeg",
  },
  overview: {
    intro:
      "Golf Los Incas es una propuesta residencial premium pensada para quienes buscan mas que un departamento: un entorno de valor, ubicacion estrategica y una inversion inteligente en una de las zonas con mayor proyeccion de Surco.",
    secondary:
      "Concebido para ofrecer confort, conectividad, valorizacion y calidad de vida, integra diseno moderno, funcionalidad y una propuesta residencial atractiva para vivir o invertir.",
    stats: [
      { label: "Terreno", value: "6,000 m2" },
      { label: "Area construida", value: "30,500 m2" },
      { label: "Configuracion", value: "7 torres" },
      { label: "Niveles", value: "2 sotanos" },
      { label: "Tipo", value: "Multifamiliar premium" },
      { label: "Concepto", value: "Residencial moderno" },
    ],
  },
  benefits: [
    {
      icon: "location",
      title: "Ubicacion estrategica en Surco",
      text: "En una zona consolidada, atractiva y de alta demanda residencial.",
    },
    {
      icon: "growth",
      title: "Alta proyeccion de valorizacion",
      text: "Una propuesta inmobiliaria con potencial de crecimiento patrimonial.",
    },
    {
      icon: "connect",
      title: "Conectividad con zonas clave",
      text: "Acceso agil a vias principales, servicios y centros empresariales.",
    },
    {
      icon: "design",
      title: "Diseno arquitectonico moderno",
      text: "Concepto contemporaneo, funcional y orientado al bienestar diario.",
    },
    {
      icon: "invest",
      title: "Ideal para vivir o invertir",
      text: "Equilibrio entre calidad de vida y oportunidad de inversion.",
    },
    {
      icon: "neighborhood",
      title: "Entorno residencial atractivo",
      text: "Cercania a comercios, colegios, universidades y zonas exclusivas.",
    },
    {
      icon: "scale",
      title: "Proyecto de gran escala",
      text: "7 torres en un desarrollo pensado para un estilo de vida superior.",
    },
    {
      icon: "premium",
      title: "Enfoque premium y funcional",
      text: "Detalles de alto nivel para un mercado exigente y visionario.",
    },
  ],
  location: {
    title: "Una ubicacion con verdadero valor inmobiliario",
    text: "Ubicado en Av. Club Golf Los Incas 189, Golf Los Incas se encuentra en una de las zonas mas estrategicas de Santiago de Surco, con excelente conectividad y cercania a puntos clave de la ciudad.",
    nearby: [
      "Avenidas principales y vias de acceso rapido",
      "Centros empresariales y zonas corporativas",
      "Comercios, servicios y gastronomia",
      "Colegios y universidades de referencia",
      "Sectores residenciales exclusivos de Surco",
    ],
    mapEmbedUrl:
      "https://www.google.com/maps?q=Av.%20Club%20Golf%20Los%20Incas%20189%2C%20Santiago%20de%20Surco%2C%20Lima%2C%20Peru&output=embed",
    visualImage: "/media/ubicacion-proyecto.jpeg",
    ctaPrimary: "Quiero conocer la ubicacion",
    ctaSecondary: "Solicitar asesoria",
  },
  tour: {
    title: "Recorre Golf Los Incas y visualiza tu proxima inversion",
    text: "Explora vistas del proyecto y presenta la propuesta a tu ritmo con un recorrido visual enfocado en arquitectura, espacios y entorno.",
    // Si tienes un video final, reemplaza este URL por el embed real.
    videoEmbedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    ctas: [
      "Ver recorrido",
      "Solicita una visita virtual",
      "Agenda una presentacion del proyecto",
    ],
    slides: [
      { src: "/media/alameda-central-dia.jpeg", alt: "Vista de alameda central" },
      {
        src: "/media/alameda-central-dia-2.jpeg",
        alt: "Vista de alameda central secundaria",
      },
      {
        src: "/media/edificios-dia.jpeg",
        alt: "Vista general de edificios",
      },
      { src: "/media/hero-fachada-noche.jpeg", alt: "Fachada nocturna" },
      { src: "/media/planta-dia.jpeg", alt: "Vista de planta y entorno" },
    ],
  },
  gallery: {
    title: "Galeria del proyecto",
    text: "Imagenes referenciales para fachada, interiores, areas comunes, entorno y vistas. Todos los recursos son faciles de reemplazar.",
    images: [
      { src: "/media/hero-fachada-dia.jpeg", alt: "Fachada principal de dia" },
      {
        src: "/media/hero-fachada-noche.jpeg",
        alt: "Fachada principal de noche",
      },
      { src: "/media/alameda-central-dia-3.jpeg", alt: "Alameda central 3" },
      { src: "/media/alameda-central-dia-4.jpeg", alt: "Alameda central 4" },
      { src: "/media/alameda-central-noche.jpeg", alt: "Alameda nocturna" },
      {
        src: "/media/alameda-central-noche-2.jpeg",
        alt: "Alameda nocturna secundaria",
      },
      { src: "/media/edificios-noche.jpeg", alt: "Edificios de noche" },
      { src: "/media/vista-extra.jpeg", alt: "Vista destacada del proyecto" },
    ],
  },
  investment: {
    title: "Una propuesta pensada para decision de compra inteligente",
    text: "Golf Los Incas representa una oportunidad atractiva para quienes buscan una propiedad en una zona con alta demanda, proyeccion y valor residencial.",
    points: [
      "Ubicacion de alto interes en Santiago de Surco",
      "Potencial de valorizacion en zona consolidada",
      "Proyecto residencial premium de gran escala",
      "Atractivo para vivienda familiar y patrimonio",
      "Alternativa competitiva para inversion inmobiliaria",
    ],
    cta: "Solicitar analisis de inversion",
  },
  trust: {
    title: "Confianza comercial y acompanamiento experto",
    cards: [
      {
        title: "Atencion personalizada",
        text: "Te orientamos de forma cercana para una decision segura.",
      },
      {
        title: "Asesoria directa",
        text: "Informacion clara sobre el proyecto, etapas y beneficios.",
      },
      {
        title: "Vision premium",
        text: "Propuesta residencial alineada con un estilo de vida superior.",
      },
      {
        title: "Oportunidad de inversion",
        text: "Enfocada en proyeccion de valor y demanda sostenida.",
      },
      {
        title: "Acompanamiento comercial",
        text: "Seguimiento integral desde el primer contacto hasta el cierre.",
      },
    ],
  },
  navigation: [
    { id: "hero", label: "Inicio" },
    { id: "proyecto", label: "Proyecto" },
    { id: "beneficios", label: "Diferenciales" },
    { id: "ubicacion", label: "Ubicacion" },
    { id: "recorrido", label: "Recorrido" },
    { id: "galeria", label: "Galeria" },
    { id: "inversion", label: "Inversion" },
    { id: "contacto", label: "Contacto" },
  ],
  social: [
    { label: "Instagram", href: "#" },
    { label: "Facebook", href: "#" },
    { label: "LinkedIn", href: "#" },
  ],
};
