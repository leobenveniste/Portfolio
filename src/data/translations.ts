export type Lang = 'es' | 'en';

export interface ExperienceItem {
  company: string;
  role: string;
  description: string;
  tag: string;
  isCurrent?: boolean;
  logoUrl?: string;
}

export interface ServiceLayer {
  code: string;
  icon: 'strategy' | 'design' | 'engineering';
  title: string;
  description: string;
  bullets: string[];
}

export interface StackCategory {
  title: string;
  items: string[];
}

export interface TranslationSchema {
  nav: {
    cv: string;
    portfolio: string;
    about: string;
    projects: string;
    services: string;
    experience: string;
    contact: string;
    brandManual: string;
    board: string;
    cta: string;
    cmdHint: string;
    openMenu: string;
    closeMenu: string;
    themeToLight: string;
    themeToDark: string;
  };
  hero: {
    badge: string;
    title: string;
    descriptionPrefix: string;
    descriptionHighlight: string;
    descriptionSuffix: string;
    ctaPrimary: string;
    ctaSecondary: string;
    visorHeader: string;
    visorVersion: string;
    sealSubtitle: string;
    sealAriaLabel: string;
    sealInteractiveHint: string;
    metrics: {
      expValue: string;
      expLabel: string;
      focusValue: string;
      focusLabel: string;
      locValue: string;
      locLabel: string;
    };
  };
  about: {
    eyebrow: string;
    title: string;
    description: string;
    pillar1Label: string;
    pillar1Title: string;
    pillar1Body: string;
    pillar2Label: string;
    pillar2Title: string;
    pillar2Body: string;
  };
  projects: {
    eyebrow: string;
    title: string;
    filters: {
      all: string;
      producto: string;
      mobile: string;
      sistemas: string;
    };
    viewCaseStudy: string;
    nextCaseEyebrow: string;
    nextCaseTitle: string;
    nextCaseBody: string;
    nextCaseCta: string;
    modal: {
      closeAria: string;
      tabOverview: string;
      tabArchitecture: string;
      tabImpact: string;
      problemLabel: string;
      solutionLabel: string;
      architectureLabel: string;
      impactLabel: string;
      metricsLabel: string;
      stackLabel: string;
      prevProject: string;
      nextProject: string;
      consultSimilar: string;
    };
  };
  services: {
    eyebrow: string;
    title: string;
    flowTag: string;
    layers: ServiceLayer[];
  };
  experience: {
    eyebrow: string;
    title: string;
    items: ExperienceItem[];
    stackEyebrow: string;
    stackTitle: string;
    stackCategories: StackCategory[];
  };
  contact: {
    eyebrow: string;
    title: string;
    refTag: string;
    infoTitle: string;
    infoSubtitle: string;
    availabilityLabel: string;
    availabilityValue: string;
    locationLabel: string;
    locationValue: string;
    emailLabel: string;
    copyEmail: string;
    copiedEmail: string;
    socialLabel: string;
    formEyebrow: string;
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailFieldLabel: string;
    emailPlaceholder: string;
    topicLabel: string;
    topics: string[];
    messageLabel: string;
    messagePlaceholder: string;
    submitButton: string;
    sendingButton: string;
    fallbackMailto: string;
    errorRequired: string;
    errorInvalidEmail: string;
    successEndpoint: string;
    successMailto: string;
  };
  commandPalette: {
    placeholder: string;
    noResults: string;
    groupNav: string;
    groupProjects: string;
    groupActions: string;
    actionTheme: string;
    actionLang: string;
    actionCopyEmail: string;
    actionBrandManual: string;
    copiedToast: string;
    escHint: string;
  };
  brandManual: {
    eyebrow: string;
    title: string;
    subtitle: string;
    downloadPdf: string;
    downloadMd: string;
    copyMd: string;
    copiedMd: string;
    copiedHex: string;
    sections: {
      colors: string;
      colorsCore: string;
      colorsDark: string;
      colorsLight: string;
      typography: string;
      geometry: string;
      bordersSpacing: string;
      radiiTitle: string;
      spacingTitle: string;
      components: string;
    };
    geometryItems: {
      hexSeal: string;
      dotMatrix: string;
      techVisor: string;
      clipHex: string;
    };
    componentLabels: {
      buttons: string;
      primaryBtn: string;
      secondaryBtn: string;
      ghostBtn: string;
      badges: string;
      cards: string;
      visorCardTitle: string;
      visorCardBody: string;
      standardCardTitle: string;
      standardCardBody: string;
      inputs: string;
      inputLabel: string;
      inputPlaceholder: string;
    };
  };
  footer: {
    rights: string;
    backToTop: string;
  };
}

