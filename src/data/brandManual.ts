import type { Lang } from './translations';

export interface ColorToken {
  name: string;
  token: string;
  hex: string;
  usage: Record<Lang, string>;
}

export interface TypographyToken {
  name: string;
  className: string;
  font: string;
  size: string;
  lineHeight: string;
  weight: string;
  sample: Record<Lang, string>;
}

export interface RadiusToken {
  name: string;
  token: string;
  value: string;
  usage: Record<Lang, string>;
}

export interface SpacingToken {
  name: string;
  token: string;
  value: string;
}

export interface ColorDetailToken extends ColorToken {
  rgb: string;
  hsl: string;
  role: Record<Lang, string>;
}

export interface ColorProportion {
  label: Record<Lang, string>;
  percent: number;
  hex: string;
  textHex: string;
}

export interface ContrastPair {
  bgName: string;
  bgHex: string;
  fgName: string;
  fgHex: string;
  ratio: string;
  level: 'AAA' | 'AA' | 'AA Large' | 'FAIL';
}

export interface LogoDontCase {
  id: string;
  title: Record<Lang, string>;
  description: Record<Lang, string>;
}

export interface VoicePillar {
  id: string;
  code: string;
  title: Record<Lang, string>;
  description: Record<Lang, string>;
  example: Record<Lang, string>;
}

export const BRAND_CORE_COLORS: ColorToken[] = [
  {
    name: 'Brand Neon',
    token: 'brand-neon',
    hex: '#1CE783',
    usage: {
      es: 'Acento principal, CTAs primarios en dark mode, visor técnico y nodos del sello.',
      en: 'Primary accent, primary CTAs in dark mode, technical visor brackets, and seal nodes.',
    },
  },
  {
    name: 'Light Primary',
    token: 'light-primary',
    hex: '#006D3A',
    usage: {
      es: 'Acento de alto contraste para CTAs, links y etiquetas activas en modo claro.',
      en: 'High-contrast accent for CTAs, links, and active labels in light mode.',
    },
  },
  {
    name: 'Dark Primary',
    token: 'dark-primary',
    hex: '#81FFAC',
    usage: {
      es: 'Hover de acentos, eyebrows de sección y estados activos sobre superficies oscuras.',
      en: 'Accent hover state, section eyebrows, and active states on dark surfaces.',
    },
  },
];

export const DARK_SURFACE_COLORS: ColorToken[] = [
  {
    name: 'Dark Surface / Background',
    token: 'dark-surface',
    hex: '#181B22',
    usage: { es: 'Fondo principal de la aplicación.', en: 'Main application background.' },
  },
  {
    name: 'Container Lowest',
    token: 'dark-surface-container-lowest',
    hex: '#12151B',
    usage: { es: 'Header, footer, inputs y visor técnico.', en: 'Header, footer, inputs, and tech visor.' },
  },
  {
    name: 'Container Low',
    token: 'dark-surface-container-low',
    hex: '#20242D',
    usage: { es: 'Tarjetas de proyectos, servicios y timeline.', en: 'Project cards, services, and timeline.' },
  },
  {
    name: 'Container',
    token: 'dark-surface-container',
    hex: '#262A34',
    usage: { es: 'Badges, botones secundarios y monograma.', en: 'Badges, secondary buttons, and monogram.' },
  },
  {
    name: 'On Surface',
    token: 'dark-on-surface',
    hex: '#E2E2E9',
    usage: { es: 'Texto principal y titulares.', en: 'Primary text and headings.' },
  },
  {
    name: 'On Surface Variant',
    token: 'dark-on-surface-variant',
    hex: '#BACBBB',
    usage: { es: 'Texto secundario y descripciones.', en: 'Secondary text and descriptions.' },
  },
  {
    name: 'Outline Variant',
    token: 'dark-outline-variant',
    hex: '#3B4A3E',
    usage: { es: 'Bordes estructurales de tarjetas y divisores.', en: 'Structural card borders and dividers.' },
  },
];

