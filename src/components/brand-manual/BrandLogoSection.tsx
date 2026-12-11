import React from 'react';
import { Check, ShieldAlert, X } from 'lucide-react';
import { useI18n } from '../../context/I18nContext';
import { LOGO_DONTS } from '../../data/brandManual';
import { LBSeal } from '../LBSeal';
import { Badge, Card } from '../ui';

const BG_APPLICATIONS = [
  {
    id: 'light-surface',
    label: { es: 'Light Surface', en: 'Light Surface' },
    bg: '#F9F9FF',
    textColor: '#1A1C21',
    accentColor: '#006D3A',
    border: '#BACBBB',
    dotMatrix: false,
  },
  {
    id: 'light-container',
    label: { es: 'Light Container', en: 'Light Container' },
    bg: '#EDEDF4',
    textColor: '#1A1C21',
    accentColor: '#006D3A',
    border: '#BACBBB',
    dotMatrix: false,
  },
  {
    id: 'light-grid',
    label: { es: 'Dot Matrix Light', en: 'Dot Matrix Light' },
    bg: '#F3F3FA',
    textColor: '#1A1C21',
    accentColor: '#006D3A',
    border: '#BACBBB',
    dotMatrix: true,
  },
  {
    id: 'light-primary',
    label: { es: 'Light Primary', en: 'Light Primary' },
    bg: '#006D3A',
    textColor: '#FFFFFF',
    accentColor: '#1CE783',
    border: '#006D3A',
    dotMatrix: false,
  },
  {
    id: 'neon-tint',
    label: { es: 'Neon Tint 12%', en: 'Neon Tint 12%' },
    bg: 'rgba(28, 231, 131, 0.12)',
    textColor: '#006D3A',
    accentColor: '#006D3A',
    border: 'rgba(0, 109, 58, 0.35)',
    dotMatrix: false,
  },
  {
    id: 'dark-surface',
    label: { es: 'Dark Surface', en: 'Dark Surface' },
    bg: '#181B22',
    textColor: '#E2E2E9',
    accentColor: '#1CE783',
    border: '#3B4A3E',
    dotMatrix: false,
  },
  {
    id: 'dark-container',
    label: { es: 'Dark Container', en: 'Dark Container' },
    bg: '#20242D',
    textColor: '#E2E2E9',
    accentColor: '#1CE783',
    border: '#3B4A3E',
    dotMatrix: false,
  },
  {
    id: 'brand-neon',
    label: { es: 'Brand Neon Solid', en: 'Brand Neon Solid' },
    bg: '#1CE783',
    textColor: '#12151B',
    accentColor: '#12151B',
    border: '#1CE783',
    dotMatrix: false,
  },
  {
    id: 'dark-grid',
    label: { es: 'Dot Matrix Dark', en: 'Dot Matrix Dark' },
    bg: '#12151B',
    textColor: '#E2E2E9',
    accentColor: '#1CE783',
    border: '#2E333E',
    dotMatrix: true,
  },
  {
    id: 'mono-black',
    label: { es: 'Mono High-Contrast', en: 'Mono High-Contrast' },
    bg: '#090B0E',
    textColor: '#FFFFFF',
    accentColor: '#FFFFFF',
    border: '#262A34',
    dotMatrix: false,
  },
];

