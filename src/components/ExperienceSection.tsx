import React from 'react';
import { motion } from 'framer-motion';
import { useI18n } from '../context/I18nContext';

export const ExperienceSection: React.FC = () => {
  const { t } = useI18n();

  return (
    <section
      id="experiencia"
      className="max-w-6xl mx-auto px-page-margin py-section"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Experience Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, ease: [0.2, 0, 0, 1] }}
          className="lg:col-span-7 flex flex-col gap-gutter-lg"
        >
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-label-sm uppercase text-light-primary dark:text-dark-primary">
              {t.experience.eyebrow}
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
              {t.experience.title}
            </h2>
          </div>

          <div className="flex flex-col rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
            {t.experience.items.map((item) => (
              <div
                key={item.company}
                className="p-gutter-lg flex flex-col sm:flex-row sm:items-start justify-between gap-gutter-md hover:bg-light-surface-container dark:hover:bg-dark-surface-container/60 transition-colors duration-state-change"
              >
                <div className="flex flex-col gap-2">
                  {item.logoUrl && (
                    <div className="flex items-center">
                      <img
                        src={item.logoUrl}
                        alt={item.company}
                        className="h-7 md:h-8 w-auto object-contain"
                      />
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    {item.isCurrent && (
                      <span
                        className="w-2 h-2 bg-light-primary dark:bg-brand-neon shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    <h3 className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface">
                      {item.company}
                    </h3>
                  </div>
                  <span className="font-mono text-label-sm uppercase text-light-primary dark:text-dark-primary">
                    {item.role}
                  </span>
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {item.description}
                  </p>
                </div>
                <span
                  className={`font-mono text-mono-md shrink-0 tabular-nums ${
                    item.isCurrent
                      ? 'text-light-primary dark:text-brand-neon font-semibold'
                      : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                  }`}
                >
                  {item.tag}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Tech Stack Matrix */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, delay: 0.1, ease: [0.2, 0, 0, 1] }}
          className="lg:col-span-5 flex flex-col gap-gutter-lg"
        >
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-label-sm uppercase text-light-primary dark:text-dark-primary">
              {t.experience.stackEyebrow}
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
              {t.experience.stackTitle}
            </h2>
          </div>

          <div className="flex flex-col gap-gutter-md">
            {t.experience.stackCategories.map((cat) => (
              <div
                key={cat.title}
                className="p-gutter-lg rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-sm"
              >
                <span className="font-mono text-label-sm uppercase text-light-primary dark:text-brand-neon">
                  {cat.title}
                </span>
                <div className="flex flex-wrap gap-gutter-xs">
                  {cat.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-sm bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface font-mono text-mono-md border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-brand-neon transition-colors duration-state-change"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
