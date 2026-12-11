import type { Lang } from './translations';
import type { WorkshopData } from './workshop';

export type ProposalCurrency = 'USD' | 'ARS' | 'EUR';
export type ProposalPrintTheme = 'dark' | 'light';

export interface ProposalMetadata {
  proposalNumber: string;
  issueDate: string;
  validUntilDays: number;
  clientCompany: string;
  clientLogoUrl?: string;
  clientContact: string;
  clientRole: string;
  modality: string;
  estimatedParticipants: string;
  totalDuration: string;
}

export interface ProposalPricingItem {
  id: string;
  title: string;
  description: string;
  included: boolean;
}

export interface ProposalModuleConfig {
  moduleId: string;
  enabled: boolean;
  duration: string;
  customNote: string;
}

export interface ProposalMethodologyStep {
  code: string;
  title: string;
  description: string;
}

export interface ProposalDeliverable {
  id: string;
  title: string;
  description: string;
}

export interface ProposalDraftState {
  version: number;
  currency: ProposalCurrency;
  printTheme: ProposalPrintTheme;
  priceLabel?: string;
  totalPrice: number;
  metadata: ProposalMetadata;
  executiveSummary: string;
  methodologySteps: ProposalMethodologyStep[];
  moduleConfigs: ProposalModuleConfig[];
  includedScope: string[];
  excludedScope: string[];
  pricingItems: ProposalPricingItem[];
  commercialTerms: string[];
}

export const PROPOSAL_SCHEMA_VERSION = 6;

const CURRENCY_CONFIG: Record<ProposalCurrency, { locale: string; symbol: string }> = {
  USD: { locale: 'en-US', symbol: 'USD' },
  ARS: { locale: 'es-AR', symbol: 'ARS' },
  EUR: { locale: 'de-DE', symbol: 'EUR' },
};

export function formatProposalAmount(amount: number, currency: ProposalCurrency): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  const formatted = new Intl.NumberFormat(CURRENCY_CONFIG[currency].locale, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(safe);
  return `${CURRENCY_CONFIG[currency].symbol} ${formatted}`;
}

export function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

const DEFAULT_DURATIONS_BY_INDEX = ['2 hs', '2 hs', '2 hs'];

