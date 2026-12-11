import React, { useState } from 'react';
import { Check, X } from 'lucide-react';
import { useI18n } from '../../context/I18nContext';
import { TYPOGRAPHY_SCALE } from '../../data/brandManual';
import { Badge, Card } from '../ui';

type FontFamilyKey = 'display' | 'body' | 'mono';

const FONT_CONFIG: Record<FontFamilyKey, { label: string; className: string; weights: number[] }> = {
  display: { label: 'Red Hat Text', className: 'font-display', weights: [500, 600, 700] },
  body: { label: 'Instrument Sans', className: 'font-body', weights: [400, 500, 600] },
  mono: { label: 'Red Hat Mono', className: 'font-mono', weights: [400, 500] },
};

export const BrandTypographySection: React.FC = () => {
  const { lang, t } = useI18n();
  const isEs = lang === 'es';

  const [selectedFont, setSelectedFont] = useState<FontFamilyKey>('display');
  const [fontSize, setFontSize] = useState<number>(32);
  const [fontWeight, setFontWeight] = useState<number>(700);
  const [sampleText, setSampleText] = useState<string>(
    isEs ? 'Productos digitales & sistemas UI de alto contraste.' : 'Digital products & high-contrast UI systems.'
  );

  const activeFont = FONT_CONFIG[selectedFont];

  const handleSelectFont = (key: FontFamilyKey) => {
    setSelectedFont(key);
    const weights = FONT_CONFIG[key].weights;
    if (!weights.includes(fontWeight)) {
      setFontWeight(weights[weights.length - 1]);
    }
  };

  return (
    <section id="brand-typography" className="scroll-mt-24 flex flex-col gap-gutter-lg pt-gutter-lg">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md border-b border-light-outline-variant dark:border-dark-outline-variant pb-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-label-sm uppercase text-light-primary dark:text-dark-primary">
            {t.brandManual.sections.typography}
          </span>
          <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            {isEs ? 'Tipografía & Jerarquía' : 'Typography & Hierarchy'}
          </h2>
        </div>
        <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-md">
          {isEs
            ? 'Tres familias complementarias: Red Hat Text para titulares, Instrument Sans para lectura UI y Red Hat Mono para metadatos técnicos.'
            : 'Three complementary families: Red Hat Text for display, Instrument Sans for UI copy, and Red Hat Mono for technical metadata.'}
        </p>
      </div>

      {/* Typeface Showcase (Featured Aa + 2 Supporting Cards) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md">
        <div className="lg:col-span-5 rounded p-gutter-lg bg-[#006D3A] dark:bg-[#12151B] border border-[#006D3A] dark:border-[#1CE783]/40 text-white flex flex-col justify-between gap-gutter-md break-inside-avoid">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-wider text-white/80 dark:text-[#1CE783]">
              PRIMARY DISPLAY · HEADLINES
            </span>
            <span className="font-mono text-[11px] px-2 py-0.5 rounded-sm bg-white/15 dark:bg-[#1CE783]/15 text-white dark:text-[#1CE783]">
              500 · 600 · 700
            </span>
          </div>
          <div className="font-display text-[84px] leading-none font-bold tracking-tight text-white">
            Aa
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-display text-xl font-bold">Red Hat Text</span>
            <p className="font-mono text-[11px] text-white/80 tracking-wide">
              ABCDEFGHIJKLMNOPQRSTUVWXYZ
              <br />
              abcdefghijklmnopqrstuvwxyz · 0123456789
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
          <Card className="flex flex-col justify-between gap-gutter-md break-inside-avoid">
            <div className="flex items-center justify-between">
              <Badge variant="category">BODY &amp; UI</Badge>
              <span className="font-mono text-[11px] text-light-primary dark:text-brand-neon">400 · 500 · 600</span>
            </div>
            <div className="font-body text-6xl font-semibold text-light-on-surface dark:text-dark-on-surface">
              Aa
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface">
                Instrument Sans
              </span>
              <p className="font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {isEs
                  ? 'Lectura fluida en párrafos, descripciones de proyectos y controles de interfaz.'
                  : 'Clean legibility for paragraphs, project descriptions, and UI controls.'}
              </p>
            </div>
          </Card>

          <Card className="flex flex-col justify-between gap-gutter-md break-inside-avoid">
            <div className="flex items-center justify-between">
              <Badge variant="accent">TECHNICAL &amp; CODE</Badge>
              <span className="font-mono text-[11px] text-light-primary dark:text-brand-neon">400 · 500</span>
            </div>
            <div className="font-mono text-6xl font-medium text-light-on-surface dark:text-dark-on-surface">
              Aa
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface">
                Red Hat Mono
              </span>
              <p className="font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {isEs
                  ? 'Eyebrows, badges, códigos HEX, métricas tabulares y etiquetas de sistema.'
                  : 'Eyebrows, badges, HEX codes, tabular metrics, and system labels.'}
              </p>
            </div>
          </Card>
        </div>
      </div>

      {/* Interactive Live Type Tester */}
      <Card className="flex flex-col gap-gutter-md print:hidden">
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant dark:border-dark-outline-variant">
          <div className="flex items-center gap-gutter-sm">
            <span className="font-mono text-label-sm uppercase text-light-primary dark:text-brand-neon">
              {isEs ? 'PROBADOR TIPOGRÁFICO EN VIVO' : 'LIVE TYPE TESTER'}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-sm">
            {(Object.keys(FONT_CONFIG) as FontFamilyKey[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => handleSelectFont(key)}
                className={`px-2.5 py-1 rounded-sm font-mono text-[11px] transition-colors ${
                  selectedFont === key
                    ? 'bg-light-primary dark:bg-brand-neon text-white dark:text-dark-surface-container-lowest font-semibold'
                    : 'bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                }`}
              >
                {FONT_CONFIG[key].label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-lg">
          <label className="flex items-center gap-gutter-sm font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            <span>{isEs ? 'Tamaño:' : 'Size:'} {fontSize}px</span>
            <input
              type="range"
              min={14}
              max={52}
              value={fontSize}
              onChange={(e) => setFontSize(Number(e.target.value))}
              className="accent-light-primary dark:accent-brand-neon cursor-pointer"
            />
          </label>

          <div className="flex items-center gap-1.5">
            <span className="font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {isEs ? 'Peso:' : 'Weight:'}
            </span>
            {activeFont.weights.map((w) => (
              <button
                key={w}
                type="button"
                onClick={() => setFontWeight(w)}
                className={`px-2 py-0.5 rounded-sm font-mono text-[11px] border ${
                  fontWeight === w
                    ? 'border-light-primary dark:border-brand-neon text-light-primary dark:text-brand-neon'
                    : 'border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant'
                }`}
              >
                {w}
              </button>
            ))}
          </div>
        </div>

        <input
          type="text"
          value={sampleText}
          onChange={(e) => setSampleText(e.target.value)}
          aria-label={isEs ? 'Texto de prueba tipográfica' : 'Live typography test input'}
          style={{ fontSize: `${fontSize}px`, fontWeight, lineHeight: 1.25 }}
          className={`${activeFont.className} w-full bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant rounded-sm p-gutter-md text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary dark:focus:border-brand-neon`}
        />
      </Card>

      {/* Type Scale Table */}
      <div className="flex flex-col rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
        {TYPOGRAPHY_SCALE.map((item) => (
          <div
            key={item.name}
            className="p-gutter-lg flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md break-inside-avoid"
          >
            <div className="flex flex-col gap-1 lg:w-64 shrink-0">
              <span className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface">
                {item.name}
              </span>
              <span className="font-mono text-[11px] text-light-primary dark:text-brand-neon">
                {item.font} · {item.weight}
              </span>
              <span className="font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {item.size} / LH {item.lineHeight}
              </span>
            </div>
            <p className={`${item.className} text-light-on-surface dark:text-dark-on-surface flex-1`}>
              {item.sample[lang]}
            </p>
          </div>
        ))}
      </div>

      {/* Typography Do's & Don'ts (4 cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-sm">
        <Card className="flex flex-col gap-1.5 border-emerald-500/30 break-inside-avoid">
          <span className="font-mono text-[11px] text-light-primary dark:text-brand-neon flex items-center gap-1">
            <Check className="w-3.5 h-3.5" aria-hidden="true" />
            {isEs ? 'Números Tabulares' : 'Tabular Numerals'}
          </span>
          <p className="font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {isEs
              ? 'Aplicar tabular-nums en métricas, años, ratios y códigos HEX para alinear columnas.'
              : 'Use tabular-nums on metrics, years, ratios, and HEX codes for vertical alignment.'}
          </p>
        </Card>
        <Card className="flex flex-col gap-1.5 border-emerald-500/30 break-inside-avoid">
          <span className="font-mono text-[11px] text-light-primary dark:text-brand-neon flex items-center gap-1">
            <Check className="w-3.5 h-3.5" aria-hidden="true" />
            {isEs ? 'Tracking Ajustado en Display' : 'Tight Display Tracking'}
          </span>
          <p className="font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {isEs
              ? 'Usar tracking -1px en Display Large y -0.5px en Headline para mayor densidad visual.'
              : 'Apply -1px letter-spacing on Display Large and -0.5px on Headlines.'}
          </p>
        </Card>
        <Card className="flex flex-col gap-1.5 border-red-500/30 break-inside-avoid">
          <span className="font-mono text-[11px] text-red-500 flex items-center gap-1">
            <X className="w-3.5 h-3.5" aria-hidden="true" />
            {isEs ? 'Evitar All-Caps en Párrafos' : 'No All-Caps Body Copy'}
          </span>
          <p className="font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {isEs
              ? 'Reservar las mayúsculas únicamente para eyebrows, badges y etiquetas mono cortas.'
              : 'Reserve uppercase strictly for short mono eyebrows, badges, and micro-labels.'}
          </p>
        </Card>
        <Card className="flex flex-col gap-1.5 border-red-500/30 break-inside-avoid">
          <span className="font-mono text-[11px] text-red-500 flex items-center gap-1">
            <X className="w-3.5 h-3.5" aria-hidden="true" />
            {isEs ? 'No Mezclar Fuentes Externas' : 'No Unapproved Fonts'}
          </span>
          <p className="font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {isEs
              ? 'No introducir tipografías serif decorativas ni pesos extraligeros (< 400).'
              : 'Never introduce decorative serifs or ultra-thin weights (< 400).'}
          </p>
        </Card>
      </div>
    </section>
  );
};
