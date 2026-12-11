import React from 'react';
import { motion } from 'framer-motion';
import { useI18n } from '../context/I18nContext';
import { LBSeal } from './LBSeal';

export const HeroSection: React.FC = () => {
  const { t } = useI18n();

  return (
    <section className="relative overflow-hidden">

      <div className="relative max-w-6xl mx-auto px-page-margin pt-12 md:pt-16 pb-14 md:pb-20 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Left Column: Value Proposition */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.2, 0, 0, 1] }}
          className="lg:col-span-7 flex flex-col gap-gutter-xs"
        >
          <span className="font-mono text-label-sm uppercase text-light-primary dark:text-dark-primary">
            {t.hero.badge}
          </span>

          <h1 className="font-display text-headline-lg-mobile md:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance">
            {t.hero.title}
            <span className="text-light-primary dark:text-brand-neon">.</span>
          </h1>

          <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty pt-gutter-sm">
            {t.hero.descriptionPrefix}
            <strong className="font-semibold text-light-on-surface dark:text-dark-on-surface">
              {t.hero.descriptionHighlight}
            </strong>
            {t.hero.descriptionSuffix}
          </p>
        </motion.div>

        {/* Right Column: Interactive Hexagonal Seal + Metrics */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.2, 0, 0, 1] }}
          className="lg:col-span-5 flex flex-col gap-gutter-md"
        >
          <div className="tech-visor p-gutter-lg rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant flex flex-col items-center gap-gutter-lg shadow-sm dark:shadow-none">
            {/* Visor Header (no divider) */}
            <div className="w-full flex items-center justify-between pb-gutter-xs">
              <span className="font-mono text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {t.hero.visorHeader}
              </span>
              <span className="font-mono text-label-sm text-light-primary dark:text-brand-neon tabular-nums">
                {t.hero.visorVersion}
              </span>
            </div>

            {/* Interactive Hexagonal Seal */}
            <LBSeal
              size="lg"
              interactive
              ariaLabel={t.hero.sealAriaLabel}
              title={t.hero.sealInteractiveHint}
            />

            {/* Key Metrics (no top divider) */}
            <div className="w-full grid grid-cols-3 gap-gutter-sm pt-gutter-xs text-center">
              <div className="p-gutter-sm rounded-sm bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant/60 dark:border-dark-outline-variant/60 flex flex-col gap-0.5">
                <span className="font-mono text-title-md text-light-primary dark:text-brand-neon tabular-nums font-semibold">
                  {t.hero.metrics.expValue}
                </span>
                <span className="font-mono text-[10px] uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {t.hero.metrics.expLabel}
                </span>
              </div>
              <div className="p-gutter-sm rounded-sm bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant/60 dark:border-dark-outline-variant/60 flex flex-col gap-0.5">
                <span className="font-mono text-title-md text-light-on-surface dark:text-dark-on-surface font-semibold">
                  {t.hero.metrics.focusValue}
                </span>
                <span className="font-mono text-[10px] uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {t.hero.metrics.focusLabel}
                </span>
              </div>
              <div className="p-gutter-sm rounded-sm bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant/60 dark:border-dark-outline-variant/60 flex flex-col gap-0.5">
                <span className="font-mono text-title-md text-light-on-surface dark:text-dark-on-surface font-semibold">
                  {t.hero.metrics.locValue}
                </span>
                <span className="font-mono text-[10px] uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {t.hero.metrics.locLabel}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
