import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  Clock,
  ImagePlus,
  Layers,
  MinusCircle,
  Plus,
  Printer,
  Trash2,
  Users,
} from 'lucide-react';
import { PROFILE } from '../../data/profile';
import type { Lang } from '../../data/translations';
import type { WorkshopData } from '../../data/workshop';
import {
  createDefaultProposalState,
  formatProposalAmount,
  PROPOSAL_SCHEMA_VERSION,
  type ProposalCurrency,
  type ProposalDraftState,
  type ProposalPrintTheme,
} from '../../data/workshopProposal';
import { LBSeal } from '../LBSeal';
import { Badge, Button, Input, SegmentedControl, Textarea } from '../ui';

interface WorkshopProposalProps {
  workshop: WorkshopData;
  lang: Lang;
  onBack: () => void;
}

const storageKeyFor = (workshopId: string) => `workshop-proposal-draft-${workshopId}`;

function loadDraftState(workshop: WorkshopData, lang: Lang): ProposalDraftState {
  const fallback = createDefaultProposalState(workshop, lang);
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(storageKeyFor(workshop.id));
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<ProposalDraftState>;
    if (parsed.version !== PROPOSAL_SCHEMA_VERSION) return fallback;
    return {
      ...fallback,
      ...parsed,
      metadata: {
        ...fallback.metadata,
        ...(parsed.metadata ?? {}),
      },
      moduleConfigs:
        Array.isArray(parsed.moduleConfigs) && parsed.moduleConfigs.length > 0
          ? workshop.modules.map((mod, idx) => {
              const existing = parsed.moduleConfigs?.find((c) => c.moduleId === mod.id);
              return existing ?? fallback.moduleConfigs[idx];
            })
          : fallback.moduleConfigs,
      pricingItems:
        Array.isArray(parsed.pricingItems) && parsed.pricingItems.length > 0
          ? parsed.pricingItems
          : fallback.pricingItems,
    };
  } catch {
    return fallback;
  }
}

