import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, MessageSquare, X, XCircle } from 'lucide-react';
import type { Lang } from '../../data/translations';
import type { PromptExamplePair, TopicComparison } from '../../data/workshop';
import { Button, SegmentedControl } from '../ui';

interface DebatePromptModalProps {
  open: boolean;
  eyebrow: string;
  title: string;
  debatePrompt: string;
  promptExamples?: PromptExamplePair;
  comparison?: TopicComparison;
  lang: Lang;
  canAdvance: boolean;
  onClose: () => void;
  onNextSlide: () => void;
}

export const DebatePromptModal: React.FC<DebatePromptModalProps> = ({
  open,
  eyebrow,
  title,
  debatePrompt,
  promptExamples,
  comparison,
  lang,
  canAdvance,
  onClose,
  onNextSlide,
}) => {
  const isEs = lang === 'es';
  const [modalTab, setModalTab] = useState<'prompts' | 'comparison'>('prompts');

  const showBothTabs = Boolean(promptExamples && comparison);
  const activeTab: 'prompts' | 'comparison' =
    modalTab === 'comparison' && comparison
      ? 'comparison'
      : promptExamples
        ? 'prompts'
        : 'comparison';

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="print:hidden fixed inset-0 z-50 bg-[#0B0D11]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-label={isEs ? 'Debate y ejemplos de prompts' : 'Discussion and prompt examples'}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="tech-visor w-full max-w-5xl rounded bg-[#181B22] border border-white/[0.12] p-5 sm:p-6 flex flex-col gap-4 text-[#E2E2E9] overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-0.5 min-w-0">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#22E584]">
                  {eyebrow}
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#E2E2E9]">
                  {title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={isEs ? 'Cerrar modal' : 'Close modal'}
                className="w-8 h-8 rounded bg-[#20242D] border border-white/[0.1] text-[#BACBBB] hover:text-[#22E584] hover:border-[#22E584] inline-flex items-center justify-center transition-colors shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Debate Question */}
            <div className="p-3.5 sm:p-4 rounded bg-[#20242D] border border-[#C5A059]/45 flex flex-col gap-1">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase text-[#C5A059]">
                <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                {isEs ? 'PREGUNTA DE DEBATE' : 'TEAM DISCUSSION'}
              </span>
              <p className="font-headline text-sm sm:text-base font-medium text-[#E2E2E9] leading-snug">
                {debatePrompt}
              </p>
            </div>

            {showBothTabs && (
              <div className="flex items-center justify-start">
                <SegmentedControl
                  ariaLabel={isEs ? 'Vista del debate' : 'Discussion view'}
                  value={activeTab}
                  onChange={setModalTab}
                  options={[
                    { value: 'prompts', label: isEs ? 'Ejemplos de Prompts' : 'Prompt Examples' },
                    { value: 'comparison', label: isEs ? 'Comparativa de Criterio' : 'Approach Comparison' },
                  ]}
                />
              </div>
            )}

            {/* Good vs. Bad Prompt Examples */}
            {promptExamples && activeTab === 'prompts' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
                {/* Bad Prompt */}
                <div className="h-full p-4 rounded bg-[#20242D] border border-[#C5A059]/40 flex flex-col gap-2.5">
                  <div className="flex items-center gap-2 shrink-0">
                    <XCircle className="w-4 h-4 text-[#C5A059] shrink-0" aria-hidden="true" />
                    <span className="font-mono text-xs uppercase font-semibold text-[#C5A059]">
                      {isEs ? 'Prompt Incorrecto' : 'Bad Prompt'}
                    </span>
                  </div>
                  <pre className="flex-1 p-3.5 rounded bg-[#12151B] border border-white/[0.06] font-mono text-xs sm:text-[13px] text-[#BACBBB] whitespace-pre-wrap break-words leading-relaxed">
                    {promptExamples.badPrompt[lang]}
                  </pre>
                  <p className="font-body text-xs sm:text-[13px] text-[#BACBBB] leading-snug shrink-0">
                    {promptExamples.badReason[lang]}
                  </p>
                </div>

                {/* Good Prompt */}
                <div className="h-full p-4 rounded bg-[#20242D] border border-[#22E584]/50 flex flex-col gap-2.5">
                  <div className="flex items-center gap-2 shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-[#22E584] shrink-0" aria-hidden="true" />
                    <span className="font-mono text-xs uppercase font-semibold text-[#22E584]">
                      {isEs ? 'Prompt Correcto' : 'Good Prompt'}
                    </span>
                  </div>
                  <pre className="flex-1 p-3.5 rounded bg-[#12151B] border border-[#22E584]/25 font-mono text-xs sm:text-[13px] text-[#E2E2E9] whitespace-pre-wrap break-words leading-relaxed">
                    {promptExamples.goodPrompt[lang]}
                  </pre>
                  <p className="font-body text-xs sm:text-[13px] text-[#E2E2E9] leading-snug shrink-0">
                    {promptExamples.goodReason[lang]}
                  </p>
                </div>
              </div>
            )}

            {/* Comparison (Bad vs. Good Practice) */}
            {comparison && activeTab === 'comparison' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
                <div className="p-4 rounded bg-[#12151B] border border-[#C5A059]/35 flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <XCircle className="w-4 h-4 text-[#C5A059] shrink-0" aria-hidden="true" />
                    <span className="font-mono text-xs uppercase font-semibold text-[#C5A059]">
                      {comparison.badLabel[lang]}
                    </span>
                  </div>
                  <ul className="flex flex-col gap-1.5">
                    {comparison.badItems[lang].map((item) => (
                      <li key={item} className="font-body text-xs sm:text-[13px] text-[#BACBBB] flex items-start gap-2 leading-snug">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#C5A059] shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded bg-[#12151B] border border-[#22E584]/40 flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#22E584] shrink-0" aria-hidden="true" />
                    <span className="font-mono text-xs uppercase font-semibold text-[#22E584]">
                      {comparison.goodLabel[lang]}
                    </span>
                  </div>
                  <ul className="flex flex-col gap-1.5">
                    {comparison.goodItems[lang].map((item) => (
                      <li key={item} className="font-body text-xs sm:text-[13px] text-[#E2E2E9] flex items-start gap-2 leading-snug">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#22E584] shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="button"
                onClick={onClose}
                className="font-mono text-xs uppercase text-[#BACBBB] hover:text-[#E2E2E9] transition-colors"
              >
                {isEs ? 'Cerrar (ESC)' : 'Close (ESC)'}
              </button>
              {canAdvance && (
                <Button
                  variant="primary"
                  size="sm"
                  onClick={onNextSlide}
                  className="!bg-[#22E584] !text-[#00391B] hover:!bg-[#0BD751]"
                >
                  <span>{isEs ? 'Siguiente slide' : 'Next slide'}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
