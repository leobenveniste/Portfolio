import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Globe, MapPin } from 'lucide-react';
import { useI18n } from '../context/I18nContext';
import { WEBSITES_SHOWCASE } from '../data/websites';
import { Badge } from './ui';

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
              <div className="flex items-start justify-between gap-4">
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

                <Badge variant={site.status === 'live' ? 'accent' : 'status'} dot>
                  {site.status === 'live'
                    ? isEs
                      ? 'EN PRODUCCIÓN'
                      : 'LIVE'
                    : isEs
                      ? 'DEMO CLOUDFLARE'
                      : 'CLOUDFLARE DEMO'}
                </Badge>
              </div>

              {/* Links: Demo Cloudflare Pages + Web Original */}
              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60">
                <a
                  href={site.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-light-primary dark:bg-brand-neon text-white dark:text-dark-surface-container-lowest font-mono text-xs font-semibold uppercase tracking-wider hover:opacity-90 transition-opacity"
                >
                  <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isEs ? 'Demo Cloudflare' : 'Cloudflare Demo'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>

                {site.originalUrl && (
                  <a
                    href={site.originalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-mono text-xs uppercase tracking-wider text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-brand-neon transition-colors"
                  >
                    <span>{isEs ? 'Web Original' : 'Original Site'}</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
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