export const BrandLogoSection: React.FC = () => {
  const { lang } = useI18n();
  const isEs = lang === 'es';

  return (
    <section id="brand-logo" className="scroll-mt-24 flex flex-col gap-gutter-lg pt-gutter-lg">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md border-b border-light-outline-variant dark:border-dark-outline-variant pb-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-label-sm uppercase text-light-primary dark:text-dark-primary">
            {isEs ? '01 · IDENTIDAD & SELLO' : '01 · IDENTITY & SEAL'}
          </span>
          <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            {isEs ? 'Logo, Sello & Construcción' : 'Logo, Seal & Construction'}
          </h2>
        </div>
        <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-md">
          {isEs
            ? 'El sistema de marca combina el logotipo tipográfico LB. con el sello hexagonal técnico. Ambos mantienen proporciones estrictas y alto contraste.'
            : 'The brand system pairs the typographic LB. wordmark with the hexagonal technical seal. Both enforce strict geometry and high contrast.'}
        </p>
      </div>

      {/* Primary Lockup Showcase (Asymmetric 2-col) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-md">
        <Card className="lg:col-span-2 flex flex-col justify-between gap-gutter-lg min-h-[240px] bg-dot-matrix break-inside-avoid">
          <div className="flex items-center justify-between">
            <Badge variant="category">{isEs ? 'LOCKUP PRINCIPAL' : 'PRIMARY LOCKUP'}</Badge>
            <span className="font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              SVG · VECTOR · 1:1
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-gutter-lg py-gutter-md">
            <LBSeal size="md" interactive ariaLabel="LB Seal" />
            <div className="flex flex-col">
              <span className="font-display text-[52px] leading-none font-bold tracking-tight text-light-on-surface dark:text-dark-on-surface">
                LB<span className="text-light-primary dark:text-brand-neon">.</span>
              </span>
              <span className="font-mono text-[11px] uppercase tracking-widest text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
                LEO BENVENISTE · PRODUCT &amp; UI
              </span>
            </div>
          </div>
          <div className="flex items-center justify-between pt-gutter-sm border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60">
            <span className="font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {isEs ? 'Versión estándar sobre superficie adaptativa' : 'Standard lockup on adaptive surface'}
            </span>
            <span className="font-mono text-[11px] text-light-primary dark:text-brand-neon">
              Red Hat Text 700
            </span>
          </div>
        </Card>

        <div className="p-gutter-lg rounded bg-[#12151B] dark:bg-[#F9F9FF] border border-[#3B4A3E] dark:border-[#BACBBB] flex flex-col justify-between gap-gutter-md text-[#E2E2E9] dark:text-[#1A1C21] break-inside-avoid">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase px-2 py-0.5 rounded-sm bg-[#1CE783]/15 dark:bg-[#006D3A]/10 text-[#1CE783] dark:text-[#006D3A] border border-[#1CE783]/30 dark:border-[#006D3A]/30">
              {isEs ? 'VERSIÓN INVERTIDA' : 'INVERTED SPEC'}
            </span>
            <span className="font-mono text-[11px] text-[#BACBBB] dark:text-[#3B4A3E]">
              <span className="dark:hidden">#12151B</span>
              <span className="hidden dark:inline">#F9F9FF</span>
            </span>
          </div>
          <div className="flex items-center justify-center py-gutter-md">
            <div className="flex items-center gap-gutter-md">
              <div className="relative w-20 h-20 flex items-center justify-center shrink-0">
                <svg viewBox="0 0 192 192" className="absolute inset-0 w-full h-full" fill="none" aria-hidden="true">
                  <polygon
                    points="96,8 174,52 174,140 96,184 18,140 18,52"
                    className="fill-[#20242D] dark:fill-[#FFFFFF] stroke-[#1CE783] dark:stroke-[#006D3A]"
                    strokeWidth="4"
                  />
                  <polygon
                    points="96,22 162,59 162,133 96,170 30,133 30,59"
                    className="stroke-[#3B4A3E] dark:stroke-[#BACBBB]"
                    strokeWidth="1.5"
                  />
                  <rect x="92" y="4" width="8" height="8" className="fill-[#1CE783] dark:fill-[#006D3A]" />
                  <rect x="92" y="180" width="8" height="8" className="fill-[#1CE783] dark:fill-[#006D3A]" />
                </svg>
                <span className="relative font-display text-xl font-bold tracking-tight text-[#E2E2E9] dark:text-[#1A1C21] select-none">
                  LB<span className="text-[#1CE783] dark:text-[#006D3A]">.</span>
                </span>
              </div>
              <span className="font-display text-4xl font-bold tracking-tight text-[#E2E2E9] dark:text-[#1A1C21]">
                LB<span className="text-[#1CE783] dark:text-[#006D3A]">.</span>
              </span>
            </div>
          </div>
          <div className="flex flex-col gap-1 pt-gutter-sm border-t border-[#2E333E] dark:border-[#BACBBB] font-mono text-[11px] text-[#BACBBB] dark:text-[#3B4A3E]">
            <div className="flex justify-between">
              <span>{isEs ? 'Acento:' : 'Accent:'}</span>
              <span className="text-[#1CE783] dark:text-[#006D3A]">
                <span className="dark:hidden">#1CE783</span>
                <span className="hidden dark:inline">#006D3A</span>
              </span>
            </div>
            <div className="flex justify-between">
              <span>{isEs ? 'Contraste:' : 'Contrast:'}</span>
              <span className="text-[#E2E2E9] dark:text-[#1A1C21]">
                <span className="dark:hidden">10.6:1 (AAA)</span>
                <span className="hidden dark:inline">6.3:1 (AA)</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Logo Anatomy (Wordmark vs Isotype + Lockup) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
        <Card className="flex flex-col justify-between gap-gutter-md break-inside-avoid">
          <div className="flex items-center justify-between">
            <span className="font-mono text-label-sm uppercase text-light-primary dark:text-brand-neon">
              {isEs ? 'ANATOMÍA · LOGOTIPO' : 'ANATOMY · WORDMARK'}
            </span>
            <Badge variant="tag">LB.</Badge>
          </div>
          <div className="py-gutter-md flex items-center justify-center rounded-sm bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant">
            <div className="relative inline-flex items-baseline px-6 py-2 border-y border-dashed border-light-primary/40 dark:border-brand-neon/40">
              <span className="font-display text-4xl font-bold tracking-tight text-light-on-surface dark:text-dark-on-surface">
                LB
              </span>
              <span className="font-display text-4xl font-bold text-light-primary dark:text-brand-neon">
                .
              </span>
              <span className="ml-3 font-mono text-[10px] text-light-primary dark:text-brand-neon">
                ← {isEs ? 'Nodo terminal' : 'Terminal dot'}
              </span>
            </div>
          </div>
          <p className="font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {isEs
              ? 'Monograma tipográfico en Red Hat Text Bold con tracking ajustado (-0.025em) y punto final en color de acento.'
              : 'Typographic monogram in Red Hat Text Bold with tight tracking (-0.025em) and accent terminal period.'}
          </p>
        </Card>

        <Card className="flex flex-col justify-between gap-gutter-md break-inside-avoid">
          <div className="flex items-center justify-between">
            <span className="font-mono text-label-sm uppercase text-light-primary dark:text-brand-neon">
              {isEs ? 'ANATOMÍA · ISOTIPO + LOCKUP' : 'ANATOMY · ISOTYPE + LOCKUP'}
            </span>
            <Badge variant="tag">60° HEX</Badge>
          </div>
          <div className="py-gutter-md px-gutter-md flex items-center justify-center gap-gutter-md rounded-sm bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant">
            <LBSeal size="sm" ariaLabel="Sello sm" />
            <span className="font-mono text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">+</span>
            <span className="font-display text-2xl font-bold text-light-on-surface dark:text-dark-on-surface">
              LB<span className="text-light-primary dark:text-brand-neon">.</span>
            </span>
            <span className="font-mono text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">=</span>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low">
              <LBSeal size="sm" ariaLabel="Lockup" />
              <span className="font-display text-lg font-bold text-light-on-surface dark:text-dark-on-surface">
                LB<span className="text-light-primary dark:text-brand-neon">.</span>
              </span>
            </div>
          </div>
          <p className="font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {isEs
              ? 'El hexágono exterior representa estructura de ingeniería; el hexágono interior rotado (30° en hover) simboliza iteración continua.'
              : 'The outer hexagon represents engineering structure; the inner rotated hexagon (30° on hover) symbolizes continuous iteration.'}
          </p>
        </Card>
      </div>

      {/* Clearspace & Minimum Size */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
        <Card className="flex flex-col justify-between gap-gutter-md break-inside-avoid">
          <div className="flex items-center justify-between">
            <span className="font-mono text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {isEs ? 'ÁREA DE SEGURIDAD (CLEARSPACE)' : 'CLEARSPACE & SAFE ZONE'}
            </span>
            <span className="font-mono text-[11px] text-light-primary dark:text-brand-neon">x = 24px</span>
          </div>
          <div className="p-gutter-lg rounded-sm bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center">
            <div className="relative p-6 border border-dashed border-light-primary dark:border-brand-neon bg-light-primary/5 dark:bg-brand-neon/5">
              <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 px-1.5 bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest font-mono text-[10px] text-light-primary dark:text-brand-neon">
                1x
              </span>
              <span className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 px-1.5 bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest font-mono text-[10px] text-light-primary dark:text-brand-neon">
                1x
              </span>
              <span className="absolute top-1/2 -left-3 -translate-y-1/2 px-1 bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest font-mono text-[10px] text-light-primary dark:text-brand-neon">
                1x
              </span>
              <span className="absolute top-1/2 -right-3 -translate-y-1/2 px-1 bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest font-mono text-[10px] text-light-primary dark:text-brand-neon">
                1x
              </span>
              <div className="flex items-center gap-3 px-3 py-2 border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low">
                <LBSeal size="sm" ariaLabel="Safe zone seal" />
                <span className="font-display text-2xl font-bold text-light-on-surface dark:text-dark-on-surface">
                  LB<span className="text-light-primary dark:text-brand-neon">.</span>
                </span>
              </div>
            </div>
          </div>
          <p className="font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {isEs
              ? 'Mantener un margen libre mínimo equivalente a 1x (altura del monograma o 24px en UI) libre de texto u otros elementos.'
              : 'Keep a minimum clear margin equal to 1x (monogram height or 24px in UI) free of text or competing elements.'}
          </p>
        </Card>

        <Card className="flex flex-col justify-between gap-gutter-md break-inside-avoid">
          <div className="flex items-center justify-between">
            <span className="font-mono text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {isEs ? 'TAMAÑOS MÍNIMOS (DIGITAL & PRINT)' : 'MINIMUM SIZES (DIGITAL & PRINT)'}
            </span>
            <span className="font-mono text-[11px] text-light-primary dark:text-brand-neon">MIN 24px / 8mm</span>
          </div>
          <div className="p-gutter-lg rounded-sm bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant flex items-end justify-around gap-gutter-md">
            {[
              { label: '96px', sub: 'Hero', box: 'w-20 h-20', font: 'text-xl', stroke: 3.5 },
              { label: '40px', sub: 'Header', box: 'w-10 h-10', font: 'text-[13px]', stroke: 5 },
              { label: '24px', sub: 'Min UI', box: 'w-6 h-6', font: 'text-[8px]', stroke: 7 },
            ].map((sz) => (
              <div key={sz.label} className="flex flex-col items-center gap-2">
                <div className={`relative ${sz.box} flex items-center justify-center`}>
                  <svg viewBox="0 0 192 192" className="absolute inset-0 w-full h-full" fill="none" aria-hidden="true">
                    <polygon
                      points="96,8 174,52 174,140 96,184 18,140 18,52"
                      className="fill-light-surface-container-low dark:fill-dark-surface-container-low stroke-light-primary dark:stroke-brand-neon"
                      strokeWidth={sz.stroke}
                    />
                  </svg>
                  <span className={`relative font-display ${sz.font} leading-none font-bold text-light-on-surface dark:text-dark-on-surface select-none`}>
                    LB<span className="text-light-primary dark:text-brand-neon">.</span>
                  </span>
                </div>
                <div className="text-center">
                  <div className="font-mono text-[11px] font-medium text-light-on-surface dark:text-dark-on-surface">
                    {sz.label}
                  </div>
                  <div className="font-mono text-[10px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {sz.sub}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {isEs
              ? 'Por debajo de 24px (favicon 16px), usar únicamente el monograma LB. sin el borde hexagonal doble.'
              : 'Below 24px (e.g. 16px favicon), use only the LB. monogram without the double hexagonal border.'}
          </p>
        </Card>
      </div>

      {/* Background Applications (10-tile grid: 5x2) */}
      <div className="flex flex-col gap-gutter-sm">
        <div className="flex items-center justify-between">
          <h3 className="font-mono text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {isEs ? 'APLICACIONES SOBRE FONDOS (10 VARIANTES)' : 'BACKGROUND APPLICATIONS (10 VARIANTS)'}
          </h3>
          <span className="font-mono text-[11px] text-light-primary dark:text-brand-neon flex items-center gap-1">
            <Check className="w-3.5 h-3.5" aria-hidden="true" />
            {isEs ? 'Contrastes aprobados' : 'Approved contrast pairs'}
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-gutter-sm">
          {BG_APPLICATIONS.map((item) => (
            <div
              key={item.id}
              className="rounded p-gutter-md flex flex-col items-center justify-between gap-gutter-sm min-h-[104px] border break-inside-avoid"
              style={{
                backgroundColor: item.bg,
                borderColor: item.border,
                backgroundImage: item.dotMatrix
                  ? `radial-gradient(${item.accentColor}33 1.2px, transparent 1.2px)`
                  : undefined,
                backgroundSize: item.dotMatrix ? '14px 14px' : undefined,
              }}
            >
              <div className="flex-1 flex items-center justify-center">
                <span className="font-display text-2xl font-bold tracking-tight" style={{ color: item.textColor }}>
                  LB<span style={{ color: item.accentColor }}>.</span>
                </span>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-wide opacity-80" style={{ color: item.textColor }}>
                {item.label[lang]}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Incorrect Usage / Don'ts (8-tile grid: 4x2) */}
      <div className="flex flex-col gap-gutter-sm">
        <div className="flex items-center justify-between">
          <h3 className="font-mono text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant flex items-center gap-1.5">
            <ShieldAlert className="w-3.5 h-3.5 text-red-500" aria-hidden="true" />
            {isEs ? 'USOS INCORRECTOS (PROHIBIDO)' : 'INCORRECT USAGE (DON’TS)'}
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-sm">
          {LOGO_DONTS.map((dont) => (
            <div
              key={dont.id}
              className="rounded p-gutter-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-red-500/30 flex flex-col gap-gutter-sm break-inside-avoid"
            >
              <div className="relative h-20 rounded-sm bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center overflow-hidden">
                <span className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-red-500/15 text-red-500 flex items-center justify-center">
                  <X className="w-3 h-3" aria-hidden="true" />
                </span>
                {dont.id === 'stretch' && (
                  <span className="font-display text-2xl font-bold scale-x-150 text-light-on-surface dark:text-dark-on-surface">
                    LB<span className="text-light-primary dark:text-brand-neon">.</span>
                  </span>
                )}
                {dont.id === 'rotate' && (
                  <span className="font-display text-2xl font-bold -rotate-12 skew-x-12 text-light-on-surface dark:text-dark-on-surface">
                    LB<span className="text-light-primary dark:text-brand-neon">.</span>
                  </span>
                )}
                {dont.id === 'low-contrast' && (
                  <div className="w-full h-full bg-white flex items-center justify-center">
                    <span className="font-display text-2xl font-bold text-[#1CE783]">LB.</span>
                  </div>
                )}
                {dont.id === 'glow' && (
                  <span
                    className="font-display text-2xl font-bold text-[#1CE783]"
                    style={{ textShadow: '0 0 12px #1CE783, 0 0 24px #1CE783' }}
                  >
                    LB.
                  </span>
                )}
                {dont.id === 'outline-only' && (
                  <span
                    className="font-display text-2xl font-bold text-transparent"
                    style={{ WebkitTextStroke: '1px #1CE783' }}
                  >
                    LB.
                  </span>
                )}
                {dont.id === 'rearrange' && (
                  <span className="font-display text-2xl font-bold text-light-on-surface dark:text-dark-on-surface tracking-[0.4em]">
                    L·B
                  </span>
                )}
                {dont.id === 'busy-bg' && (
                  <div
                    className="w-full h-full flex items-center justify-center"
                    style={{
                      background: 'repeating-linear-gradient(45deg, #3B4A3E, #3B4A3E 6px, #1CE783 6px, #1CE783 12px)',
                    }}
                  >
                    <span className="font-display text-2xl font-bold text-white">LB.</span>
                  </div>
                )}
                {dont.id === 'crop' && (
                  <span className="font-display text-4xl font-bold translate-y-5 text-light-on-surface dark:text-dark-on-surface">
                    LB<span className="text-light-primary dark:text-brand-neon">.</span>
                  </span>
                )}
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="font-mono text-[11px] font-medium text-red-500">{dont.title[lang]}</span>
                <span className="font-body text-[11px] leading-snug text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {dont.description[lang]}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
