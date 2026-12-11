import React, { useState } from 'react';
import { ArrowRight, Check, Sun, X } from 'lucide-react';
import { useI18n } from '../../context/I18nContext';
import { RADIUS_TOKENS, SPACING_TOKENS } from '../../data/brandManual';
import { LBSeal } from '../LBSeal';
import { Badge, Button, Card, IconButton, Input, SegmentedControl, Textarea } from '../ui';

export const BrandVisualSection: React.FC = () => {
  const { lang, t } = useI18n();
  const isEs = lang === 'es';
  const [sampleSegment, setSampleSegment] = useState<'a' | 'b'>('a');

  return (
    <section id="brand-visual" className="scroll-mt-24 flex flex-col gap-gutter-lg pt-gutter-lg">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md border-b border-light-outline-variant dark:border-dark-outline-variant pb-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-label-sm uppercase text-light-primary dark:text-dark-primary">
            {isEs ? '04 · SISTEMA VISUAL & COMPONENTES' : '04 · VISUAL SYSTEM & COMPONENTS'}
          </span>
          <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            {isEs ? 'Geometría, Retículas & UI Kit' : 'Geometry, Grids & UI Kit'}
          </h2>
        </div>
        <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-md">
          {isEs
            ? 'Lenguaje gráfico de precisión: esquinas técnicas, retícula ortogonal de puntos, radios contenidos (2px–8px) y componentes reactivos.'
            : 'Precision graphic language: technical corner brackets, orthogonal dot matrix, crisp radii (2px–8px), and reactive components.'}
        </p>
      </div>

      {/* Graphic Style Direction (Do vs Don't visual cards) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
        <Card variant="visor" className="flex flex-col justify-between gap-gutter-md bg-dot-matrix break-inside-avoid">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase text-light-primary dark:text-brand-neon flex items-center gap-1">
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
              {isEs ? 'ESTÉTICA APROBADA · MINIMALISMO TÉCNICO' : 'APPROVED · TECHNICAL MINIMALISM'}
            </span>
            <Badge variant="status" dot>ON-BRAND</Badge>
          </div>
          <p className="font-body text-[13px] text-light-on-surface dark:text-dark-on-surface">
            {isEs
              ? 'Bordes definidos de 1px, esquinas .tech-visor, retículas ortogonales y jerarquía clara sin sombras difusas.'
              : 'Crisp 1px borders, .tech-visor corner brackets, dot-matrix grids, and clear hierarchy without blurry shadows.'}
          </p>
        </Card>

        <Card className="flex flex-col justify-between gap-gutter-md border-red-500/30 break-inside-avoid">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase text-red-500 flex items-center gap-1">
              <X className="w-3.5 h-3.5" aria-hidden="true" />
              {isEs ? 'EVITAR · DECORACIÓN GENÉRICA' : 'AVOID · GENERIC DECORATION'}
            </span>
            <span className="font-mono text-[10px] px-2 py-0.5 rounded-sm bg-red-500/10 text-red-500">OFF-BRAND</span>
          </div>
          <p className="font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {isEs
              ? 'Evitar glassmorphism recargado, bordes muy redondeados (24px+), gradientes arcoíris o sombras paralelas pesadas.'
              : 'Avoid heavy glassmorphism, overly rounded pills (24px+), rainbow gradients, or heavy drop shadows.'}
          </p>
        </Card>
      </div>

      {/* Geometric Shapes & CSS Patterns (4-col grid) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
        <Card className="flex flex-col items-center justify-between gap-gutter-md break-inside-avoid">
          <LBSeal size="md" interactive ariaLabel="Sello LB" />
          <div className="flex flex-col items-center gap-0.5 text-center">
            <span className="font-mono text-[11px] uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {t.brandManual.geometryItems.hexSeal}
            </span>
            <span className="font-mono text-[10px] text-light-primary dark:text-brand-neon">
              {'<LBSeal size="sm | md | lg" />'}
            </span>
          </div>
        </Card>

        <Card className="flex flex-col items-center justify-between gap-gutter-md break-inside-avoid">
          <div className="w-full h-28 rounded-sm border border-light-outline-variant dark:border-dark-outline-variant bg-dot-matrix flex items-center justify-center">
            <Badge variant="tag">.bg-dot-matrix</Badge>
          </div>
          <span className="font-mono text-[11px] uppercase text-center text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {t.brandManual.geometryItems.dotMatrix}
          </span>
        </Card>

        <Card className="flex flex-col items-center justify-between gap-gutter-md break-inside-avoid">
          <div className="tech-visor w-full h-28 rounded-sm bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center">
            <span className="font-mono text-[11px] text-light-primary dark:text-brand-neon">.tech-visor</span>
          </div>
          <span className="font-mono text-[11px] uppercase text-center text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {t.brandManual.geometryItems.techVisor}
          </span>
        </Card>

        <Card className="flex flex-col items-center justify-between gap-gutter-md break-inside-avoid">
          <div className="w-28 h-28 clip-hex bg-light-primary/20 dark:bg-brand-neon/20 border border-light-primary dark:border-brand-neon flex items-center justify-center">
            <span className="font-mono text-[11px] text-light-primary dark:text-brand-neon font-semibold">
              .clip-hex
            </span>
          </div>
          <span className="font-mono text-[11px] uppercase text-center text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {t.brandManual.geometryItems.clipHex}
          </span>
        </Card>
      </div>

      {/* Semantic Status Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 rounded overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant break-inside-avoid">
        <div className="p-gutter-md bg-[#1CE783]/15 border-b sm:border-b-0 sm:border-r border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between">
          <span className="font-mono text-[11px] font-semibold text-light-primary dark:text-brand-neon">
            SUCCESS / LIVE
          </span>
          <span className="font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            #1CE783
          </span>
        </div>
        <div className="p-gutter-md bg-amber-500/15 border-b sm:border-b-0 sm:border-r border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between">
          <span className="font-mono text-[11px] font-semibold text-amber-600 dark:text-amber-400">
            WARNING / WIP
          </span>
          <span className="font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            #F59E0B
          </span>
        </div>
        <div className="p-gutter-md bg-red-500/15 flex items-center justify-between">
          <span className="font-mono text-[11px] font-semibold text-red-600 dark:text-red-400">
            ERROR / BLOCKED
          </span>
          <span className="font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            #EF4444
          </span>
        </div>
      </div>

      {/* Radii & Spacing */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
        <Card className="flex flex-col gap-gutter-md break-inside-avoid">
          <h3 className="font-mono text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {t.brandManual.sections.radiiTitle}
          </h3>
          <div className="flex flex-col gap-gutter-sm">
            {RADIUS_TOKENS.map((r) => (
              <div
                key={r.token}
                className="flex items-center justify-between gap-gutter-md p-gutter-sm rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant"
              >
                <div className="flex items-center gap-gutter-md">
                  <span
                    className="w-10 h-10 bg-light-primary/15 dark:bg-brand-neon/15 border-2 border-light-primary dark:border-brand-neon shrink-0"
                    style={{ borderRadius: r.value }}
                  />
                  <div className="flex flex-col">
                    <span className="font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface">
                      {r.token} ({r.value})
                    </span>
                    <span className="font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {r.usage[lang]}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="flex flex-col gap-gutter-md break-inside-avoid">
          <h3 className="font-mono text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {t.brandManual.sections.spacingTitle}
          </h3>
          <div className="flex flex-col gap-gutter-sm">
            {SPACING_TOKENS.map((s) => (
              <div
                key={s.name}
                className="flex items-center justify-between gap-gutter-md p-gutter-sm rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant"
              >
                <div className="flex flex-col">
                  <span className="font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface">
                    {s.name}
                  </span>
                  <span className="font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {s.token}
                  </span>
                </div>
                <div className="flex items-center gap-gutter-sm">
                  <span
                    className="h-3 bg-light-primary dark:bg-brand-neon rounded-sm"
                    style={{ width: s.value }}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-mono-md text-light-primary dark:text-brand-neon tabular-nums w-12 text-right">
                    {s.value}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Live UI Components Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
        <Card className="flex flex-col gap-gutter-lg break-inside-avoid">
          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-mono text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {t.brandManual.componentLabels.buttons} (h-9 / h-10 / h-11)
            </h3>
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <Button variant="primary" size="md">
                <span>{t.brandManual.componentLabels.primaryBtn}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
              <Button variant="outline" size="md">
                {t.brandManual.componentLabels.secondaryBtn}
              </Button>
              <Button variant="ghost" size="sm">
                {t.brandManual.componentLabels.ghostBtn}
              </Button>
            </div>
          </div>

          <div className="flex flex-col gap-gutter-sm pt-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant">
            <h3 className="font-mono text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
              SegmentedControl &amp; IconButton (36px · h-9)
            </h3>
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <SegmentedControl
                ariaLabel="Sample segmented control"
                value={sampleSegment}
                onChange={setSampleSegment}
                options={[
                  { value: 'a', label: 'OPT A' },
                  { value: 'b', label: 'OPT B' },
                ]}
              />
              <IconButton size="sm" aria-label="Sample icon button">
                <Sun className="w-4 h-4" aria-hidden="true" />
              </IconButton>
              <Button variant="secondary" size="sm">
                h-9 Action
              </Button>
            </div>
          </div>

          <div className="flex flex-col gap-gutter-sm pt-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant">
            <h3 className="font-mono text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {t.brandManual.componentLabels.badges}
            </h3>
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <Badge variant="status" dot>
                ESTADO ACTIVO
              </Badge>
              <Badge variant="category">PRODUCTO &amp; SAAS</Badge>
              <Badge variant="accent">ACCENT</Badge>
              <Badge variant="tag">TypeScript</Badge>
            </div>
          </div>

          <div className="flex flex-col gap-gutter-md pt-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant">
            <Input
              id="brand-sample-input"
              label={t.brandManual.componentLabels.inputLabel}
              readOnly
              value={t.brandManual.componentLabels.inputPlaceholder}
            />
            <Textarea
              id="brand-sample-textarea"
              rows={2}
              readOnly
              value={t.brandManual.componentLabels.inputPlaceholder}
            />
          </div>
        </Card>

        <div className="flex flex-col gap-gutter-md">
          <Card variant="visor" className="flex flex-col gap-gutter-xs break-inside-avoid">
            <span className="font-mono text-label-sm uppercase text-light-primary dark:text-brand-neon">
              {'<Card variant="visor" />'}
            </span>
            <h4 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
              {t.brandManual.componentLabels.visorCardTitle}
            </h4>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {t.brandManual.componentLabels.visorCardBody}
            </p>
          </Card>

          <Card variant="default" interactive className="flex flex-col gap-gutter-xs break-inside-avoid">
            <span className="font-mono text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {'<Card variant="default" interactive />'}
            </span>
            <h4 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
              {t.brandManual.componentLabels.standardCardTitle}
            </h4>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {t.brandManual.componentLabels.standardCardBody}
            </p>
          </Card>

          <Card variant="dashed" className="flex flex-col gap-gutter-xs break-inside-avoid">
            <span className="font-mono text-label-sm uppercase text-light-primary dark:text-dark-primary">
              {'<Card variant="dashed" />'}
            </span>
            <h4 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
              {isEs ? 'Tarjeta Contenedor Dashed' : 'Dashed Container Card'}
            </h4>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {isEs
                ? 'Contenedor secundario para CTAs o estados vacíos.'
                : 'Secondary container for CTAs or empty states.'}
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
};
