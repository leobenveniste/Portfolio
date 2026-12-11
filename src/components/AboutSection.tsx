import React from 'react';
import { motion } from 'framer-motion';
import { Box, Target } from 'lucide-react';
import { useI18n } from '../context/I18nContext';
import { Card } from './ui';

export const AboutSection: React.FC = () => {
  const { t } = useI18n();

  return (
    <section
      id="sobre-mi"
      className="max-w-6xl mx-auto px-page-margin py-section"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.4, ease: [0.2, 0, 0, 1] }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start"
      >
        <div className="lg:col-span-5 flex flex-col gap-gutter-sm">
          <span className="font-mono text-label-sm uppercase text-light-primary dark:text-dark-primary">
            {t.about.eyebrow}
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
            {t.about.title}
          </h2>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
            {t.about.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <Card interactive className="flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between">
                <span className="font-mono text-label-sm uppercase text-light-primary dark:text-brand-neon">
                  {t.about.pillar1Label}
                </span>
                <Target className="w-4 h-4 text-light-primary dark:text-dark-primary" aria-hidden="true" />
              </div>
              <p className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface">
                {t.about.pillar1Title}
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {t.about.pillar1Body}
              </p>
            </Card>

            <Card interactive className="flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between">
                <span className="font-mono text-label-sm uppercase text-light-primary dark:text-brand-neon">
                  {t.about.pillar2Label}
                </span>
                <Box className="w-4 h-4 text-light-primary dark:text-dark-primary" aria-hidden="true" />
              </div>
              <p className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface">
                {t.about.pillar2Title}
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {t.about.pillar2Body}
              </p>
            </Card>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
