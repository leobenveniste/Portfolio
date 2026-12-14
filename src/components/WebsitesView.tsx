import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, ChevronDown, ExternalLink, Globe, MapPin } from 'lucide-react';
import { useI18n } from '../context/I18nContext';
import {
  WEBSITE_STATUS_LIST,
  WEBSITE_STATUS_META,
  WEBSITES_SHOWCASE,
  type WebsiteStatus,
} from '../data/websites';

const STORAGE_KEY = 'portfolio:websites-status:v1';

function formatUrlLabel(url: string): string {
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
}

function loadSavedStatuses(): Record<string, WebsiteStatus> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, WebsiteStatus>) : {};
  } catch {
    return {};
  }
}

export const WebsitesView: React.FC = () => {
  const { lang } = useI18n();
  const isEs = lang === 'es';

  const [statuses, setStatuses] = useState<Record<string, WebsiteStatus>>(() => {
    const saved = loadSavedStatuses();
    const initial: Record<string, WebsiteStatus> = {};
    for (const site of WEBSITES_SHOWCASE) {
      const candidate = saved[site.id];
      initial[site.id] = candidate && candidate in WEBSITE_STATUS_META ? candidate : site.status;
    }
    return initial;
  });

  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!openMenuId) return;
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpenMenuId(null);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenMenuId(null);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [openMenuId]);

  const handleChangeStatus = (siteId: string, nextStatus: WebsiteStatus) => {
    setStatuses((prev) => {
      const updated = { ...prev, [siteId]: nextStatus };
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Ignore storage errors in restricted environments
      }
      return updated;
    });
    setOpenMenuId(null);
  };

  return (
    <div className="min-h-[calc(100vh-73px)] bg-dot-matrix" ref={containerRef}>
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
          {WEBSITES_SHOWCASE.map((site, idx) => {
            const currentStatus = statuses[site.id] ?? site.status;
            const meta = WEBSITE_STATUS_META[currentStatus];
            const isMenuOpen = openMenuId === site.id;

            return (
              <motion.article
                key={site.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24, delay: idx * 0.05, ease: [0.2, 0, 0, 1] }}
                style={{
                  borderColor: meta.border,
                  boxShadow: `inset 0 3px 0 0 ${meta.accent}`,
                }}
                className="tech-visor relative p-gutter-lg md:p-gutter-xl rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border transition-all duration-state-change flex flex-col justify-between gap-gutter-lg"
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
                        <MapPin
                          className="w-3.5 h-3.5 shrink-0"
                          style={{ color: meta.accent }}
                          aria-hidden="true"
                        />
                        <span>{site.location}</span>
                      </p>
                    </div>
                  </div>

                  {/* Tag-styled Status Dropdown */}
                  <div className="relative shrink-0">
                    <button
                      type="button"
                      onClick={() => setOpenMenuId(isMenuOpen ? null : site.id)}
                      aria-haspopup="listbox"
                      aria-expanded={isMenuOpen}
                      aria-label={isEs ? `Estado de ${site.company}` : `Status for ${site.company}`}
                      style={{
                        backgroundColor: meta.accentSoft,
                        borderColor: meta.border,
                        color: meta.accent,
                      }}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm border font-mono text-[11px] font-semibold uppercase tracking-wider cursor-pointer transition-opacity hover:opacity-85 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-neon"
                    >
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: meta.accent }}
                        aria-hidden="true"
                      />
                      <span>{meta.label[lang]}</span>
                      <ChevronDown
                        className={`w-3 h-3 transition-transform duration-150 ${isMenuOpen ? 'rotate-180' : ''}`}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence>
                      {isMenuOpen && (
                        <motion.div
                          role="listbox"
                          aria-label={isEs ? 'Cambiar estado' : 'Change status'}
                          initial={{ opacity: 0, y: 6, scale: 0.97 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 4, scale: 0.97 }}
                          transition={{ duration: 0.14, ease: [0.2, 0, 0, 1] }}
                          className="absolute right-0 mt-2 w-48 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low shadow-xl p-1 z-30"
                        >
                          {WEBSITE_STATUS_LIST.map((statusKey) => {
                            const optionMeta = WEBSITE_STATUS_META[statusKey];
                            const isSelected = statusKey === currentStatus;
                            return (
                              <button
                                key={statusKey}
                                type="button"
                                role="option"
                                aria-selected={isSelected}
                                onClick={() => handleChangeStatus(site.id, statusKey)}
                                className={`w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-sm font-mono text-[11px] uppercase tracking-wider text-left transition-colors ${
                                  isSelected
                                    ? 'bg-light-surface-container dark:bg-dark-surface-container font-semibold text-light-on-surface dark:text-dark-on-surface'
                                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container'
                                }`}
                              >
                                <span className="flex items-center gap-2">
                                  <span
                                    className="w-2 h-2 rounded-full shrink-0"
                                    style={{ backgroundColor: optionMeta.accent }}
                                    aria-hidden="true"
                                  />
                                  <span>{optionMeta.label[lang]}</span>
                                </span>
                                {isSelected && (
                                  <Check
                                    className="w-3.5 h-3.5 shrink-0"
                                    style={{ color: optionMeta.accent }}
                                    aria-hidden="true"
                                  />
                                )}
                              </button>
                            );
                          })}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Links con la URL visible en el botón (sin divisores internos) */}
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={site.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      backgroundColor: meta.accent,
                      color: '#071426',
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-sm font-mono text-xs font-bold hover:opacity-90 transition-opacity"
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
            );
          })}
        </div>
      </div>
    </div>
  );
};
