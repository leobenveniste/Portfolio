import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Globe, MapPin } from 'lucide-react';
import { useI18n } from '../context/I18nContext';
import { WEBSITES_SHOWCASE } from '../data/websites';

function formatUrlLabel(url: string): string {
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
}

export const WebsitesView: React.FC = () => {
  const { lang } = useI18n();
  const isEs = lang === 'es';

  return (
    <div className="min-h-[calc(100vh-73px)] bg-dot-matrix">
      <div className="max-w-6xl mx-auto px-page-margin py-12 md:py-16 flex flex-col gap-gutter-xl">
        {/* Header */}
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-label-sm uppercase text-light-primary dark:text-dark-primary">
            {isEs ? 'WEBSITES · REDISEÑO INSTITUCIONAL' : 'WEBSITES · CORPORATE REDESIGN'}
          </span>
          <h1 className="font-display text-headline-lg-mobile md:text-display-lg text-light-on-surface dark:text-dark-on-surface">
            Websites
            <span className="text-light-primary dark:text-brand-neon">.</span>
          </h1>
        </div>

        {/* Websites Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          {WEBSITES_SHOWCASE.map((site, idx) => (
            <motion.article
              key={site.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24, delay: idx * 0.05, ease: [0.2, 0, 0, 1] }}
              className="tech-visor p-gutter-lg md:p-gutter-xl rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-brand-neon transition-colors duration-state-change flex flex-col justify-between gap-gutter-lg"
            >
              <div className="flex flex-col gap-3">
                <img
                  src={site.logoUrl}
                  alt={site.company}
                  className="h-9 w-auto object-contain object-left"
                />
                <div>
                  <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                    {site.company}
                  </h2>
                  <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    <MapPin className="w-3.5 h-3.5 text-light-primary dark:text-brand-neon shrink-0" aria-hidden="true" />
                    <span>{site.location}</span>
                  </p>
                </div>
              </div>

              {/* Links con la URL visible en el botón (sin divisores internos) */}
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={site.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-light-primary dark:bg-brand-neon text-white dark:text-dark-surface-container-lowest font-mono text-xs font-semibold hover:opacity-90 transition-opacity"
                >
                  <Globe className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{formatUrlLabel(site.demoUrl)}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>

                {site.originalUrl && (
                  <a
                    href={site.originalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-mono text-xs text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-brand-neon transition-colors"
                  >
                    <span>{formatUrlLabel(site.originalUrl)}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
};
