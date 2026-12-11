import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Maximize2 } from 'lucide-react';
import { useI18n } from '../context/I18nContext';
import { PROJECTS } from '../data/projects';
import { Badge, Button } from './ui';

interface PortfolioViewProps {
  onOpenProject: (projectId: string) => void;
}

export const PortfolioView: React.FC<PortfolioViewProps> = ({ onOpenProject }) => {
  const { lang, t } = useI18n();
  const isEs = lang === 'es';

  return (
    <div className="min-h-[calc(100vh-73px)] bg-dot-matrix">
      <div className="max-w-6xl mx-auto px-page-margin py-12 md:py-16 flex flex-col gap-gutter-xl">
        {/* Full-Width Page Header (no bottom divider) */}
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-label-sm uppercase text-light-primary dark:text-dark-primary">
            {isEs ? 'PORTFOLIO · TRABAJOS & EMPRESAS' : 'PORTFOLIO · WORK & COMPANIES'}
          </span>
          <h1 className="font-display text-headline-lg-mobile md:text-display-lg text-light-on-surface dark:text-dark-on-surface">
            {t.projects.title}
            <span className="text-light-primary dark:text-brand-neon">.</span>
          </h1>
        </div>

        {/* Detailed Case Study Cards (no internal dividers) */}
        <div className="flex flex-col gap-gutter-xl">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24, delay: idx * 0.04, ease: [0.2, 0, 0, 1] }}
              className="tech-visor p-gutter-lg md:p-gutter-xl rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-brand-neon transition-colors duration-state-change flex flex-col gap-gutter-lg"
            >
              {/* Top Row: Left (Logo/Title -> Description -> Role) | Right (Category Tag -> Feature Boxes) */}
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-gutter-lg">
                {/* Left Column */}
                <div className="flex flex-col gap-2.5 max-w-xl">
                  <div className="flex items-center gap-3 flex-wrap">
                    {project.logoUrl ? (
                      <img
                        src={project.logoUrl}
                        alt={project.title[lang]}
                        className="h-9 md:h-10 w-auto object-contain"
                      />
                    ) : (
                      <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                        {project.modalTitle[lang]}
                      </h2>
                    )}
                    {project.externalUrl && (
                      <a
                        href={project.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-sm bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-mono text-[11px] text-light-primary dark:text-brand-neon hover:border-light-primary dark:hover:border-brand-neon"
                      >
                        <span>WEB</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant leading-relaxed">
                    {project.shortDesc[lang]}
                  </p>

                  <span className="font-mono text-label-sm uppercase text-light-primary dark:text-dark-primary">
                    {project.role[lang]}
                  </span>
                </div>

                {/* Right Column: Category Tag + Feature Boxes */}
                <div className="flex flex-col lg:items-end gap-3 shrink-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`font-mono text-mono-md tabular-nums ${
                        project.highlightMetric
                          ? 'text-light-primary dark:text-brand-neon font-semibold'
                          : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                      }`}
                    >
                      {project.metaTag[lang]}
                    </span>
                    <Badge variant="category">{project.categoryLabel[lang]}</Badge>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {project.metrics[lang].map((m) => (
                      <div
                        key={m.label}
                        className="px-3 py-2 rounded-sm bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-0.5 text-center"
                      >
                        <span className="font-mono text-mono-md text-light-primary dark:text-brand-neon font-semibold tabular-nums">
                          {m.value}
                        </span>
                        <span className="font-mono text-[10px] uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          {m.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Detailed 2x2 Breakdown: Problem / Solution / Architecture / Impact */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                <div className="p-gutter-md rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-1">
                  <span className="font-mono text-[11px] uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    01 · {t.projects.modal.problemLabel}
                  </span>
                  <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                    {project.problem[lang]}
                  </p>
                </div>

                <div className="p-gutter-md rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-1">
                  <span className="font-mono text-[11px] uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    02 · {t.projects.modal.solutionLabel}
                  </span>
                  <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                    {project.solution[lang]}
                  </p>
                </div>

                <div className="p-gutter-md rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-1">
                  <span className="font-mono text-[11px] uppercase text-light-primary dark:text-brand-neon">
                    03 · {t.projects.modal.architectureLabel}
                  </span>
                  <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                    {project.architecture[lang]}
                  </p>
                </div>

                <div className="p-gutter-md rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-primary/40 dark:border-brand-neon/40 flex flex-col gap-1">
                  <span className="font-mono text-[11px] uppercase text-light-primary dark:text-brand-neon">
                    04 · {t.projects.modal.impactLabel}
                  </span>
                  <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                    {project.impact[lang]}
                  </p>
                </div>
              </div>

              {/* Footer Row: Stack Badges + Focus Modal Trigger (no top divider) */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
                <div className="flex flex-wrap gap-gutter-xs">
                  {project.stack.map((tech) => (
                    <Badge key={tech} variant="tag">
                      {tech}
                    </Badge>
                  ))}
                </div>

                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => onOpenProject(project.id)}
                  className="shrink-0"
                >
                  <span>{t.projects.viewCaseStudy}</span>
                  <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                </Button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
};