export const translations: Record<Lang, TranslationSchema> = {
  es: {
    nav: {
      cv: 'CV',
      portfolio: 'Portfolio',
      about: 'Sobre mí',
      projects: 'Proyectos',
      services: 'Servicios',
      experience: 'Experiencia',
      contact: 'Contacto',
      brandManual: 'Marca',
      board: 'Proyectos',
      cta: 'Hablemos',
      cmdHint: 'Buscar',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
      themeToLight: 'Cambiar a modo claro',
      themeToDark: 'Cambiar a modo oscuro',
    },
    hero: {
      badge: 'PRODUCT OWNER · SENIOR FRONTEND · UI/UX DESIGNER',
      title: 'Diseño productos digitales, sistemas UI e interfaces potenciadas por IA',
      descriptionPrefix:
        'Más de 10 años uniendo estrategia de producto, diseño de interfaces de alto impacto e ingeniería frontend en ',
      descriptionHighlight: 'React, TypeScript y Tailwind CSS',
      descriptionSuffix:
        '. Basado en Buenos Aires, trabajando de extremo a extremo desde el discovery hasta producción.',
      ctaPrimary: 'Explorar Proyectos',
      ctaSecondary: 'Contactar',
      visorHeader: 'IDENTIDAD · SELLO LB',
      visorVersion: 'LB.',
      sealSubtitle: 'LEO BENVENISTE',
      sealAriaLabel: 'Alternar pulso geométrico del sello LB',
      sealInteractiveHint: 'Click para pulso geométrico',
      metrics: {
        expValue: '+10 AÑOS',
        expLabel: 'EXPERIENCIA',
        focusValue: 'AI · UI/UX',
        focusLabel: 'PRODUCTO',
        locValue: 'BS AS',
        locLabel: 'REMOTE · AR',
      },
    },
    about: {
      eyebrow: '01 · PERFIL HÍBRIDO',
      title: 'Donde la visión de negocio se encuentra con el código limpio.',
      description:
        'A lo largo de mi carrera trabajé en la intersección entre producto, diseño y desarrollo. No existe brecha de "handoff" cuando quien define la arquitectura del producto y diseña los flujos también escribe componentes productivos y escala sistemas de diseño.',
      pillar1Label: 'ENFOQUE PRODUCTO',
      pillar1Title: 'Impacto medible en negocio',
      pillar1Body:
        'Priorización por valor real: desde reducir onboardings empresariales de 12 meses a 2 meses hasta lanzar plataformas de ticketing desde cero.',
      pillar2Label: 'EJECUCIÓN TÉCNICA',
      pillar2Title: 'Sistemas escalables & IA',
      pillar2Body:
        'Design systems documentados, aplicaciones móviles offline-first y flujos empresariales automatizados con inteligencia artificial.',
    },
    projects: {
      eyebrow: '02 · CASE STUDIES SELECCIONADOS',
      title: 'Productos, plataformas y ecosistemas',
      filters: {
        all: 'Todos (05)',
        producto: 'Producto & SaaS',
        mobile: 'Apps Móviles',
        sistemas: 'Sistemas & Ecosistemas',
      },
      viewCaseStudy: 'Ver ficha técnica',
      nextCaseEyebrow: 'PRÓXIMO CASO',
      nextCaseTitle: '¿Construimos tu próximo producto digital o copiloto IA?',
      nextCaseBody:
        'Disponible para consultoría de producto, diseño de interfaces y desarrollo frontend senior por proyecto o retainer.',
      nextCaseCta: 'Iniciar conversación',
      modal: {
        closeAria: 'Cerrar ficha técnica',
        tabOverview: '01 · Desafío',
        tabArchitecture: '02 · Arquitectura',
        tabImpact: '03 · Impacto',
        problemLabel: 'DESAFÍO & PROBLEMA',
        solutionLabel: 'SOLUCIÓN IMPLEMENTADA',
        architectureLabel: 'ARQUITECTURA & DECISIONES TÉCNICAS',
        impactLabel: 'IMPACTO & RESULTADOS',
        metricsLabel: 'MÉTRICAS CLAVE',
        stackLabel: 'STACK TECNOLÓGICO',
        prevProject: 'Anterior',
        nextProject: 'Siguiente',
        consultSimilar: 'Consultar proyecto similar',
      },
    },
    services: {
      eyebrow: '03 · METODOLOGÍA EN 3 CAPAS',
      title: 'Sin fricción entre estrategia, diseño y código',
      flowTag: 'Discovery → UI System → Producción',
      layers: [
        {
          code: 'CAPA 01',
          icon: 'strategy',
          title: 'Estrategia de Producto & IA',
          description:
            'Definición de roadmap, discovery técnico, arquitectura de flujos conversacionales, evaluación de casos de uso con LLMs y prototipado rápido validado con usuarios.',
          bullets: [
            'Product Discovery & MVP Scoping',
            'Flujos de Agentes & Copilotos IA',
            'Automatización Operativa B2B',
          ],
        },
        {
          code: 'CAPA 02',
          icon: 'design',
          title: 'UI/UX & Design Systems',
          description:
            'Sistemas de diseño escalables basados en tokens, arquitectura de información clara, interfaces minimalistas de alto contraste y prototipos interactivos listos para ingeniería.',
          bullets: [
            'Tokens, Tipografía & Paletas',
            'Librerías de Componentes UI',
            'Auditoría UX & Rediseño de Flujos',
          ],
        },
        {
          code: 'CAPA 03',
          icon: 'engineering',
          title: 'Frontend Engineering',
          description:
            'Desarrollo productivo en React, TypeScript y Tailwind CSS con foco en rendimiento, testing automatizado, accesibilidad y micro-interacciones precisas.',
          bullets: [
            'Web Apps en React / TypeScript',
            'Apps Móviles potenciadas con IA',
            'Testing E2E & Integración API',
          ],
        },
      ],
    },
    experience: {
      eyebrow: '04 · TRAYECTORIA',
      title: 'Experiencia profesional',
      items: [
        {
          company: 'Zonecta',
          role: 'Account Manager',
          description:
            'Gestión de cuentas clave, liderazgo de proyectos, relaciones con clientes y ventas de ecosistemas empresariales Zoho e iniciativas con IA.',
          tag: 'ACTUALIDAD',
          isCurrent: true,
          logoUrl: `${import.meta.env.BASE_URL}logos/zonecta.png`,
        },
        {
          company: 'Naito (naito.com.ar)',
          role: 'Co-Founder & Lead Product Developer',
          description:
            'Único desarrollador de toda la plataforma (frontend y backend) y responsable integral del desarrollo del producto, diseño UI/UX y arquitectura.',
          tag: 'ACTUALIDAD',
          isCurrent: true,
          logoUrl: `${import.meta.env.BASE_URL}logos/naito.png`,
        },
        {
          company: 'Omniverse Labs',
          role: 'Founder & Mobile Product Engineer',
          description:
            'Creación y publicación de suite de 5 apps móviles offline-first asistidas por IA, orientadas a privacidad.',
          tag: 'MOBILE',
        },
        {
          company: 'Guardline',
          role: 'Senior Frontend Contractor',
          description:
            'Reingeniería del onboarding técnico de clientes, reduciendo tiempos de integración de 12 meses a 2 meses.',
          tag: 'FRONTEND',
          logoUrl: `${import.meta.env.BASE_URL}logos/guardline.png`,
        },
        {
          company: 'Omnia Salud',
          role: 'Frontend & UI Systems Engineer',
          description:
            'Desarrollo de la plataforma, diseño de interfaz, arquitectura UI y optimización de usabilidad para el ecosistema clínico.',
          tag: 'HEALTHTECH',
          logoUrl: `${import.meta.env.BASE_URL}logos/omnia.webp`,
        },
        {
          company: 'Light-it',
          role: 'Frontend & UI Engineer',
          description:
            'Desarrollo de productos digitales, diseño de interfaces y construcción de flujos web enfocados en experiencia de usuario.',
          tag: 'PRODUCTO',
          logoUrl: `${import.meta.env.BASE_URL}logos/light-it.png`,
        },
      ],
      stackEyebrow: '05 · MATRIZ TÉCNICA',
      stackTitle: 'Stack por disciplina',
      stackCategories: [
        {
          title: 'FRONTEND & UI',
          items: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'HTML / CSS', 'Testing & CI'],
        },
        {
          title: 'PRODUCTO & DISEÑO UI/UX',
          items: ['Figma', 'Design Systems', 'Design Tokens', 'Product Discovery', 'Prototipado'],
        },
        {
          title: 'IA & ECOSISTEMAS EMPRESARIALES',
          items: ['LLM Workflows', 'Prompt Engineering', 'Zoho CRM / Books', 'Zoho Inventory / Desk', 'API Integrations'],
        },
      ],
    },
    contact: {
      eyebrow: '06 · CONTACTO DIRECTO',
      title: 'Hablemos sobre tu producto',
      refTag: 'DISPONIBLE // 2026',
      infoTitle: 'CANAL DIRECTO',
      infoSubtitle:
        'Escribime directamente por el formulario o copiá mi correo. Respondo en menos de 24h hábiles.',
      availabilityLabel: 'DISPONIBILIDAD',
      availabilityValue: 'Consultoría & Proyectos Senior',
      locationLabel: 'BASE OPERATIVA',
      locationValue: 'Buenos Aires, AR · Remoto Global',
      emailLabel: 'EMAIL DIRECTO',
      copyEmail: 'Copiar email',
      copiedEmail: '¡Copiado!',
      socialLabel: 'REDES & PLATAFORMAS',
      formEyebrow: 'MENSAJE DIRECTO',
      formTitle: 'Enviame tu consulta',
      formSubtitle:
        'Contame brevemente qué estás construyendo, tu rol o equipo, y en qué etapa se encuentra el producto.',
      nameLabel: 'Nombre / Empresa *',
      namePlaceholder: 'Ej. Martín · Fintech AR',
      emailFieldLabel: 'Email *',
      emailPlaceholder: 'nombre@empresa.com',
      topicLabel: 'Área de interés',
      topics: [
        'Producto & Estrategia IA',
        'Design System & UI/UX',
        'Desarrollo Frontend / Mobile',
        'Consultoría / Retainer',
      ],
      messageLabel: 'Contexto y objetivos *',
      messagePlaceholder: 'Contame brevemente qué estás construyendo, objetivos y tiempos ideales...',
      submitButton: 'Enviar mensaje',
      sendingButton: 'Enviando...',
      fallbackMailto: 'Abrir en cliente de correo',
      errorRequired: 'ERROR // Por favor completá nombre, email y mensaje.',
      errorInvalidEmail: 'ERROR // Ingresá un formato de email válido.',
      successEndpoint: 'OK // Mensaje enviado correctamente a Leonardo Benveniste. Respuesta en <24h hábiles.',
      successMailto:
        'OK // Se preparó tu cliente de correo con el mensaje para leo.benveniste@gmail.com.',
    },
    commandPalette: {
      placeholder: 'Buscar secciones, proyectos o acciones (tema, idioma)...',
      noResults: 'Sin resultados para tu búsqueda.',
      groupNav: 'Navegación',
      groupProjects: 'Proyectos',
      groupActions: 'Acciones rápidas',
      actionTheme: 'Alternar tema Claro / Oscuro',
      actionLang: 'Cambiar idioma (ES / EN)',
      actionCopyEmail: 'Copiar email (leo.benveniste@gmail.com)',
      actionBrandManual: 'Abrir Manual de Marca (PDF / MD)',
      copiedToast: 'Email copiado al portapapeles',
      escHint: 'ESC para cerrar',
    },
    brandManual: {
      eyebrow: 'SISTEMA DE MARCA',
      title: 'Manual de Marca LB.',
      subtitle:
        'Guía viva de identidad visual, tokens de color, tipografía, geometría y componentes UI. Descargable en PDF para referencia visual o en Markdown (.md) listo para pasarle a cualquier IA.',
      downloadPdf: 'Guardar / Imprimir PDF',
      downloadMd: 'Descargar .MD (IA)',
      copyMd: 'Copiar .MD',
      copiedMd: '¡MD copiado!',
      copiedHex: '¡Copiado!',
      sections: {
        colors: '01 · PALETA DE COLORES & TOKENS',
        colorsCore: 'Acentos Principales',
        colorsDark: 'Superficies Modo Oscuro (#181B22)',
        colorsLight: 'Superficies Modo Claro (#F9F9FF)',
        typography: '02 · SISTEMA TIPOGRÁFICO',
        geometry: '03 · FORMAS GEOMÉTRICAS & PATRONES',
        bordersSpacing: '04 · BORDES, RADIOS & ESPACIADO',
        radiiTitle: 'Border Radius',
        spacingTitle: 'Espaciado (Gutters & Layout)',
        components: '05 · ELEMENTOS UI & COMPONENTES',
      },
      geometryItems: {
        hexSeal: 'Sello Hexagonal LB.',
        dotMatrix: 'Matriz Ortogonal (24×24px)',
        techVisor: 'Visor Técnico (Corner Brackets)',
        clipHex: 'Máscara Hexagonal (clip-hex)',
      },
      componentLabels: {
        buttons: 'Botones',
        primaryBtn: 'Acción Primaria',
        secondaryBtn: 'Secundario',
        ghostBtn: 'Ghost / Mono',
        badges: 'Badges & Eyebrows',
        cards: 'Tarjetas & Cuadros',
        visorCardTitle: 'Tarjeta Visor Técnico',
        visorCardBody: 'Contenedor con esquinas #1CE783 para casos destacados y bloques clave.',
        standardCardTitle: 'Tarjeta Estructural',
        standardCardBody: 'Borde outline-variant de 1px con transición rápida (100ms) en hover.',
        inputs: 'Campos de Formulario',
        inputLabel: 'Campo Técnico *',
        inputPlaceholder: 'Escribe aquí...',
      },
    },
    footer: {
      rights: 'Buenos Aires, Argentina · © 2026 Leonardo Benveniste',
      backToTop: 'Arriba ↑',
    },
  },
  en: {
    nav: {
      cv: 'CV',
      portfolio: 'Portfolio',
      about: 'About',
      projects: 'Projects',
      services: 'Services',
      experience: 'Experience',
      contact: 'Contact',
      brandManual: 'Brand Kit',
      board: 'Projects',
      cta: "Let's Talk",
      cmdHint: 'Search',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      themeToLight: 'Switch to light mode',
      themeToDark: 'Switch to dark mode',
    },
    hero: {
      badge: 'PRODUCT OWNER · SENIOR FRONTEND · UI/UX DESIGNER',
      title: 'I design digital products, UI systems & AI-powered interfaces',
      descriptionPrefix:
        'Over 10 years bridging product strategy, high-impact UI design, and frontend engineering in ',
      descriptionHighlight: 'React, TypeScript & Tailwind CSS',
      descriptionSuffix:
        '. Based in Buenos Aires, working end-to-end from product discovery to production.',
      ctaPrimary: 'Explore Projects',
      ctaSecondary: 'Get in Touch',
      visorHeader: 'IDENTITY · LB SEAL',
      visorVersion: 'LB.',
      sealSubtitle: 'LEO BENVENISTE',
      sealAriaLabel: 'Toggle LB seal geometric pulse',
      sealInteractiveHint: 'Click for geometric pulse',
      metrics: {
        expValue: '+10 YRS',
        expLabel: 'EXPERIENCE',
        focusValue: 'AI · UI/UX',
        focusLabel: 'PRODUCT',
        locValue: 'BS AS',
        locLabel: 'REMOTE · AR',
      },
    },
    about: {
      eyebrow: '01 · HYBRID PROFILE',
      title: 'Where business vision meets clean, production code.',
      description:
        'Throughout my career I have worked at the intersection of product, design, and engineering. There is no handoff gap when the person defining product architecture and designing flows also ships production components and scales design systems.',
      pillar1Label: 'PRODUCT FOCUS',
      pillar1Title: 'Measurable business impact',
      pillar1Body:
        'Prioritizing real value: from cutting enterprise onboarding from 12 months down to 2 months to launching ticketing platforms from scratch.',
      pillar2Label: 'TECHNICAL EXECUTION',
      pillar2Title: 'Scalable systems & AI',
      pillar2Body:
        'Documented design systems, offline-first mobile applications, and automated enterprise workflows powered by AI.',
    },
    projects: {
      eyebrow: '02 · SELECTED CASE STUDIES',
      title: 'Products, platforms & ecosystems',
      filters: {
        all: 'All (05)',
        producto: 'Product & SaaS',
        mobile: 'Mobile Apps',
        sistemas: 'Systems & Ecosystems',
      },
      viewCaseStudy: 'View technical brief',
      nextCaseEyebrow: 'NEXT CASE',
      nextCaseTitle: 'Building your next digital product or AI copilot?',
      nextCaseBody:
        'Available for product consulting, interface design, and senior frontend engineering on a project or retainer basis.',
      nextCaseCta: 'Start a conversation',
      modal: {
        closeAria: 'Close technical brief',
        tabOverview: '01 · Challenge',
        tabArchitecture: '02 · Architecture',
        tabImpact: '03 · Impact',
        problemLabel: 'CHALLENGE & PROBLEM',
        solutionLabel: 'IMPLEMENTED SOLUTION',
        architectureLabel: 'ARCHITECTURE & TECHNICAL DECISIONS',
        impactLabel: 'IMPACT & OUTCOMES',
        metricsLabel: 'KEY METRICS',
        stackLabel: 'TECH STACK',
        prevProject: 'Previous',
        nextProject: 'Next',
        consultSimilar: 'Discuss a similar project',
      },
    },
    services: {
      eyebrow: '03 · 3-LAYER METHODOLOGY',
      title: 'Zero friction between strategy, design & code',
      flowTag: 'Discovery → UI System → Production',
      layers: [
        {
          code: 'LAYER 01',
          icon: 'strategy',
          title: 'Product & AI Strategy',
          description:
            'Roadmap definition, technical discovery, conversational flow architecture, LLM use-case evaluation, and rapid user-validated prototyping.',
          bullets: [
            'Product Discovery & MVP Scoping',
            'AI Agent & Copilot Flows',
            'B2B Operational Automation',
          ],
        },
        {
          code: 'LAYER 02',
          icon: 'design',
          title: 'UI/UX & Design Systems',
          description:
            'Token-based scalable design systems, clear information architecture, high-contrast minimalist interfaces, and engineering-ready interactive prototypes.',
          bullets: [
            'Tokens, Typography & Palettes',
            'UI Component Libraries',
            'UX Audits & Flow Redesign',
          ],
        },
        {
          code: 'LAYER 03',
          icon: 'engineering',
          title: 'Frontend Engineering',
          description:
            'Production engineering in React, TypeScript, and Tailwind CSS focused on performance, automated testing, accessibility, and crisp micro-interactions.',
          bullets: [
            'React / TypeScript Web Apps',
            'AI-Powered Mobile Apps',
            'E2E Testing & API Integration',
          ],
        },
      ],
    },
    experience: {
      eyebrow: '04 · TRACK RECORD',
      title: 'Professional experience',
      items: [
        {
          company: 'Zonecta',
          role: 'Account Manager',
          description:
            'Key account management, project leadership, client relationships, and sales for enterprise Zoho ecosystems and AI initiatives.',
          tag: 'PRESENT',
          isCurrent: true,
          logoUrl: `${import.meta.env.BASE_URL}logos/zonecta.png`,
        },
        {
          company: 'Naito (naito.com.ar)',
          role: 'Co-Founder & Lead Product Developer',
          description:
            'Sole developer of the entire platform (frontend and backend) and owner of all product development, UI/UX design, and architecture.',
          tag: 'PRESENT',
          isCurrent: true,
          logoUrl: `${import.meta.env.BASE_URL}logos/naito.png`,
        },
        {
          company: 'Omniverse Labs',
          role: 'Founder & Mobile Product Engineer',
          description:
            'Creation and release of a 5-app AI-built offline-first mobile suite focused on privacy.',
          tag: 'MOBILE',
        },
        {
          company: 'Guardline',
          role: 'Senior Frontend Contractor',
          description:
            'Re-engineered technical client onboarding, reducing integration time from 12 months down to 2 months.',
          tag: 'FRONTEND',
          logoUrl: `${import.meta.env.BASE_URL}logos/guardline.png`,
        },
        {
          company: 'Omnia Salud',
          role: 'Frontend & UI Systems Engineer',
          description:
            'Platform development, interface design, UI architecture, and usability optimization for the clinical ecosystem.',
          tag: 'HEALTHTECH',
          logoUrl: `${import.meta.env.BASE_URL}logos/omnia.webp`,
        },
        {
          company: 'Light-it',
          role: 'Frontend & UI Engineer',
          description:
            'Digital product engineering, interface design, and user-centered web workflows.',
          tag: 'PRODUCT',
          logoUrl: `${import.meta.env.BASE_URL}logos/light-it.png`,
        },
      ],
      stackEyebrow: '05 · TECHNICAL MATRIX',
      stackTitle: 'Stack by discipline',
      stackCategories: [
        {
          title: 'FRONTEND & UI',
          items: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'HTML / CSS', 'Testing & CI'],
        },
        {
          title: 'PRODUCT & UI/UX DESIGN',
          items: ['Figma', 'Design Systems', 'Design Tokens', 'Product Discovery', 'Prototyping'],
        },
        {
          title: 'AI & ENTERPRISE ECOSYSTEMS',
          items: ['LLM Workflows', 'Prompt Engineering', 'Zoho CRM / Books', 'Zoho Inventory / Desk', 'API Integrations'],
        },
      ],
    },
    contact: {
      eyebrow: '06 · DIRECT CONTACT',
      title: "Let's talk about your product",
      refTag: 'AVAILABLE // 2026',
      infoTitle: 'DIRECT CHANNEL',
      infoSubtitle:
        'Reach out directly using the form or copy my email. I reply within 24 business hours.',
      availabilityLabel: 'AVAILABILITY',
      availabilityValue: 'Senior Consulting & Product Builds',
      locationLabel: 'OPERATING BASE',
      locationValue: 'Buenos Aires, AR · Global Remote',
      emailLabel: 'DIRECT EMAIL',
      copyEmail: 'Copy email',
      copiedEmail: 'Copied!',
      socialLabel: 'NETWORKS & PLATFORMS',
      formEyebrow: 'DIRECT MESSAGE',
      formTitle: 'Send me a note',
      formSubtitle:
        'Briefly share what you are building, your team context, and your ideal timeline.',
      nameLabel: 'Name / Company *',
      namePlaceholder: 'e.g. Alex · Fintech US',
      emailFieldLabel: 'Email *',
      emailPlaceholder: 'name@company.com',
      topicLabel: 'Area of interest',
      topics: [
        'Product & AI Strategy',
        'Design System & UI/UX',
        'Frontend / Mobile Engineering',
        'Consulting / Retainer',
      ],
      messageLabel: 'Context & goals *',
      messagePlaceholder: 'Tell me briefly what you are building, main goals, and timeline...',
      submitButton: 'Send message',
      sendingButton: 'Sending...',
      fallbackMailto: 'Open in email client',
      errorRequired: 'ERROR // Please fill in name, email, and message.',
      errorInvalidEmail: 'ERROR // Please enter a valid email address.',
      successEndpoint: 'OK // Message sent to Leonardo Benveniste. Expect a reply within <24h.',
      successMailto:
        'OK // Prepared your email client with a draft to leo.benveniste@gmail.com.',
    },
    commandPalette: {
      placeholder: 'Search sections, projects, or actions (theme, language)...',
      noResults: 'No matching results found.',
      groupNav: 'Navigation',
      groupProjects: 'Projects',
      groupActions: 'Quick Actions',
      actionTheme: 'Toggle Light / Dark theme',
      actionLang: 'Switch language (ES / EN)',
      actionCopyEmail: 'Copy email (leo.benveniste@gmail.com)',
      actionBrandManual: 'Open Brand Manual (PDF / MD)',
      copiedToast: 'Email copied to clipboard',
      escHint: 'ESC to close',
    },
    brandManual: {
      eyebrow: 'BRAND SYSTEM',
      title: 'LB. Brand Manual',
      subtitle:
        'Living visual identity guide: color tokens, typography, geometry, borders, and UI components. Exportable as PDF for visual reference or Markdown (.md) ready to feed into any AI.',
      downloadPdf: 'Save / Print PDF',
      downloadMd: 'Download .MD (AI)',
      copyMd: 'Copy .MD',
      copiedMd: 'MD copied!',
      copiedHex: 'Copied!',
      sections: {
        colors: '01 · COLOR PALETTE & TOKENS',
        colorsCore: 'Brand Accents',
        colorsDark: 'Dark Mode Surfaces (#181B22)',
        colorsLight: 'Light Mode Surfaces (#F9F9FF)',
        typography: '02 · TYPOGRAPHY SYSTEM',
        geometry: '03 · GEOMETRIC SHAPES & PATTERNS',
        bordersSpacing: '04 · BORDERS, RADII & SPACING',
        radiiTitle: 'Border Radius',
        spacingTitle: 'Spacing (Gutters & Layout)',
        components: '05 · UI ELEMENTS & COMPONENTS',
      },
      geometryItems: {
        hexSeal: 'LB. Hexagonal Seal',
        dotMatrix: 'Orthogonal Dot Matrix (24×24px)',
        techVisor: 'Tech Visor (Corner Brackets)',
        clipHex: 'Hexagonal Mask (clip-hex)',
      },
      componentLabels: {
        buttons: 'Buttons',
        primaryBtn: 'Primary Action',
        secondaryBtn: 'Secondary',
        ghostBtn: 'Ghost / Mono',
        badges: 'Badges & Eyebrows',
        cards: 'Cards & Boxes',
        visorCardTitle: 'Tech Visor Card',
        visorCardBody: 'Container with #1CE783 corner brackets for featured cases and key blocks.',
        standardCardTitle: 'Structural Card',
        standardCardBody: '1px outline-variant border with fast (100ms) hover state transition.',
        inputs: 'Form Inputs',
        inputLabel: 'Technical Field *',
        inputPlaceholder: 'Type here...',
      },
    },
    footer: {
      rights: 'Buenos Aires, Argentina · © 2026 Leonardo Benveniste',
      backToTop: 'Top ↑',
    },
  },
};
