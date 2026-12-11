import React from 'react';
import { Check, MessageSquare, X } from 'lucide-react';
import { useI18n } from '../../context/I18nContext';
import { VOICE_PILLARS } from '../../data/brandManual';
import { Badge, Card } from '../ui';

export const BrandVoiceSection: React.FC = () => {
  const { lang } = useI18n();
  const isEs = lang === 'es';

  return (
    <section id="brand-voice" className="scroll-mt-24 flex flex-col gap-gutter-lg pt-gutter-lg">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md border-b border-light-outline-variant dark:border-dark-outline-variant pb-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-label-sm uppercase text-light-primary dark:text-dark-primary">
            {isEs ? '05 · VOZ DE MARCA & APLICACIONES' : '05 · BRAND VOICE & APPLICATIONS'}
          </span>
          <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            {isEs ? 'Tono de Voz & Copywriting' : 'Tone of Voice & Copywriting'}
          </h2>
        </div>
        <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-md">
          {isEs
            ? 'Comunicación técnica pero humana: clara, orientada a resultados de producto y libre de exageraciones comerciales.'
            : 'Technical yet human communication: clear, product-outcome driven, and free of empty marketing hype.'}
        </p>
      </div>

      {/* 3 Tone of Voice Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
        {VOICE_PILLARS.map((pillar) => (
          <Card key={pillar.id} className="flex flex-col justify-between gap-gutter-md break-inside-avoid">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-[11px] uppercase text-light-primary dark:text-brand-neon">
                {pillar.code}
              </span>
              <h3 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
                {pillar.title[lang]}
              </h3>
              <p className="font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {pillar.description[lang]}
              </p>
            </div>
            <div className="p-gutter-sm rounded-sm bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant font-mono text-[11px] text-light-on-surface dark:text-dark-on-surface">
              {pillar.example[lang]}
            </div>
          </Card>
        ))}
      </div>

      {/* Messaging Showcase (2-column) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md">
        <div className="lg:col-span-5 rounded p-gutter-lg bg-[#006D3A] dark:bg-[#12151B] border border-[#006D3A] dark:border-[#1CE783]/40 text-white flex flex-col justify-between gap-gutter-md break-inside-avoid">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase text-white/85 dark:text-[#1CE783] flex items-center gap-1.5">
              <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
              {isEs ? 'MANIFIESTO DE VOZ' : 'VOICE MANIFESTO'}
            </span>
            <Badge variant="tag">LB.</Badge>
          </div>
          <blockquote className="font-display text-2xl font-bold leading-snug text-white">
            {isEs
              ? '“Diseñamos sistemas que escalan y código que se entiende a primera vista.”'
              : '“We design systems that scale and write code that reads clearly at first glance.”'}
          </blockquote>
          <ul className="flex flex-col gap-1.5 font-mono text-[11px] text-white/85 dark:text-[#BACBBB]">
            <li>• {isEs ? 'Verbos de acción en CTAs' : 'Action-first verbs on CTAs'}</li>
            <li>• {isEs ? 'Métricas concretas sobre adjetivos' : 'Concrete metrics over adjectives'}</li>
            <li>• {isEs ? 'Consistencia bilingüe ES / EN' : 'Bilingual ES / EN consistency'}</li>
          </ul>
        </div>

        <Card className="lg:col-span-7 flex flex-col justify-between gap-gutter-md break-inside-avoid">
          <span className="font-mono text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {isEs ? 'EJEMPLOS DE MICROCOPY EN INTERFAZ' : 'UI MICROCOPY EXAMPLES'}
          </span>
          <div className="flex flex-col divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
            {[
              {
                ctx: isEs ? 'CTA Principal' : 'Primary CTA',
                copy: isEs ? 'Explorar casos de estudio →' : 'Explore case studies →',
              },
              {
                ctx: isEs ? 'Estado Copiado' : 'Copied State',
                copy: isEs ? '¡Token copiado al portapapeles!' : 'Token copied to clipboard!',
              },
              {
                ctx: isEs ? 'Métrica de Impacto' : 'Impact Metric',
                copy: isEs ? '-42% tiempo de carga · WCAG AA 6.3:1' : '-42% load time · WCAG AA 6.3:1',
              },
            ].map((item) => (
              <div key={item.ctx} className="py-gutter-sm flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase text-light-primary dark:text-brand-neon">
                  {item.ctx}
                </span>
                <span className="font-body text-[14px] text-light-on-surface dark:text-dark-on-surface">
                  {item.copy}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Copy Do's & Don'ts (4 cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-sm">
        <Card className="flex flex-col gap-1.5 border-emerald-500/30 break-inside-avoid">
          <span className="font-mono text-[11px] text-light-primary dark:text-brand-neon flex items-center gap-1">
            <Check className="w-3.5 h-3.5" aria-hidden="true" />
            {isEs ? 'Sí: Específico' : 'Do: Be Specific'}
          </span>
          <p className="font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {isEs ? '"Sistema de diseño con 24 tokens reutilizables."' : '"Design system with 24 reusable tokens."'}
          </p>
        </Card>
        <Card className="flex flex-col gap-1.5 border-emerald-500/30 break-inside-avoid">
          <span className="font-mono text-[11px] text-light-primary dark:text-brand-neon flex items-center gap-1">
            <Check className="w-3.5 h-3.5" aria-hidden="true" />
            {isEs ? 'Sí: Accionable' : 'Do: Actionable'}
          </span>
          <p className="font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {isEs ? '"Descargar especificación en .MD"' : '"Download .MD specification"'}
          </p>
        </Card>
        <Card className="flex flex-col gap-1.5 border-red-500/30 break-inside-avoid">
          <span className="font-mono text-[11px] text-red-500 flex items-center gap-1">
            <X className="w-3.5 h-3.5" aria-hidden="true" />
            {isEs ? 'No: Buzzwords' : "Don't: Buzzwords"}
          </span>
          <p className="font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {isEs ? '"Soluciones disruptivas de clase mundial."' : '"World-class disruptive synergy solutions."'}
          </p>
        </Card>
        <Card className="flex flex-col gap-1.5 border-red-500/30 break-inside-avoid">
          <span className="font-mono text-[11px] text-red-500 flex items-center gap-1">
            <X className="w-3.5 h-3.5" aria-hidden="true" />
            {isEs ? 'No: Ambiguo' : "Don't: Vague CTAs"}
          </span>
          <p className="font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {isEs ? '"Hacer clic aquí para saber más."' : '"Click here to learn more."'}
          </p>
        </Card>
      </div>
    </section>
  );
};