export const LIGHT_SURFACE_COLORS: ColorToken[] = [
  {
    name: 'Light Surface',
    token: 'light-surface',
    hex: '#F9F9FF',
    usage: { es: 'Fondo principal en modo claro.', en: 'Main background in light mode.' },
  },
  {
    name: 'Container Lowest',
    token: 'light-surface-container-lowest',
    hex: '#FFFFFF',
    usage: { es: 'Header, inputs, visor técnico y modales.', en: 'Header, inputs, tech visor, and modals.' },
  },
  {
    name: 'Container Low',
    token: 'light-surface-container-low',
    hex: '#F3F3FA',
    usage: { es: 'Tarjetas de contenido y formularios.', en: 'Content cards and forms.' },
  },
  {
    name: 'Container',
    token: 'light-surface-container',
    hex: '#EDEDF4',
    usage: { es: 'Badges y botones secundarios.', en: 'Badges and secondary buttons.' },
  },
  {
    name: 'On Surface',
    token: 'light-on-surface',
    hex: '#1A1C21',
    usage: { es: 'Texto principal y titulares.', en: 'Primary text and headings.' },
  },
  {
    name: 'On Surface Variant',
    token: 'light-on-surface-variant',
    hex: '#3B4A3E',
    usage: { es: 'Texto secundario y descripciones.', en: 'Secondary text and descriptions.' },
  },
  {
    name: 'Outline Variant',
    token: 'light-outline-variant',
    hex: '#BACBBB',
    usage: { es: 'Bordes estructurales y divisores.', en: 'Structural borders and dividers.' },
  },
];

export const TYPOGRAPHY_SCALE: TypographyToken[] = [
  {
    name: 'Display Large',
    className: 'font-display text-display-lg',
    font: 'Red Hat Text',
    size: '48px (32px mobile)',
    lineHeight: '54px',
    weight: '700',
    sample: {
      es: 'Productos digitales & sistemas UI.',
      en: 'Digital products & UI systems.',
    },
  },
  {
    name: 'Headline Large',
    className: 'font-headline text-headline-lg',
    font: 'Red Hat Text',
    size: '34px (26px mobile)',
    lineHeight: '40px',
    weight: '600',
    sample: {
      es: 'Donde el negocio se une al código.',
      en: 'Where business meets clean code.',
    },
  },
  {
    name: 'Title Large',
    className: 'font-headline text-title-lg',
    font: 'Red Hat Text / Instrument Sans',
    size: '20px',
    lineHeight: '28px',
    weight: '600',
    sample: {
      es: 'Arquitectura modular escalable',
      en: 'Scalable modular architecture',
    },
  },
  {
    name: 'Body Large',
    className: 'font-body text-body-lg',
    font: 'Instrument Sans',
    size: '16px',
    lineHeight: '24px',
    weight: '400',
    sample: {
      es: 'Diseño de interfaces de alto contraste con foco en claridad, velocidad y precisión técnica.',
      en: 'High-contrast interface design focused on clarity, speed, and technical precision.',
    },
  },
  {
    name: 'Mono Medium / Label Small',
    className: 'font-mono text-mono-md',
    font: 'Red Hat Mono',
    size: '13px / 11px',
    lineHeight: '20px / 16px',
    weight: '500',
    sample: {
      es: 'SYS // V2.0 · 01 · COMPONENT_SPEC',
      en: 'SYS // V2.0 · 01 · COMPONENT_SPEC',
    },
  },
];

export const RADIUS_TOKENS: RadiusToken[] = [
  {
    name: 'Small',
    token: 'rounded-sm',
    value: '2px',
    usage: { es: 'Badges, tags mono, monograma LB.', en: 'Badges, mono tags, LB monogram.' },
  },
  {
    name: 'Default',
    token: 'rounded',
    value: '4px',
    usage: { es: 'Botones, tarjetas, inputs y contenedores.', en: 'Buttons, cards, inputs, and containers.' },
  },
  {
    name: 'Medium',
    token: 'rounded-md',
    value: '6px',
    usage: { es: 'Visor técnico principal y modales.', en: 'Main tech visor and modals.' },
  },
  {
    name: 'Large',
    token: 'rounded-lg',
    value: '8px',
    usage: { es: 'Paneles destacados.', en: 'Featured panels.' },
  },
  {
    name: 'Full',
    token: 'rounded-full',
    value: '9999px',
    usage: { es: 'Indicadores de estado y avatares circulares.', en: 'Status dots and circular avatars.' },
  },
];

