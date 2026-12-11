import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ExternalLink, X } from 'lucide-react';
import { useI18n } from '../context/I18nContext';
import { PROJECTS } from '../data/projects';

interface ProjectModalProps {
  projectId: string | null;
  onClose: () => void;
  onSelectProject: (id: string) => void;
}

type ModalTab = 'overview' | 'architecture' | 'impact';

export const ProjectModal: React.FC<ProjectModalProps> = ({
  projectId,
  onClose,
  onSelectProject,
}) => {
  const { lang, t } = useI18n();
  const [activeTab, setActiveTab] = useState<ModalTab>('overview');

  const currentIndex = projectId ? PROJECTS.findIndex((p) => p.id === projectId) : -1;
  const project = currentIndex >= 0 ? PROJECTS[currentIndex] : null;

  useEffect(() => {
    setActiveTab('overview');
  }, [projectId]);

  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        const prevIdx = (currentIndex - 1 + PROJECTS.length) % PROJECTS.length;
        onSelectProject(PROJECTS[prevIdx].id);
      } else if (e.key === 'ArrowRight') {
        const nextIdx = (currentIndex + 1) % PROJECTS.length;
        onSelectProject(PROJECTS[nextIdx].id);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, currentIndex, onClose, onSelectProject]);

  const handlePrev = () => {
    if (currentIndex < 0) return;
    const prevIdx = (currentIndex - 1 + PROJECTS.length) % PROJECTS.length;
    onSelectProject(PROJECTS[prevIdx].id);
  };

  const handleNext = () => {
    if (currentIndex < 0) return;
    const nextIdx = (currentIndex + 1) % PROJECTS.length;
    onSelectProject(PROJECTS[nextIdx].id);
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-light-on-surface/50 dark:bg-dark-surface-container-lowest/85 backdrop-blur-sm"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
            className="tech-visor relative w-full max-w-2xl max-h-[90vh] overflow-x-hidden overflow-y-auto rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-primary dark:border-brand-neon p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg shadow-xl"
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-gutter-md border-b border-light-outline-variant dark:border-dark-outline-variant pb-gutter-md">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-label-sm uppercase text-light-primary dark:text-brand-neon">
                  {project.modalCategory[lang]}
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <h3
                    id="modal-title"
                    className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface"
                  >
                    {project.modalTitle[lang]}
                  </h3>
                  {project.externalUrl && (
                    <a
                      href={project.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={project.externalUrl}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-sm bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-mono text-[11px] text-light-primary dark:text-brand-neon hover:border-light-primary dark:hover:border-brand-neon"
                    >
                      <span>WEB</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
                <span className="font-mono text-mono-md text-light-primary dark:text-dark-primary">
                  {project.role[lang]}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={t.projects.modal.closeAria}
                className="inline-flex items-center justify-center w-9 h-9 rounded-sm bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-brand-neon hover:text-light-primary dark:hover:text-brand-neon transition-colors duration-state-change shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Interactive Tabs */}
            <div
              role="tablist"
              aria-label="Project details"
              className="flex flex-wrap items-center gap-gutter-xs border-b border-light-outline-variant dark:border-dark-outline-variant pb-gutter-sm"
            >
              {(
                [
                  { id: 'overview', label: t.projects.modal.tabOverview },
                  { id: 'architecture', label: t.projects.modal.tabArchitecture },
                  { id: 'impact', label: t.projects.modal.tabImpact },
                ] as { id: ModalTab; label: string }[]
              ).map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-gutter-md py-1.5 rounded-sm font-mono text-label-sm uppercase transition-colors duration-state-change ${
                      isActive
                        ? 'bg-light-primary dark:bg-brand-neon text-light-on-primary dark:text-light-on-primary-container font-medium'
                        : 'bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface-variant dark:text-dark-on-surface-variant border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-brand-neon'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Tab Content */}
            <AnimatePresence mode="wait">
              {activeTab === 'overview' && (
                <motion.div
                  key="tab-overview"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.15 }}
                  className="flex flex-col gap-gutter-md"
                >
                  <div className="p-gutter-md rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-1">
                    <span className="font-mono text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {t.projects.modal.problemLabel}
                    </span>
                    <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                      {project.problem[lang]}
                    </p>
                  </div>
                  <div className="p-gutter-md rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-1">
                    <span className="font-mono text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {t.projects.modal.solutionLabel}
                    </span>
                    <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                      {project.solution[lang]}
                    </p>
                  </div>
                </motion.div>
              )}

              {activeTab === 'architecture' && (
                <motion.div
                  key="tab-architecture"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.15 }}
                  className="flex flex-col gap-gutter-md"
                >
                  <div className="p-gutter-md rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-1">
                    <span className="font-mono text-label-sm uppercase text-light-primary dark:text-brand-neon">
                      {t.projects.modal.architectureLabel}
                    </span>
                    <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                      {project.architecture[lang]}
                    </p>
                  </div>
                  <div className="p-gutter-md rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-sm">
                    <span className="font-mono text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {t.projects.modal.stackLabel}
                    </span>
                    <div className="flex flex-wrap gap-gutter-xs">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-sm bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-mono text-[11px] text-light-on-surface dark:text-dark-on-surface"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'impact' && (
                <motion.div
                  key="tab-impact"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.15 }}
                  className="flex flex-col gap-gutter-md"
                >
                  <div className="p-gutter-md rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-primary/60 dark:border-brand-neon/60 flex flex-col gap-1">
                    <span className="font-mono text-label-sm uppercase text-light-primary dark:text-brand-neon">
                      {t.projects.modal.impactLabel}
                    </span>
                    <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                      {project.impact[lang]}
                    </p>
                  </div>

                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-mono text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {t.projects.modal.metricsLabel}
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
                      {project.metrics[lang].map((m) => (
                        <div
                          key={m.label}
                          className="p-gutter-md rounded-sm bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-0.5"
                        >
                          <span className="font-mono text-title-md text-light-primary dark:text-brand-neon font-semibold tabular-nums">
                            {m.value}
                          </span>
                          <span className="font-mono text-[10px] uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
                            {m.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Footer Navigation: Prev/Next */}
            <div className="flex items-center justify-between gap-gutter-md pt-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant">
              <div className="flex items-center gap-gutter-xs">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="inline-flex items-center gap-1 px-gutter-sm py-1.5 rounded-sm bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-mono text-label-sm uppercase text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-brand-neon transition-colors duration-state-change"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.projects.modal.prevProject}</span>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-1 px-gutter-sm py-1.5 rounded-sm bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-mono text-label-sm uppercase text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-brand-neon transition-colors duration-state-change"
                >
                  <span>{t.projects.modal.nextProject}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
