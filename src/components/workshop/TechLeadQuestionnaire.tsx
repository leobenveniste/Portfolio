import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowLeft,
  CalendarClock,
  Cpu,
  Flag,
  GitMerge,
  Siren,
  Trash2,
  X,
} from 'lucide-react';
import type { Lang } from '../../data/translations';
import type { WorkshopData } from '../../data/workshop';
import { Button } from '../ui';

interface TechLeadQuestionnaireProps {
  workshop: WorkshopData;
  lang: Lang;
  onBack: () => void;
}

const storageKeyFor = (workshopId: string) => `workshop-techlead-answers-${workshopId}`;

export const TechLeadQuestionnaire: React.FC<TechLeadQuestionnaireProps> = ({
  workshop,
  lang,
  onBack,
}) => {
  const isEs = lang === 'es';
  const [answers, setAnswers] = useState<Record<string, string>>(() => {
    if (typeof window === 'undefined') return {};
    try {
      const saved = window.localStorage.getItem(storageKeyFor(workshop.id));
      return saved ? (JSON.parse(saved) as Record<string, string>) : {};
    } catch {
      return {};
    }
  });
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);

  // Sync if workshop changes
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const saved = window.localStorage.getItem(storageKeyFor(workshop.id));
      setAnswers(saved ? (JSON.parse(saved) as Record<string, string>) : {});
    } catch {
      setAnswers({});
    }
  }, [workshop.id]);

  // Persist answers automatically
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(storageKeyFor(workshop.id), JSON.stringify(answers));
    } catch {
      // ignore storage quota errors
    }
  }, [answers, workshop.id]);

  // ESC closes confirmation modal
  useEffect(() => {
    if (!confirmClearOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setConfirmClearOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [confirmClearOpen]);

  const totalQuestions = useMemo(
    () => workshop.alignmentGuide.axes.reduce((sum, axis) => sum + axis.questions[lang].length, 0),
    [workshop.alignmentGuide.axes, lang]
  );

  const answeredCount = useMemo(
    () => Object.values(answers).filter((val) => val.trim().length > 0).length,
    [answers]
  );

  const handleAnswerChange = (key: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
  };

  const handleConfirmClear = () => {
    setAnswers({});
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.removeItem(storageKeyFor(workshop.id));
      } catch {
        // ignore storage errors
      }
    }
    setConfirmClearOpen(false);
  };

  const axisIcons = [
    <Cpu key="cpu" className="w-4 h-4 text-[#22E584]" aria-hidden="true" />,
    <CalendarClock key="cal" className="w-4 h-4 text-[#22E584]" aria-hidden="true" />,
    <Siren key="siren" className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />,
    <GitMerge key="merge" className="w-4 h-4 text-[#22E584]" aria-hidden="true" />,
    <Flag key="flag" className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />,
  ];

  return (
    <div
      style={{ '--dot-color': '#2e333e' } as React.CSSProperties}
      className="relative min-h-[calc(100vh-73px)] bg-[#181B22] text-[#E2E2E9] bg-dot-matrix"
    >
      <div className="relative z-10 max-w-6xl mx-auto px-page-margin py-10 md:py-12 flex flex-col gap-6">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-3 py-2 rounded bg-[#20242D] border border-white/[0.1] hover:border-[#22E584] text-[#BACBBB] hover:text-[#22E584] font-mono text-xs uppercase transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{isEs ? 'Volver a workshops' : 'Back to workshops'}</span>
          </button>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs uppercase text-[#BACBBB] tabular-nums">
              {isEs ? 'Respondidas' : 'Answered'}:{' '}
              <strong className="text-[#22E584]">
                {answeredCount} / {totalQuestions}
              </strong>
            </span>
            <button
              type="button"
              onClick={() => setConfirmClearOpen(true)}
              disabled={answeredCount === 0}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded bg-[#20242D] border border-[#C5A059]/40 hover:border-[#C5A059] text-[#C5A059] disabled:opacity-40 disabled:pointer-events-none font-mono text-xs uppercase transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isEs ? 'Limpiar formulario' : 'Clear form'}</span>
            </button>
          </div>
        </div>

        {/* Header */}
        <div className="flex flex-col gap-2">
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#22E584]">
            {workshop.label} · {workshop.alignmentGuide.eyebrow}
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#E2E2E9]">
            {workshop.alignmentGuide.title[lang]}
          </h1>
          <p className="font-body text-sm sm:text-base text-[#BACBBB] max-w-3xl">
            {workshop.alignmentGuide.subtitle[lang]}
          </p>
        </div>

        {/* Questionnaire Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {workshop.alignmentGuide.axes.map((axis, idx) => (
            <motion.div
              key={axis.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, delay: idx * 0.04, ease: [0.2, 0, 0, 1] }}
              className={`tech-visor p-5 rounded bg-[#20242D] border border-white/[0.08] flex flex-col gap-4 ${
                axis.id === 'outcome' ? 'md:col-span-2 border-[#C5A059]/40' : ''
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {axisIcons[idx]}
                  <h2 className="font-headline text-base font-semibold text-[#E2E2E9]">
                    {axis.title[lang]}
                  </h2>
                </div>
                <span className="font-mono text-[11px] uppercase text-[#C5A059] shrink-0">
                  {axis.code}
                </span>
              </div>

              <div className="flex flex-col gap-3.5">
                {axis.questions[lang].map((question, qIdx) => {
                  const key = `${axis.id}-${qIdx}`;
                  const value = answers[key] ?? '';
                  return (
                    <label key={key} className="flex flex-col gap-1.5">
                      <span className="font-body text-sm text-[#E2E2E9] leading-snug">
                        {question}
                      </span>
                      <textarea
                        rows={2}
                        value={value}
                        onChange={(e) => handleAnswerChange(key, e.target.value)}
                        placeholder={
                          isEs ? 'Escribí la respuesta o notas acá...' : 'Write answer or notes here...'
                        }
                        className="w-full rounded bg-[#12151B] border border-white/[0.1] focus:border-[#22E584] focus:outline-none px-3 py-2 font-body text-sm text-[#E2E2E9] placeholder:text-[#BACBBB]/40 resize-y transition-colors"
                      />
                    </label>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Clear Confirmation Modal */}
      <AnimatePresence>
        {confirmClearOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setConfirmClearOpen(false)}
            className="fixed inset-0 z-50 bg-[#0B0D11]/80 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={isEs ? 'Confirmar limpieza de formulario' : 'Confirm form reset'}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="tech-visor w-full max-w-md rounded bg-[#181B22] border border-[#C5A059]/45 p-6 flex flex-col gap-4 text-[#E2E2E9]"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <AlertTriangle className="w-5 h-5 text-[#C5A059] shrink-0" aria-hidden="true" />
                  <h3 className="font-display text-lg font-bold text-[#E2E2E9]">
                    {isEs ? '¿Limpiar formulario?' : 'Clear form?'}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setConfirmClearOpen(false)}
                  aria-label={isEs ? 'Cerrar' : 'Close'}
                  className="w-8 h-8 rounded bg-[#20242D] border border-white/[0.1] text-[#BACBBB] hover:text-[#22E584] hover:border-[#22E584] inline-flex items-center justify-center transition-colors"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <p className="font-body text-sm text-[#BACBBB] leading-relaxed">
                {isEs
                  ? 'Se van a borrar todas las respuestas guardadas en este cuestionario. Esta acción no se puede deshacer.'
                  : 'All saved answers in this questionnaire will be erased. This action cannot be undone.'}
              </p>

              <div className="flex items-center justify-end gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setConfirmClearOpen(false)}
                  className="px-3.5 py-2 rounded bg-[#20242D] border border-white/[0.1] hover:border-white/25 font-mono text-xs uppercase text-[#BACBBB] hover:text-[#E2E2E9] transition-colors"
                >
                  {isEs ? 'Cancelar' : 'Cancel'}
                </button>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={handleConfirmClear}
                  className="!bg-[#C5A059] !text-[#12151B] hover:!bg-[#d4b06b]"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isEs ? 'Sí, limpiar' : 'Yes, clear'}</span>
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