export const SPACING_TOKENS: SpacingToken[] = [
  { name: 'gutter-xs', token: 'p-gutter-xs / gap-gutter-xs', value: '4px' },
  { name: 'gutter-sm', token: 'p-gutter-sm / gap-gutter-sm', value: '8px' },
  { name: 'gutter-md', token: 'p-gutter-md / gap-gutter-md', value: '16px' },
  { name: 'gutter-lg', token: 'p-gutter-lg / gap-gutter-lg', value: '24px' },
  { name: 'gutter-xl', token: 'p-gutter-xl / gap-gutter-xl', value: '32px' },
  { name: 'section', token: 'py-section', value: '64px' },
  { name: 'page-margin', token: 'px-page-margin', value: '24px' },
];

export const BRAND_HERO_COLORS: ColorDetailToken[] = [
  {
    name: 'Brand Neon',
    token: 'brand-neon',
    hex: '#1CE783',
    rgb: '28, 231, 131',
    hsl: '150°, 81%, 51%',
    role: { es: 'Acento principal (Dark Mode)', en: 'Primary Accent (Dark Mode)' },
    usage: {
      es: 'CTAs primarios en modo oscuro, nodos del sello hexagonal, brackets .tech-visor y estados activos.',
      en: 'Primary CTAs in dark mode, hexagonal seal nodes, .tech-visor brackets, and active states.',
    },
  },
  {
    name: 'Light Primary',
    token: 'light-primary',
    hex: '#006D3A',
    rgb: '0, 109, 58',
    hsl: '152°, 100%, 21%',
    role: { es: 'Acento accesible (Light Mode)', en: 'Accessible Accent (Light Mode)' },
    usage: {
      es: 'Acento de alto contraste (6.3:1) para botones, links, eyebrows y bordes activos sobre fondos claros.',
      en: 'High-contrast accent (6.3:1) for buttons, links, eyebrows, and active borders on light surfaces.',
    },
  },
];

export const COLOR_PROPORTIONS: ColorProportion[] = [
  {
    label: { es: 'Superficies Base', en: 'Base Surfaces' },
    percent: 60,
    hex: '#181B22',
    textHex: '#E2E2E9',
  },
  {
    label: { es: 'Contenedores & Cards', en: 'Containers & Cards' },
    percent: 25,
    hex: '#20242D',
    textHex: '#E2E2E9',
  },
  {
    label: { es: 'Texto & Bordes', en: 'Text & Borders' },
    percent: 10,
    hex: '#3B4A3E',
    textHex: '#E2E2E9',
  },
  {
    label: { es: 'Acento Brand Neon', en: 'Brand Neon Accent' },
    percent: 5,
    hex: '#1CE783',
    textHex: '#12151B',
  },
];

export const CONTRAST_MATRIX: ContrastPair[] = [
  { bgName: 'Dark Surface', bgHex: '#181B22', fgName: 'On Surface', fgHex: '#E2E2E9', ratio: '13.4:1', level: 'AAA' },
  { bgName: 'Dark Surface', bgHex: '#181B22', fgName: 'Brand Neon', fgHex: '#1CE783', ratio: '10.6:1', level: 'AAA' },
  { bgName: 'Dark Surface', bgHex: '#181B22', fgName: 'On Variant', fgHex: '#BACBBB', ratio: '9.8:1', level: 'AAA' },
  { bgName: 'Light Surface', bgHex: '#F9F9FF', fgName: 'On Surface', fgHex: '#1A1C21', ratio: '16.2:1', level: 'AAA' },
  { bgName: 'Light Surface', bgHex: '#F9F9FF', fgName: 'Light Primary', fgHex: '#006D3A', ratio: '6.3:1', level: 'AA' },
  { bgName: 'Brand Neon', bgHex: '#1CE783', fgName: 'Container Lowest', fgHex: '#12151B', ratio: '11.4:1', level: 'AAA' },
  { bgName: 'Light Primary', bgHex: '#006D3A', fgName: 'Pure White', fgHex: '#FFFFFF', ratio: '6.6:1', level: 'AA' },
  { bgName: 'Light Surface', bgHex: '#F9F9FF', fgName: 'Brand Neon', fgHex: '#1CE783', ratio: '1.6:1', level: 'FAIL' },
];

