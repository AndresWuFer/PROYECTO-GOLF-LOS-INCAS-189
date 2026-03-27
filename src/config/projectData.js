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
  masterPlan: {
    title: "Conoce la distribucion integral de Golf Los Incas",
    text: "La planta general del proyecto permite apreciar la disposicion de sus 7 torres y la planificacion de un conjunto residencial concebido para ofrecer amplitud, conectividad interna y una experiencia urbana moderna en un entorno premium.",
    image: "/media/planta-dia.jpeg",
    imageAlt: "Planta general de Golf Los Incas con distribucion de torres",
    highlights: [
      "Diseno urbano integral para una experiencia residencial equilibrada",
      "Distribucion clara de 7 torres con circulaciones conectadas",
      "Planificacion orientada a amplitud, funcionalidad y valor",
    ],
    cta: "Solicitar brochure del master plan",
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
  amenities: {
    title: "Areas sociales pensadas para una experiencia residencial superior",
    text: "Golf Los Incas incorpora espacios comunes disenados para complementar un estilo de vida moderno, funcional y exclusivo. Cada ambiente ha sido concebido con acabados seleccionados y una propuesta arquitectonica orientada al bienestar, la convivencia y la valorizacion del proyecto.",
    // ============================================================
    // AREAS SOCIALES EDITABLES
    // Puedes reemplazar nombres, descripciones, acabados y estilo visual.
    // ============================================================
    items: [
      {
        code: "A01",
        name: "Zona de piscina techada",
        description:
          "Espacio de relajacion y bienestar para disfrutar durante todo el ano en un ambiente controlado y elegante.",
        finish: "Porcelanato antideslizante 0.60 x 1.20 m",
        visualTone: "water",
      },
      {
        code: "A02",
        name: "Gimnasio",
        description:
          "Area fitness equipada para entrenamiento diario con enfoque en comodidad, seguridad y rendimiento.",
        finish: "Caucho sintetico de 6 mm",
        visualTone: "fitness",
      },
      {
        code: "A03",
        name: "Coworking",
        description:
          "Ambiente funcional y contemporaneo para trabajo remoto, reuniones y productividad en casa.",
        finish: "Madera estructurada",
        visualTone: "work",
      },
      {
        code: "A04",
        name: "Ingreso principal",
        description:
          "Acceso de alto impacto visual, disenado para transmitir jerarquia, orden y hospitalidad.",
        finish: "Porcelanato antideslizante 0.20 x 1.20 m, texturado tipo piedra",
        visualTone: "entry",
      },
      {
        code: "A05",
        name: "Alameda central",
        description:
          "Eje paisajistico y social del conjunto, pensado para encuentro, recorrido y vida comunitaria.",
        finish: "Porcelanato antideslizante 0.20 x 1.20 m, texturado tipo piedra",
        visualTone: "garden",
      },
      {
        code: "A06",
        name: "Circulaciones exteriores",
        description:
          "Conectividad peatonal fluida entre zonas comunes y torres, con experiencia de recorrido premium.",
        finish: "Porcelanato antideslizante 0.20 x 1.20 m, texturado tipo piedra",
        visualTone: "path",
      },
      {
        code: "A07",
        name: "Terrazas de uso comun",
        description:
          "Areas abiertas para descanso y socializacion, con enfoque en confort y valor de uso diario.",
        finish: "Porcelanato antideslizante 0.20 x 1.20 m, texturado tipo piedra",
        visualTone: "terrace",
      },
      {
        code: "A08",
        name: "Plaza aerea",
        description:
          "Espacio panoramico de convivencia que eleva la experiencia residencial del proyecto.",
        finish: "Porcelanato antideslizante 0.20 x 1.20 m, texturado tipo piedra",
        visualTone: "sky",
      },
    ],
  },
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
  unitTypes: {
    title: "15 tipologias disenadas para diferentes estilos de vida",
    text: "Golf Los Incas ofrece una propuesta residencial diversa, con distintas tipologias de departamentos pensadas para adaptarse a diferentes necesidades, estilos de vida y objetivos de inversion.",
    // ============================================================
    // TIPOLOGIAS EDITABLES
    // Reemplaza codigo, area, dormitorios y descripcion segun plano final.
    // ============================================================
    items: [
      {
        code: "T1-A",
        area: "62 m2",
        bedrooms: 1,
        description: "Distribucion compacta con area social integrada.",
      },
      {
        code: "T1-B",
        area: "68 m2",
        bedrooms: 1,
        description: "Tipologia funcional con iluminacion natural optimizada.",
      },
      {
        code: "T2-A",
        area: "74 m2",
        bedrooms: 2,
        description: "Configuracion eficiente para parejas o inversion patrimonial.",
      },
      {
        code: "T2-B",
        area: "79 m2",
        bedrooms: 2,
        description: "Planta equilibrada entre zona privada y social.",
      },
      {
        code: "T2-C",
        area: "83 m2",
        bedrooms: 2,
        description: "Diseno moderno con cocina integrada y mejor circulacion.",
      },
      {
        code: "T2-D",
        area: "88 m2",
        bedrooms: 2,
        description: "Mayor amplitud para una experiencia residencial flexible.",
      },
      {
        code: "T3-A",
        area: "94 m2",
        bedrooms: 3,
        description: "Ideal para familias que priorizan comodidad y funcionalidad.",
      },
      {
        code: "T3-B",
        area: "98 m2",
        bedrooms: 3,
        description: "Propuesta familiar con excelente aprovechamiento espacial.",
      },
      {
        code: "T3-C",
        area: "103 m2",
        bedrooms: 3,
        description: "Planta de alto confort con areas bien definidas.",
      },
      {
        code: "T3-D",
        area: "108 m2",
        bedrooms: 3,
        description: "Tipologia versatil para estilo de vida contemporaneo.",
      },
      {
        code: "T3-E",
        area: "112 m2",
        bedrooms: 3,
        description: "Espacios sociales mas generosos para uso diario y reuniones.",
      },
      {
        code: "T4-A",
        area: "118 m2",
        bedrooms: 4,
        description: "Formato premium para familias que buscan amplitud.",
      },
      {
        code: "T4-B",
        area: "124 m2",
        bedrooms: 4,
        description: "Diseno de alta prestacion con distribucion jerarquizada.",
      },
      {
        code: "T4-C",
        area: "131 m2",
        bedrooms: 4,
        description: "Unidad de mayor metraje para confort residencial superior.",
      },
      {
        code: "T4-D",
        area: "138 m2",
        bedrooms: 4,
        description: "Tipologia de alto valor para vida familiar e inversion.",
      },
    ],
    ctaLabel: "Solicitar informacion de esta tipologia",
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
    { id: "master-plan", label: "Planta" },
    { id: "beneficios", label: "Diferenciales" },
    { id: "areas-sociales", label: "Areas" },
    { id: "ubicacion", label: "Ubicacion" },
    { id: "recorrido", label: "Recorrido" },
    { id: "galeria", label: "Galeria" },
    { id: "tipologias", label: "Tipologias" },
    { id: "inversion", label: "Inversion" },
    { id: "contacto", label: "Contacto" },
  ],
  social: [
    { label: "Instagram", href: "#" },
    { label: "Facebook", href: "#" },
    { label: "LinkedIn", href: "#" },
  ],
};
