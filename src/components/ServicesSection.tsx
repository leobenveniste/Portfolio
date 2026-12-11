import React from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, LayoutGrid, Terminal } from 'lucide-react';
import { useI18n } from '../context/I18nContext';
import type { ServiceLayer } from '../data/translations';

const ICONS: Record<ServiceLayer['icon'], React.ReactNode> = {
  strategy: <BrainCircuit className="w-5 h-5 text-light-primary dark:text-dark-primary" aria-hidden="true" />,
  design: <LayoutGrid className="w-5 h-5 text-light-primary dark:text-dark-primary" aria-hidden="true" />,
  engineering: <Terminal className="w-5 h-5 text-light-primary dark:text-dark-primary" aria-hidden="true" />,
};

export const ServicesSection: React.FC = () => {
  const { t } = useI18n();

  return (
    <section
      id="servicios"
      className="max-w-6xl mx-auto px-page-margin py-section flex flex-col gap-gutter-xl"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-label-sm uppercase text-light-primary dark:text-dark-primary">
            {t.services.eyebrow}
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            {t.services.title}
          </h2>
        </div>
        <span className="font-mono text-mono-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {t.services.flowTag}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
        {t.services.layers.map((layer, idx) => (
          <motion.article
            key={layer.code}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: idx * 0.08, ease: [0.2, 0, 0, 1] }}
            className="flex flex-col justify-between gap-gutter-lg p-gutter-lg rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-brand-neon transition-colors duration-state-change"
          >
            <div className="flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between border-b border-light-outline-variant dark:border-dark-outline-variant pb-gutter-sm">
                <span className="font-mono text-label-sm uppercase text-light-primary dark:text-brand-neon">
                  {layer.code}
                </span>
                {ICONS[layer.icon]}
              </div>
              <h3 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
                {layer.title}
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {layer.description}
              </p>
            </div>
            <ul className="flex flex-col gap-gutter-xs pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {layer.bullets.map((bullet) => (
                <li key={bullet} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-light-primary dark:bg-brand-neon shrink-0" aria-hidden="true" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </section>
  );
};