export const LOGO_DONTS: LogoDontCase[] = [
  {
    id: 'stretch',
    title: { es: 'No deformar proporciones', en: 'Do not stretch or squash' },
    description: { es: 'Mantener siempre la relación 1:1 del sello hexagonal.', en: 'Always preserve the 1:1 aspect ratio of the seal.' },
  },
  {
    id: 'rotate',
    title: { es: 'No rotar ni inclinar', en: 'Do not rotate or skew' },
    description: { es: 'El eje vertical de nodos debe permanecer a 0°.', en: 'The vertical node axis must remain at 0°.' },
  },
  {
    id: 'low-contrast',
    title: { es: 'No usar sin contraste', en: 'Avoid low-contrast pairs' },
    description: { es: 'Evitar Brand Neon sobre fondos blancos o grises claros.', en: 'Never place Brand Neon directly on white surfaces.' },
  },
  {
    id: 'glow',
    title: { es: 'No agregar sombras difusas', en: 'No heavy drop shadows' },
    description: { es: 'La estética es plana y técnica; evitar glow excesivo.', en: 'Keep edges crisp and flat without heavy blur shadows.' },
  },
  {
    id: 'outline-only',
    title: { es: 'No vaciar ni invertir trazos', en: 'Do not alter stroke weights' },
    description: { es: 'Respetar el grosor de trazo y relleno estructural.', en: 'Preserve original stroke thickness and container fill.' },
  },
  {
    id: 'rearrange',
    title: { es: 'No desarmar el lockup', en: 'Do not rearrange lockup' },
    description: { es: 'No separar ni desalinear el punto neón de LB.', en: 'Never detach or misalign the accent period in LB.' },
  },
  {
    id: 'busy-bg',
    title: { es: 'No usar sobre fondos ruidosos', en: 'Avoid busy backgrounds' },
    description: { es: 'Usar siempre un contenedor sólido o overlay oscuro.', en: 'Always place over solid surfaces or dark overlays.' },
  },
  {
    id: 'crop',
    title: { es: 'No recortar el hexágono', en: 'Do not crop the hexagon' },
    description: { es: 'Respetar el área de seguridad 1x en los 4 lados.', en: 'Respect the 1x clearspace margin on all four sides.' },
  },
];

export const VOICE_PILLARS: VoicePillar[] = [
  {
    id: 'technical',
    code: '01 // PRECISION',
    title: { es: 'Técnico & Preciso', en: 'Technical & Precise' },
    description: {
      es: 'Hablamos con terminología real de producto, arquitectura y diseño de sistemas. Evitamos adjetivos vacíos.',
      en: 'We speak with real product, architecture, and systems terminology. No fluff or empty buzzwords.',
    },
    example: {
      es: '"Arquitectura modular con tokens WCAG AA y latencia de interacción < 100ms."',
      en: '"Modular architecture with WCAG AA tokens and < 100ms interaction latency."',
    },
  },
  {
    id: 'direct',
    code: '02 // CLARITY',
    title: { es: 'Directo & Sin Relleno', en: 'Direct & Concise' },
    description: {
      es: 'Cada titular comunica valor en menos de 6 palabras. Microcopy accionable en botones, badges y estados.',
      en: 'Every headline communicates value in under 6 words. Actionable microcopy across buttons and states.',
    },
    example: {
      es: '"Donde el negocio se une al código."',
      en: '"Where business meets clean code."',
    },
  },
  {
    id: 'product',
    code: '03 // IMPACT',
    title: { es: 'Orientado a Producto', en: 'Product-Driven' },
    description: {
      es: 'Conectamos decisiones de UI e ingeniería con métricas de negocio, conversión y experiencia de usuario.',
      en: 'We connect UI and engineering decisions directly to business metrics, conversion, and UX.',
    },
    example: {
      es: '"Reducción del 38% en tiempo de onboarding mediante flujos guiados."',
      en: '"38% reduction in onboarding time via guided flows."',
    },
  },
];

