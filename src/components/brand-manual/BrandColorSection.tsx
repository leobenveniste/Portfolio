import React from 'react';
import { Check, Copy, X } from 'lucide-react';
import { useI18n } from '../../context/I18nContext';
import {
  BRAND_HERO_COLORS,
  CONTRAST_MATRIX,
  DARK_SURFACE_COLORS,
  LIGHT_SURFACE_COLORS,
  type ColorToken,
} from '../../data/brandManual';
import { Badge, Card } from '../ui';

interface BrandColorSectionProps {
  copiedHex: string | null;
  onCopyHex: (hex: string) => void;
}

export const BrandColorSection: React.FC<BrandColorSectionProps> = ({ copiedHex, onCopyHex }) => {
  const { lang, t } = useI18n();
  const isEs = lang === 'es';

  const renderSwatchGroup = (title: string, items: ColorToken[]) => (
    <div className="flex flex-col gap-gutter-sm">
      <h3 className="font-mono text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
        {title}
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
        {items.map((item) => {
          const isCopied = copiedHex === item.hex;
          return (
            <button
              key={`${item.token}-${item.hex}`}
              type="button"
              onClick={() => onCopyHex(item.hex)}
              className="group text-left p-gutter-md rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-brand-neon transition-colors duration-state-change flex items-start gap-gutter-md break-inside-avoid"
            >
              <span
                className="w-12 h-12 rounded-sm border border-light-outline-variant dark:border-dark-outline-variant shrink-0"
                style={{ backgroundColor: item.hex }}
                aria-hidden="true"
              />
              <div className="flex flex-col gap-0.5 min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface truncate">
                    {item.name}
                  </span>
                  <span className="font-mono text-[11px] uppercase text-light-primary dark:text-brand-neon shrink-0">
                    {isCopied ? t.brandManual.copiedHex : item.hex}
                  </span>
                </div>
                <span className="font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                  {item.token}
                </span>
                <p className="font-body text-[12px] leading-snug text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
                  {item.usage[lang]}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <section id="brand-colors" className="scroll-mt-24 flex flex-col gap-gutter-lg pt-gutter-lg">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md border-b border-light-outline-variant dark:border-dark-outline-variant pb-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-label-sm uppercase text-light-primary dark:text-dark-primary">
            {t.brandManual.sections.colors}
          </span>
          <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            {isEs ? 'Paleta de Color & Contraste' : 'Color Palette & Contrast'}
          </h2>
        </div>
        <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-md">
          {isEs
            ? 'Sistema dual (Dark por defecto + Light de alto contraste). Haz clic en cualquier muestra para copiar el código HEX.'
            : 'Dual-theme token system (Dark default + high-contrast Light). Click any swatch to copy its HEX value.'}
        </p>
      </div>

      {/* Hero Brand Colors (2 large cards) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
        {BRAND_HERO_COLORS.map((color) => {
          const isNeon = color.hex === '#1CE783';
          const isCopied = copiedHex === color.hex;
          return (
            <button
              key={color.token}
              type="button"
              onClick={() => onCopyHex(color.hex)}
              className="group text-left rounded overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-brand-neon transition-colors break-inside-avoid flex flex-col"
            >
              <div
                className="h-36 p-gutter-lg flex flex-col justify-between w-full"
                style={{
                  backgroundColor: color.hex,
                  color: isNeon ? '#12151B' : '#FFFFFF',
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase font-medium opacity-85">{color.role[lang]}</span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] px-2 py-0.5 rounded-sm bg-black/15">
                    {isCopied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                    {isCopied ? t.brandManual.copiedHex : color.hex}
                  </span>
                </div>
                <div>
                  <div className="font-display text-2xl font-bold">{color.name}</div>
                  <div className="font-mono text-[11px] opacity-80">{color.token}</div>
                </div>
              </div>
              <div className="p-gutter-md bg-light-surface-container-low dark:bg-dark-surface-container-low w-full flex flex-col gap-2">
                <div className="flex flex-wrap gap-gutter-md font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  <span>HEX: {color.hex}</span>
                  <span>RGB: {color.rgb}</span>
                  <span>HSL: {color.hsl}</span>
                </div>
                <p className="font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {color.usage[lang]}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Surface Tokens */}
      {renderSwatchGroup(t.brandManual.sections.colorsDark, DARK_SURFACE_COLORS)}
      {renderSwatchGroup(t.brandManual.sections.colorsLight, LIGHT_SURFACE_COLORS)}

      {/* Color Usage Guidance (3 columns) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
        <Card className="flex flex-col gap-2 border-emerald-500/30 break-inside-avoid">
          <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase text-light-primary dark:text-brand-neon">
            <Check className="w-3.5 h-3.5" aria-hidden="true" />
            {isEs ? 'Acento en Modo Oscuro' : 'Dark Mode Accent'}
          </div>
          <p className="font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {isEs
              ? 'Usar #1CE783 para CTAs, brackets y estados activos sobre #181B22 o #20242D (ratio 10.6:1 AAA).'
              : 'Use #1CE783 for CTAs, brackets, and active states over #181B22 or #20242D (10.6:1 AAA).'}
          </p>
        </Card>
        <Card className="flex flex-col gap-2 border-emerald-500/30 break-inside-avoid">
          <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase text-light-primary dark:text-brand-neon">
            <Check className="w-3.5 h-3.5" aria-hidden="true" />
            {isEs ? 'Acento en Modo Claro' : 'Light Mode Accent'}
          </div>
          <p className="font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {isEs
              ? 'Sustituir automáticamente por #006D3A sobre #F9F9FF o #FFFFFF para garantizar accesibilidad WCAG AA (6.3:1).'
              : 'Automatically switch to #006D3A on #F9F9FF or #FFFFFF to guarantee WCAG AA contrast (6.3:1).'}
          </p>
        </Card>
        <Card className="flex flex-col gap-2 border-red-500/30 break-inside-avoid">
          <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase text-red-500">
            <X className="w-3.5 h-3.5" aria-hidden="true" />
            {isEs ? 'Evitar Neón sobre Blanco' : 'Avoid Neon on White'}
          </div>
          <p className="font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {isEs
              ? 'Nunca usar #1CE783 como texto o borde fino sobre fondos claros (ratio 1.6:1, ilegible).'
              : 'Never use #1CE783 as body text or thin icons on light backgrounds (1.6:1 ratio, fails WCAG).'}
          </p>
        </Card>
      </div>

      {/* Gradients & Surface Glows (4 cards) */}
      <div className="flex flex-col gap-gutter-sm">
        <h3 className="font-mono text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {isEs ? 'SUPERFICIES, DEGRADADOS & GLOWS' : 'SURFACES, GRADIENTS & GLOWS'}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-sm">
          <div className="rounded p-gutter-md border border-[#3B4A3E] h-28 flex flex-col justify-end bg-gradient-to-br from-[#181B22] via-[#181B22] to-[#1CE783]/20 break-inside-avoid">
            <span className="font-mono text-[11px] text-[#1CE783]">Neon Radial Ambient</span>
            <span className="font-mono text-[10px] text-[#BACBBB]">#181B22 → #1CE783 (15%)</span>
          </div>
          <div className="rounded p-gutter-md border border-[#3B4A3E] h-28 flex flex-col justify-end bg-gradient-to-b from-[#20242D] to-[#12151B] break-inside-avoid">
            <span className="font-mono text-[11px] text-[#E2E2E9]">Dark Elevation</span>
            <span className="font-mono text-[10px] text-[#BACBBB]">#20242D → #12151B</span>
          </div>
          <div className="rounded p-gutter-md border border-[#BACBBB] h-28 flex flex-col justify-end bg-gradient-to-br from-[#FFFFFF] to-[#EDEDF4] break-inside-avoid">
            <span className="font-mono text-[11px] text-[#1A1C21]">Light Surface Depth</span>
            <span className="font-mono text-[10px] text-[#3B4A3E]">#FFFFFF → #EDEDF4</span>
          </div>
          <div className="rounded p-gutter-md border border-[#006D3A]/40 h-28 flex flex-col justify-end bg-gradient-to-tr from-[#006D3A] to-[#1CE783] break-inside-avoid">
            <span className="font-mono text-[11px] text-white font-semibold">Accent Spectrum</span>
            <span className="font-mono text-[10px] text-white/90">#006D3A → #1CE783</span>
          </div>
        </div>
      </div>

      {/* WCAG Contrast Matrix */}
      <Card className="flex flex-col gap-gutter-md break-inside-avoid overflow-x-auto">
        <div className="flex items-center justify-between">
          <h3 className="font-mono text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {isEs ? 'MATRIZ DE CONTRASTE WCAG 2.1' : 'WCAG 2.1 CONTRAST MATRIX'}
          </h3>
          <Badge variant="status" dot>AA / AAA VERIFIED</Badge>
        </div>
        <table className="w-full text-left border-collapse min-w-[540px]">
          <thead>
            <tr className="border-b border-light-outline-variant dark:border-dark-outline-variant font-mono text-[11px] uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
              <th className="py-2 pr-3">{isEs ? 'Fondo' : 'Background'}</th>
              <th className="py-2 pr-3">{isEs ? 'Texto / Primer Plano' : 'Foreground'}</th>
              <th className="py-2 pr-3">{isEs ? 'Muestra' : 'Preview'}</th>
              <th className="py-2 pr-3">Ratio</th>
              <th className="py-2 text-right">{isEs ? 'Nivel' : 'Rating'}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-light-outline-variant/60 dark:divide-dark-outline-variant/60 font-mono text-[12px]">
            {CONTRAST_MATRIX.map((row) => (
              <tr key={`${row.bgHex}-${row.fgHex}`}>
                <td className="py-2.5 pr-3 text-light-on-surface dark:text-dark-on-surface">
                  {row.bgName} <span className="opacity-65">({row.bgHex})</span>
                </td>
                <td className="py-2.5 pr-3 text-light-on-surface dark:text-dark-on-surface">
                  {row.fgName} <span className="opacity-65">({row.fgHex})</span>
                </td>
                <td className="py-2.5 pr-3">
                  <span
                    className="inline-block px-2.5 py-0.5 rounded-sm text-[11px] font-semibold border border-black/10"
                    style={{ backgroundColor: row.bgHex, color: row.fgHex }}
                  >
                    Aa · LB.
                  </span>
                </td>
                <td className="py-2.5 pr-3 tabular-nums text-light-on-surface dark:text-dark-on-surface">
                  {row.ratio}
                </td>
                <td className="py-2.5 text-right">
                  <span
                    className={`inline-block px-2 py-0.5 rounded-sm text-[10px] font-semibold ${
                      row.level === 'FAIL'
                        ? 'bg-red-500/15 text-red-500'
                        : 'bg-emerald-500/15 text-light-primary dark:text-brand-neon'
                    }`}
                  >
                    {row.level}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </section>
  );
};
