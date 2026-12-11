import type { Lang } from './translations';

export interface TopicComparison {
  badLabel: Record<Lang, string>;
  badItems: Record<Lang, string[]>;
  goodLabel: Record<Lang, string>;
  goodItems: Record<Lang, string[]>;
}

export type TopicLayoutType =
  | 'split-contrast'
  | 'diagram-focus'
  | 'code-spotlight'
  | 'pillar-grid'
  | 'quote-spotlight';

export interface TopicQuoteSpotlight {
  quote: string;
  attribution: Record<Lang, string>;
  originLabel: Record<Lang, string>;
  originText: Record<Lang, string>;
  meaningLabel: Record<Lang, string>;
  meaningText: Record<Lang, string>;
}

export interface PromptExamplePair {
  badPrompt: Record<Lang, string>;
  badReason: Record<Lang, string>;
  goodPrompt: Record<Lang, string>;
  goodReason: Record<Lang, string>;
}

export interface WorkshopModuleTopic {
  code: string;
  layout: TopicLayoutType;
  diagramType?: 'shared-context' | 'legacy-map' | 'tech-debt' | 'estimation-flow' | 'limits' | 'security' | 'playbook';
  shortTitle: Record<Lang, string>;
  title: Record<Lang, string>;
  subtitle: Record<Lang, string>;
  keyPoints: Record<Lang, string[]>;
  comparison?: TopicComparison;
  quoteSpotlight?: TopicQuoteSpotlight;
  promptExamples?: PromptExamplePair;
  codeSnippet?: {
    filename: string;
    content: string;
  };
  debatePrompt: Record<Lang, string>;
}

export interface WorkshopModule {
  id: string;
  code: string;
  shortTitle: Record<Lang, string>;
  title: Record<Lang, string>;
  subtitle: Record<Lang, string>;
  summaryBullets: Record<Lang, string[]>;
  topics: WorkshopModuleTopic[];
}

export interface AlignmentAxis {
  id: string;
  code: string;
  title: Record<Lang, string>;
  questions: Record<Lang, string[]>;
}

export interface PainPoint {
  code: string;
  title: Record<Lang, string>;
  description: Record<Lang, string>;
}