export function generateBrandManualMarkdown(lang: Lang): string {
  const isEs = lang === 'es';
  return `# LB. — ${isEs ? 'Manual de Marca y Sistema de Diseño (AI-Ready Spec)' : 'Brand Manual & Design System (AI-Ready Spec)'}

> **${isEs ? 'Identidad' : 'Identity'}:** Leo Benveniste (Leonardo Benveniste) — \`LB.\`
> **${isEs ? 'Posicionamiento' : 'Positioning'}:** Product Owner · Senior Frontend · UI/UX & AI
> **${isEs ? 'Estética' : 'Aesthetic'}:** ${isEs ? 'Minimalismo técnico de alto contraste, geometría hexagonal, retícula ortogonal de puntos y acento neón.' : 'High-contrast technical minimalism, hexagonal geometry, orthogonal dot-matrix grid, and neon accent.'}

---

## 1. ${isEs ? 'Paleta de Colores (Design Tokens)' : 'Color Palette (Design Tokens)'}

### ${isEs ? 'Acentos de Marca' : 'Brand Accents'}
- **Brand Neon** (\`brand-neon\`): \`#1CE783\`
- **Light Primary** (\`light-primary\`): \`#006D3A\`
- **Dark Primary** (\`dark-primary\`): \`#81FFAC\`

### ${isEs ? 'Modo Oscuro (Por defecto)' : 'Dark Mode (Default)'}
- \`dark-surface\` / \`dark-background\`: \`#181B22\`
- \`dark-surface-container-lowest\`: \`#12151B\`
- \`dark-surface-container-low\`: \`#20242D\`
- \`dark-surface-container\`: \`#262A34\`
- \`dark-surface-container-high\`: \`#2E333E\`
- \`dark-on-surface\`: \`#E2E2E9\`
- \`dark-on-surface-variant\`: \`#BACBBB\`
- \`dark-outline-variant\`: \`#3B4A3E\`

### ${isEs ? 'Modo Claro' : 'Light Mode'}
- \`light-surface\`: \`#F9F9FF\`
- \`light-surface-container-lowest\`: \`#FFFFFF\`
- \`light-surface-container-low\`: \`#F3F3FA\`
- \`light-surface-container\`: \`#EDEDF4\`
- \`light-on-surface\`: \`#1A1C21\`
- \`light-on-surface-variant\`: \`#3B4A3E\`
- \`light-outline-variant\`: \`#BACBBB\`

---

## 2. ${isEs ? 'Tipografía' : 'Typography'}

- **Display / Headline (\`font-display\`, \`font-headline\`):** \`"Red Hat Text", sans-serif\` (Weights: 500, 600, 700)
- **Body / UI (\`font-body\`, \`font-title\`, \`font-label\`):** \`"Instrument Sans", sans-serif\` (Weights: 400, 500, 600)
- **Technical / Metadata (\`font-mono\`):** \`"Red Hat Mono", monospace\` (Weights: 400, 500)

### ${isEs ? 'Escala Tipográfica' : 'Type Scale'}
- \`display-lg\`: \`48px / 54px\`, letter-spacing \`-1px\`, weight \`700\` (mobile: \`32px / 38px\`)
- \`headline-lg\`: \`34px / 40px\`, letter-spacing \`-0.5px\`, weight \`600\` (mobile: \`26px / 32px\`)
- \`headline-md\`: \`24px / 30px\`, letter-spacing \`-0.25px\`, weight \`600\`
- \`title-lg\`: \`20px / 28px\`, weight \`600\`
- \`title-md\`: \`16px / 24px\`, weight \`600\`
- \`body-lg\`: \`16px / 24px\`, weight \`400\`
- \`body-md\`: \`14px / 21px\`, weight \`400\`
- \`label-sm\`: \`11px / 16px\`, letter-spacing \`0.5px\`, uppercase mono
- \`mono-md\`: \`13px / 20px\`, weight \`500\`

---

## 3. ${isEs ? 'Bordes, Radios y Espaciado' : 'Borders, Radii & Spacing'}

### Border Radius
- \`rounded-sm\`: \`2px\` (badges, monogram, tags)
- \`rounded\`: \`4px\` (buttons, cards, inputs)
- \`rounded-md\`: \`6px\` (tech-visor containers, modals)
- \`rounded-lg\`: \`8px\` (panels)
- \`rounded-full\`: \`9999px\` (status dots, circular frames)

### Spacing Tokens
- \`gutter-xs\`: \`4px\` | \`gutter-sm\`: \`8px\` | \`gutter-md\`: \`16px\` | \`gutter-lg\`: \`24px\` | \`gutter-xl\`: \`32px\`
- \`page-margin\`: \`24px\` | \`section\`: \`64px\`

---

## 4. ${isEs ? 'Formas Geométricas y Patrones CSS' : 'Geometric Shapes & CSS Patterns'}

### ${isEs ? 'Sello Hexagonal LB. (SVG)' : 'Hexagonal LB. Seal (SVG)'}
\`\`\`html
<svg viewBox="0 0 192 192" fill="none">
  <polygon points="96,8 174,52 174,140 96,184 18,140 18,52" fill="#20242D" stroke="#1CE783" stroke-width="2.5" />
  <polygon points="96,22 162,59 162,133 96,170 30,133 30,59" stroke="#3B4A3E" stroke-width="1.25" />
  <rect x="93" y="5" width="6" height="6" fill="#1CE783" />
  <rect x="93" y="181" width="6" height="6" fill="#1CE783" />
</svg>
\`\`\`

### ${isEs ? 'Utilidades CSS Clave' : 'Key CSS Utilities'}
\`\`\`css
/* Orthogonal Dot Matrix */
.bg-dot-matrix {
  background-image: radial-gradient(#2E333E 1.25px, transparent 1.25px);
  background-size: 24px 24px;
}

/* Tech Visor Corner Brackets */
.tech-visor { position: relative; }
.tech-visor::before, .tech-visor::after {
  content: ''; position: absolute; width: 12px; height: 12px;
  border-color: #1CE783; border-style: solid; pointer-events: none;
}
.tech-visor::before { top: -1px; left: -1px; border-width: 2px 0 0 2px; }
.tech-visor::after { bottom: -1px; right: -1px; border-width: 0 2px 2px 0; }

/* Hexagonal Clip Path */
.clip-hex {
  clip-path: polygon(50% 2%, 94% 26%, 94% 74%, 50% 98%, 6% 74%, 6% 26%);
}
\`\`\`

---

## 5. ${isEs ? 'Componentes UI de Referencia (`src/components/ui`)' : 'Reference UI Components (`src/components/ui`)'}

- **\`Button\`:** \`size="sm" (h-9) | "md" (h-10) | "lg" (h-11)\`, \`variant="primary" | "secondary" | "outline" | "ghost"\`.
- **\`IconButton\`:** \`size="sm" (36x36px · w-9 h-9) | "md" (40x40px · w-10 h-10)\`.
- **\`SegmentedControl\`:** \`h-9\` (36px), ${isEs ? 'alineado con IconButton en barras de control' : 'height-matched with IconButton in toolbars'}.
- **\`Badge\`:** \`variant="status" | "category" | "tag" | "accent"\`, \`font-mono text-label-sm uppercase rounded-sm\`.
- **\`Card\`:** \`variant="default" | "visor" (.tech-visor) | "dashed"\`, \`p-gutter-lg rounded\`.
- **\`Input\` & \`Textarea\`:** \`h-10\` (${isEs ? 'input simple' : 'single-line input'}), \`rounded border-outline-variant focus:border-brand-neon\`.
- **\`CollapsibleSidebar\`:** ${isEs ? 'Sidebar colapsable de 264px (overlay en móvil, inline en desktop)' : '264px collapsible sidebar (overlay on mobile, inline on desktop)'}.
- **\`LBSeal\`:** ${isEs ? 'Sello hexagonal LB. en tamaños `sm | md | lg`' : 'Hexagonal LB. seal in `sm | md | lg` sizes'}.
- **${isEs ? 'Transiciones' : 'Transitions'}:** \`state-change: 100ms ease-out\`, \`surface-enter: 220ms cubic-bezier(0.2, 0, 0, 1)\`.
`;
}
