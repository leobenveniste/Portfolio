import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Download, FileText, Layers, Printer } from 'lucide-react';
import { useI18n } from '../context/I18nContext';
import { generateBrandManualMarkdown } from '../data/brandManual';
import { LBSeal } from './LBSeal';
import { BrandColorSection } from './brand-manual/BrandColorSection';
import { BrandLogoSection } from './brand-manual/BrandLogoSection';
import { BrandTypographySection } from './brand-manual/BrandTypographySection';
import { BrandVisualSection } from './brand-manual/BrandVisualSection';
import { BrandVoiceSection } from './brand-manual/BrandVoiceSection';
import { Badge, Button, CollapsibleSidebar } from './ui';

const SIDEBAR_STORAGE_KEY = 'lb_brand_sidebar_open';

export const BrandManualView: React.FC = () => {
  const { lang, t } = useI18n();
  const isEs = lang === 'es';
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return localStorage.getItem(SIDEBAR_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(SIDEBAR_STORAGE_KEY, String(sidebarOpen));
    } catch {
      // ignore storage errors
    }
  }, [sidebarOpen]);

  const [activeSection, setActiveSection] = useState('brand-logo');
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [copiedMd, setCopiedMd] = useState(false);

  const sidebarItems = isEs
    ? [
        { id: 'brand-logo', label: '01 · Logo & Sello' },
        { id: 'brand-colors', label: '02 · Paleta de Color' },
        { id: 'brand-typography', label: '03 · Tipografía' },
        { id: 'brand-visual', label: '04 · Sistema Visual & UI' },
        { id: 'brand-voice', label: '05 · Voz & Aplicaciones' },
      ]
    : [
        { id: 'brand-logo', label: '01 · Logo & Seal' },
        { id: 'brand-colors', label: '02 · Color Palette' },
        { id: 'brand-typography', label: '03 · Typography' },
        { id: 'brand-visual', label: '04 · Visual System & UI' },
        { id: 'brand-voice', label: '05 · Voice & Applications' },
      ];

  const quickIndexCards = isEs
    ? [
        { id: 'brand-logo', code: '01', title: 'Logo & Sello', desc: 'Lockup, clearspace, fondos y usos prohibidos' },
        { id: 'brand-colors', code: '02', title: 'Color & Contraste', desc: 'Tokens, proporciones y matriz WCAG' },
        { id: 'brand-typography', code: '03', title: 'Tipografía', desc: 'Familias, probador en vivo y escala' },
        { id: 'brand-visual', code: '04', title: 'Sistema Visual', desc: 'Geometría, retículas, radios y UI Kit' },
        { id: 'brand-voice', code: '05', title: 'Voz de Marca', desc: 'Pilares de tono, microcopy y Do/Don’ts' },
      ]
    : [
        { id: 'brand-logo', code: '01', title: 'Logo & Seal', desc: 'Lockup, clearspace, backgrounds & don’ts' },
        { id: 'brand-colors', code: '02', title: 'Color & Contrast', desc: 'Tokens, ratios & WCAG matrix' },
        { id: 'brand-typography', code: '03', title: 'Typography', desc: 'Typefaces, live tester & type scale' },
        { id: 'brand-visual', code: '04', title: 'Visual System', desc: 'Geometry, grids, radii & UI Kit' },
        { id: 'brand-voice', code: '05', title: 'Brand Voice', desc: 'Tone pillars, microcopy & Do/Don’ts' },
      ];

  const handleSelectSection = (id: string) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleCopyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
    } catch {
      // ignore clipboard restrictions
    }
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex((prev) => (prev === hex ? null : prev)), 1400);
  };

  const handleDownloadMd = () => {
    const md = generateBrandManualMarkdown(lang);
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `LB-Brand-Manual-${lang.toUpperCase()}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCopyMd = async () => {
    const md = generateBrandManualMarkdown(lang);
    try {
      await navigator.clipboard.writeText(md);
    } catch {
      // ignore
    }
    setCopiedMd(true);
    setTimeout(() => setCopiedMd(false), 1800);
  };

  const handlePrintPdf = () => {
    window.print();
  };

  return (
    <div className="brand-manual-shell h-[calc(100vh-73px)] flex relative overflow-hidden">
      <CollapsibleSidebar
        open={sidebarOpen}
        onToggle={setSidebarOpen}
        title={isEs ? 'MANUAL LB.' : 'LB. MANUAL'}
        icon={<Layers className="w-4 h-4 text-light-primary dark:text-brand-neon" aria-hidden="true" />}
        items={sidebarItems}
        activeId={activeSection}
        onSelect={handleSelectSection}
        ariaLabel={isEs ? 'Navegación del manual de marca' : 'Brand manual navigation'}
        collapseAriaLabel={isEs ? 'Colapsar barra lateral' : 'Collapse sidebar'}
        expandAriaLabel={isEs ? 'Abrir barra lateral' : 'Open sidebar'}
        collapsedBadge="LB."
        footer={
          <div className="flex flex-col gap-2">
            <Button variant="secondary" size="sm" onClick={handleCopyMd} className="w-full">
              {copiedMd ? (
                <Check className="w-3.5 h-3.5 text-light-primary dark:text-brand-neon" aria-hidden="true" />
              ) : (
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>{copiedMd ? t.brandManual.copiedMd : t.brandManual.copyMd}</span>
            </Button>
            <Button variant="outline" size="sm" onClick={handleDownloadMd} className="w-full">
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.brandManual.downloadMd}</span>
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
            </Button>
            <Button variant="primary" size="sm" onClick={handlePrintPdf} className="w-full">
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.brandManual.downloadPdf}</span>
            </Button>
          </div>
        }
      />

      <div className="brand-manual-printable flex-1 h-full overflow-y-auto min-w-0">
        <div
          className={`max-w-6xl mx-auto px-page-margin pb-16 flex flex-col gap-section ${
            sidebarOpen ? 'pt-12 md:pt-16' : 'pt-16'
          }`}
        >
          {/* Hero Banner + 5 Quick-Navigation Index Cards */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col gap-gutter-lg"
          >
            <div className="relative rounded p-gutter-lg md:p-10 bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant bg-dot-matrix overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">
                <div className="lg:col-span-8 flex flex-col gap-gutter-md">
                  <div className="flex flex-wrap items-center gap-gutter-sm">
                    <span className="font-mono text-label-sm uppercase text-light-primary dark:text-dark-primary">
                      {t.brandManual.eyebrow} // V2.0
                    </span>
                    <Badge variant="status" dot>
                      {isEs ? 'SISTEMA VIVO' : 'LIVING SPEC'}
                    </Badge>
                  </div>
                  <h1 className="font-display text-headline-lg-mobile md:text-display-lg text-light-on-surface dark:text-dark-on-surface">
                    {t.brandManual.title}
                    <span className="text-light-primary dark:text-brand-neon">.</span>
                  </h1>
                  <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-2xl">
                    {t.brandManual.subtitle}
                  </p>
                  <div className="flex flex-wrap items-center gap-gutter-sm pt-1 print:hidden">
                    <Button variant="secondary" size="sm" onClick={handleCopyMd}>
                      {copiedMd ? (
                        <Check className="w-3.5 h-3.5 text-light-primary dark:text-brand-neon" aria-hidden="true" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>{copiedMd ? t.brandManual.copiedMd : t.brandManual.copyMd}</span>
                    </Button>
                    <Button variant="outline" size="sm" onClick={handleDownloadMd}>
                      <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.brandManual.downloadMd}</span>
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    </Button>
                    <Button variant="primary" size="sm" onClick={handlePrintPdf}>
                      <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.brandManual.downloadPdf}</span>
                    </Button>
                  </div>
                </div>

                <div className="lg:col-span-4 flex flex-col items-center justify-center gap-gutter-sm">
                  <div className="tech-visor p-6 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant flex flex-col items-center gap-3">
                    <LBSeal size="md" interactive ariaLabel="LB Brand Seal" />
                    <span className="font-mono text-[10px] uppercase text-light-primary dark:text-brand-neon">
                      HEX · #1CE783 · 1:1
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* 5 Quick-Navigation Index Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-sm print:hidden">
              {quickIndexCards.map((card) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => handleSelectSection(card.id)}
                  className="text-left p-gutter-md rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-brand-neon transition-colors flex flex-col gap-1"
                >
                  <span className="font-mono text-[11px] text-light-primary dark:text-brand-neon">
                    {card.code}
                  </span>
                  <span className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface">
                    {card.title}
                  </span>
                  <span className="font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant leading-snug">
                    {card.desc}
                  </span>
                </button>
              ))}
            </div>
          </motion.div>

          {/* 01 · Logo & Seal */}
          <BrandLogoSection />

          {/* 02 · Color & Contrast */}
          <BrandColorSection copiedHex={copiedHex} onCopyHex={handleCopyHex} />

          {/* 03 · Typography */}
          <BrandTypographySection />

          {/* 04 · Visual System, Geometry & UI Kit */}
          <BrandVisualSection />

          {/* 05 · Brand Voice & Copywriting */}
          <BrandVoiceSection />
        </div>
      </div>
    </div>
  );
};
