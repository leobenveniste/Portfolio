import type { Lang } from './translations';

export type ProjectCategory = 'producto' | 'mobile' | 'sistemas';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  category: ProjectCategory;
  categoryLabel: Record<Lang, string>;
  metaTag: Record<Lang, string>;
  highlightMetric?: boolean;
  title: Record<Lang, string>;
  modalTitle: Record<Lang, string>;
  role: Record<Lang, string>;
  shortDesc: Record<Lang, string>;
  modalCategory: Record<Lang, string>;
  problem: Record<Lang, string>;
  solution: Record<Lang, string>;
  architecture: Record<Lang, string>;
  impact: Record<Lang, string>;
  metrics: Record<Lang, ProjectMetric[]>;
  stack: string[];
  externalUrl?: string;
  logoUrl?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'naito',
    category: 'producto',
    categoryLabel: {
      es: 'PRODUCTO & SAAS',
      en: 'PRODUCT & SAAS',
    },
    metaTag: { es: 'naito.com.ar', en: 'naito.com.ar' },
    title: {
      es: 'Naito Ticketing',
      en: 'Naito Ticketing',
    },
    modalTitle: {
      es: 'Naito — Plataforma de Ticketing',
      en: 'Naito — Ticketing Platform',
    },
    role: {
      es: 'CO-FOUNDER & PRODUCT DEVELOPER (FULL-STACK)',
      en: 'CO-FOUNDER & PRODUCT DEVELOPER (FULL-STACK)',
    },
    shortDesc: {
      es: 'Plataforma integral de ticketing y control de acceso para eventos y escena electrónica. Único desarrollador de punta a punta (frontend, backend, diseño UI/UX y producto).',
      en: 'End-to-end ticketing and access-control platform for live events. Sole developer across the entire stack (frontend, backend, UI/UX design, and product).',
    },
    modalCategory: {
      es: 'PRODUCTO & SAAS · NAITO.COM.AR',
      en: 'PRODUCT & SAAS · NAITO.COM.AR',
    },
    problem: {
      es: 'Los organizadores de eventos y ciclos de música electrónica necesitaban una experiencia de compra de entradas móvil ultrarrápida, sin fricciones en picos de demanda y con control de acceso confiable en puerta.',
      en: 'Event organizers and electronic music promoters needed an ultra-fast mobile ticket checkout with zero friction during traffic spikes and reliable QR access control at the venue.',
    },
    solution: {
      es: 'Diseñé y desarrollé de forma integral toda la plataforma (frontend, backend, base de datos, flujos de checkout en menos de 3 pasos y panel de productores), cubriendo todo el desarrollo del producto.',
      en: 'Designed and built the entire platform end-to-end (frontend, backend, database, sub-3-step checkout, and promoter dashboard), owning 100% of product development.',
    },
    architecture: {
      es: 'Interfaz mobile-first orientada a conversión, manejo optimista de estados en selección de lotes, generación de QRs dinámicos y panel analítico en tiempo real para productores.',
      en: 'Conversion-focused mobile-first UI, optimistic state handling for ticket tiers, dynamic QR generation, and a real-time analytics dashboard for event producers.',
    },
    impact: {
      es: 'Lanzamiento productivo en Argentina (naito.com.ar) con adopción orgánica por productoras independientes, alta tasa de conversión móvil y operación fluida en eventos en vivo.',
      en: 'Production launch in Argentina (naito.com.ar) with organic adoption by independent promoters, high mobile conversion rates, and smooth live-event operations.',
    },
    metrics: {
      es: [
        { label: 'CHECKOUT', value: '< 3 PASOS' },
        { label: 'ENTORNO', value: 'PRODUCCIÓN' },
        { label: 'ENFOQUE', value: 'MOBILE-FIRST' },
      ],
      en: [
        { label: 'CHECKOUT', value: '< 3 STEPS' },
        { label: 'STATUS', value: 'LIVE PROD' },
        { label: 'FOCUS', value: 'MOBILE-FIRST' },
      ],
    },
    stack: ['Product Strategy', 'UI/UX Design', 'Frontend', 'Backend', 'Full-Stack'],
    externalUrl: 'https://naito.com.ar',
    logoUrl: `${import.meta.env.BASE_URL}logos/naito.png`,
  },
  {
    id: 'omniverse',
    category: 'mobile',
    categoryLabel: {
      es: 'APPS MÓVILES',
      en: 'MOBILE APPS',
    },
    metaTag: { es: '5 APPS · MOBILE', en: '5 APPS · MOBILE' },
    title: {
      es: 'Suite Omniverse Labs',
      en: 'Omniverse Labs Suite',
    },
    modalTitle: {
      es: 'Suite Omniverse Labs (5 Apps)',
      en: 'Omniverse Labs Suite (5 Apps)',
    },
    role: {
      es: 'CREADOR & PRODUCT ENGINEER',
      en: 'FOUNDER & PRODUCT ENGINEER',
    },
    shortDesc: {
      es: 'Ecosistema móvil (Círculo, Menú Listo, CancelGuard, LoudGuard, PulsePocket) con arquitectura offline-first, sin backend ni suscripciones invasivas, enfocadas en privacidad y utilidad real.',
      en: 'Mobile ecosystem (Círculo, Menú Listo, CancelGuard, LoudGuard, PulsePocket) built with offline-first architecture, zero backend dependencies, and privacy-by-design.',
    },
    modalCategory: {
      es: 'APPS MÓVILES · ECOSISTEMA OFFLINE-FIRST',
      en: 'MOBILE APPS · OFFLINE-FIRST ECOSYSTEM',
    },
    problem: {
      es: 'Las aplicaciones cotidianas de utilidad personal suelen depender de servidores externos, cuentas obligatorias y suscripciones recurrentes que comprometen la privacidad y disponibilidad offline.',
      en: 'Everyday utility apps often rely on external servers, mandatory sign-ups, and recurring subscriptions that compromise user privacy and offline availability.',
    },
    solution: {
      es: 'Concepción, diseño UI y desarrollo asistido por IA de 5 aplicaciones móviles nativas (Círculo, Menú Listo, CancelGuard, LoudGuard y PulsePocket) bajo filosofía offline-first, almacenamiento local seguro y cero dependencia de backend.',
      en: 'Conceived, designed, and built with AI workflows: 5 native mobile apps (Círculo, Menú Listo, CancelGuard, LoudGuard, PulsePocket) following an offline-first philosophy with secure local storage and zero backend lock-in.',
    },
    architecture: {
      es: 'Core modular compartido, persistencia local encriptada, gestión reactiva de estado sin latencia de red y sistema de tokens visuales unificado entre las 5 aplicaciones.',
      en: 'Shared modular core, encrypted local persistence, zero-latency reactive state management, and a unified visual token system across all 5 applications.',
    },
    impact: {
      es: 'Suite multi-app publicada con arquitectura modular compartida, tiempos de respuesta instantáneos sin conexión y experiencia libre de rastreo.',
      en: 'Published multi-app suite with a shared modular architecture, instant offline response times, and a tracker-free user experience.',
    },
    metrics: {
      es: [
        { label: 'APPS PUBLICADAS', value: '05' },
        { label: 'ARQUITECTURA', value: 'OFFLINE-FIRST' },
        { label: 'TELEMETRÍA', value: '0% TRACKING' },
      ],
      en: [
        { label: 'SHIPPED APPS', value: '05' },
        { label: 'ARCHITECTURE', value: 'OFFLINE-FIRST' },
        { label: 'TELEMETRY', value: '0% TRACKING' },
      ],
    },
    stack: ['AI-Assisted Dev', 'Offline-First', 'Local Storage', 'Product Design', 'Mobile UI/UX'],
  },
  {
    id: 'guardline',
    category: 'producto',
    categoryLabel: {
      es: 'PRODUCTO & SAAS',
      en: 'PRODUCT & SAAS',
    },
    metaTag: { es: '-83% TIEMPO', en: '-83% TIME' },
    highlightMetric: true,
    title: {
      es: 'Guardline Onboarding',
      en: 'Guardline Onboarding',
    },
    modalTitle: {
      es: 'Guardline — Reingeniería de Onboarding',
      en: 'Guardline — Onboarding Re-engineering',
    },
    role: {
      es: 'SENIOR FRONTEND CONTRACTOR',
      en: 'SENIOR FRONTEND CONTRACTOR',
    },
    shortDesc: {
      es: 'Rediseño de arquitectura de onboarding e integración técnica que redujo los tiempos de implementación de nuevos clientes empresariales de 1 año a apenas 2 meses.',
      en: 'Architectural redesign of technical client onboarding that slashed enterprise implementation time from 12 months down to just 2 months.',
    },
    modalCategory: {
      es: 'PRODUCTO & SAAS · ENTERPRISE ONBOARDING',
      en: 'PRODUCT & SAAS · ENTERPRISE ONBOARDING',
    },
    problem: {
      es: 'El proceso de incorporación e integración técnica de nuevos clientes corporativos tomaba alrededor de 12 meses debido a flujos fragmentados, configuraciones manuales y falta de visibilidad del estado.',
      en: 'Technical onboarding for new enterprise customers took ~12 months due to fragmented workflows, manual configurations, and lack of real-time progress visibility.',
    },
    solution: {
      es: 'Lideré el rediseño estructural de la interfaz de onboarding y los flujos guiados de configuración en el frontend, transformando pasos técnicos complejos en una experiencia modular y autogestionada.',
      en: 'Led the structural redesign of the onboarding interface and guided configuration workflows in React/TypeScript, turning complex technical setup into a modular self-serve experience.',
    },
    architecture: {
      es: 'Máquina de estados tipada en TypeScript para pasos de validación, formularios dinámicos por esquema, feedback de integración en tiempo real y componentes reutilizables.',
      en: 'Strongly-typed state machine in TypeScript for validation steps, schema-driven dynamic forms, real-time integration diagnostics, and reusable UI primitives.',
    },
    impact: {
      es: 'Reducción drástica del tiempo de implementación de clientes empresariales de 1 año a apenas 2 meses (-83% en time-to-value).',
      en: 'Drastic reduction in enterprise client implementation time from 1 year to just 2 months (-83% time-to-value).',
    },
    metrics: {
      es: [
        { label: 'TIME-TO-VALUE', value: '-83%' },
        { label: 'ANTES', value: '12 MESES' },
        { label: 'DESPUÉS', value: '2 MESES' },
      ],
      en: [
        { label: 'TIME-TO-VALUE', value: '-83%' },
        { label: 'BEFORE', value: '12 MONTHS' },
        { label: 'AFTER', value: '2 MONTHS' },
      ],
    },
    stack: ['React', 'TypeScript', 'Frontend Architecture', 'UX Flows', 'B2B SaaS'],
    logoUrl: `${import.meta.env.BASE_URL}logos/guardline.png`,
  },
  {
    id: 'omnia',
    category: 'sistemas',
    categoryLabel: {
      es: 'SISTEMAS & ECOSISTEMAS',
      en: 'SYSTEMS & ECOSYSTEMS',
    },
    metaTag: { es: 'HEALTHTECH', en: 'HEALTHTECH' },
    title: {
      es: 'Omnia Design System',
      en: 'Omnia Design System',
    },
    modalTitle: {
      es: 'Omnia — Sistema de Diseño Clínico',
      en: 'Omnia — Clinical Design System',
    },
    role: {
      es: 'FRONTEND & UI SYSTEMS ENGINEER',
      en: 'FRONTEND & UI SYSTEMS ENGINEER',
    },
    shortDesc: {
      es: 'Sistema de diseño modular en React para una red de salud, permitiendo escalar la plataforma clínica a múltiples especialidades médicas con consistencia total y pruebas automatizadas.',
      en: 'Modular design system in React for a healthcare network, enabling clinical platform scaling across medical specialties with full consistency and automated testing.',
    },
    modalCategory: {
      es: 'SISTEMAS & ECOSISTEMAS · HEALTHTECH',
      en: 'SYSTEMS & ECOSYSTEMS · HEALTHTECH',
    },
    problem: {
      es: 'El crecimiento hacia múltiples especialidades médicas generaba inconsistencias visuales, duplicación de código frontend y regresiones frecuentes en flujos críticos de atención.',
      en: 'Expanding into multiple medical specialties created visual inconsistencies, duplicated frontend code, and frequent regressions in critical clinical workflows.',
    },
    solution: {
      es: 'Construí un sistema de diseño modular en React respaldado por suites de pruebas automatizadas e integración continua, estandarizando formularios clínicos, tablas y patrones de navegación.',
      en: 'Built a modular React design system backed by automated testing suites and CI pipelines, standardizing clinical forms, data tables, and navigation patterns.',
    },
    architecture: {
      es: 'Librería de componentes desacoplada con tokens semánticos, contratos estrictos de accesibilidad, pruebas de regresión E2E automatizadas y documentación viva.',
      en: 'Decoupled component library with semantic tokens, strict accessibility contracts, automated E2E regression suites, and living documentation.',
    },
    impact: {
      es: 'Aceleración en el despliegue de nuevos módulos médicos con alta cobertura de tests automatizados y coherencia UI en toda la red de salud.',
      en: 'Accelerated rollout of new medical modules with high automated test coverage and unified UI consistency across the entire healthcare network.',
    },
    metrics: {
      es: [
        { label: 'CALIDAD', value: 'TESTS E2E + CI' },
        { label: 'DOMINIO', value: 'HEALTHTECH' },
        { label: 'ESCALA', value: 'MULTI-ESPECIALIDAD' },
      ],
      en: [
        { label: 'QUALITY', value: 'E2E TESTS + CI' },
        { label: 'DOMAIN', value: 'HEALTHTECH' },
        { label: 'SCALE', value: 'MULTI-SPECIALTY' },
      ],
    },
    stack: ['React', 'Design System', 'UI Architecture', 'E2E Testing', 'Accessibility'],
    logoUrl: `${import.meta.env.BASE_URL}logos/omnia.webp`,
  },
  {
    id: 'zonecta',
    category: 'sistemas',
    categoryLabel: {
      es: 'SISTEMAS & ECOSISTEMAS',
      en: 'SYSTEMS & ECOSYSTEMS',
    },
    metaTag: { es: 'ZONECTA · AI', en: 'ZONECTA · AI' },
    title: {
      es: 'Ecosistemas Zoho & IA',
      en: 'Zoho Ecosystems & AI',
    },
    modalTitle: {
      es: 'Ecosistemas Zoho & Automatización IA',
      en: 'Zoho Ecosystems & AI Automation',
    },
    role: {
      es: 'ACCOUNT MANAGER',
      en: 'ACCOUNT MANAGER',
    },
    shortDesc: {
      es: 'Gestión integral de cuentas clave, dirección de proyectos, relaciones comerciales y ventas para implementaciones de ecosistemas Zoho e iniciativas con IA.',
      en: 'End-to-end key account management, project leadership, client relationships, and sales for Zoho ecosystem implementations and AI initiatives.',
    },
    modalCategory: {
      es: 'CUENTAS & PROYECTOS · B2B',
      en: 'ACCOUNTS & PROJECTS · B2B',
    },
    problem: {
      es: 'Empresas en crecimiento operaban con silos de información entre ventas, facturación, inventario y soporte al cliente, requiriendo acompañamiento estratégico y gestión de proyectos para ordenar su operación.',
      en: 'Growing B2B companies operated with disconnected silos across sales, invoicing, inventory, and support, needing strategic account leadership and project management.',
    },
    solution: {
      es: 'Lidero la relación comercial, el relevamiento de necesidades de negocio, la gestión de cuentas y el seguimiento de proyectos conectando clientes con soluciones Zoho y automatización con IA.',
      en: 'Lead commercial relationships, business discovery, account management, and project delivery connecting clients with Zoho and AI automation solutions.',
    },
    architecture: {
      es: 'Alineación entre objetivos de negocio del cliente, planificación de entregas, coordinación con equipos técnicos y expansión comercial de las cuentas.',
      en: 'Alignment between client business goals, delivery planning, coordination with technical teams, and commercial account growth.',
    },
    impact: {
      es: 'Cuentas fidelizadas, proyectos entregados con claridad de alcance y crecimiento sostenido de relaciones comerciales B2B.',
      en: 'Strong client retention, clearly scoped project deliveries, and sustained B2B commercial relationship growth.',
    },
    metrics: {
      es: [
        { label: 'ROL', value: 'ACCOUNT MANAGER' },
        { label: 'FOCO', value: 'CUENTAS & VENTAS' },
        { label: 'ALCANCE', value: 'PROYECTOS B2B' },
      ],
      en: [
        { label: 'ROLE', value: 'ACCOUNT MANAGER' },
        { label: 'FOCUS', value: 'ACCOUNTS & SALES' },
        { label: 'SCOPE', value: 'B2B PROJECTS' },
      ],
    },
    stack: ['Account Management', 'Client Relations', 'Project Leadership', 'B2B Sales', 'Zoho Ecosystem'],
    logoUrl: `${import.meta.env.BASE_URL}logos/zonecta.png`,
  },
];