export const AI_ADOPTION_WORKSHOP = {
  id: 'ai-adoption-devs',
  label: 'WORKSHOP',
  title: {
    es: 'Adopción de IA para Equipos de Desarrollo',
    en: 'AI Adoption for Engineering Teams',
  },
  subtitle: {
    es: 'De uso aislado e individual a un estándar compartido para alinear al equipo y destrabar estimaciones, incidentes y code review.',
    en: 'Moving from isolated individual usage to a shared standard to align the team and unblock estimations, incidents, and code review.',
  },
  approachBadge: {
    es: 'EXPOSITIVO & DEBATE TÉCNICO · CRITERIO, ARQUITECTURA MENTAL Y ACUERDOS',
    en: 'EXPOSITORY & TECH DEBATE · JUDGMENT, MENTAL MODELS & TEAM AGREEMENTS',
  },
  aboutSection: {
    eyebrow: '01 · QUIÉN SOY',
    name: 'Leo Benveniste',
    role: {
      es: 'Product Designer · Senior Frontend · UI/UX & AI',
      en: 'Product Designer · Senior Frontend · UI/UX & AI',
    },
    headline: {
      es: 'Más de 10 años uniendo producto, diseño de interfaces e ingeniería.',
      en: 'Over 10 years bridging product strategy, UI design, and engineering.',
    },
    bio: {
      es: 'Trabajo en la intersección entre negocio, diseño y código: construyo productos digitales de punta a punta, coordino equipos técnicos y acompaño la adopción de IA con criterio de ingeniería, foco en calidad y acuerdos concretos.',
      en: 'I work at the intersection of business, design, and code: building digital products end-to-end, coordinating engineering teams, and guiding AI adoption with strong technical judgment and clear team agreements.',
    },
    highlights: [
      {
        id: 'naito',
        label: { es: 'ACTUALIDAD', en: 'PRESENT' },
        logoAlt: 'Naito',
        logoUrl: `${import.meta.env.BASE_URL}logos/naito.png`,
        title: { es: 'Co-Founder & Product Developer', en: 'Co-Founder & Product Developer' },
        detail: {
          es: 'Único desarrollador (frontend y backend) a cargo de todo el desarrollo, diseño y producto.',
          en: 'Sole developer (frontend and backend) owning all product development, design, and architecture.',
        },
      },
      {
        id: 'zonecta',
        label: { es: 'ACTUALIDAD', en: 'PRESENT' },
        logoAlt: 'Zonecta',
        logoUrl: `${import.meta.env.BASE_URL}logos/zonecta.png`,
        title: { es: 'Account Manager', en: 'Account Manager' },
        detail: {
          es: 'Gestión de cuentas, liderazgo de proyectos, relaciones con clientes y desarrollo comercial.',
          en: 'Account management, project leadership, client relationships, and commercial growth.',
        },
      },
      {
        id: 'track-record',
        label: { es: 'TRAYECTORIA', en: 'TRACK RECORD' },
        logoAlt: '',
        title: { es: 'Guardline · Omnia · Light-it', en: 'Guardline · Omnia · Light-it' },
        detail: {
          es: 'Desarrollo de plataformas, diseño de interfaces, usabilidad y optimización de onboarding.',
          en: 'Platform development, interface design, usability, and technical onboarding optimization.',
        },
      },
    ],
  },
  painsSection: {
    eyebrow: '01 · CONTEXTO Y DOLORES',
    title: {
      es: 'Por qué pasar de prompts aislados a criterio compartido',
      en: 'Why moving from isolated prompts to shared judgment matters',
    },
    objectiveTitle: {
      es: 'Objetivo del Workshop',
      en: 'Workshop Objective',
    },
    objectiveBody: {
      es: 'Establecer una base técnica común para que todo el equipo de desarrollo opere con el mismo estándar de contexto, diagnóstico y revisión asistida por IA — enfocado en criterio, flujos reales y acuerdos de equipo.',
      en: 'Establish a shared technical baseline so the entire engineering team operates with the same context, diagnostic, and AI-assisted review standards — focused on engineering judgment, real workflows, and team agreements.',
    },
    pains: [
      {
        code: '01',
        title: {
          es: 'Uso disperso e individual',
          en: 'Isolated & uneven usage',
        },
        description: {
          es: 'Cada developer usa la IA "como puede y quiere", generando código con estilos, supuestos y niveles de calidad dispares.',
          en: 'Each developer uses AI on their own terms, producing code with inconsistent styles, assumptions, and quality.',
        },
      },
      {
        code: '02',
        title: {
          es: 'Cuellos en Code Review',
          en: 'Code Review bottlenecks',
        },
        description: {
          es: 'Tiempos altos revisando PRs extensos o con patrones inconsistentes, falta de pre-review y fricción al auditar código generado.',
          en: 'High review turnaround on large or inconsistent PRs, lack of pre-review, and friction auditing generated code.',
        },
      },
      {
        code: '03',
        title: {
          es: 'Resolución lenta de incidentes',
          en: 'Slow incident resolution',
        },
        description: {
          es: 'Demoras para correlacionar logs, stack traces, cambios recientes y código legacy sin caer en parches superficiales.',
          en: 'Delays correlating logs, stack traces, recent changes, and legacy code without falling into band-aid fixes.',
        },
      },
      {
        code: '04',
        title: {
          es: 'Desvíos en estimaciones',
          en: 'Estimation deviations',
        },
        description: {
          es: 'Imprecisión al estimar por dependencias ocultas, requerimientos ambiguos y edge cases no detectados a tiempo.',
          en: 'Inaccurate estimates caused by hidden dependencies, ambiguous tickets, and late-discovered edge cases.',
        },
      },
    ] as PainPoint[],
  },
  modules: [
    {
      id: 'mod-01',
      code: 'MÓDULO 01',
      shortTitle: {
        es: 'Contexto y Estimación',
        en: 'Context & Estimation',
      },
      title: {
        es: 'Contexto Compartido, Criterio y Estimación',
        en: 'Shared Context, Judgment & Estimation',
      },
      subtitle: {
        es: 'Alinear modelos mentales, reglas de repositorio, rol del developer y estimación técnica con IA.',
        en: 'Aligning mental models, repository rules, developer role, and AI-assisted technical estimation.',
      },
      summaryBullets: {
        es: [
          'Modelo mental de LLMs: predicción probabilística vs. determinismo.',
          'De chats individuales aislados a contexto compartido del equipo.',
          'Reglas de proyecto (AGENTS.md, reglas del repositorio, instrucciones de sistema).',
          'Del developer que escribe sintaxis al que especifica, revisa y audita.',
          'Estimaciones con IA: desglose técnico, dependencias ocultas y edge cases.',
        ],
        en: [
          'LLM mental model: probabilistic prediction vs. determinism.',
          'From isolated individual chats to shared team context.',
          'Project rules (AGENTS.md, repository rules, system instructions).',
          'From writing isolated syntax to specifying, reviewing, and auditing.',
          'AI-assisted estimation: technical breakdown, hidden dependencies & edge cases.',
        ],
      },
      topics: [
        {
          code: '01.1',
          layout: 'split-contrast',
          shortTitle: {
            es: '01.1 Modelo mental LLMs',
            en: '01.1 LLM mental model',
          },
          title: {
            es: 'Modelo mental de los LLMs en código',
            en: 'LLM mental model for code',
          },
          subtitle: {
            es: 'Predicción probabilística vs. determinismo en generación de código.',
            en: 'Probabilistic prediction vs. determinism in code generation.',
          },
          keyPoints: {
            es: [
              'Un LLM predice tokens probables; no compila lógica.',
              'Prompt ambiguo = el modelo inventa supuestos genéricos.',
              'Mismo pedido sin reglas = arquitecturas distintas.',
              'Más contratos y contexto = menor varianza.',
            ],
            en: [
              'LLMs predict probable tokens; they do not compile logic.',
              'Vague prompts force the model to guess generic defaults.',
              'Same ask without constraints = different architecture.',
              'Tighter context & contracts = lower output variance.',
            ],
          },
          promptExamples: {
            badPrompt: {
              es: '"Creame un formulario de login en React con validación."',
              en: '"Create a React login form with validation."',
            },
            badReason: {
              es: 'Sin stack, sin manejo de errores ni contratos: el modelo inventa librerías y estilos ajenos al repo.',
              en: 'No stack, no error handling, no contracts: the model guesses libraries and styles outside the repo.',
            },
            goodPrompt: {
              es: '"Usando React + TypeScript strict y nuestros componentes <Input /> y <Button /> de src/components/ui, creá el form de login llamando a authService.login(). Manejá loading, error 401 y seguí el patrón de RegisterForm.tsx."',
              en: '"Using React + strict TypeScript and <Input /> / <Button /> from src/components/ui, build the login form calling authService.login(). Handle loading, 401 errors, and match RegisterForm.tsx."',
            },
            goodReason: {
              es: 'Acota stack, componentes existentes, contratos de API y archivo de referencia.',
              en: 'Constrains stack, existing components, API contracts, and a reference file.',
            },
          },
          debatePrompt: {
            es: '¿Qué parte de nuestros errores actuales con IA viene de "lo que pedimos" vs. "lo que el modelo no sabía del repo"?',
            en: 'How much of our current AI friction comes from "what we asked" vs. "what the model did not know about the repo"?',
          },
        },
        {
          code: '01.2',
          layout: 'diagram-focus',
          diagramType: 'shared-context',
          shortTitle: {
            es: '01.2 Contexto compartido',
            en: '01.2 Shared context',
          },
          title: {
            es: 'De chats aislados a contexto compartido',
            en: 'From isolated chats to shared context',
          },
          subtitle: {
            es: 'Pasar de conversaciones privadas por developer a una base común.',
            en: 'Moving from private developer chats to a shared repo baseline.',
          },
          keyPoints: {
            es: [
              'Chats privados = conocimiento atrapado en silos.',
              'Sin reglas comunes, cada dev fragmenta el código.',
              'Contexto en el repo = mismo piso para todo el equipo.',
              'La calidad deja de depender de quién promptea.',
            ],
            en: [
              'Private chats trap knowledge inside individual silos.',
              'Without shared rules, every dev fragments the repo.',
              'Repo-level context gives everyone the same baseline.',
              'Quality stops depending on who wrote the prompt.',
            ],
          },
          promptExamples: {
            badPrompt: {
              es: '"Acordate que en este proyecto siempre usamos Zod para validar y nunca usamos Redux."',
              en: '"Remember that in this project we always use Zod and never use Redux."',
            },
            badReason: {
              es: 'Queda atrapado en un chat privado: mañana otro developer o un nuevo chat vuelve a cometer el mismo error.',
              en: 'Trapped in a private chat: tomorrow another developer or new chat repeats the exact same mistake.',
            },
            goodPrompt: {
              es: '"Agregá a AGENTS.md la regla de validación con Zod y gestión de estado con Context/hooks, y actualizá el PR con esa convención para todo el equipo."',
              en: '"Add the Zod validation rule and Context/hooks state convention to AGENTS.md, and include it in the PR for the whole team."',
            },
            goodReason: {
              es: 'Convierte una corrección puntual en contexto compartido y versionado para todo el equipo.',
              en: 'Turns an isolated fix into shared, versioned context for the entire team.',
            },
          },
          debatePrompt: {
            es: 'Si hoy sumamos a un developer nuevo al equipo, ¿dónde están escritas las reglas no dichas de nuestro código?',
            en: 'If a new developer joins today, where are our codebase’s unwritten rules documented?',
          },
        },
        {
          code: '01.3',
          layout: 'code-spotlight',
          shortTitle: {
            es: '01.3 Reglas de proyecto',
            en: '01.3 Project rules',
          },
          title: {
            es: 'Reglas de proyecto y convenciones',
            en: 'Project rules & conventions',
          },
          subtitle: {
            es: 'Uso de AGENTS.md y reglas de sistema para alinear arquitectura y estilo.',
            en: 'Using AGENTS.md and system rules to lock architecture and style.',
          },
          keyPoints: {
            es: [
              'Archivos cortos en la raíz que cualquier IA lee.',
              'Definen stack, errores, testing y qué evitar.',
              'Reglas accionables y verificables, no docs largos.',
              'Se actualizan por PR ante desvíos recurrentes.',
            ],
            en: [
              'Concise root files ingested automatically by any AI.',
              'Define stack, error handling, testing, and boundaries.',
              'Actionable, verifiable rules — never 20-page manuals.',
              'Kept alive via PRs whenever drift appears.',
            ],
          },
          codeSnippet: {
            filename: 'AGENTS.md / SYSTEM_RULES',
            content: `# Architecture & Conventions
- Stack: TypeScript strict, React, Tailwind CSS (no inline styles)
- State & API: Reuse src/services/apiClient.ts; never fetch raw in components
- Errors: Always handle loading/error states explicitly; no silent catches
- Boundaries: Never hardcode secrets or read .env outside config.ts
- PR Readiness: Run typecheck + tests before opening PR`,
          },
          promptExamples: {
            badPrompt: {
              es: '"Escribí un manual completo de arquitectura de 15 páginas para la IA."',
              en: '"Write a 15-page architecture manual for the AI."',
            },
            badReason: {
              es: 'Demasiado largo y abstracto: consume ventana de contexto con relleno y la IA ignora reglas clave.',
              en: 'Too long and abstract: wastes context window with fluff and causes key rules to be ignored.',
            },
            goodPrompt: {
              es: '"Redactá un AGENTS.md de máximo 20 líneas con reglas concretas de SÍ y NO basadas en nuestros últimos 10 comentarios de Code Review."',
              en: '"Draft a concise 20-line AGENTS.md with concrete DO/DON’T rules extracted from our last 10 Code Review comments."',
            },
            goodReason: {
              es: 'Reglas cortas, accionables y derivadas de fricciones reales del repositorio.',
              en: 'Short, actionable constraints derived from real repository friction.',
            },
          },
          debatePrompt: {
            es: '¿Cuáles son las 5 reglas técnicas que hoy repetimos más veces en los comentarios de Code Review?',
            en: 'What are the top 5 technical rules we repeat most often in Code Review comments today?',
          },
        },
        {
          code: '01.4',
          layout: 'split-contrast',
          shortTitle: {
            es: '01.4 Rol del developer',
            en: '01.4 Developer role',
          },
          title: {
            es: 'Redefinición del rol del developer',
            en: 'Redefining the developer role',
          },
          subtitle: {
            es: 'De escribir sintaxis aislada a especificar, revisar y auditar con criterio.',
            en: 'From typing syntax to specifying, reviewing, and auditing with judgment.',
          },
          keyPoints: {
            es: [
              'La sintaxis dejó de ser el cuello de botella.',
              'El valor pasa a diseño, dominio y edge cases.',
              'Aceptar código sin entenderlo multiplica deuda.',
              'La IA amplifica tanto el buen diseño como el caos.',
            ],
            en: [
              'Typing syntax is no longer the main bottleneck.',
              'Core value shifts to design, domain, and edge cases.',
              'Accepting unreviewed code multiplies hidden tech debt.',
              'AI amplifies both strong engineering and lack of design.',
            ],
          },
          comparison: {
            badLabel: { es: 'Piloto automático', en: 'Autopilot mode' },
            badItems: {
              es: [
                'Aceptar bloques grandes sin leer ni cuestionar el enfoque.',
                'Pasar la carga de entender el código al revisor del PR.',
              ],
              en: [
                'Accepting large blocks without reading or questioning the approach.',
                'Shifting the burden of understanding code onto the PR reviewer.',
              ],
            },
            goodLabel: { es: 'Ingeniería asistida', en: 'AI-assisted engineering' },
            goodItems: {
              es: [
                'Diseñar la solución primero y usar la IA para acelerar ejecución.',
                'Validar arquitectura, legibilidad y casos borde antes del commit.',
              ],
              en: [
                'Design the solution first, then use AI to accelerate execution.',
                'Validate architecture, readability, and edge cases before committing.',
              ],
            },
          },
          promptExamples: {
            badPrompt: {
              es: '"Implementá el módulo de pagos completo y decime cuando esté listo para commitear."',
              en: '"Implement the full payments module and tell me when it is ready to commit."',
            },
            badReason: {
              es: 'Delega el diseño y el criterio: el developer termina aceptando código que no diseñó ni auditó.',
              en: 'Delegates design and judgment: the developer ends up shipping unvetted code.',
            },
            goodPrompt: {
              es: '"Antes de escribir código, proponeme la interfaz del servicio de pagos, los estados de idempotencia y los 4 edge cases críticos para validarlos juntos."',
              en: '"Before writing code, propose the payment service interface, idempotency states, and 4 critical edge cases so we validate the design first."',
            },
            goodReason: {
              es: 'El developer lidera el diseño y los invariantes; la IA acelera la ejecución.',
              en: 'The developer owns design and invariants; AI accelerates execution.',
            },
          },
          debatePrompt: {
            es: '¿Cómo cambia lo que esperamos de un developer al revisar una tarea si la sintaxis ya no es la parte más costosa?',
            en: 'How do our expectations change when syntax is no longer the most expensive part of a task?',
          },
        },
        {
          code: '01.5',
          layout: 'split-contrast',
          shortTitle: {
            es: '01.5 Estimación con IA',
            en: '01.5 AI Estimation',
          },
          title: {
            es: 'Desglose técnico y estimación con IA',
            en: 'Technical breakdown & estimation with AI',
          },
          subtitle: {
            es: 'Analizar tickets, dependencias y edge cases con IA antes de estimar.',
            en: 'Analyze tickets, dependencies, and edge cases with AI before estimating.',
          },
          keyPoints: {
            es: [
              'No pedir horas mágicas: la IA no conoce tu velocidad.',
              'Pedir desglose de subtareas, integraciones y riesgos.',
              'Mapear archivos, migraciones y permisos en el repo.',
              'Generar preguntas para Producto antes de planning.',
            ],
            en: [
              'Never ask for magic hours: AI lacks team velocity.',
              'Ask for subtasks, integrations, and technical risks.',
              'Map affected files, migrations, and permissions in repo.',
              'Draft clarifying questions for Product before planning.',
            ],
          },
          comparison: {
            badLabel: { es: 'Mal uso de IA al estimar', en: 'Misusing AI for estimates' },
            badItems: {
              es: [
                'Pedirle a la IA un número mágico ("estima este ticket en puntos").',
                'Estimar solo el happy path sin analizar impacto en el repositorio.',
              ],
              en: [
                'Asking AI for a magic number ("estimate this ticket in points").',
                'Estimating only the happy path without analyzing repo impact.',
              ],
            },
            goodLabel: { es: 'Estimación asistida con IA', en: 'AI-assisted estimation' },
            goodItems: {
              es: [
                'Promptear a la IA con el ticket + contexto del repo para listar subtareas y edge cases.',
                'El equipo estima el esfuerzo sobre un alcance técnico completo y validado.',
              ],
              en: [
                'Prompt AI with the ticket + repo context to surface subtasks and edge cases.',
                'The team estimates effort on a complete, validated technical scope.',
              ],
            },
          },
          promptExamples: {
            badPrompt: {
              es: '"¿Cuántas horas o story points nos va a llevar implementar este ticket?"',
              en: '"How many hours or story points will this ticket take to build?"',
            },
            badReason: {
              es: 'La IA no conoce la velocidad real, deuda técnica ni ceremonias de tu equipo.',
              en: 'AI does not know your team’s velocity, tech debt, or review overhead.',
            },
            goodPrompt: {
              es: '"Actuá como Tech Lead y QA: analizá este ticket + estos 3 archivos del repo. Listá subtareas técnicas, migraciones, riesgos ocultos y 5 preguntas para Producto antes de estimar."',
              en: '"Act as Tech Lead & QA: analyze this ticket + these 3 repo files. List technical subtasks, migrations, hidden risks, and 5 clarifying questions for Product before estimating."',
            },
            goodReason: {
              es: 'Saca a la luz el alcance oculto para que el equipo estime con precisión humana.',
              en: 'Surfaces hidden scope so the team estimates effort with full clarity.',
            },
          },
          debatePrompt: {
            es: 'Si le pasamos el próximo ticket complejo a la IA antes de la planning, ¿qué riesgos o dependencias ocultas nos ayudaría a descubrir?',
            en: 'If we run our next complex ticket through AI before planning, what hidden risks or dependencies would it help us catch?',
          },
        },
      ],
    },
    {
      id: 'mod-02',
      code: 'MÓDULO 02',
      shortTitle: {
        es: 'Flujos, Docs y CI/CD',
        en: 'Flows, Docs & CI/CD',
      },
      title: {
        es: 'Documentación, Incidentes, Legacy y CI/CD',
        en: 'Docs, Incidents, Legacy & CI/CD',
      },
      subtitle: {
        es: 'Documentar desarrollos, diagnosticar fallas, leer código ajeno e integrar IA en pipelines.',
        en: 'Documenting developments, diagnosing failures, reading legacy code, and integrating AI into pipelines.',
      },
      summaryBullets: {
        es: [
          'Documentación de desarrollos: flujos, APIs, decisiones y guías con IA.',
          'Resolución ágil de incidentes: logs, stack traces y causa raíz.',
          'Lectura acelerada de código ajeno y módulos legacy.',
          'Límites operativos: cuándo la IA acelera y cuándo validar en entorno real.',
          'IA en CI/CD: checks deterministas, automatización en PRs y gates de deploy.',
        ],
        en: [
          'Development docs: flows, APIs, decisions & guides assisted by AI.',
          'Agile incident response: logs, stack traces & root cause.',
          'Accelerated reading of unfamiliar and legacy codebases.',
          'Operational limits: when AI accelerates vs. real environment checks.',
          'AI in CI/CD: deterministic checks, PR automation & deploy gates.',
        ],
      },
      topics: [
        {
          code: '02.1',
          layout: 'split-contrast',
          shortTitle: {
            es: '02.1 Documentación de desarrollos',
            en: '02.1 Documenting developments',
          },
          title: {
            es: 'Cómo ayuda la IA a documentar desarrollos',
            en: 'How AI helps document developments',
          },
          subtitle: {
            es: 'Convertir código, diffs y decisiones en documentación clara para el equipo sin frenar la entrega.',
            en: 'Turning code, diffs, and decisions into clear team documentation without slowing delivery.',
          },
          keyPoints: {
            es: [
              'Ahorra tiempo redactando: la IA genera el primer borrador desde el código o diff.',
              'Documenta flujos, endpoints, payloads y criterios de uso en minutos.',
              'Resume cambios de un PR y decisiones técnicas (qué se hizo y por qué).',
              'El developer revisa y valida que refleje la realidad antes de publicar.',
            ],
            en: [
              'Saves writing time: AI drafts the first version directly from code or diffs.',
              'Documents flows, endpoints, payloads, and usage criteria in minutes.',
              'Summarizes PR changes and technical decisions (what was built and why).',
              'The developer reviews and validates accuracy before publishing.',
            ],
          },
          comparison: {
            badLabel: { es: 'Documentar sin contexto', en: 'Documenting without context' },
            badItems: {
              es: [
                'Pedir documentación genérica sin pasarle el código ni el objetivo del cambio.',
                'Publicar lo que genera la IA sin revisar casos borde ni ejemplos reales.',
              ],
              en: [
                'Asking for generic docs without sharing the code or goal of the change.',
                'Publishing AI output without checking edge cases or real examples.',
              ],
            },
            goodLabel: { es: 'Documentación asistida con contexto', en: 'Context-assisted documentation' },
            goodItems: {
              es: [
                'Pasar diff, endpoints o módulos modificados para generar guía de uso, README o ADR.',
                'Obtener ejemplos de request/response, variables necesarias y pasos de prueba listos.',
              ],
              en: [
                'Provide diffs, endpoints, or modified modules to generate usage guides, READMEs, or ADRs.',
                'Get ready-to-use request/response examples, required env vars, and verification steps.',
              ],
            },
          },
          promptExamples: {
            badPrompt: {
              es: '"Escribí la documentación del proyecto."',
              en: '"Write the project documentation."',
            },
            badReason: {
              es: 'Sin el código ni los cambios concretos, el modelo inventa funcionalidades y genera texto genérico.',
              en: 'Without the actual code or changes, the model invents features and produces generic text.',
            },
            goodPrompt: {
              es: '"A partir de este PR/módulo, redactá la documentación técnica del desarrollo: qué problema resuelve, flujo principal, endpoints o props clave, variables de entorno y un ejemplo de uso."',
              en: '"Based on this PR/module, draft the technical documentation: problem solved, main flow, key endpoints or props, env vars, and a usage example."',
            },
            goodReason: {
              es: 'Produce documentación útil, estructurada y fiel al desarrollo real para que el equipo la valide rápido.',
              en: 'Produces structured, accurate docs tied to the actual implementation for fast team review.',
            },
          },
          debatePrompt: {
            es: '¿En qué parte de nuestros desarrollos hoy falta documentación (APIs, flujos, setup, decisiones) y dónde la IA nos ahorraría más tiempo?',
            en: 'Where in our developments is documentation missing today (APIs, flows, setup, decisions) and where would AI save us the most time?',
          },
        },
        {
          code: '02.2',
          layout: 'split-contrast',
          shortTitle: {
            es: '02.2 Resolución de incidentes',
            en: '02.2 Incident resolution',
          },
          title: {
            es: 'Resolución ágil de incidentes',
            en: 'Agile incident resolution',
          },
          subtitle: {
            es: 'Correlacionar logs, stack traces y diffs para acotar causas raíz.',
            en: 'Correlate logs, stack traces, and diffs to isolate root cause.',
          },
          keyPoints: {
            es: [
              'Bajo presión, evitar parches rápidos al síntoma.',
              'Dar contexto completo: logs + stack + diff reciente.',
              'Pedir hipótesis ordenadas y cómo comprobarlas.',
              'Acelera el triage sin perder rigor técnico.',
            ],
            en: [
              'Under pressure, avoid quick band-aid symptom fixes.',
              'Feed full context: logs + stack trace + recent diff.',
              'Ask for ranked hypotheses and verification steps.',
              'Accelerates triage without sacrificing root-cause rigor.',
            ],
          },
          comparison: {
            badLabel: { es: 'Parche reactivo', en: 'Reactive band-aid' },
            badItems: {
              es: [
                'Pegar el error suelto y aplicar el primer try/catch sugerido.',
                'Ocultar el síntoma y generar un incidente peor días después.',
              ],
              en: [
                'Pasting an isolated error and applying the first suggested try/catch.',
                'Masking symptoms and causing a worse incident days later.',
              ],
            },
            goodLabel: { es: 'Diagnóstico acotado', en: 'Bounded diagnostics' },
            goodItems: {
              es: [
                'Correlacionar logs + diff reciente + datos de entrada.',
                'Validar causa raíz antes de diseñar el fix definitivo.',
              ],
              en: [
                'Correlate logs + recent diff + input payload.',
                'Verify root cause before designing the permanent fix.',
              ],
            },
          },
          promptExamples: {
            badPrompt: {
              es: '"Me tira NullPointerException en producción, dame el try/catch para arreglarlo rápido."',
              en: '"Getting a NullPointerException in prod, give me a try/catch to fix it fast."',
            },
            badReason: {
              es: 'Parchea el síntoma sin entender la causa raíz y puede ocultar corrupción de datos.',
              en: 'Patches the symptom without finding root cause and risks silent data corruption.',
            },
            goodPrompt: {
              es: '"Acá está el stack trace, los últimos 30 logs previos y el diff del último deploy. Dame las 3 hipótesis más probables ordenadas y qué query o log confirma cada una."',
              en: '"Here is the stack trace, the 30 preceding log lines, and the last deploy diff. Rank the top 3 root-cause hypotheses and how to verify each."',
            },
            goodReason: {
              es: 'Correlaciona señales reales y exige evidencia verificable antes de tocar código.',
              en: 'Correlates live signals and requires empirical verification before editing.',
            },
          },
          debatePrompt: {
            es: 'Cuando ocurre un incidente en producción, ¿dónde se nos va hoy la mayor parte del tiempo: en encontrar el punto de falla o en arreglarlo?',
            en: 'During a production incident, where do we lose most time today: finding the failure point or fixing it?',
          },
        },
        {
          code: '02.3',
          layout: 'diagram-focus',
          diagramType: 'legacy-map',
          shortTitle: {
            es: '02.3 Entender código ajeno',
            en: '02.3 Unfamiliar code',
          },
          title: {
            es: 'Cómo entender código hecho por otro con IA',
            en: 'Understanding someone else’s code with AI',
          },
          subtitle: {
            es: 'Mapear flujo, reglas implícitas y radio de impacto antes de editar.',
            en: 'Map data flow, implicit rules, and blast radius before editing.',
          },
          keyPoints: {
            es: [
              'Pedir flujo entrada → transformación → salida, no línea por línea.',
              'Detectar reglas implícitas y supuestos ocultos.',
              'Mapear qué endpoints, crons o tablas impacta.',
              'Generar un test de caracterización antes de editar.',
            ],
            en: [
              'Ask for input → transform → output flow, not line-by-line.',
              'Uncover implicit business rules and hidden assumptions.',
              'Map affected endpoints, crons, and tables before editing.',
              'Generate a characterization test to lock current behavior.',
            ],
          },
          promptExamples: {
            badPrompt: {
              es: '"Explicame este archivo de 400 líneas línea por línea."',
              en: '"Explain this 400-line file line by line."',
            },
            badReason: {
              es: 'Te da una traducción literal de la sintaxis pero seguís sin entender reglas de negocio ni impacto.',
              en: 'Gives a literal syntax translation without revealing business rules or blast radius.',
            },
            goodPrompt: {
              es: '"Trazá el flujo de entrada → transformación → persistencia de este módulo, listá qué asume sin validar, qué otros módulos lo llaman y escribí un test de caracterización."',
              en: '"Trace input → transform → persistence for this module, list unvalidated assumptions, map callers/tables impacted, and write a characterization test."',
            },
            goodReason: {
              es: 'Mapea contratos, radio de impacto y protege el comportamiento actual antes de editar.',
              en: 'Maps contracts, blast radius, and locks current behavior before editing.',
            },
          },
          debatePrompt: {
            es: 'Cuando te toca modificar un módulo que escribió otra persona, ¿cuánto tiempo pasás intentando entender qué hace antes de animarte a cambiarlo?',
            en: 'When you have to edit a module written by someone else, how long do you spend figuring out what it does before touching it?',
          },
        },
        {
          code: '02.4',
          layout: 'pillar-grid',
          diagramType: 'limits',
          shortTitle: {
            es: '02.4 Límites operativos',
            en: '02.4 Operational limits',
          },
          title: {
            es: 'Límites operativos del diagnóstico',
            en: 'Operational diagnostic limits',
          },
          subtitle: {
            es: 'Cuándo la IA acelera el diagnóstico y cuándo validar en entorno real.',
            en: 'When AI accelerates diagnostics vs. when live verification is mandatory.',
          },
          keyPoints: {
            es: [
              'La IA no ve tu DB en vivo, .env ni latencias.',
              'Puede dar causas plausibles pero falsas en infra.',
              'La IA ordena hipótesis; la evidencia real decide.',
              'Que suene lógico no significa que esté verificado.',
            ],
            en: [
              'AI cannot see live DB state, .env, or network latency.',
              'Plausible explanations fail when root cause is infra.',
              'AI ranks hypotheses; empirical evidence has final say.',
              'Sounding logical never equals verified truth.',
            ],
          },
          promptExamples: {
            badPrompt: {
              es: '"La IA me dijo que el bug es por un timeout en la DB, así que subo el timeout y listo."',
              en: '"AI said the bug is a DB timeout, so I will just bump the timeout and ship."',
            },
            badReason: {
              es: 'Confunde una hipótesis coherente con un diagnóstico verificado en el entorno real.',
              en: 'Confuses a plausible-sounding guess with a verified production diagnosis.',
            },
            goodPrompt: {
              es: '"Basado en el código, ¿qué métricas de DB, locks o variables de entorno reales debo inspeccionar en staging/prod para confirmar si el cuello está en la query o en la red?"',
              en: '"Based on the code, which live DB metrics, locks, or env vars should I inspect in staging/prod to confirm if the bottleneck is query or network?"',
            },
            goodReason: {
              es: 'Usa la IA para guiar la investigación empírica en el entorno vivo.',
              en: 'Uses AI to guide empirical investigation against live runtime evidence.',
            },
          },
          debatePrompt: {
            es: '¿En qué casos concretos de nuestro stack es obligatorio verificar en entorno real antes de dar por bueno un diagnóstico?',
            en: 'In which specific areas of our stack is live environment verification mandatory before trusting a diagnosis?',
          },
        },
        {
          code: '02.5',
          layout: 'split-contrast',
          shortTitle: {
            es: '02.5 IA en CI/CD y pipelines',
            en: '02.5 AI in CI/CD & pipelines',
          },
          title: {
            es: 'IA aplicada a CI/CD y automatización de pipelines',
            en: 'AI applied to CI/CD & pipeline automation',
          },
          subtitle: {
            es: 'Checks deterministas, asistencia en PRs y límites seguros antes de desplegar.',
            en: 'Deterministic checks, PR automation, and safe gates before deploying.',
          },
          keyPoints: {
            es: [
              'Pipelines deterministas (tests, lint, typecheck) como red obligatoria para código IA.',
              'IA en PRs: resumen de cambios, detección de riesgos y notas de release.',
              'Generación y diagnóstico de workflows CI (GitHub Actions / GitLab CI) con revisión humana.',
              'Nunca auto-mergear ni desplegar a producción sin aprobación humana y gates verdes.',
            ],
            en: [
              'Deterministic pipelines (tests, lint, typecheck) as a mandatory safety net for AI code.',
              'AI in PRs: change summaries, risk detection, and release notes.',
              'Generating and debugging CI workflows (GitHub Actions / GitLab CI) with human review.',
              'Never auto-merge or deploy to production without human sign-off and green gates.',
            ],
          },
          comparison: {
            badLabel: { es: 'Uso riesgoso en CI/CD', en: 'Risky CI/CD usage' },
            badItems: {
              es: [
                'Bot de IA que aprueba o mergea PRs sin tests ni revisión humana.',
                'Copiar workflows de CI generados sin validar permisos ni secretos.',
                'Saltarse checks del pipeline porque "la IA ya lo verificó".',
              ],
              en: [
                'AI bot approving or auto-merging PRs without tests or human review.',
                'Copying generated CI workflows without auditing permissions or secrets.',
                'Skipping pipeline checks because "the AI already verified it".',
              ],
            },
            goodLabel: { es: 'Uso sano en CI/CD', en: 'Healthy CI/CD usage' },
            goodItems: {
              es: [
                'IA asiste resumiendo el diff, riesgos y tests faltantes en cada PR.',
                'Checks deterministas (build, unit/e2e tests, SAST) bloquean el merge si fallan.',
                'Asistencia para diagnosticar fallos de pipeline y optimizar tiempos de build.',
              ],
              en: [
                'AI assists by summarizing diffs, risks, and missing tests on every PR.',
                'Deterministic checks (build, unit/e2e tests, SAST) block merge on failure.',
                'AI helps diagnose failing pipeline logs and optimize build times.',
              ],
            },
          },
          promptExamples: {
            badPrompt: {
              es: '"Configurá un GitHub Action que revise el PR con IA y haga auto-merge a main si no ve errores."',
              en: '"Set up a GitHub Action that reviews the PR with AI and auto-merges to main if it sees no issues."',
            },
            badReason: {
              es: 'Delega el gate de producción a un modelo probabilístico sin verificación determinista ni control humano.',
              en: 'Delegates the production gate to a probabilistic model without deterministic checks or human control.',
            },
            goodPrompt: {
              es: '"Armá un workflow de CI con typecheck, lint y tests como checks obligatorios, y agregá un paso opcional que comente un resumen de riesgos del diff sin permisos de escritura ni merge."',
              en: '"Create a CI workflow with typecheck, lint, and tests as required checks, plus an optional read-only step that comments a diff risk summary without write or merge permissions."',
            },
            goodReason: {
              es: 'Combina automatización determinista bloqueante con asistencia informativa de IA de bajo privilegio.',
              en: 'Combines blocking deterministic automation with low-privilege, informative AI assistance.',
            },
          },
          debatePrompt: {
            es: '¿Qué checks deterministas son innegociables en nuestro pipeline antes de permitir un merge, y dónde sí aporta valor un resumen automático con IA?',
            en: 'Which deterministic checks are non-negotiable in our pipeline before allowing a merge, and where does an automated AI summary add real value?',
          },
        },
      ],
    },
    {
      id: 'mod-03',
      code: 'MÓDULO 03',
      shortTitle: {
        es: 'Review, Seguridad y Criterio',
        en: 'Review, Security & Ownership',
      },
      title: {
        es: 'Code Review, Seguridad y Responsabilidad',
        en: 'Code Review, Security & Accountability',
      },
      subtitle: {
        es: 'Acelerar PRs, proteger datos, evitar deuda oculta y consolidar ownership y criterio humano.',
        en: 'Speeding up PRs, protecting data, avoiding hidden debt, and enforcing human ownership & judgment.',
      },
      summaryBullets: {
        es: [
          'Pre-review asistido antes de abrir PR y criterio para revisar PRs con IA.',
          'Seguridad y privacidad: credenciales, .env y cuentas empresariales.',
          'Trampas y deuda oculta: complejidad, alucinaciones y falsa velocidad.',
          'Playbook mínimo del equipo y responsabilidad por commit/merge.',
          'Responsabilidad humana y toma de decisiones (criterio sobre automatización).',
        ],
        en: [
          'AI pre-review before opening PRs & criteria for reviewing AI PRs.',
          'Security & privacy: secrets, .env, proprietary code & enterprise tiers.',
          'Hidden debt & traps: complexity, API hallucinations & false speed.',
          'Minimum team playbook & non-transferable commit/merge ownership.',
          'Human accountability & decision-making (judgment over automation).',
        ],
      },
      topics: [
        {
          code: '03.1',
          layout: 'split-contrast',
          shortTitle: {
            es: '03.1 Code Review ágil',
            en: '03.1 Agile Code Review',
          },
          title: {
            es: 'Reducción de tiempos en Code Review',
            en: 'Cutting Code Review turnaround',
          },
          subtitle: {
            es: 'Pre-review asistido antes de abrir el PR y criterios para revisar PRs asistidos por IA.',
            en: 'AI pre-review before opening a PR and criteria for reviewing AI-assisted PRs.',
          },
          keyPoints: {
            es: [
              'El mayor desperdicio: revisar errores obvios o estilo.',
              'Pre-review del autor contra reglas antes del PR.',
              'El revisor humano se enfoca en arquitectura y negocio.',
              'PRs más chicos y limpios = aprobaciones más rápidas.',
            ],
            en: [
              'Biggest waste: humans flagging obvious bugs or style.',
              'Author runs AI pre-review against rules before PR.',
              'Human reviewers focus on architecture and domain.',
              'Smaller, cleaner PRs = faster merge cycles.',
            ],
          },
          comparison: {
            badLabel: { es: 'PR sin filtro previo', en: 'Unfiltered PR' },
            badItems: {
              es: [
                'Idas y vueltas por detalles evitables y código sin revisar.',
                'Fatiga del revisor frente a diffs largos y ruidosos.',
              ],
              en: [
                'Back-and-forth on avoidable issues and unvetted code.',
                'Reviewer fatigue on large, noisy diffs.',
              ],
            },
            goodLabel: { es: 'Pre-review + foco humano', en: 'Pre-review + human focus' },
            goodItems: {
              es: [
                'El autor limpia edge cases y estilo antes de abrir el PR.',
                'El revisor valida diseño, negocio y riesgos reales.',
              ],
              en: [
                'Author catches edge cases and style drift before opening PR.',
                'Reviewer validates design, business logic, and real risks.',
              ],
            },
          },
          promptExamples: {
            badPrompt: {
              es: '"Revisame este PR de 1.200 líneas."',
              en: '"Review this 1,200-line PR."',
            },
            badReason: {
              es: 'Sin criterios ni foco, la IA devuelve comentarios genéricos de formato y pasa por alto bugs reales.',
              en: 'Without criteria or focus, AI outputs generic formatting nitpicks and misses real bugs.',
            },
            goodPrompt: {
              es: '"Hacé un pre-review de este diff contra AGENTS.md buscando únicamente: edge cases no manejados, race conditions, N+1 queries y tests faltantes."',
              en: '"Pre-review this diff against AGENTS.md checking strictly for: unhandled edge cases, race conditions, N+1 queries, and missing tests."',
            },
            goodReason: {
              es: 'Filtro previo acotado antes de abrir el PR para que el revisor humano valide arquitectura y negocio.',
              en: 'Focused pre-PR gate so human reviewers spend time on architecture and business logic.',
            },
          },
          debatePrompt: {
            es: '¿Cuánto bajaría la fricción de nuestros PRs si cada autor hiciera un pre-review estructurado antes de asignar revisores?',
            en: 'How much PR friction would disappear if every author ran a structured pre-review before assigning reviewers?',
          },
        },
        {
          code: '03.2',
          layout: 'pillar-grid',
          diagramType: 'security',
          shortTitle: {
            es: '03.2 Seguridad y privacidad',
            en: '03.2 Security & privacy',
          },
          title: {
            es: 'Seguridad y privacidad',
            en: 'Security & data privacy',
          },
          subtitle: {
            es: 'Resguardo de credenciales, .env, PII y cuentas personales vs. enterprise.',
            en: 'Protecting secrets, .env, PII, and personal vs. enterprise tiers.',
          },
          keyPoints: {
            es: [
              'Jamás pegar API keys, .env, PII ni dumps en prompts.',
              'Cuentas gratuitas retienen datos; Enterprise aísla.',
              'Excluir rutas sensibles con .gitignore y .aiignore.',
              'Verificar paquetes sugeridos para evitar typosquatting.',
            ],
            en: [
              'Never paste API keys, .env, PII, or prod dumps.',
              'Free tiers may retain data; enterprise isolates it.',
              'Exclude sensitive paths via .gitignore and .aiignore.',
              'Verify suggested packages to prevent typosquatting.',
            ],
          },
          promptExamples: {
            badPrompt: {
              es: '"Te pego mi .env y el payload real del cliente con su DNI y tarjeta para ver por qué falla el webhook."',
              en: '"Here is my .env and the customer’s real PII payload to debug why the webhook fails."',
            },
            badReason: {
              es: 'Expone secretos y datos sensibles (PII) fuera de perímetro seguro.',
              en: 'Exposes credentials and customer PII outside approved security boundaries.',
            },
            goodPrompt: {
              es: '"Usando este payload anonimizado y nombres simbólicos de variables (STRIPE_KEY), ayudame a validar la firma HMAC del webhook en nuestro entorno enterprise."',
              en: '"Using this anonymized payload and symbolic env names (STRIPE_KEY), help me debug the webhook HMAC verification inside our enterprise tier."',
            },
            goodReason: {
              es: 'Anonimiza datos sensibles, usa placeholders y opera bajo cuenta empresarial aislada.',
              en: 'Anonymizes sensitive data, uses placeholders, and stays inside isolated enterprise tiers.',
            },
          },
          debatePrompt: {
            es: '¿Hoy todo el equipo opera bajo cuentas empresariales aprobadas o hay código propietario pasando por cuentas personales?',
            en: 'Is the entire team operating on approved enterprise tiers today, or is proprietary code going through personal accounts?',
          },
        },
        {
          code: '03.3',
          layout: 'diagram-focus',
          diagramType: 'tech-debt',
          shortTitle: {
            es: '03.3 Trampas y deuda oculta',
            en: '03.3 Traps & hidden debt',
          },
          title: {
            es: 'Trampas y deuda técnica oculta',
            en: 'Traps & hidden technical debt',
          },
          subtitle: {
            es: 'Complejidad difícil de mantener, alucinaciones y falsa velocidad.',
            en: 'Unmaintainable complexity, hallucinations, and the illusion of speed.',
          },
          keyPoints: {
            es: [
              '300 líneas en 10s no sirven si cuestan días debuggear.',
              'La IA duplica helpers en vez de reusar el repo.',
              'Ojo con métodos deprecados o flags inventados.',
              'El código simple es más mantenible que el "sofisticado".',
            ],
            en: [
              '300 lines in 10s is a loss if debugging takes days.',
              'AI invents new helpers instead of reusing repo utils.',
              'Watch for deprecated methods and invented flags.',
              'Simple code always beats "clever" AI output.',
            ],
          },
          promptExamples: {
            badPrompt: {
              es: '"Creá una arquitectura extensible con Factory, Strategy y Observer para validar este formulario de 3 campos."',
              en: '"Build an extensible Factory + Strategy + Observer architecture to validate this 3-field form."',
            },
            badReason: {
              es: 'Introduce sobre-ingeniería y abstracciones innecesarias difíciles de mantener.',
              en: 'Introduces over-engineering and unnecessary abstractions that hurt maintainability.',
            },
            goodPrompt: {
              es: '"Resolvé la validación de estos 3 campos de la forma más simple posible reutilizando nuestros helpers en src/utils/validation.ts; no agregues librerías ni abstracciones extra."',
              en: '"Validate these 3 fields in the simplest way possible reusing src/utils/validation.ts; do not add extra libraries or abstractions."',
            },
            goodReason: {
              es: 'Prioriza simplicidad y reuso de utilidades existentes del repositorio.',
              en: 'Prioritizes simplicity and reusing existing repository utilities.',
            },
          },
          debatePrompt: {
            es: '¿Ya nos pasó tener que reescribir código generado por IA porque era más complejo de entender que escribirlo de cero?',
            en: 'Have we already had to rewrite AI-generated code because it was harder to understand than writing it from scratch?',
          },
        },
        {
          code: '03.4',
          layout: 'pillar-grid',
          diagramType: 'playbook',
          shortTitle: {
            es: '03.4 Playbook y ownership',
            en: '03.4 Playbook & ownership',
          },
          title: {
            es: 'Playbook mínimo del equipo y ownership',
            en: 'Minimum team playbook & ownership',
          },
          subtitle: {
            es: 'Acuerdos del equipo y ownership intransferible sobre cada commit.',
            en: 'Team agreements and non-transferable ownership on every commit.',
          },
          keyPoints: {
            es: [
              'Ownership: "La IA lo generó" nunca es excusa.',
              'Contexto compartido: mantener AGENTS.md vivo por PR.',
              'Pre-review: validar diff y tests antes de asignar.',
              'Seguridad: cero secretos fuera de entorno enterprise.',
            ],
            en: [
              'Ownership: "AI generated it" is never an excuse.',
              'Shared context: keep AGENTS.md updated via PRs.',
              'Pre-review: verify diff and tests before assigning.',
              'Security: zero secrets outside enterprise tiers.',
            ],
          },
          promptExamples: {
            badPrompt: {
              es: '"La IA me generó este cambio y compiló, así que lo mergeo directo a main."',
              en: '"AI generated this change and it compiled, so I am merging straight to main."',
            },
            badReason: {
              es: 'Renuncia al ownership: que compile no significa que cumpla reglas, seguridad ni negocio.',
              en: 'Abandons ownership: compiling does not mean it meets business, security, or team standards.',
            },
            goodPrompt: {
              es: '"Resumime los riesgos de este cambio y generá un checklist de verificación (tests, rollback, impacto) para que pueda validarlo y asumir el merge con confianza."',
              en: '"Summarize the risks of this change and build a verification checklist (tests, rollback, impact) so I can validate and own the merge."',
            },
            goodReason: {
              es: 'Mantiene al developer como dueño total de cada commit y decisión.',
              en: 'Keeps the developer 100% accountable for every commit and decision.',
            },
          },
          debatePrompt: {
            es: '¿Qué acuerdo concreto de este playbook queremos adoptar desde mañana mismo como estándar del equipo?',
            en: 'Which concrete agreement from this playbook do we want to adopt tomorrow as our team standard?',
          },
        },
        {
          code: '03.5',
          layout: 'quote-spotlight',
          shortTitle: {
            es: '03.5 Responsabilidad y criterio',
            en: '03.5 Accountability & judgment',
          },
          title: {
            es: 'Responsabilidad y toma de decisiones',
            en: 'Accountability & decision-making',
          },
          subtitle: {
            es: 'Automatizar análisis no equivale a delegar autoridad ni responsabilidad técnica.',
            en: 'Automating analysis never means delegating authority or engineering accountability.',
          },
          keyPoints: {
            es: [
              'La IA aporta análisis estructurado de riesgos; el humano decide.',
              'Ninguna herramienta asume responsabilidad por un deploy en producción.',
            ],
            en: [
              'AI provides structured risk analysis; the human decides.',
              'No tool can ever be held accountable for a production deploy.',
            ],
          },
          quoteSpotlight: {
            quote: 'A computer can never be held accountable, therefore a computer must never make a management decision.',
            attribution: {
              es: 'IBM · Presentación interna de capacitación (1979)',
              en: 'IBM · Internal management training slide (1979)',
            },
            originLabel: {
              es: 'ORIGEN (IBM, 1979)',
              en: 'ORIGIN (IBM, 1979)',
            },
            originText: {
              es: 'Proviene de una célebre diapositiva de capacitación interna de IBM de 1979, diseñada para advertir a gerentes y equipos técnicos que automatizar cálculos o reportes nunca equivale a delegar la autoridad ni la responsabilidad.',
              en: 'Originated from a famous 1979 IBM internal training slide, created to remind managers and engineering teams that automating analysis or reports never means delegating authority or accountability.',
            },
            meaningLabel: {
              es: 'EN EL EQUIPO',
              en: 'FOR THE TEAM',
            },
            meaningText: {
              es: 'La IA asiste con datos y riesgos; la decisión final y su ownership siguen siendo humanos.',
              en: 'AI assists with data and risks; final decisions and ownership remain human.',
            },
          },
          promptExamples: {
            badPrompt: {
              es: '"Decidí vos si este PR está listo para desplegar a producción el viernes a la tarde."',
              en: '"Decide for me whether this PR is safe to deploy to production on Friday afternoon."',
            },
            badReason: {
              es: 'Delega una decisión de gestión y riesgo operativo a una herramienta sin responsabilidad.',
              en: 'Delegates an operational risk and management decision to an unaccountable tool.',
            },
            goodPrompt: {
              es: '"Evaluá qué módulos críticos toca este PR, qué cobertura de tests tiene y qué riesgos de rollback existen; yo tomo la decisión final de cuándo desplegar."',
              en: '"Assess which critical modules this PR touches, its test coverage, and rollback risks; I will make the final go/no-go deploy decision."',
            },
            goodReason: {
              es: 'La IA aporta análisis estructurado de riesgos; el humano decide y asume la responsabilidad.',
              en: 'AI provides structured risk analysis; the human decides and owns accountability.',
            },
          },
          debatePrompt: {
            es: '¿Dónde trazamos la línea roja entre lo que la IA puede sugerir automáticamente y lo que exige aprobación humana explícita?',
            en: 'Where do we draw the red line between what AI can suggest automatically and what requires explicit human sign-off?',
          },
        },
      ],
    },
  ] as WorkshopModule[],
  closingSection: {
    eyebrow: '08 · CIERRE & PRÓXIMOS PASOS',
    title: {
      es: 'De la charla a la práctica diaria',
      en: 'From workshop to daily practice',
    },
    subtitle: {
      es: 'La ventaja competitiva no está en usar la herramienta más nueva, sino en cómo el equipo acuerda trabajar con ella.',
      en: 'The competitive advantage is not in using the newest tool, but in how the team agrees to work with it.',
    },
    takeaways: {
      es: [
        {
          code: '01',
          label: 'CONTEXTO COMPARTIDO',
          text: 'Documentar reglas y estándares del repo (AGENTS.md) para que todo el equipo parta de la misma base.',
        },
        {
          code: '02',
          label: 'CRITERIO & RIGOR',
          text: 'Usar la IA para desglosar, entender código y detectar edge cases; validar siempre con evidencia y tests.',
        },
        {
          code: '03',
          label: 'OWNERSHIP HUMANO',
          text: 'Cada commit, PR y decisión técnica o de producto sigue teniendo un responsable humano claro.',
        },
      ],
      en: [
        {
          code: '01',
          label: 'SHARED CONTEXT',
          text: 'Document repo rules and standards (AGENTS.md) so the whole team starts from the same baseline.',
        },
        {
          code: '02',
          label: 'JUDGMENT & RIGOR',
          text: 'Use AI to break down work, read unfamiliar code, and catch edge cases; always verify with evidence and tests.',
        },
        {
          code: '03',
          label: 'HUMAN OWNERSHIP',
          text: 'Every commit, PR, and technical or product decision still has a clear human owner.',
        },
      ],
    },
    closingLine: {
      es: 'Gracias por participar · Espacio abierto para preguntas y acuerdos del equipo.',
      en: 'Thanks for joining · Open floor for Q&A and team agreements.',
    },
  },
  alignmentGuide: {
    eyebrow: '09 · ALINEACIÓN PREVIA (TECH LEAD)',
    title: {
      es: 'Preguntas clave para la reunión previa con el Líder Técnico',
      en: 'Key questions for the pre-workshop Tech Lead alignment call',
    },
    subtitle: {
      es: 'Relevamiento de contexto antes del workshop para calibrar ejemplos, dolores reales y expectativa de impacto en el equipo.',
      en: 'Context discovery prior to the workshop to calibrate real pain points and success criteria for the team.',
    },
    axes: [
      {
        id: 'stack',
        code: 'EJE 01',
        title: {
          es: 'Stack y herramientas',
          en: 'Stack & tooling',
        },
        questions: {
          es: [
            '¿Qué herramientas de IA usan hoy (Copilot, Cursor, Claude, ChatGPT, Gemini)?',
            '¿Qué tipo de licencias tienen actualmente (empresariales o personales)?',
            '¿Cómo está organizada su arquitectura y estructura de repositorios?',
          ],
          en: [
            'Which AI tools are currently in use (Copilot, Cursor, Claude, ChatGPT, Gemini)?',
            'What license tier do they have (enterprise or personal accounts)?',
            'How are their architecture and repositories structured?',
          ],
        },
      },
      {
        id: 'estimations',
        code: 'EJE 02',
        title: {
          es: 'Estimaciones',
          en: 'Estimations',
        },
        questions: {
          es: [
            '¿Cómo estiman actualmente las tareas y sprints?',
            '¿Dónde aparecen con mayor frecuencia los desvíos?',
            '¿Qué tan detallados y claros llegan los tickets al equipo?',
          ],
          en: [
            'How does the team currently estimate tasks and sprints?',
            'Where do estimation deviations happen most often?',
            'How detailed and unambiguous are incoming tickets?',
          ],
        },
      },
      {
        id: 'incidents',
        code: 'EJE 03',
        title: {
          es: 'Resolución de incidentes',
          en: 'Incident resolution',
        },
        questions: {
          es: [
            '¿Dónde se pierde más tiempo hoy (reproducción, logs, código ajeno, causa raíz)?',
            '¿Qué herramientas de observabilidad, logs y seguimiento utilizan?',
          ],
          en: [
            'Where is the most time lost today (reproduction, logs, unfamiliar code, root cause)?',
            'Which observability, logging, and issue-tracking tools do they use?',
          ],
        },
      },
      {
        id: 'review',
        code: 'EJE 04',
        title: {
          es: 'Code review',
          en: 'Code review',
        },
        questions: {
          es: [
            '¿Por qué se traban los PRs hoy (tamaño, falta de estándares, disponibilidad)?',
            '¿Ya detectaron problemas por código generado con IA sin criterio?',
          ],
          en: [
            'Why do PRs get stuck today (PR size, lack of standards, reviewer availability)?',
            'Have they already spotted issues caused by unvetted AI-generated code?',
          ],
        },
      },
      {
        id: 'docs',
        code: 'EJE 05',
        title: {
          es: 'Documentación de desarrollos',
          en: 'Development documentation',
        },
        questions: {
          es: [
            '¿Qué documentación mantienen hoy (READMEs, ADRs, OpenAPI/Swagger) y dónde sienten mayor desactualización?',
            '¿En qué parte de los desarrollos actuales ahorraría más tiempo documentar con IA?',
          ],
          en: [
            'What docs do they maintain today (READMEs, ADRs, OpenAPI/Swagger) and where do they go stale?',
            'Where in current developments would AI save the most documentation time?',
          ],
        },
      },
      {
        id: 'cicd',
        code: 'EJE 06',
        title: {
          es: 'CI/CD y automatización',
          en: 'CI/CD & automation',
        },
        questions: {
          es: [
            '¿Qué checks automáticos corren hoy en cada PR (tests, lint, typecheck, seguridad)?',
            '¿Qué parte del pipeline suele trabar entregas o generar fallos frecuentes?',
          ],
          en: [
            'Which automated checks run on every PR today (tests, lint, typecheck, security)?',
            'Which part of the pipeline slows down delivery or fails most often?',
          ],
        },
      },
      {
        id: 'outcome',
        code: 'EJE 07',
        title: {
          es: 'Expectativa de cierre',
          en: 'Success criteria',
        },
        questions: {
          es: [
            '¿Qué cambio concreto en el equipo marcaría el éxito del workshop?',
          ],
          en: [
            'What concrete change across the team would define workshop success?',
          ],
        },
      },
    ] as AlignmentAxis[],
  },
};

export const WORKSHOPS = [AI_ADOPTION_WORKSHOP];
export type WorkshopData = typeof AI_ADOPTION_WORKSHOP;