const ProposalPageBackdrop: React.FC<{
  variant: 'cover' | 'page2' | 'page3';
  isLightDoc: boolean;
}> = ({ variant, isLightDoc }) => {
  const green = isLightDoc ? '#006D3A' : '#22E584';
  const gold = isLightDoc ? '#8C6D23' : '#C5A059';

  if (variant === 'cover') {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {/* Top-right triple hexagon + circuit lines */}
        <svg
          viewBox="0 0 260 260"
          fill="none"
          className={`absolute -top-20 -right-16 w-[380px] h-[380px] ${
            isLightDoc ? 'opacity-[0.12]' : 'opacity-[0.16]'
          }`}
        >
          <polygon points="130,14 230,72 230,188 130,246 30,188 30,72" stroke={green} strokeWidth="1.2" strokeDasharray="6 6" />
          <polygon points="130,42 206,86 206,174 130,218 54,174 54,86" stroke={gold} strokeWidth="0.9" />
          <polygon points="130,70 182,100 182,160 130,190 78,160 78,100" stroke={green} strokeWidth="0.7" strokeDasharray="3 4" />
          <line x1="14" y1="130" x2="54" y2="130" stroke={green} strokeWidth="0.8" />
          <line x1="130" y1="14" x2="130" y2="42" stroke={gold} strokeWidth="0.8" />
          <circle cx="30" cy="72" r="3" fill={green} />
          <circle cx="206" cy="174" r="2.5" fill={gold} />
          <circle cx="130" cy="246" r="2.5" fill={green} />
        </svg>

        {/* Bottom-left interlocking hexagon + diagonal vectors */}
        <svg
          viewBox="0 0 240 240"
          fill="none"
          className={`absolute -bottom-24 -left-20 w-[340px] h-[340px] ${
            isLightDoc ? 'opacity-[0.1]' : 'opacity-[0.13]'
          }`}
        >
          <polygon points="120,14 212,67 212,173 120,226 28,173 28,67" stroke={gold} strokeWidth="1.2" />
          <polygon points="120,46 184,83 184,157 120,194 56,157 56,83" stroke={green} strokeWidth="0.9" strokeDasharray="5 5" />
          <line x1="28" y1="173" x2="184" y2="83" stroke={gold} strokeWidth="0.6" strokeDasharray="3 5" />
          <circle cx="212" cy="67" r="3" fill={gold} />
          <circle cx="56" cy="157" r="2.5" fill={green} />
        </svg>

        {/* Center subtle hexagonal halo framing PREPARADO PARA */}
        <svg
          viewBox="0 0 320 320"
          fill="none"
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] ${
            isLightDoc ? 'opacity-[0.045]' : 'opacity-[0.055]'
          }`}
        >
          <polygon points="160,18 282,88 282,232 160,302 38,232 38,88" stroke={green} strokeWidth="1.1" />
          <polygon points="160,48 256,104 256,216 160,272 64,216 64,104" stroke={gold} strokeWidth="0.8" strokeDasharray="4 6" />
        </svg>

        {/* Subtle architectural corner ticks */}
        <svg viewBox="0 0 40 40" fill="none" className={`absolute top-6 left-6 w-6 h-6 ${isLightDoc ? 'opacity-25' : 'opacity-30'}`}>
          <path d="M1 14V1H14" stroke={green} strokeWidth="1.5" />
        </svg>
        <svg viewBox="0 0 40 40" fill="none" className={`absolute bottom-6 right-6 w-6 h-6 ${isLightDoc ? 'opacity-25' : 'opacity-30'}`}>
          <path d="M39 26V39H26" stroke={gold} strokeWidth="1.5" />
        </svg>
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Interior page corner hexagon watermark */}
      <svg
        viewBox="0 0 200 200"
        fill="none"
        className={`absolute ${
          variant === 'page2' ? '-top-20 -right-16' : '-bottom-20 -right-16'
        } w-[250px] h-[250px] ${isLightDoc ? 'opacity-[0.055]' : 'opacity-[0.075]'}`}
      >
        <polygon points="100,12 178,56 178,144 100,188 22,144 22,56" stroke={green} strokeWidth="1.1" strokeDasharray="5 5" />
        <polygon points="100,38 154,69 154,131 100,162 46,131 46,69" stroke={gold} strokeWidth="0.8" />
      </svg>

      {/* Opposite corner subtle accent */}
      <svg
        viewBox="0 0 160 160"
        fill="none"
        className={`absolute ${
          variant === 'page2' ? '-bottom-16 -left-16' : '-top-16 -left-16'
        } w-[200px] h-[200px] ${isLightDoc ? 'opacity-[0.045]' : 'opacity-[0.06]'}`}
      >
        <polygon points="80,10 140,45 140,115 80,150 20,115 20,45" stroke={gold} strokeWidth="1" />
      </svg>
    </div>
  );
};

export const WorkshopProposal: React.FC<WorkshopProposalProps> = ({ workshop, lang, onBack }) => {
  const isEs = lang === 'es';
  const [draft, setDraft] = useState<ProposalDraftState>(() => loadDraftState(workshop, lang));
  const [editorMode, setEditorMode] = useState<'split' | 'preview'>('split');
  const [activeEditorTab, setActiveEditorTab] = useState<
    'client' | 'methodology' | 'syllabus' | 'scope' | 'pricing' | 'terms'
  >('client');
  const [isExportingPdf, setIsExportingPdf] = useState(false);

  // Sync if workshop changes
  useEffect(() => {
    setDraft(loadDraftState(workshop, lang));
  }, [workshop, lang]);

  // Persist draft automatically
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(storageKeyFor(workshop.id), JSON.stringify(draft));
    } catch {
      // ignore storage quota errors
    }
  }, [draft, workshop.id]);

  const activeModules = useMemo(() => {
    return workshop.modules
      .map((mod) => {
        const cfg = draft.moduleConfigs.find((c) => c.moduleId === mod.id);
        return {
          module: mod,
          enabled: cfg ? cfg.enabled : true,
          duration: cfg?.duration ?? '45 min',
          customNote: cfg?.customNote ?? '',
        };
      })
      .filter((item) => item.enabled);
  }, [workshop.modules, draft.moduleConfigs]);

  const totalInvestment = Number(draft.totalPrice) || 0;

  const updateMetadata = <K extends keyof ProposalDraftState['metadata']>(
    key: K,
    value: ProposalDraftState['metadata'][K]
  ) => {
    setDraft((prev) => ({
      ...prev,
      metadata: {
        ...prev.metadata,
        [key]: value,
      },
    }));
  };

  const handleClientLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateMetadata('clientLogoUrl', reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const updateMethodologyStep = (
    index: number,
    patch: Partial<ProposalDraftState['methodologySteps'][number]>
  ) => {
    setDraft((prev) => ({
      ...prev,
      methodologySteps: prev.methodologySteps.map((step, i) =>
        i === index ? { ...step, ...patch } : step
      ),
    }));
  };

  const addMethodologyStep = () => {
    const nextCode = String(draft.methodologySteps.length + 1).padStart(2, '0');
    setDraft((prev) => ({
      ...prev,
      methodologySteps: [
        ...prev.methodologySteps,
        {
          code: nextCode,
          title: isEs ? 'Nueva etapa' : 'New step',
          description: isEs ? 'Descripción de la etapa.' : 'Step description.',
        },
      ],
    }));
  };

  const removeMethodologyStep = (index: number) => {
    setDraft((prev) => ({
      ...prev,
      methodologySteps: prev.methodologySteps.filter((_, i) => i !== index),
    }));
  };

  const updateModuleConfig = (
    moduleId: string,
    patch: Partial<{ enabled: boolean; duration: string; customNote: string }>
  ) => {
    setDraft((prev) => ({
      ...prev,
      moduleConfigs: prev.moduleConfigs.map((cfg) =>
        cfg.moduleId === moduleId ? { ...cfg, ...patch } : cfg
      ),
    }));
  };

  const handlePrint = async () => {
    if (import.meta.env.DEV) {
      setIsExportingPdf(true);
      try {
        const safeCompany = (draft.metadata.clientCompany || 'cliente')
          .toLowerCase()
          .replace(/[^a-z0-9]+/gi, '-')
          .replace(/^-|-$/g, '');
        const filename = `presupuesto-${safeCompany || 'workshop'}.pdf`;

        const response = await fetch('/api/export-proposal-pdf', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            url: window.location.href,
            storageKey: storageKeyFor(workshop.id),
            draftJson: JSON.stringify(draft),
            lang,
            filename,
          }),
        });

        if (response.ok) {
          const blob = await response.blob();
          const objectUrl = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = objectUrl;
          link.download = filename;
          document.body.appendChild(link);
          link.click();
          link.remove();
          URL.revokeObjectURL(objectUrl);
          return;
        }
      } catch {
        // Fallback to native browser print dialog
      } finally {
        setIsExportingPdf(false);
      }
    }

    window.print();
  };

  const isLightDoc = draft.printTheme === 'light';

  // Theme tokens for the A4 Proposal Sheet
  const sheetBg = isLightDoc ? 'bg-white text-[#1A1C21]' : 'bg-[#181B22] text-[#E2E2E9]';
  const cardBg = isLightDoc
    ? 'bg-[#F3F3FA] border-[#BACBBB]'
    : 'bg-[#20242D] border-white/[0.1]';
  const subtleCardBg = isLightDoc
    ? 'bg-[#F9F9FF] border-[#E0E4E0]'
    : 'bg-[#12151B]/85 border-white/[0.08]';
  const mutedText = isLightDoc ? 'text-[#3B4A3E]' : 'text-[#BACBBB]';
  const accentText = isLightDoc ? 'text-[#006D3A]' : 'text-[#22E584]';
  const goldText = isLightDoc ? 'text-[#8C6D23]' : 'text-[#C5A059]';
  const dividerBorder = isLightDoc ? 'border-[#D7E0D8]' : 'border-white/[0.09]';

  return (
    <div
      data-proposal-theme={draft.printTheme}
      className="workshop-proposal-printable min-h-[calc(100vh-73px)] bg-[#12151B] text-[#E2E2E9] flex flex-col"
    >
      {/* Top Toolbar (hidden on print) */}
      <div className="print:hidden sticky top-[73px] z-30 border-b border-white/[0.08] bg-[#181B22]/95 backdrop-blur-md">
        <div className="max-w-[1440px] mx-auto px-page-margin py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#20242D] border border-white/[0.1] hover:border-[#22E584] text-[#BACBBB] hover:text-[#22E584] font-mono text-xs uppercase transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isEs ? 'Volver al Hub' : 'Back to Hub'}</span>
            </button>
            <div className="hidden sm:flex items-center gap-2">
              <Badge variant="category" className="!bg-[#20242D] !text-[#22E584] !border-white/[0.1]">
                {isEs ? 'PRESUPUESTO' : 'PROPOSAL'}
              </Badge>
              <span className="font-mono text-xs text-[#BACBBB] truncate max-w-[260px]">
                {workshop.title[lang]}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Edit vs Clean Preview */}
            <SegmentedControl
              ariaLabel={isEs ? 'Modo de vista' : 'View mode'}
              value={editorMode}
              onChange={setEditorMode}
              options={[
                {
                  value: 'split',
                  label: isEs ? 'Editar' : 'Edit',
                },
                {
                  value: 'preview',
                  label: isEs ? 'Vista previa' : 'Preview',
                },
              ]}
            />

            {/* Print Theme Toggle */}
            <SegmentedControl
              ariaLabel={isEs ? 'Tema del documento' : 'Document theme'}
              value={draft.printTheme}
              onChange={(val: ProposalPrintTheme) => setDraft((prev) => ({ ...prev, printTheme: val }))}
              options={[
                {
                  value: 'dark',
                  label: isEs ? 'Oscuro' : 'Dark',
                },
                {
                  value: 'light',
                  label: isEs ? 'Claro' : 'Light',
                },
              ]}
            />

            <Button
              variant="primary"
              size="sm"
              disabled={isExportingPdf}
              onClick={handlePrint}
              className="!bg-[#22E584] !text-[#00391B] hover:!bg-[#0BD751] disabled:opacity-60"
            >
              <Printer className="w-4 h-4" aria-hidden="true" />
              <span>
                {isExportingPdf
                  ? isEs
                    ? 'Generando PDF...'
                    : 'Generating PDF...'
                  : isEs
                    ? 'Exportar PDF'
                    : 'Export PDF'}
              </span>
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content: Editor Sidebar + A4 Proposal Sheet */}
      <div className="flex-1 max-w-[1440px] w-full mx-auto px-page-margin py-6 print:p-0 print:max-w-none flex flex-col lg:flex-row gap-6 items-start">
        {/* Left Editor Panel (hidden in preview mode and on print) */}
        {editorMode === 'split' && (
          <aside className="print:hidden w-full lg:w-[400px] xl:w-[430px] shrink-0 rounded-lg bg-[#181B22] border border-white/[0.08] p-4 flex flex-col gap-4 lg:sticky lg:top-[136px] lg:max-h-[calc(100vh-156px)] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
              <div>
                <p className="font-mono text-[11px] uppercase text-[#81FFAC]">
                  {isEs ? 'CONFIGURAR PRESUPUESTO' : 'CONFIGURE PROPOSAL'}
                </p>
                <p className="font-body text-xs text-[#BACBBB]">
                  {isEs
                    ? 'Se guarda automáticamente en tu navegador.'
                    : 'Auto-saved locally in your browser.'}
                </p>
              </div>
              <span className="font-mono text-xs text-[#C5A059] tabular-nums">
                {formatProposalAmount(totalInvestment, draft.currency)}
              </span>
            </div>

            {/* Editor Sub-tabs (ordered to match proposal sections) */}
            <div className="grid grid-cols-3 gap-1 p-1 rounded bg-[#12151B] border border-white/[0.08]">
              {(
                [
                  { id: 'client', label: isEs ? 'Cliente' : 'Client' },
                  { id: 'methodology', label: isEs ? 'Metodología' : 'Method' },
                  { id: 'syllabus', label: isEs ? 'Temario' : 'Syllabus' },
                  { id: 'pricing', label: isEs ? 'Precio' : 'Pricing' },
                  { id: 'scope', label: isEs ? 'No incluye' : 'Exclusions' },
                  { id: 'terms', label: isEs ? 'Condiciones' : 'Terms' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveEditorTab(tab.id)}
                  className={`py-1.5 px-2 rounded font-mono text-[11px] uppercase transition-colors cursor-pointer ${
                    activeEditorTab === tab.id
                      ? 'bg-[#22E584] text-[#00391B] font-semibold'
                      : 'text-[#BACBBB] hover:text-[#E2E2E9]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab 1: Client & Metadata */}
            {activeEditorTab === 'client' && (
              <div className="flex flex-col gap-3">
                <div className="grid grid-cols-2 gap-3">
                  <Input
                    label={isEs ? 'N° Presupuesto' : 'Proposal #'}
                    value={draft.metadata.proposalNumber}
                    onChange={(e) => updateMetadata('proposalNumber', e.target.value)}
                    className="!bg-[#12151B] !border-white/[0.1] !text-[#E2E2E9]"
                  />
                  <Input
                    label={isEs ? 'Fecha emisión' : 'Issue date'}
                    type="date"
                    value={draft.metadata.issueDate}
                    onChange={(e) => updateMetadata('issueDate', e.target.value)}
                    className="!bg-[#12151B] !border-white/[0.1] !text-[#E2E2E9]"
                  />
                </div>

                <Input
                  label={isEs ? 'Empresa cliente' : 'Client company'}
                  value={draft.metadata.clientCompany}
                  onChange={(e) => updateMetadata('clientCompany', e.target.value)}
                  className="!bg-[#12151B] !border-white/[0.1] !text-[#E2E2E9]"
                />

                <div className="flex flex-col gap-1.5">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#BACBBB]">
                    {isEs ? 'Logo del cliente (opcional)' : 'Client logo (optional)'}
                  </span>
                  <div className="flex items-center gap-2.5">
                    {draft.metadata.clientLogoUrl && (
                      <div className="h-10 w-14 rounded bg-[#12151B] border border-white/[0.1] p-1 flex items-center justify-center shrink-0">
                        <img
                          src={draft.metadata.clientLogoUrl}
                          alt={draft.metadata.clientCompany}
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                    )}
                    <label className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded bg-[#12151B] border border-dashed border-white/[0.2] hover:border-[#22E584] text-[#BACBBB] hover:text-[#22E584] font-mono text-xs uppercase transition-colors cursor-pointer">
                      <ImagePlus className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>
                        {draft.metadata.clientLogoUrl
                          ? isEs
                            ? 'Cambiar logo'
                            : 'Change logo'
                          : isEs
                            ? 'Subir imagen'
                            : 'Upload image'}
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleClientLogoUpload}
                        className="sr-only"
                      />
                    </label>
                    {draft.metadata.clientLogoUrl && (
                      <button
                        type="button"
                        onClick={() => updateMetadata('clientLogoUrl', '')}
                        title={isEs ? 'Quitar logo' : 'Remove logo'}
                        aria-label={isEs ? 'Quitar logo' : 'Remove logo'}
                        className="p-2 rounded bg-[#12151B] border border-white/[0.1] hover:border-red-400/60 text-[#BACBBB] hover:text-red-300 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>

                <Input
                  label={isEs ? 'Contacto' : 'Contact person'}
                  value={draft.metadata.clientContact}
                  onChange={(e) => updateMetadata('clientContact', e.target.value)}
                  className="!bg-[#12151B] !border-white/[0.1] !text-[#E2E2E9]"
                />

                <Input
                  label={isEs ? 'Modalidad' : 'Modality'}
                  value={draft.metadata.modality}
                  onChange={(e) => updateMetadata('modality', e.target.value)}
                  className="!bg-[#12151B] !border-white/[0.1] !text-[#E2E2E9]"
                />

                <div className="grid grid-cols-2 gap-3">
                  <Input
                    label={isEs ? 'Participantes' : 'Participants'}
                    value={draft.metadata.estimatedParticipants}
                    onChange={(e) => updateMetadata('estimatedParticipants', e.target.value)}
                    className="!bg-[#12151B] !border-white/[0.1] !text-[#E2E2E9]"
                  />
                  <Input
                    label={isEs ? 'Validez (días)' : 'Validity (days)'}
                    type="number"
                    min={1}
                    value={draft.metadata.validUntilDays}
                    onChange={(e) => updateMetadata('validUntilDays', Number(e.target.value) || 30)}
                    className="!bg-[#12151B] !border-white/[0.1] !text-[#E2E2E9]"
                  />
                </div>

                <Input
                  label={isEs ? 'Duración total' : 'Total duration'}
                  value={draft.metadata.totalDuration}
                  onChange={(e) => updateMetadata('totalDuration', e.target.value)}
                  className="!bg-[#12151B] !border-white/[0.1] !text-[#E2E2E9]"
                />

                <Textarea
                  label={isEs ? 'Resumen ejecutivo' : 'Executive summary'}
                  rows={4}
                  value={draft.executiveSummary}
                  onChange={(e) => setDraft((prev) => ({ ...prev, executiveSummary: e.target.value }))}
                  className="!bg-[#12151B] !border-white/[0.1] !text-[#E2E2E9]"
                />
              </div>
            )}

            {/* Tab 2: Methodology (Section 02) */}
            {activeEditorTab === 'methodology' && (
              <div className="flex flex-col gap-3">
                <p className="font-body text-xs text-[#BACBBB]">
                  {isEs
                    ? 'Editá las tarjetas de la sección 02 · Cómo trabajamos.'
                    : 'Edit the cards in section 02 · How we work.'}
                </p>
                {draft.methodologySteps.map((step, index) => (
                  <div
                    key={index}
                    className="p-3 rounded bg-[#12151B] border border-white/[0.08] flex flex-col gap-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <input
                        type="text"
                        value={step.code}
                        onChange={(e) => updateMethodologyStep(index, { code: e.target.value })}
                        aria-label={isEs ? 'Código' : 'Code'}
                        className="w-14 px-2 py-1 rounded bg-[#20242D] border border-white/[0.1] font-mono text-xs text-[#C5A059]"
                      />
                      {draft.methodologySteps.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeMethodologyStep(index)}
                          className="text-[#859586] hover:text-red-400 transition-colors cursor-pointer"
                          aria-label={isEs ? 'Eliminar tarjeta' : 'Remove card'}
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                    <input
                      type="text"
                      value={step.title}
                      onChange={(e) => updateMethodologyStep(index, { title: e.target.value })}
                      className="w-full px-2.5 py-1.5 rounded bg-[#20242D] border border-white/[0.1] font-headline text-sm text-[#E2E2E9]"
                    />
                    <textarea
                      rows={3}
                      value={step.description}
                      onChange={(e) => updateMethodologyStep(index, { description: e.target.value })}
                      className="w-full px-2.5 py-1.5 rounded bg-[#20242D] border border-white/[0.1] font-body text-xs text-[#BACBBB] resize-none"
                    />
                  </div>
                ))}

                <button
                  type="button"
                  onClick={addMethodologyStep}
                  className="w-full py-2 px-3 rounded border border-dashed border-white/[0.2] hover:border-[#22E584] text-[#BACBBB] hover:text-[#22E584] font-mono text-xs uppercase inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isEs ? 'Agregar tarjeta' : 'Add card'}</span>
                </button>
              </div>
            )}

            {/* Tab 3: Syllabus / Modules (Section 03) */}
            {activeEditorTab === 'syllabus' && (
              <div className="flex flex-col gap-3">
                <p className="font-body text-xs text-[#BACBBB]">
                  {isEs
                    ? 'Módulos sincronizados con la presentación. Activá, ajustá duración o sumá notas específicas para la empresa.'
                    : 'Modules synced with the presentation. Toggle visibility, duration, or add client-specific notes.'}
                </p>
                {workshop.modules.map((mod) => {
                  const cfg = draft.moduleConfigs.find((c) => c.moduleId === mod.id) ?? {
                    moduleId: mod.id,
                    enabled: true,
                    duration: '45 min',
                    customNote: '',
                  };
                  return (
                    <div
                      key={mod.id}
                      className="p-3 rounded bg-[#12151B] border border-white/[0.08] flex flex-col gap-2.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <label className="flex items-start gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={cfg.enabled}
                            onChange={(e) => updateModuleConfig(mod.id, { enabled: e.target.checked })}
                            className="mt-1 accent-[#22E584]"
                          />
                          <div>
                            <span className="font-mono text-[10px] uppercase text-[#22E584] block">
                              {mod.code}
                            </span>
                            <span className="font-headline text-sm text-[#E2E2E9]">
                              {mod.shortTitle[lang]}
                            </span>
                          </div>
                        </label>
                        <input
                          type="text"
                          value={cfg.duration}
                          onChange={(e) => updateModuleConfig(mod.id, { duration: e.target.value })}
                          aria-label={isEs ? 'Duración' : 'Duration'}
                          className="w-20 px-2 py-1 rounded bg-[#20242D] border border-white/[0.1] font-mono text-xs text-[#C5A059] text-right"
                        />
                      </div>
                      <input
                        type="text"
                        placeholder={
                          isEs ? 'Nota opcional para esta empresa...' : 'Optional client note...'
                        }
                        value={cfg.customNote}
                        onChange={(e) => updateModuleConfig(mod.id, { customNote: e.target.value })}
                        className="w-full px-2.5 py-1.5 rounded bg-[#20242D] border border-white/[0.08] font-body text-xs text-[#E2E2E9] placeholder:text-[#859586]"
                      />
                    </div>
                  );
                })}
              </div>
            )}

            {/* Tab 4: Excluded Scope */}
            {activeEditorTab === 'scope' && (
              <div className="flex flex-col gap-3">
                <Textarea
                  label={isEs ? 'Qué NO incluye (1 por línea)' : 'Excluded scope (1 per line)'}
                  rows={6}
                  value={draft.excludedScope.join('\n')}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      excludedScope: e.target.value.split('\n'),
                    }))
                  }
                  className="!bg-[#12151B] !border-white/[0.1] !text-[#E2E2E9] !text-xs"
                />
              </div>
            )}

            {/* Tab 5: Pricing (Section 04) */}
            {activeEditorTab === 'pricing' && (
              <div className="flex flex-col gap-3">
                <div className="flex flex-col gap-1.5">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#BACBBB]">
                    {isEs ? 'Moneda' : 'Currency'}
                  </span>
                  <SegmentedControl
                    ariaLabel={isEs ? 'Moneda' : 'Currency'}
                    value={draft.currency}
                    onChange={(val: ProposalCurrency) => setDraft((prev) => ({ ...prev, currency: val }))}
                    options={[
                      { value: 'USD', label: 'USD' },
                      { value: 'ARS', label: 'ARS' },
                      { value: 'EUR', label: 'EUR' },
                    ]}
                  />
                </div>
                <Input
                  label={isEs ? 'Etiqueta del valor' : 'Value label'}
                  value={draft.priceLabel ?? (isEs ? 'VALOR DEL WORKSHOP' : 'WORKSHOP VALUE')}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, priceLabel: e.target.value }))
                  }
                  className="!bg-[#12151B] !border-white/[0.1] !text-[#E2E2E9]"
                />
                <Input
                  label={isEs ? `Valor (${draft.currency})` : `Value (${draft.currency})`}
                  type="number"
                  min={0}
                  value={draft.totalPrice}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, totalPrice: Number(e.target.value) || 0 }))
                  }
                  className="!bg-[#12151B] !border-white/[0.1] !text-[#22E584] font-mono"
                />
              </div>
            )}

            {/* Tab 6: Commercial Terms (Section 06) */}
            {activeEditorTab === 'terms' && (
              <div className="flex flex-col gap-3">
                <Textarea
                  label={isEs ? 'Condiciones comerciales (1 por línea)' : 'Commercial terms (1 per line)'}
                  rows={6}
                  value={draft.commercialTerms.join('\n')}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      commercialTerms: e.target.value.split('\n'),
                    }))
                  }
                  className="!bg-[#12151B] !border-white/[0.1] !text-[#E2E2E9] !text-xs"
                />
              </div>
            )}
          </aside>
        )}

        {/* Right A4 Proposal Document (multi-page preview matching PDF) */}
        <div className="flex-1 w-full flex flex-col items-center gap-8 print:block print:gap-0">
          {/* PAGE 1: Cover */}
          <article
            className={`workshop-proposal-sheet workshop-proposal-page workshop-proposal-cover-sheet w-full max-w-[794px] min-h-[1123px] print:max-w-none rounded-lg print:rounded-none border print:border-0 shadow-2xl print:shadow-none overflow-hidden transition-colors duration-200 flex flex-col ${sheetBg} ${
              isLightDoc ? 'border-[#BACBBB]' : 'border-white/[0.1]'
            }`}
          >
            {/* Top Accent Strip */}
            <div className="h-1.5 w-full bg-gradient-to-r from-[#1CE783] via-[#22E584] to-[#C5A059] shrink-0" />

            <div className="flex-1 flex flex-col">
              {/* Cover Page (Page 1) */}
              <section
                className="proposal-cover-page relative overflow-hidden flex-1 px-8 sm:px-[45px] py-10 sm:py-[52px] print:px-[14mm] print:py-[16mm] flex flex-col justify-between gap-8"
                style={{
                  backgroundImage: isLightDoc
                    ? 'radial-gradient(circle at 88% 14%, rgba(0, 109, 58, 0.09), transparent 48%), radial-gradient(circle at 12% 86%, rgba(140, 109, 35, 0.08), transparent 46%), radial-gradient(rgba(26, 28, 33, 0.08) 1px, transparent 1px)'
                    : 'radial-gradient(circle at 88% 14%, rgba(28, 231, 131, 0.13), transparent 48%), radial-gradient(circle at 12% 86%, rgba(197, 160, 89, 0.1), transparent 46%), radial-gradient(rgba(226, 226, 233, 0.08) 1px, transparent 1px)',
                  backgroundSize: '100% 100%, 100% 100%, 18px 18px',
                }}
              >
                <ProposalPageBackdrop variant="cover" isLightDoc={isLightDoc} />

                {/* Top Minimal Brand Seal + Document Type Pill (Centered) */}
                <div className="relative z-10 flex flex-col items-center gap-3 pt-2">
                  <LBSeal size="sm" ariaLabel={`Sello ${PROFILE.brand}`} />
                  <span
                    className={`px-3 py-1 rounded-full border font-mono text-[10px] uppercase tracking-[0.22em] font-medium ${
                      isLightDoc
                        ? 'bg-white/80 border-[#BACBBB] text-[#006D3A]'
                        : 'bg-[#12151B]/80 border-white/[0.12] text-[#22E584]'
                    }`}
                  >
                    {isEs ? 'PROPUESTA TÉCNICA & PRESUPUESTO' : 'TECHNICAL PROPOSAL & QUOTE'}
                  </span>
                </div>

                {/* Centered Workshop Title + Accent Rule + Author */}
                <div className="relative z-10 flex flex-col items-center text-center px-2">
                  <h1 className="font-display text-3xl sm:text-[42px] font-bold tracking-tight leading-[1.12] max-w-xl">
                    {workshop.title[lang]}
                    <span className={accentText}>.</span>
                  </h1>
                  <div className="w-16 h-1 rounded-full bg-gradient-to-r from-[#22E584] to-[#C5A059] my-5" />
                  <p className={`font-mono text-sm sm:text-base uppercase tracking-[0.18em] font-medium ${mutedText}`}>
                    {PROFILE.name}
                  </p>
                </div>

                {/* Centered Client Block (No container): PREPARADO PARA -> Logo -> Company -> Contact */}
                <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="flex items-center gap-3 w-full max-w-[260px] justify-center">
                    <span className={`h-px flex-1 ${isLightDoc ? 'bg-[#BACBBB]' : 'bg-white/[0.14]'}`} />
                    <span className={`font-mono text-[10px] uppercase tracking-[0.24em] font-medium ${goldText}`}>
                      {isEs ? 'PREPARADO PARA' : 'PREPARED FOR'}
                    </span>
                    <span className={`h-px flex-1 ${isLightDoc ? 'bg-[#BACBBB]' : 'bg-white/[0.14]'}`} />
                  </div>

                  {draft.metadata.clientLogoUrl && (
                    <img
                      src={draft.metadata.clientLogoUrl}
                      alt={draft.metadata.clientCompany || (isEs ? 'Logo cliente' : 'Client logo')}
                      className="h-16 sm:h-20 max-w-[240px] object-contain mt-5 rounded-sm"
                    />
                  )}
                  <p className="font-headline text-2xl sm:text-3xl font-bold tracking-tight leading-tight mt-4">
                    {draft.metadata.clientCompany || (isEs ? 'Empresa Cliente' : 'Client Company')}
                  </p>
                  <p className={`font-body text-base font-medium mt-1.5 ${mutedText}`}>
                    {draft.metadata.clientContact}
                  </p>
                </div>

                {/* Secondary Info: Proposal #, Date, Validity & Format */}
                <div
                  className={`relative z-10 px-4 py-3.5 rounded border backdrop-blur-sm ${
                    isLightDoc
                      ? 'bg-white/85 border-[#BACBBB]'
                      : 'bg-[#12151B]/80 border-white/[0.1]'
                  } flex flex-col gap-3`}
                >
                  <div className={`pb-3 border-b ${dividerBorder} flex items-center justify-between gap-3 whitespace-nowrap`}>
                    <div className="inline-flex items-center gap-2 shrink-0">
                      <span className={`font-mono text-xs uppercase font-medium ${goldText}`}>
                        {isEs ? 'PRESUPUESTO N°' : 'PROPOSAL #'}
                      </span>
                      <span className="font-mono text-xs font-bold tabular-nums">
                        {draft.metadata.proposalNumber}
                      </span>
                    </div>
                    <span className={`font-mono text-xs truncate ${mutedText}`}>
                      {draft.metadata.issueDate} · {isEs ? 'Validez' : 'Valid'} {draft.metadata.validUntilDays}d
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3 text-[11px] whitespace-nowrap">
                    <div className="flex items-center gap-1.5 shrink-0">
                      <Calendar className={`w-3.5 h-3.5 shrink-0 ${goldText}`} aria-hidden="true" />
                      <span className={mutedText}>{draft.metadata.modality}</span>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <Users className={`w-3.5 h-3.5 shrink-0 ${accentText}`} aria-hidden="true" />
                      <span className={mutedText}>{draft.metadata.estimatedParticipants}</span>
                    </div>
                    <div className="flex items-center gap-1.5 min-w-0">
                      <Clock className={`w-3.5 h-3.5 shrink-0 ${goldText}`} aria-hidden="true" />
                      <span className={`truncate ${mutedText}`}>{draft.metadata.totalDuration}</span>
                    </div>
                  </div>
                </div>
              </section>
            </div>
            <div className={`print:hidden px-8 py-2 border-t ${dividerBorder} flex items-center justify-between font-mono text-[10px] uppercase ${mutedText}`}>
              <span>{draft.metadata.proposalNumber}</span>
              <span>{isEs ? 'Página 01 / 03' : 'Page 01 / 03'}</span>
            </div>
          </article>

          {/* PAGE 2: Objective + Methodology + Syllabus */}
          <article
            className={`workshop-proposal-sheet workshop-proposal-page relative w-full max-w-[794px] min-h-[1123px] print:max-w-none rounded-lg print:rounded-none border print:border-0 shadow-2xl print:shadow-none overflow-hidden transition-colors duration-200 flex flex-col justify-between ${sheetBg} ${
              isLightDoc ? 'border-[#BACBBB]' : 'border-white/[0.1]'
            }`}
            style={{
              backgroundImage: isLightDoc
                ? 'radial-gradient(circle at 92% 8%, rgba(0, 109, 58, 0.05), transparent 40%), radial-gradient(circle at 8% 92%, rgba(140, 109, 35, 0.04), transparent 40%), radial-gradient(rgba(26, 28, 33, 0.045) 1px, transparent 1px)'
                : 'radial-gradient(circle at 92% 8%, rgba(28, 231, 131, 0.06), transparent 40%), radial-gradient(circle at 8% 92%, rgba(197, 160, 89, 0.045), transparent 40%), radial-gradient(rgba(226, 226, 233, 0.045) 1px, transparent 1px)',
              backgroundSize: '100% 100%, 100% 100%, 24px 24px',
            }}
          >
            <div className="h-0.5 w-full bg-gradient-to-r from-[#1CE783] via-[#22E584] to-[#C5A059] shrink-0" />
            <ProposalPageBackdrop variant="page2" isLightDoc={isLightDoc} />
            <div className="relative z-10 flex-1 px-8 sm:px-[45px] py-10 sm:py-[52px] print:px-[14mm] print:py-[14mm] flex flex-col gap-6">
              {/* 02 · Executive Summary */}
              <section className="proposal-avoid-break flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <span className={`font-mono text-xs sm:text-sm font-semibold uppercase tracking-wider ${accentText}`}>
                    01 · {isEs ? 'OBJETIVO & ENFOQUE' : 'OBJECTIVE & APPROACH'}
                  </span>
                </div>
                <p className={`font-body text-base leading-relaxed ${mutedText}`}>
                  {draft.executiveSummary}
                </p>
              </section>

              {/* 03 · Methodology ("Cómo trabajamos") */}
              <section className="proposal-avoid-break flex flex-col gap-3">
                <span className={`font-mono text-xs sm:text-sm font-semibold uppercase tracking-wider ${accentText}`}>
                  02 · {isEs ? 'CÓMO TRABAJAMOS (METODOLOGÍA)' : 'HOW WE WORK (METHODOLOGY)'}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {draft.methodologySteps.map((step) => (
                    <div key={step.code} className={`p-4 rounded border ${cardBg} flex flex-col gap-1.5`}>
                      <span className={`font-mono text-sm font-semibold ${goldText}`}>
                        {step.code}
                      </span>
                      <h2 className="font-headline text-base font-semibold leading-snug">{step.title}</h2>
                      <p className={`font-body text-sm leading-relaxed ${mutedText}`}>
                        {step.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* 04 · Guía / Índice de Temas a Tratar */}
              <section className="proposal-avoid-break flex flex-col gap-3">
                <div className="proposal-section-header flex items-center justify-between gap-2">
                  <span className={`font-mono text-xs sm:text-sm font-semibold uppercase tracking-wider ${accentText}`}>
                    03 · {isEs ? 'GUÍA E ÍNDICE DE TEMAS A TRATAR' : 'WORKSHOP SYLLABUS & TOPIC INDEX'}
                  </span>
                  <span className={`font-mono text-xs uppercase font-medium ${goldText}`}>
                    0{activeModules.length} {isEs ? 'MÓDULOS' : 'MODULES'}
                  </span>
                </div>

                <div className="flex flex-col gap-3">
                  {activeModules.map(({ module: mod, duration, customNote }) => (
                    <div
                      key={mod.id}
                      className={`proposal-avoid-break p-4 rounded border ${cardBg} flex flex-col gap-2`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-baseline gap-2">
                            <span className={`font-mono text-xs uppercase font-semibold shrink-0 ${accentText}`}>
                              <Layers className="w-3.5 h-3.5 inline mr-1 -mt-0.5" aria-hidden="true" />
                              {mod.code}
                            </span>
                            <h3 className="font-headline text-base sm:text-lg font-semibold leading-snug">
                              {mod.title[lang]}
                            </h3>
                          </div>
                          <p className={`font-body text-sm mt-0.5 ${mutedText}`}>{mod.subtitle[lang]}</p>
                        </div>
                        <span className={`font-mono text-xs px-2 py-0.5 rounded border shrink-0 ${subtleCardBg} ${goldText}`}>
                          {duration}
                        </span>
                      </div>

                      <ul className={`pt-2 border-t ${dividerBorder} grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1`}>
                        {mod.topics.map((topic) => (
                          <li key={topic.code} className="flex items-start gap-2 text-sm">
                            <span className={`font-mono text-xs mt-0.5 shrink-0 ${goldText}`}>
                              {topic.code}
                            </span>
                            <span className={mutedText}>
                              {topic.shortTitle[lang].replace(/^\d+\.\d+\s*/, '')}
                            </span>
                          </li>
                        ))}
                      </ul>

                      {customNote.trim() && (
                        <div className={`px-2.5 py-1.5 rounded border text-sm ${subtleCardBg}`}>
                          <span className={`font-mono text-xs uppercase mr-1.5 ${accentText}`}>
                            {isEs ? 'Foco:' : 'Focus:'}
                          </span>
                          <span className={mutedText}>{customNote}</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            </div>
            <div className={`print:hidden px-8 py-2 border-t ${dividerBorder} flex items-center justify-between font-mono text-[10px] uppercase ${mutedText}`}>
              <span>{draft.metadata.proposalNumber}</span>
              <span>{isEs ? 'Página 02 / 03' : 'Page 02 / 03'}</span>
            </div>
          </article>

          {/* PAGE 3: Value + Exclusions + Commercial Terms */}
          <article
            className={`workshop-proposal-sheet workshop-proposal-page relative w-full max-w-[794px] min-h-[1123px] print:max-w-none rounded-lg print:rounded-none border print:border-0 shadow-2xl print:shadow-none overflow-hidden transition-colors duration-200 flex flex-col justify-between ${sheetBg} ${
              isLightDoc ? 'border-[#BACBBB]' : 'border-white/[0.1]'
            }`}
            style={{
              backgroundImage: isLightDoc
                ? 'radial-gradient(circle at 8% 10%, rgba(140, 109, 35, 0.045), transparent 40%), radial-gradient(circle at 92% 90%, rgba(0, 109, 58, 0.055), transparent 40%), radial-gradient(rgba(26, 28, 33, 0.045) 1px, transparent 1px)'
                : 'radial-gradient(circle at 8% 10%, rgba(197, 160, 89, 0.05), transparent 40%), radial-gradient(circle at 92% 90%, rgba(28, 231, 131, 0.065), transparent 40%), radial-gradient(rgba(226, 226, 233, 0.045) 1px, transparent 1px)',
              backgroundSize: '100% 100%, 100% 100%, 24px 24px',
            }}
          >
            <div className="h-0.5 w-full bg-gradient-to-r from-[#1CE783] via-[#22E584] to-[#C5A059] shrink-0" />
            <ProposalPageBackdrop variant="page3" isLightDoc={isLightDoc} />
            <div className="relative z-10 flex-1 px-8 sm:px-[45px] py-10 sm:py-[52px] print:px-[14mm] print:py-[14mm] flex flex-col gap-7">
              {/* 04 · Value (single line) + Excluded Scope */}
              <section className="proposal-avoid-break flex flex-col gap-3">
                <span className={`font-mono text-xs sm:text-sm font-semibold uppercase tracking-wider ${accentText}`}>
                  04 · {isEs ? 'VALOR' : 'VALUE'}
                </span>

                <div
                  className={`px-4 py-4 rounded border flex items-center justify-between gap-4 ${cardBg}`}
                >
                  <span className="font-mono text-sm uppercase font-semibold">
                    {draft.priceLabel || (isEs ? 'VALOR DEL WORKSHOP' : 'WORKSHOP VALUE')}
                  </span>
                  <span className={`font-mono text-xl font-bold tabular-nums ${accentText}`}>
                    {formatProposalAmount(totalInvestment, draft.currency)}
                  </span>
                </div>

                <div className={`p-4 rounded border ${subtleCardBg} flex flex-col gap-2.5`}>
                  <h3 className="font-headline text-base font-semibold flex items-center gap-2">
                    <MinusCircle className={`w-4 h-4 ${goldText}`} aria-hidden="true" />
                    <span>{isEs ? 'Qué NO incluye' : 'Not included'}</span>
                  </h3>
                  <ul className="flex flex-col gap-2">
                    {draft.excludedScope
                      .map((line) => line.trim())
                      .filter(Boolean)
                      .map((line, i) => (
                        <li key={i} className={`font-body text-sm leading-relaxed flex items-start gap-2.5 ${mutedText}`}>
                          <span className={`mt-2 w-1.5 h-1.5 rounded-full shrink-0 ${isLightDoc ? 'bg-[#8C6D23]' : 'bg-[#C5A059]'}`} />
                          <span>{line}</span>
                        </li>
                      ))}
                  </ul>
                </div>
              </section>

              {/* 05 · Commercial Terms */}
              <section className="proposal-avoid-break flex flex-col gap-3">
                <span className={`font-mono text-xs sm:text-sm font-semibold uppercase tracking-wider ${accentText}`}>
                  05 · {isEs ? 'CONDICIONES COMERCIALES' : 'COMMERCIAL TERMS'}
                </span>
                <ul className="flex flex-col gap-2.5">
                  {draft.commercialTerms
                    .map((line) => line.trim())
                    .filter(Boolean)
                    .map((line, i) => (
                      <li key={i} className={`font-body text-sm leading-relaxed flex items-start gap-2.5 ${mutedText}`}>
                        <span className={`mt-2 w-1.5 h-1.5 rounded-full shrink-0 ${isLightDoc ? 'bg-[#006D3A]' : 'bg-[#22E584]'}`} />
                        <span>{line}</span>
                      </li>
                    ))}
                </ul>
              </section>
            </div>
            <div className={`print:hidden px-8 py-2 border-t ${dividerBorder} flex items-center justify-between font-mono text-[10px] uppercase ${mutedText}`}>
              <span>{draft.metadata.proposalNumber}</span>
              <span>{isEs ? 'Página 03 / 03' : 'Page 03 / 03'}</span>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
};
