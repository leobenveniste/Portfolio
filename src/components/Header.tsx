import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Link2, Mail, Menu, Moon, Sun, X } from 'lucide-react';
import { useI18n } from '../context/I18nContext';
import { useTheme } from '../context/ThemeContext';
import { PROFILE } from '../data/profile';
import { LBSeal } from './LBSeal';
import { IconButton, SegmentedControl } from './ui';

export type AppView = 'cv' | 'portfolio' | 'brand-manual' | 'workshop' | 'projects' | 'websites';

interface HeaderProps {
  activeView: AppView;
  onSelectView: (view: AppView) => void;
}

export const Header: React.FC<HeaderProps> = ({ activeView, onSelectView }) => {
  const { lang, setLang, t } = useI18n();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [linksOpen, setLinksOpen] = useState(false);
  const linksMenuRef = useRef<HTMLDivElement>(null);

  const navItems: { view: AppView; label: string; index: string }[] = [
    { view: 'cv', label: t.nav.cv, index: '01' },
    { view: 'portfolio', label: t.nav.portfolio, index: '02' },
    { view: 'brand-manual', label: t.nav.brandManual, index: '03' },
    { view: 'workshop', label: 'Workshop', index: '04' },
    { view: 'projects', label: t.nav.board, index: '05' },
    { view: 'websites', label: 'Websites', index: '06' },
  ];

  const externalLinks = [
    { label: 'LinkedIn', href: PROFILE.links.linkedin, external: true },
    { label: 'GitHub', href: PROFILE.links.github, external: true },
    { label: 'Naito', href: PROFILE.links.naito, external: true },
    { label: PROFILE.email, href: `mailto:${PROFILE.email}`, external: false, isEmail: true },
  ];

  useEffect(() => {
    if (!linksOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (linksMenuRef.current && !linksMenuRef.current.contains(e.target as Node)) {
        setLinksOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLinksOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [linksOpen]);

  const handleSelect = (view: AppView) => {
    setMobileOpen(false);
    setLinksOpen(false);
    onSelectView(view);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest/90 dark:bg-dark-surface-container-lowest/90 backdrop-blur-md transition-colors duration-200">
      <div className="w-full px-page-margin py-gutter-md flex items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr] gap-gutter-md">
        {/* Brand & Hexagonal LB. Seal */}
        <a
          href="#cv"
          onClick={(e) => {
            e.preventDefault();
            handleSelect('cv');
          }}
          className="group flex items-center gap-gutter-md justify-self-start focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-neon rounded"
        >
          <LBSeal size="sm" ariaLabel={`Sello ${PROFILE.brand}`} />
          <div className="flex flex-col">
            <span className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface group-hover:text-light-primary dark:group-hover:text-dark-primary transition-colors duration-state-change">
              {PROFILE.name}
            </span>
            <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant uppercase tracking-wider hidden sm:block">
              AI · PRODUCT · FRONTEND
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-gutter-lg lg:gap-gutter-xl">
          {navItems.map((item) => {
            const isActive = activeView === item.view;
            return (
              <button
                key={item.view}
                type="button"
                onClick={() => handleSelect(item.view)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 font-mono text-label-sm uppercase transition-colors duration-state-change ${
                  isActive
                    ? 'text-light-primary dark:text-brand-neon font-semibold'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="header-active-indicator"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute left-0 right-0 -bottom-1 h-0.5 bg-light-primary dark:bg-brand-neon"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Uniform Height (h-9 = 36px) Controls */}
        <div className="flex items-center gap-gutter-sm justify-self-end">
          <SegmentedControl
            ariaLabel="Language switcher"
            value={lang}
            onChange={setLang}
            options={[
              { value: 'es', label: 'ES' },
              { value: 'en', label: 'EN' },
            ]}
          />

          <IconButton
            size="sm"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t.nav.themeToLight : t.nav.themeToDark}
            title={theme === 'dark' ? t.nav.themeToLight : t.nav.themeToDark}
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4" aria-hidden="true" />
            )}
          </IconButton>

          {/* Relevant Links Menu */}
          <div className="relative" ref={linksMenuRef}>
            <IconButton
              size="sm"
              onClick={() => setLinksOpen((prev) => !prev)}
              aria-label={lang === 'es' ? 'Links y contacto' : 'Links & contact'}
              aria-expanded={linksOpen}
              aria-haspopup="menu"
              title={lang === 'es' ? 'Links' : 'Links'}
            >
              <Link2 className="w-4 h-4" aria-hidden="true" />
            </IconButton>

            <AnimatePresence>
              {linksOpen && (
                <motion.div
                  role="menu"
                  initial={{ opacity: 0, y: 6, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.97 }}
                  transition={{ duration: 0.14, ease: [0.2, 0, 0, 1] }}
                  className="absolute right-0 mt-2 w-60 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low shadow-xl p-1.5 z-50"
                >
                  <div className="px-2.5 py-1.5 border-b border-light-outline-variant dark:border-dark-outline-variant mb-1">
                    <span className="font-mono text-[10px] uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {lang === 'es' ? 'LINKS & CONTACTO' : 'LINKS & CONTACT'}
                    </span>
                  </div>
                  {externalLinks.map((link) => (
                    <a
                      key={link.label}
                      role="menuitem"
                      href={link.href}
                      target={link.external ? '_blank' : undefined}
                      rel={link.external ? 'noopener noreferrer' : undefined}
                      onClick={() => setLinksOpen(false)}
                      className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-sm font-mono text-[12px] text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container hover:text-light-primary dark:hover:text-brand-neon transition-colors duration-state-change"
                    >
                      <span className="truncate">{link.label}</span>
                      {link.isEmail ? (
                        <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      ) : (
                        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      )}
                    </a>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <IconButton
            size="sm"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileOpen}
            className="md:hidden"
          >
            {mobileOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </IconButton>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
            aria-label="Mobile navigation"
            className="overflow-hidden md:hidden border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest px-page-margin"
          >
            <div className="flex flex-col py-gutter-md gap-gutter-xs">
              {navItems.map((item) => {
                const isActive = activeView === item.view;
                return (
                  <button
                    key={item.view}
                    type="button"
                    onClick={() => handleSelect(item.view)}
                    className={`text-left py-gutter-sm font-mono text-label-sm uppercase border-b border-light-outline-variant/40 dark:border-dark-outline-variant/50 last:border-b-0 ${
                      isActive
                        ? 'text-light-primary dark:text-brand-neon font-semibold'
                        : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary'
                    }`}
                  >
                    {item.index} · {item.label}
                  </button>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