export function createDefaultProposalState(workshop: WorkshopData, lang: Lang): ProposalDraftState {
  const isEs = lang === 'es';

  const moduleConfigs: ProposalModuleConfig[] = workshop.modules.map((mod, idx) => ({
    moduleId: mod.id,
    enabled: true,
    duration: DEFAULT_DURATIONS_BY_INDEX[idx] ?? '2 hs',
    customNote: '',
  }));

  return {
    version: PROPOSAL_SCHEMA_VERSION,
    currency: 'USD',
    printTheme: 'dark',
    priceLabel: isEs ? 'VALOR DEL WORKSHOP' : 'WORKSHOP VALUE',
    totalPrice: 1850,
    metadata: {
      proposalNumber: 'LB-WS-2026-01',
      issueDate: getTodayIsoDate(),
      validUntilDays: 30,
      clientCompany: isEs ? 'Empresa Cliente S.A.' : 'Client Company Inc.',
      clientContact: isEs ? 'Nombre y Apellido' : 'Full Name',
      clientRole: '',
      modality: isEs ? 'Remoto en vivo' : 'Live Remote',
      estimatedParticipants: isEs ? 'Hasta 10 personas' : 'Up to 10 participants',
      totalDuration: isEs
        ? '3 reuniones de 2 hs + reunión previa (30 min) + reunión de cierre (30 min)'
        : '3 x 2h sessions + 30 min discovery call + 30 min closing & sign-off',
    },
    executiveSummary: isEs
      ? 'Este workshop acompaña al equipo de ingeniería a pasar de un uso aislado e individual de herramientas de IA a un estándar compartido. Trabajamos sobre criterio técnico, contexto del repositorio, límites de seguridad y acuerdos concretos para destrabar estimaciones, code reviews e incidentes.'
      : 'This workshop guides your engineering team from isolated individual AI usage to a shared technical standard. We focus on engineering judgment, repository context, security boundaries, and concrete team agreements to unblock estimations, code reviews, and incident handling.',
    methodologySteps: isEs
      ? [
          {
            code: '01',
            title: 'Reunión Previa de Relevamiento (30 min)',
            description:
              'Encuentro inicial de media hora junto al cuestionario técnico para relevar el estado actual de la empresa, stack, dolores y herramientas de IA en uso.',
          },
          {
            code: '02',
            title: '3 Reuniones de Workshop (2 hs c/u)',
            description:
              'Tres sesiones en vivo expositivas y de debate técnico (6 horas totales, 1 módulo por encuentro) con casos reales, criterio de ingeniería y espacio de discusión.',
          },
          {
            code: '03',
            title: 'Reunión Posterior de Cierre & Conformidad (30 min)',
            description:
              'Encuentro final de media hora con referentes para validar la conformidad del cliente, revisar los acuerdos alcanzados por el equipo y cerrar el proceso.',
          },
        ]
      : [
          {
            code: '01',
            title: 'Pre-Session Discovery Call (30 min)',
            description:
              'Initial 30-minute meeting alongside the technical questionnaire to assess the company’s current state, stack, pain points, and active AI tools.',
          },
          {
            code: '02',
            title: '3 Live Workshop Sessions (2h each)',
            description:
              'Three interactive expository and technical debate sessions (6 hours total, 1 module per session) with real cases, engineering judgment, and peer discussion.',
          },
          {
            code: '03',
            title: 'Closing & Client Sign-Off Meeting (30 min)',
            description:
              'Final 30-minute follow-up meeting with stakeholders to confirm client satisfaction, review team agreements, and wrap up the engagement.',
          },
        ],
    moduleConfigs,
    includedScope: isEs
      ? [
          'Reunión previa de 30 minutos para relevamiento del estado actual de la empresa y cuestionario al Tech Lead.',
          'Adaptación de ejemplos y disparadores de debate al stack y dolores del equipo.',
          '3 reuniones en vivo de 2 horas cada una (6 horas totales) para hasta 10 personas, cubriendo los módulos seleccionados.',
          'Reunión posterior de cierre y conformidad del cliente (30 min) con repaso de acuerdos.',
        ]
      : [
          '30-minute pre-workshop discovery meeting to assess company state plus Tech Lead questionnaire.',
          'Tailoring of examples and debate prompts to your stack and team pain points.',
          '3 live sessions of 2 hours each (6 hours total) for up to 10 participants, covering all selected modules.',
          'Post-workshop 30-minute closing & client sign-off meeting reviewing team agreements.',
        ],
    excludedScope: isEs
      ? [
          'Desarrollo de código productivo o integración directa en repositorios del cliente.',
          'Provisión o pago de licencias de herramientas de IA (Cursor, Copilot, Claude, etc.).',
          'Consultoría continua o mentoría 1:1 posterior (cotizable por separado como follow-up).',
          'Auditoría formal de seguridad/compliance legal sobre proveedores LLM.',
        ]
      : [
          'Production software development or direct commits into client repositories.',
          'Provisioning or licensing fees for AI tools (Cursor, Copilot, Claude, etc.).',
          'Ongoing consulting or 1:1 follow-up coaching (available as a separate add-on).',
          'Formal legal/compliance security audit of third-party LLM vendors.',
        ],
    pricingItems: isEs
      ? [
          {
            id: 'item-discovery',
            title: '01 · Reunión Previa de Relevamiento (30 min)',
            description: 'Reunión inicial de media hora para relevar el estado de la empresa, cuestionario al Tech Lead y adaptación de casos.',
            included: true,
          },
          {
            id: 'item-delivery',
            title: '02 · Dictado del Workshop (3 reuniones de 2 hs)',
            description: 'Tres sesiones en vivo de 2 horas c/u (6 hs totales, 1 módulo por reunión) expositivas y de debate técnico.',
            included: true,
          },
          {
            id: 'item-closing',
            title: '03 · Reunión de Cierre & Conformidad (30 min)',
            description: 'Reunión posterior de 30 min para repaso de acuerdos y conformidad final del cliente.',
            included: true,
          },
        ]
      : [
          {
            id: 'item-discovery',
            title: '01 · Pre-Session Discovery Call (30 min)',
            description: 'Initial 30-minute meeting to assess company state, Tech Lead questionnaire, and case tailoring.',
            included: true,
          },
          {
            id: 'item-delivery',
            title: '02 · Live Workshop Sessions (3 x 2h)',
            description: 'Three 2-hour live expository and technical debate sessions (6h total, 1 module per session).',
            included: true,
          },
          {
            id: 'item-closing',
            title: '03 · Closing & Client Sign-Off Meeting (30 min)',
            description: 'Post-workshop 30-minute closing & client sign-off meeting reviewing team agreements.',
            included: true,
          },
        ],
    commercialTerms: isEs
      ? [
          'Forma de pago: 50% al confirmar la fecha de reserva y 50% al finalizar el workshop (contra conformidad).',
          'Facturación: Emisión de factura correspondiente según jurisdicción y moneda acordada.',
          'Reprogramación: Sin costo con aviso previo mínimo de 48 horas hábiles.',
          'Validez de la propuesta: 30 días corridos desde la fecha de emisión.',
        ]
      : [
          'Payment terms: 50% upon date confirmation and 50% upon workshop completion (sign-off).',
          'Invoicing: Formal invoice issued according to agreed jurisdiction and currency.',
          'Rescheduling: No additional cost with at least 48 business hours prior notice.',
          'Proposal validity: 30 calendar days from the issue date.',
        ],
  };
}
