import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Clock,
  Compass,
  FileText,
  Flame,
  GitPullRequest,
  Layers,
  Maximize2,
  MessageSquare,
  Minimize2,
  Presentation,
  Printer,
  ShieldCheck,
  Target,
  UserX,
} from 'lucide-react';
import { useI18n } from '../context/I18nContext';
import { WORKSHOPS, type WorkshopData, type WorkshopModule, type WorkshopModuleTopic } from '../data/workshop';
import { LBSeal } from './LBSeal';
import { Badge, Button, CollapsibleSidebar, type SidebarNavItem } from './ui';
import { DebatePromptModal } from './workshop/DebatePromptModal';
import { TechLeadQuestionnaire } from './workshop/TechLeadQuestionnaire';
import { WorkshopProposal } from './workshop/WorkshopProposal';
import { WorkshopDiagram } from './workshop/WorkshopDiagrams';

function getTotalSlidesFor(workshop: WorkshopData): number {
  const moduleSlides = workshop.modules.reduce((sum, m) => sum + m.topics.length + 1, 0);
  return 4 + moduleSlides + 1;
}

function getModuleStartSlide(modules: WorkshopModule[], modIdx: number): number {
  let offset = 4;
  for (let i = 0; i < modIdx; i += 1) {
    offset += (modules[i]?.topics.length ?? 0) + 1;
  }
  return offset;
}

const TOTAL_SLIDES = getTotalSlidesFor(WORKSHOPS[0]);

type WorkshopRouteMode = 'hub' | 'presentation' | 'questionnaire' | 'proposal';

function parseWorkshopHash(): { workshopId: string | null; slide: number; mode: WorkshopRouteMode } {
  if (typeof window === 'undefined') return { workshopId: null, slide: 0, mode: 'hub' };
  const hash = window.location.hash;
  if (!hash.startsWith('#workshop/')) return { workshopId: null, slide: 0, mode: 'hub' };
  const parts = hash.slice('#workshop/'.length).split('/').filter(Boolean);
  const candidateId = parts[0] ?? null;
  const matched = WORKSHOPS.find((w) => w.id === candidateId);
  if (!matched) return { workshopId: null, slide: 0, mode: 'hub' };
  if (parts[1] === 'tech-lead') {
    return { workshopId: matched.id, slide: 0, mode: 'questionnaire' };
  }
  if (parts[1] === 'presupuesto') {
    return { workshopId: matched.id, slide: 0, mode: 'proposal' };
  }
  const rawSlide = Number.parseInt(parts[1] ?? '1', 10);
  const maxSlides = getTotalSlidesFor(matched);
  const slide = Number.isFinite(rawSlide)
    ? Math.max(0, Math.min(rawSlide - 1, maxSlides - 1))
    : 0;
  return { workshopId: matched.id, slide, mode: 'presentation' };
}

const AmbientHexagons: React.FC = () => (
  <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
    {/* Subtle emerald radial glow */}
    <motion.div
      animate={{ opacity: [0.18, 0.32, 0.18], scale: [0.95, 1.06, 0.95] }}
      transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      className="absolute -top-24 right-[10%] w-[460px] h-[460px] rounded-full bg-[#22E584]/10 blur-3xl"
    />

    {/* Large Top-Right Wireframe Hexagon */}
    <motion.svg
      viewBox="0 0 200 200"
      fill="none"
      animate={{ rotate: [0, 360], scale: [0.98, 1.04, 0.98] }}
      transition={{
        rotate: { duration: 75, repeat: Infinity, ease: 'linear' },
        scale: { duration: 10, repeat: Infinity, ease: 'easeInOut' },
      }}
      className="absolute -top-24 -right-20 w-[440px] h-[440px] opacity-[0.09]"
    >
      <polygon
        points="100,8 182,54 182,146 100,192 18,146 18,54"
        stroke="#22E584"
        strokeWidth="1.25"
        strokeDasharray="6 6"
      />
      <polygon
        points="100,28 164,64 164,136 100,172 36,136 36,64"
        stroke="#22E584"
        strokeWidth="0.75"
      />
    </motion.svg>

    {/* Large Bottom-Left Floating Hexagon */}
    <motion.svg
      viewBox="0 0 200 200"
      fill="none"
      animate={{ rotate: [0, -360], y: [0, -14, 0] }}
      transition={{
        rotate: { duration: 90, repeat: Infinity, ease: 'linear' },
        y: { duration: 12, repeat: Infinity, ease: 'easeInOut' },
      }}
      className="absolute -bottom-28 -left-24 w-[380px] h-[380px] opacity-[0.07]"
    >
      <polygon
        points="100,10 180,55 180,145 100,190 20,145 20,55"
        stroke="#C5A059"
        strokeWidth="1.25"
      />
      <polygon
        points="100,42 152,71 152,129 100,158 48,129 48,71"
        stroke="#22E584"
        strokeWidth="0.75"
        strokeDasharray="4 4"
      />
    </motion.svg>

    {/* Mid-Center Subtle Drifting Hexagon */}
    <motion.svg
      viewBox="0 0 200 200"
      fill="none"
      animate={{ x: [0, 18, 0], y: [0, 12, 0], rotate: [12, -12, 12] }}
      transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      className="hidden md:block absolute top-1/4 left-[36%] w-[220px] h-[220px] opacity-[0.05]"
    >
      <polygon
        points="100,12 178,56 178,144 100,188 22,144 22,56"
        stroke="#22E584"
        strokeWidth="1"
        fill="#22E584"
        fillOpacity="0.08"
      />
    </motion.svg>
  </div>
);

export const WorkshopView: React.FC = () => {
  const { lang } = useI18n();
  const isEs = lang === 'es';
  const stageRef = useRef<HTMLDivElement>(null);

  const initialRoute = useMemo(() => parseWorkshopHash(), []);
  const [selectedWorkshopId, setSelectedWorkshopId] = useState<string | null>(initialRoute.workshopId);
  const [viewMode, setViewMode] = useState<WorkshopRouteMode>(initialRoute.mode);
  const [slideIndex, setSlideIndex] = useState<number>(initialRoute.slide);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.localStorage.getItem('workshop-sidebar-open') === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem('workshop-sidebar-open', String(sidebarOpen));
    } catch {
      // ignore storage errors
    }
  }, [sidebarOpen]);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [spotlight, setSpotlight] = useState({ x: 0, y: 0, active: false });
  const [debateModalOpen, setDebateModalOpen] = useState(false);

  const handleStageMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpotlight({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const activeWorkshop: WorkshopData =
    WORKSHOPS.find((w) => w.id === selectedWorkshopId) ?? WORKSHOPS[0];

  const handleOpenWorkshop = (id: string) => {
    setDebateModalOpen(false);
    setSelectedWorkshopId(id);
    setViewMode('presentation');
    setSlideIndex(0);
    setDirection(1);
    const nextHash = `#workshop/${id}/01`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
  };

  const handleOpenQuestionnaire = (id: string) => {
    setDebateModalOpen(false);
    setSelectedWorkshopId(id);
    setViewMode('questionnaire');
    const nextHash = `#workshop/${id}/tech-lead`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
  };

  const handleOpenProposal = (id: string) => {
    setDebateModalOpen(false);
    setSelectedWorkshopId(id);
    setViewMode('proposal');
    const nextHash = `#workshop/${id}/presupuesto`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
  };

  const handleBackToHub = () => {
    setDebateModalOpen(false);
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    setSelectedWorkshopId(null);
    setViewMode('hub');
    if (window.location.hash !== '#workshop') {
      window.history.pushState(null, '', '#workshop');
    }
  };

  const goToSlide = (nextIdx: number) => {
    setDebateModalOpen(false);
    const clamped = Math.max(0, Math.min(nextIdx, TOTAL_SLIDES - 1));
    if (clamped === slideIndex) return;
    setDirection(clamped > slideIndex ? 1 : -1);
    setSlideIndex(clamped);
  };

  // Keep URL hash synced with current workshop & slide so refresh preserves location
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const targetHash = !selectedWorkshopId || viewMode === 'hub'
      ? '#workshop'
      : viewMode === 'questionnaire'
        ? `#workshop/${selectedWorkshopId}/tech-lead`
        : viewMode === 'proposal'
          ? `#workshop/${selectedWorkshopId}/presupuesto`
          : `#workshop/${selectedWorkshopId}/${String(slideIndex + 1).padStart(2, '0')}`;
    if (window.location.hash !== targetHash && window.location.hash.startsWith('#workshop')) {
      window.history.replaceState(null, '', targetHash);
    }
  }, [selectedWorkshopId, viewMode, slideIndex]);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseWorkshopHash();
      setSelectedWorkshopId(parsed.workshopId);
      setViewMode(parsed.mode);
      setSlideIndex(parsed.slide);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const sidebarItems: SidebarNavItem[] = useMemo(() => {
    const items: SidebarNavItem[] = [
      { id: '0', label: isEs ? '01 · Portada' : '01 · Cover' },
      { id: '1', label: isEs ? '02 · Quién soy' : '02 · About me' },
      { id: '2', label: isEs ? '03 · Dolores y Objetivo' : '03 · Pains & Goal' },
      { id: '3', label: isEs ? '04 · Estructura de Módulos' : '04 · Module Structure' },
    ];

    let idx = 4;
    activeWorkshop.modules.forEach((mod, modIdx) => {
      const sectionNum = String(5 + modIdx).padStart(2, '0');
      const children: SidebarNavItem[] = mod.topics.map((topic, topicIdx) => {
        const cleanName = topic.shortTitle[lang].replace(/^\d+\.\d+\s*/, '');
        const item = {
          id: String(idx),
          label: `${sectionNum}.${topicIdx + 1} · ${cleanName}`,
        };
        idx += 1;
        return item;
      });

      children.push({
        id: String(idx),
        label: `${sectionNum}.${mod.topics.length + 1} · ${isEs ? 'Cierre del módulo' : 'Module recap'}`,
      });
      idx += 1;

      items.push({
        id: `group-${mod.id}`,
        label: `${sectionNum} · ${mod.shortTitle[lang]}`,
        children,
      });
    });

    items.push({
      id: String(idx),
      label: isEs ? '08 · Cierre' : '08 · Closing',
    });

    return items;
  }, [isEs, lang, activeWorkshop.modules]);

  const currentLocationLabel = useMemo(() => {
    const target = String(slideIndex);
    for (const item of sidebarItems) {
      if (item.id === target) return item.label;
      if (item.children) {
        const found = item.children.find((c) => c.id === target);
        if (found) return found.label;
      }
    }
    return '';
  }, [sidebarItems, slideIndex]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowRight') {
        setDebateModalOpen(false);
        setDirection(1);
        setSlideIndex((prev) => Math.min(prev + 1, TOTAL_SLIDES - 1));
      } else if (e.key === 'ArrowLeft') {
        setDebateModalOpen(false);
        setDirection(-1);
        setSlideIndex((prev) => Math.max(prev - 1, 0));
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && stageRef.current) {
        await stageRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // ignore fullscreen permission errors
    }
  };

  const handlePrintPdf = () => {
    window.print();
  };

  const formatSlideNum = (num: number) => String(num).padStart(2, '0');

  const renderDebateTrigger = () => (
    <button
      type="button"
      onClick={() => setDebateModalOpen(true)}
      className="print:hidden inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-[#C5A059]/15 hover:bg-[#C5A059]/25 border border-[#C5A059]/45 text-[#C5A059] font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer shrink-0 group"
    >
      <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
      <span>Debate &amp; Prompts</span>
      <ArrowRight className="w-3 h-3 text-[#22E584] group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
    </button>
  );

  const renderGeometricDivider = (code: string, rightAction?: React.ReactNode) => (
    <div className="flex items-center gap-3 w-full">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0">
        <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" stroke="#22E584" strokeWidth="1.5" />
        <motion.circle
          cx="12"
          cy="12"
          r="2.5"
          fill="#22E584"
          animate={{ scale: [0.85, 1.25, 0.85], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '12px 12px' }}
        />
      </svg>
      <span className="font-mono text-[11px] uppercase tracking-widest text-[#22E584] shrink-0">
        {code}
      </span>
      <div className="h-px flex-1 bg-white/[0.08]" />
      {rightAction ?? (
        <motion.span
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          className="w-1.5 h-1.5 bg-[#C5A059] shrink-0"
          aria-hidden="true"
        />
      )}
    </div>
  );

  const renderTopicSlide = (mod: WorkshopModule, topic: WorkshopModuleTopic) => {
    if (topic.layout === 'quote-spotlight' && topic.quoteSpotlight) {
      return (
        <div className="flex flex-col gap-6 justify-center">
          {renderGeometricDivider(`${mod.code} · ${topic.code}`, renderDebateTrigger())}

          <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] lg:leading-[50px] font-bold text-[#E2E2E9] tracking-tight">
            {topic.title[lang]}
          </h2>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.28 }}
            className="tech-visor p-7 sm:p-10 rounded bg-[#12151B] border border-[#22E584]/40 flex flex-col gap-3"
          >
            <blockquote className="font-display text-2xl sm:text-3xl lg:text-[36px] lg:leading-[44px] font-bold text-[#E2E2E9] tracking-tight">
              “{topic.quoteSpotlight.quote}”
            </blockquote>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.08 }}
            className="p-6 sm:p-8 rounded bg-[#20242D] border border-white/[0.08] flex flex-col gap-2.5"
          >
            <span className="font-mono text-xs uppercase text-[#C5A059]">
              {topic.quoteSpotlight.originLabel[lang]}
            </span>
            <p className="font-body text-base sm:text-lg text-[#E2E2E9] leading-relaxed">
              {topic.quoteSpotlight.originText[lang]}
            </p>
          </motion.div>
        </div>
      );
    }

    const isSplitLeft = topic.code === '01.2' || topic.code === '02.3' || topic.code === '03.1';
    const isSplitRight = topic.code === '01.4' || topic.code === '02.1' || topic.code === '03.2';
    const isArcLayout = topic.code === '02.2';
    const isBentoLayout = topic.code === '03.4';
    const isCodeSpotlight = topic.layout === 'code-spotlight' && Boolean(topic.codeSnippet);

    const pointsStack = (
      <div className="h-full flex flex-col gap-3">
        {topic.keyPoints[lang].map((point, idx) => (
          <motion.div
            key={point}
            initial={{ opacity: 0, x: isSplitRight ? -14 : 14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.22, delay: 0.05 + idx * 0.05 }}
            className="flex-1 px-4 py-4 rounded bg-[#20242D] border border-white/[0.08] flex items-center gap-3"
          >
            <span className="font-mono text-xs text-[#22E584] font-semibold shrink-0">
              0{idx + 1}
            </span>
            <span className="font-body text-sm sm:text-base text-[#E2E2E9] leading-snug">
              {point}
            </span>
          </motion.div>
        ))}
      </div>
    );

    return (
      <div className="flex flex-col gap-5 justify-center">
        <div className="flex flex-col gap-4">
          {renderGeometricDivider(`${mod.code} · ${topic.code}`, renderDebateTrigger())}

          <div className="flex flex-col gap-1 min-w-0">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] lg:leading-[48px] font-bold text-[#E2E2E9] tracking-tight">
              {topic.title[lang]}
            </h2>
            <p className="font-body text-base sm:text-lg text-[#BACBBB] truncate">
              {topic.subtitle[lang]}
            </p>
          </div>

          {/* SPLIT-LEFT: Diagram (7 cols) + 4 Stacked Cards (5 cols) */}
          {isSplitLeft && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-1 items-stretch">
              <div className="lg:col-span-7 flex items-center justify-center">
                <WorkshopDiagram code={topic.code} lang={lang} />
              </div>
              <div className="lg:col-span-5 h-full">{pointsStack}</div>
            </div>
          )}

          {/* SPLIT-RIGHT: 4 Stacked Cards (5 cols) + Diagram (7 cols) */}
          {isSplitRight && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-1 items-stretch">
              <div className="lg:col-span-5 h-full order-2 lg:order-1">{pointsStack}</div>
              <div className="lg:col-span-7 flex items-center justify-center order-1 lg:order-2">
                <WorkshopDiagram code={topic.code} lang={lang} />
              </div>
            </div>
          )}

          {/* ARC LAYOUT (02.2): Large Curved Arc + 2 Asymmetric Bottom Cards */}
          {isArcLayout && (
            <div className="flex flex-col gap-4 pt-1">
              <div className="w-full py-1">
                <WorkshopDiagram code={topic.code} lang={lang} />
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
                <div className="lg:col-span-7 p-5 rounded bg-[#20242D]/90 border border-white/[0.08] flex flex-col justify-center gap-1.5">
                  <span className="font-mono text-xs uppercase text-[#22E584]">
                    {topic.keyPoints[lang][1]}
                  </span>
                  <p className="font-body text-sm sm:text-base text-[#BACBBB]">
                    {topic.keyPoints[lang][2]}
                  </p>
                </div>
                <div className="lg:col-span-5 p-5 rounded bg-[#20242D]/90 border border-[#C5A059]/35 flex flex-col justify-center gap-1.5">
                  <span className="font-mono text-xs uppercase text-[#C5A059]">
                    {isEs ? 'REGLA DE TRIAGE' : 'TRIAGE RULE'}
                  </span>
                  <p className="font-body text-sm sm:text-base text-[#E2E2E9]">
                    {topic.keyPoints[lang][0]}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* BENTO PLAYBOOK (03.4): Asymmetric 4-Rule Grid with Oversized Numbers */}
          {isBentoLayout && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-1 items-stretch">
              <div className="lg:col-span-5 p-6 rounded bg-[#20242D] border border-[#22E584]/40 flex flex-col justify-between gap-4">
                <span className="font-display text-6xl sm:text-7xl font-bold text-[#22E584] leading-none tabular-nums">
                  01
                </span>
                <p className="font-headline text-lg sm:text-xl font-semibold text-[#E2E2E9] leading-snug">
                  {topic.keyPoints[lang][0]}
                </p>
              </div>
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5 items-stretch">
                {topic.keyPoints[lang].slice(1).map((point, idx) => (
                  <div
                    key={point}
                    className={`p-5 rounded bg-[#20242D]/90 border border-white/[0.08] flex flex-col justify-between gap-3 ${
                      idx === 2 ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <span className="font-display text-3xl sm:text-4xl font-bold text-[#C5A059] leading-none tabular-nums">
                      0{idx + 2}
                    </span>
                    <p className="font-body text-sm sm:text-base text-[#E2E2E9] leading-snug">{point}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CODE-SPOTLIGHT (01.3): 4 Stacked Cards (5 cols) + Live AGENTS.md Snippet (7 cols) */}
          {isCodeSpotlight && topic.codeSnippet && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-1 items-stretch">
              <div className="lg:col-span-5 h-full">{pointsStack}</div>
              <div className="lg:col-span-7 flex flex-col rounded bg-[#12151B] border border-[#22E584]/35 overflow-hidden">
                <div className="px-4 py-2.5 bg-[#20242D] border-b border-white/[0.08] flex items-center justify-between">
                  <span className="font-mono text-xs text-[#22E584] font-semibold">
                    {topic.codeSnippet.filename}
                  </span>
                  <span className="font-mono text-[10px] uppercase text-[#C5A059]">
                    {isEs ? 'EJEMPLO DE REPO' : 'REPO EXAMPLE'}
                  </span>
                </div>
                <pre className="p-4 sm:p-5 font-mono text-xs sm:text-[13px] text-[#E2E2E9] leading-relaxed whitespace-pre-wrap break-words overflow-x-auto">
                  {topic.codeSnippet.content}
                </pre>
              </div>
            </div>
          )}

          {/* WIDE HERO TOP (01.1, 01.5, 02.4, 02.5, 03.3): Large Open-Canvas Diagram + 4 Horizontal Cards */}
          {!isSplitLeft && !isSplitRight && !isArcLayout && !isBentoLayout && !isCodeSpotlight && (
            <div className="flex flex-col gap-4 pt-1">
              <div className="w-full py-1">
                <WorkshopDiagram code={topic.code} lang={lang} />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 items-stretch">
                {topic.keyPoints[lang].map((point, idx) => (
                  <div
                    key={point}
                    className="h-full px-4 py-4 rounded bg-[#20242D]/85 border border-white/[0.08] flex items-start gap-2.5"
                  >
                    <span className="font-mono text-xs text-[#22E584] font-semibold mt-0.5 shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="font-body text-sm sm:text-[15px] text-[#E2E2E9] leading-snug">{point}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  const slideEntries = useMemo(
    () =>
      activeWorkshop.modules.flatMap((mod, modIdx) => [
        ...mod.topics.map((topic) => ({
          kind: 'topic' as const,
          mod,
          modIdx,
          topic,
        })),
        {
          kind: 'module-closing' as const,
          mod,
          modIdx,
          topic: undefined,
        },
      ]),
    [activeWorkshop.modules]
  );

  const activeSlideEntry = slideIndex >= 4 ? (slideEntries[slideIndex - 4] ?? null) : null;

  const currentDebateSlide = useMemo(() => {
    if (activeSlideEntry?.kind === 'topic' && activeSlideEntry.topic) {
      return {
        eyebrow: `${activeSlideEntry.mod.code} · ${activeSlideEntry.topic.code}`,
        title: activeSlideEntry.topic.title[lang],
        debatePrompt: activeSlideEntry.topic.debatePrompt[lang],
        promptExamples: activeSlideEntry.topic.promptExamples,
        comparison: activeSlideEntry.topic.comparison,
      };
    }
    return null;
  }, [activeSlideEntry, lang]);

  const painIcons = [
    <UserX className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />,
    <GitPullRequest className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />,
    <Flame className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />,
    <Clock className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />,
  ];

  const moduleIcons = [
    <Layers className="w-5 h-5 text-[#22E584]" aria-hidden="true" />,
    <Compass className="w-5 h-5 text-[#22E584]" aria-hidden="true" />,
    <ShieldCheck className="w-5 h-5 text-[#22E584]" aria-hidden="true" />,
  ];

  const renderCoverSlide = (isPrint = false) => (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      <div className="lg:col-span-8 flex flex-col gap-5">
        <motion.span
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.25 }}
          className="inline-flex items-center gap-2 self-start px-2.5 py-1 rounded-sm bg-[#20242D] border border-white/[0.08] font-mono text-[11px] uppercase text-[#22E584]"
        >
          <motion.span
            animate={{ scale: [1, 1.4, 1], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-2 h-2 bg-[#22E584] rounded-full"
          />
          {activeWorkshop.label}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.06 }}
          className="font-display text-3xl sm:text-5xl lg:text-[52px] lg:leading-[58px] font-bold tracking-tight text-[#E2E2E9] text-balance"
        >
          {activeWorkshop.title[lang]}
          <span className="text-[#22E584]">.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.12 }}
          className="font-body text-base sm:text-lg text-[#BACBBB] max-w-2xl leading-relaxed"
        >
          {activeWorkshop.subtitle[lang]}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: 0.18 }}
          className="flex flex-wrap items-center gap-3 pt-1"
        >
          <div className="px-3 py-2 rounded-sm bg-[#20242D] border border-white/[0.08]">
            <span className="font-mono text-[11px] uppercase text-[#BACBBB]">
              {activeWorkshop.approachBadge[lang]}
            </span>
          </div>
          {!isPrint && (
            <Button
              variant="primary"
              size="sm"
              onClick={() => goToSlide(1)}
              className="!bg-[#22E584] !text-[#00391B] hover:!bg-[#0BD751]"
            >
              <span>{isEs ? 'Comenzar' : 'Start'}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Button>
          )}
        </motion.div>
      </div>

      {/* Geometric AI Network Illustration (Continuous Ambient Motion) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35, delay: 0.1 }}
        className="hidden lg:flex lg:col-span-4 justify-center"
        aria-hidden="true"
      >
        <svg className="w-72 h-72" viewBox="0 0 240 240" fill="none">
          <motion.polygon
            points="120,16 210,68 210,172 120,224 30,172 30,68"
            stroke="#22E584"
            strokeOpacity="0.18"
            strokeWidth="1"
            strokeDasharray="6 6"
            animate={{ rotate: 360 }}
            transition={{ duration: 55, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: '120px 120px' }}
          />
          <motion.circle
            cx="120"
            cy="120"
            r="88"
            stroke="#22E584"
            strokeOpacity="0.22"
            strokeDasharray="4 4"
            animate={{ rotate: 360 }}
            transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: '120px 120px' }}
          />
          <motion.circle
            cx="120"
            cy="120"
            r="56"
            stroke="#C5A059"
            strokeOpacity="0.28"
            strokeDasharray="6 4"
            animate={{ rotate: -360 }}
            transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: '120px 120px' }}
          />
          <motion.line
            x1="120"
            y1="32"
            x2="120"
            y2="208"
            stroke="#22E584"
            strokeOpacity="0.16"
            strokeDasharray="3 5"
            animate={{ strokeDashoffset: [0, -16] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'linear' }}
          />
          <motion.line
            x1="32"
            y1="120"
            x2="208"
            y2="120"
            stroke="#C5A059"
            strokeOpacity="0.16"
            strokeDasharray="3 5"
            animate={{ strokeDashoffset: [0, 16] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'linear' }}
          />
          <motion.polygon
            points="120,64 168,92 168,148 120,176 72,148 72,92"
            stroke="#22E584"
            strokeWidth="1.5"
            fill="#20242D"
            fillOpacity="0.7"
            animate={{ scale: [1, 1.04, 1], rotate: [0, 3, 0, -3, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '120px 120px' }}
          />
          <motion.polygon
            points="120,82 152,101 152,139 120,158 88,139 88,101"
            stroke="#C5A059"
            strokeOpacity="0.45"
            strokeWidth="1"
            animate={{ rotate: [0, -180, -360] }}
            transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: '120px 120px' }}
          />
          <circle cx="120" cy="64" r="4" fill="#22E584" />
          <circle cx="168" cy="92" r="4" fill="#C5A059" />
          <circle cx="168" cy="148" r="4" fill="#22E584" />
          <circle cx="120" cy="176" r="4" fill="#22E584" />
          <circle cx="72" cy="148" r="4" fill="#C5A059" />
          <circle cx="72" cy="92" r="4" fill="#22E584" />
          <circle cx="120" cy="120" r="10" fill="#22E584" fillOpacity="0.22" stroke="#22E584" strokeWidth="1.5" />
        </svg>
      </motion.div>
    </div>
  );

  const renderPainsSlide = () => (
    <div className="flex flex-col gap-4 justify-center">
      {renderGeometricDivider(activeWorkshop.painsSection.eyebrow)}
      <h2 className="font-display text-2xl sm:text-3xl lg:text-[38px] lg:leading-[44px] font-bold text-[#E2E2E9] tracking-tight">
        {activeWorkshop.painsSection.title[lang]}
      </h2>

      {/* Objective Visor */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{
          opacity: 1,
          y: 0,
          borderColor: ['rgba(34,229,132,0.28)', 'rgba(34,229,132,0.65)', 'rgba(34,229,132,0.28)'],
        }}
        transition={{
          opacity: { duration: 0.25 },
          y: { duration: 0.25 },
          borderColor: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="tech-visor p-5 sm:p-6 rounded bg-[#12151B] border flex flex-col md:flex-row md:items-center justify-between gap-4"
      >
        <div className="flex flex-col gap-2.5 max-w-4xl">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded bg-[#22E584]/10 border border-[#22E584]/40 flex items-center justify-center shrink-0">
              <Target className="w-4 h-4 text-[#22E584]" aria-hidden="true" />
            </div>
            <span className="font-mono text-xs uppercase tracking-wider text-[#22E584]">
              {activeWorkshop.painsSection.objectiveTitle[lang]}
            </span>
          </div>
          <p className="font-body text-sm sm:text-[15px] text-[#E2E2E9] leading-relaxed">
            {activeWorkshop.painsSection.objectiveBody[lang]}
          </p>
        </div>
        <div className="flex flex-wrap gap-2 shrink-0">
          {(isEs ? ['CRITERIO', 'FLUJOS', 'ACUERDOS'] : ['JUDGMENT', 'WORKFLOWS', 'AGREEMENTS']).map(
            (pill) => (
              <span
                key={pill}
                className="px-2.5 py-1 rounded-sm bg-[#22E584]/10 border border-[#22E584]/30 font-mono text-[10px] uppercase text-[#22E584]"
              >
                {pill}
              </span>
            )
          )}
        </div>
      </motion.div>

      {/* Bottom Row: 4 Pain Bento Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 items-stretch">
        {activeWorkshop.painsSection.pains.map((pain, idx) => (
          <motion.div
            key={pain.code}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, delay: idx * 0.05, ease: [0.2, 0, 0, 1] }}
            className="h-full p-4 rounded bg-[#20242D] border border-white/[0.08] border-t-2 border-t-[#C5A059]/70 flex flex-col gap-2"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-display text-2xl font-bold text-[#C5A059] leading-none tabular-nums">
                {pain.code}
              </span>
              <div className="w-8 h-8 rounded-sm bg-[#12151B] border border-white/[0.08] flex items-center justify-center shrink-0">
                {painIcons[idx]}
              </div>
            </div>
            <h3 className="font-headline text-sm sm:text-[15px] font-semibold text-[#E2E2E9] leading-snug">
              {pain.title[lang]}
            </h3>
            <p className="font-body text-xs sm:text-[13px] text-[#BACBBB] leading-snug">
              {pain.description[lang]}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const renderModulesSlide = (isPrint = false) => (
    <div className="flex flex-col gap-5">
      {renderGeometricDivider(isEs ? '02 · ESTRUCTURA DE MÓDULOS' : '02 · MODULE STRUCTURE')}
      <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#E2E2E9]">
        {isEs ? 'Estructura de Módulos' : 'Module Structure'}
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
        {activeWorkshop.modules.map((mod, modIdx) => (
          <motion.div
            key={mod.id}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: modIdx * 0.09, ease: [0.2, 0, 0, 1] }}
            className="tech-visor p-5 sm:p-6 rounded bg-[#20242D] border border-white/[0.08] hover:border-[#22E584] transition-colors flex flex-col justify-between gap-4"
          >
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {moduleIcons[modIdx]}
                  <span className="font-mono text-xs uppercase text-[#22E584]">{mod.code}</span>
                </div>
                <span className="font-mono text-xs text-[#C5A059]">0{modIdx + 1} / 03</span>
              </div>

              <h3 className="font-headline text-lg sm:text-xl font-bold text-[#E2E2E9]">{mod.title[lang]}</h3>
              <div className="h-px w-full bg-white/[0.08]" />

              <ul className="flex flex-col gap-2">
                {mod.summaryBullets[lang].map((bullet, topicIdx) => (
                  <li key={bullet}>
                    {isPrint ? (
                      <div className="flex items-start gap-2 font-body text-sm text-[#BACBBB] leading-snug">
                        <span className="w-1.5 h-1.5 mt-1.5 bg-[#22E584] shrink-0" aria-hidden="true" />
                        <span>{bullet}</span>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => goToSlide(getModuleStartSlide(activeWorkshop.modules, modIdx) + topicIdx)}
                        className="text-left flex items-start gap-2 font-body text-sm text-[#BACBBB] hover:text-[#22E584] transition-colors group leading-snug"
                      >
                        <span className="w-1.5 h-1.5 mt-1.5 bg-[#22E584] shrink-0" aria-hidden="true" />
                        <span>{bullet}</span>
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {!isPrint && (
              <button
                type="button"
                onClick={() => goToSlide(getModuleStartSlide(activeWorkshop.modules, modIdx))}
                className="w-full inline-flex items-center justify-between px-3.5 py-2 rounded bg-[#12151B] border border-white/[0.1] hover:border-[#22E584] text-[#E2E2E9] hover:text-[#22E584] font-mono text-xs uppercase transition-colors"
              >
                <span>{isEs ? 'Abrir módulo' : 'Open module'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );

  const renderModuleClosingSlide = (mod: WorkshopModule, modIdx: number, isPrint = false) => {
    const nextMod = activeWorkshop.modules[modIdx + 1];
    return (
      <div className="flex flex-col gap-5 justify-center">
        {renderGeometricDivider(`${mod.code} · ${isEs ? 'CIERRE DEL MÓDULO' : 'MODULE RECAP'}`)}

        <div className="flex flex-col gap-1.5">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] lg:leading-[48px] font-bold text-[#E2E2E9] tracking-tight">
            {mod.title[lang]}
            <span className="text-[#22E584]">.</span>
          </h2>
          <p className="font-body text-base sm:text-lg text-[#BACBBB]">
            {isEs ? 'Repaso de los puntos vistos en este módulo:' : 'Recap of the items covered in this module:'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
          {mod.topics.map((topic) => (
            <div
              key={topic.code}
              className="p-4 rounded bg-[#20242D]/90 border border-white/[0.08] flex items-start gap-3"
            >
              <CheckCircle2 className="w-4 h-4 text-[#22E584] mt-1 shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <span className="font-mono text-[11px] uppercase text-[#C5A059] block">
                  {topic.code}
                </span>
                <h3 className="font-headline text-sm sm:text-base font-semibold text-[#E2E2E9] leading-snug">
                  {topic.title[lang]}
                </h3>
                <p className="font-body text-xs sm:text-[13px] text-[#BACBBB] mt-0.5 leading-snug">
                  {topic.subtitle[lang]}
                </p>
              </div>
            </div>
          ))}
        </div>

        {!isPrint && (
          <div className="pt-2 flex items-center justify-end">
            <Button
              variant="primary"
              size="md"
              onClick={() => goToSlide(slideIndex + 1)}
              className="!bg-[#22E584] !text-[#00391B] hover:!bg-[#0BD751]"
            >
              <span>
                {nextMod
                  ? `${isEs ? 'Continuar al' : 'Continue to'} ${nextMod.code}`
                  : isEs
                    ? 'Ir al cierre del workshop'
                    : 'Go to workshop closing'}
              </span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
          </div>
        )}
      </div>
    );
  };

  const renderClosingSlide = () => (
    <div className="flex flex-col gap-6">
      {renderGeometricDivider(activeWorkshop.closingSection.eyebrow)}

      <div className="flex flex-col gap-2">
        <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] lg:leading-[50px] font-bold text-[#E2E2E9] tracking-tight">
          {activeWorkshop.closingSection.title[lang]}
          <span className="text-[#22E584]">.</span>
        </h2>
        <p className="font-body text-base sm:text-xl text-[#BACBBB] truncate">
          {activeWorkshop.closingSection.subtitle[lang]}
        </p>
      </div>

      <div className="flex flex-col gap-3.5">
        {activeWorkshop.closingSection.takeaways[lang].map((item, idx) => (
          <motion.div
            key={item.code}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24, delay: idx * 0.06 }}
            className="tech-visor p-5 sm:p-6 rounded bg-[#20242D] border border-white/[0.08] flex flex-col gap-2"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase text-[#22E584]">
                {item.code} · {item.label}
              </span>
              <CheckCircle2 className="w-4 h-4 text-[#22E584]" aria-hidden="true" />
            </div>
            <p className="font-body text-[15px] sm:text-base text-[#E2E2E9] leading-relaxed">{item.text}</p>
          </motion.div>
        ))}
      </div>

      <div className="p-5 rounded bg-[#12151B] border border-[#22E584]/35">
        <span className="font-body text-base sm:text-lg text-[#E2E2E9]">
          {activeWorkshop.closingSection.closingLine[lang]}
        </span>
      </div>
    </div>
  );

  if (!selectedWorkshopId || viewMode === 'hub') {
    return (
      <div
        onMouseMove={handleStageMouseMove}
        onMouseLeave={() => setSpotlight((prev) => ({ ...prev, active: false }))}
        style={{ '--dot-color': '#2e333e' } as React.CSSProperties}
        className="relative min-h-[calc(100vh-73px)] bg-[#181B22] text-[#E2E2E9] bg-dot-matrix overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spotlight.active ? 1 : 0,
            background: `radial-gradient(560px circle at ${spotlight.x}px ${spotlight.y}px, rgba(28, 231, 131, 0.08), transparent 65%)`,
          }}
        />
        <AmbientHexagons />
        <div className="relative z-10 max-w-6xl mx-auto px-page-margin py-12 md:py-16 flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-label-sm uppercase text-[#81FFAC]">
              {isEs ? 'WORKSHOPS DISPONIBLES' : 'AVAILABLE WORKSHOPS'}
            </span>
            <h1 className="font-display text-headline-lg-mobile md:text-display-lg text-[#E2E2E9]">
              {isEs ? 'Workshops & Presentaciones' : 'Workshops & Presentations'}
              <span className="text-[#22E584]">.</span>
            </h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {WORKSHOPS.map((ws) => (
              <motion.article
                key={ws.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24 }}
                className="tech-visor p-gutter-lg rounded bg-[#20242D] border border-white/[0.08] hover:border-[#22E584] transition-colors flex flex-col justify-between gap-gutter-lg"
              >
                <div className="flex flex-col gap-gutter-md">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="category" className="!bg-[#12151B] !text-[#22E584] !border-white/[0.1]">
                      {ws.label}
                    </Badge>
                    <span className="font-mono text-[11px] uppercase text-[#C5A059] tabular-nums">
                      0{ws.modules.length} {isEs ? 'MÓDULOS' : 'MODULES'} · {TOTAL_SLIDES} SLIDES
                    </span>
                  </div>

                  <h2 className="font-headline text-title-lg text-[#E2E2E9]">
                    {ws.title[lang]}
                  </h2>

                  <p className="font-body text-body-md text-[#BACBBB] leading-relaxed">
                    {ws.subtitle[lang]}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {ws.modules.map((m) => (
                      <span
                        key={m.id}
                        className="px-2 py-0.5 rounded-sm bg-[#12151B] border border-white/[0.08] font-mono text-[10px] uppercase text-[#BACBBB]"
                      >
                        {m.shortTitle[lang]}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <Button
                    variant="primary"
                    size="md"
                    onClick={() => handleOpenWorkshop(ws.id)}
                    className="w-full justify-between !bg-[#22E584] !text-[#00391B] hover:!bg-[#0BD751]"
                  >
                    <span>{isEs ? 'Abrir presentación' : 'Launch presentation'}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Button>
                  <button
                    type="button"
                    onClick={() => handleOpenQuestionnaire(ws.id)}
                    className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded bg-[#12151B] border border-white/[0.1] hover:border-[#C5A059] text-[#BACBBB] hover:text-[#C5A059] font-mono text-xs uppercase transition-colors cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-2">
                      <ClipboardList className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />
                      <span>{isEs ? 'Preguntar al Tech Lead' : 'Tech Lead Questionnaire'}</span>
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleOpenProposal(ws.id)}
                    className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded bg-[#12151B] border border-white/[0.1] hover:border-[#22E584] text-[#BACBBB] hover:text-[#22E584] font-mono text-xs uppercase transition-colors cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-2">
                      <FileText className="w-4 h-4 text-[#22E584]" aria-hidden="true" />
                      <span>{isEs ? 'Template de Presupuesto' : 'Proposal Template'}</span>
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </motion.article>
            ))}

            {/* Placeholder card for upcoming workshops */}
            <div className="p-gutter-lg rounded bg-[#12151B]/60 border border-dashed border-white/[0.12] flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-2">
                <span className="font-mono text-[11px] uppercase text-[#C5A059]">
                  {isEs ? 'PRÓXIMAMENTE' : 'COMING SOON'}
                </span>
                <h2 className="font-headline text-title-lg text-[#E2E2E9]/75">
                  {isEs ? 'Nuevo Workshop en preparación' : 'New Workshop in progress'}
                </h2>
                <p className="font-body text-body-md text-[#BACBBB]/70">
                  {isEs
                    ? 'Espacio reservado para próximos workshops técnicos y sesiones de equipo.'
                    : 'Reserved slot for upcoming technical workshops and team sessions.'}
                </p>
              </div>
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase text-[#BACBBB]/50">
                <Presentation className="w-4 h-4" aria-hidden="true" />
                <span>LB. WORKSHOPS</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (viewMode === 'questionnaire') {
    return (
      <TechLeadQuestionnaire
        workshop={activeWorkshop}
        lang={lang}
        onBack={handleBackToHub}
      />
    );
  }

  if (viewMode === 'proposal') {
    return (
      <WorkshopProposal
        workshop={activeWorkshop}
        lang={lang}
        onBack={handleBackToHub}
      />
    );
  }

  return (
    <>
      <div
        ref={stageRef}
        className={`workshop-interactive-shell bg-[#181B22] text-[#E2E2E9] flex relative overflow-hidden ${
          isFullscreen ? 'h-screen' : 'h-[calc(100vh-73px)]'
        }`}
      >
      {/* Shared Collapsible Sidebar (Modules collapsed by default, with names) */}
      <CollapsibleSidebar
        open={sidebarOpen}
        onToggle={setSidebarOpen}
        groupsStorageKey="workshop-sidebar-groups"
        title={activeWorkshop.label}
        icon={<Presentation className="w-4 h-4 text-[#22E584]" aria-hidden="true" />}
        items={sidebarItems}
        activeId={String(slideIndex)}
        onSelect={(id) => goToSlide(Number(id))}
        ariaLabel={isEs ? 'Índice del workshop' : 'Workshop index'}
        collapseAriaLabel={isEs ? 'Colapsar barra lateral' : 'Collapse sidebar'}
        expandAriaLabel={isEs ? 'Abrir barra lateral' : 'Open sidebar'}
        forceDark
        footer={
          <>
            <div className="flex items-center justify-between font-mono text-[11px] text-[#BACBBB] tabular-nums">
              <span>SLIDE</span>
              <span>
                {formatSlideNum(slideIndex + 1)} / {formatSlideNum(TOTAL_SLIDES)}
              </span>
            </div>
            <div className="h-1 w-full rounded-full bg-white/[0.08] overflow-hidden">
              <div
                className="h-full bg-[#22E584] transition-all duration-200"
                style={{ width: `${((slideIndex + 1) / TOTAL_SLIDES) * 100}%` }}
              />
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleBackToHub}
                  title={isEs ? 'Volver a workshops' : 'Back to workshops'}
                  className="h-9 px-2.5 inline-flex items-center justify-center gap-1.5 rounded border border-white/[0.1] bg-[#181B22] text-[#BACBBB] hover:border-[#22E584] hover:text-[#22E584] font-mono text-[11px] uppercase transition-colors shrink-0"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={toggleFullscreen}
                  className="flex-1 h-9 inline-flex items-center justify-center gap-2 px-3 rounded border border-white/[0.1] bg-[#181B22] text-[#E2E2E9] hover:border-[#22E584] hover:text-[#22E2E9] font-mono text-label-sm uppercase transition-colors"
                >
                  {isFullscreen ? (
                    <>
                      <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{isEs ? 'Salir' : 'Exit'}</span>
                    </>
                  ) : (
                    <>
                      <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{isEs ? 'Presentar' : 'Present'}</span>
                    </>
                  )}
                </button>
              </div>
              <button
                type="button"
                onClick={handlePrintPdf}
                className="w-full h-9 inline-flex items-center justify-center gap-2 px-3 rounded border border-[#22E584]/40 bg-[#22E584]/10 text-[#22E584] hover:bg-[#22E584] hover:text-[#00391B] font-mono text-label-sm uppercase transition-colors"
              >
                <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isEs ? 'Descargar PDF' : 'Export PDF'}</span>
              </button>
            </div>
          </>
        }
      />

      {/* Main Presentation Stage */}
      <div
        onMouseMove={handleStageMouseMove}
        onMouseLeave={() => setSpotlight((prev) => ({ ...prev, active: false }))}
        style={{ '--dot-color': '#2e333e' } as React.CSSProperties}
        className="flex-1 h-full relative bg-dot-matrix flex flex-col min-w-0 overflow-hidden"
      >
        {/* Interactive Mouse Spotlight (same as CV page) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spotlight.active ? 1 : 0,
            background: `radial-gradient(560px circle at ${spotlight.x}px ${spotlight.y}px, rgba(28, 231, 131, 0.08), transparent 65%)`,
          }}
        />
        {/* Subtle Ambient Background Glow */}
        <motion.div
          aria-hidden="true"
          animate={{ opacity: [0.25, 0.55, 0.25], scale: [1, 1.08, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(34,229,132,0.10), transparent 70%)' }}
        />
        {/* Bottom-Right Indicator Bar + LBSeal + Fullscreen Toggle */}
        <div className="absolute bottom-4 right-4 z-30 inline-flex items-center gap-3 px-3 py-2 rounded border border-white/[0.08] bg-[#20242D]/90 backdrop-blur-sm">
          <div className="hidden sm:flex flex-col items-end text-right">
            <span className="font-mono text-[11px] uppercase text-[#BACBBB]">
              {currentLocationLabel}
            </span>
            <span className="font-mono text-[11px] text-[#22E584] tabular-nums">
              {formatSlideNum(slideIndex + 1)} / {formatSlideNum(TOTAL_SLIDES)}
            </span>
          </div>
          <LBSeal size="sm" ariaLabel="Sello LB" />
          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Present fullscreen'}
            title={isFullscreen ? (isEs ? 'Salir de pantalla completa' : 'Exit fullscreen') : (isEs ? 'Pantalla completa' : 'Fullscreen')}
            className="inline-flex items-center justify-center w-8 h-8 rounded border border-white/[0.1] bg-[#181B22] text-[#BACBBB] hover:border-[#22E584] hover:text-[#22E584] transition-colors shrink-0"
          >
            {isFullscreen ? (
              <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Vertically Centered Left Arrow */}
        <button
          type="button"
          onClick={() => goToSlide(slideIndex - 1)}
          disabled={slideIndex === 0}
          aria-label={isEs ? 'Slide anterior' : 'Previous slide'}
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/[0.12] bg-[#20242D]/90 text-[#E2E2E9] hover:border-[#22E584] hover:text-[#22E584] disabled:opacity-20 disabled:pointer-events-none transition-colors backdrop-blur-sm"
        >
          <ChevronLeft className="w-5 h-5" aria-hidden="true" />
        </button>

        {/* Vertically Centered Right Arrow */}
        <button
          type="button"
          onClick={() => goToSlide(slideIndex + 1)}
          disabled={slideIndex === TOTAL_SLIDES - 1}
          aria-label={isEs ? 'Slide siguiente' : 'Next slide'}
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/[0.12] bg-[#20242D]/90 text-[#E2E2E9] hover:border-[#22E584] hover:text-[#22E584] disabled:opacity-20 disabled:pointer-events-none transition-colors backdrop-blur-sm"
        >
          <ChevronRight className="w-5 h-5" aria-hidden="true" />
        </button>

        {/* Ambient Large Animated Hexagons across all Workshop slides */}
        <AmbientHexagons />

        {/* Slide Content Area (Wider, larger typography for better screen usage) */}
        <div className="relative z-10 flex-1 overflow-y-auto overflow-x-hidden flex flex-col">
          <div className="max-w-7xl w-full mx-auto my-auto px-12 sm:px-16 lg:px-20 pt-8 pb-20 md:pt-10 md:pb-16">
            <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={slideIndex}
              custom={direction}
              initial={
                slideIndex === 0
                  ? { opacity: 0, scale: 0.97 }
                  : slideIndex >= 4 && slideIndex <= TOTAL_SLIDES - 2
                    ? { opacity: 0, x: direction * 36 }
                    : { opacity: 0 }
              }
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={
                slideIndex >= 4 && slideIndex <= TOTAL_SLIDES - 2
                  ? { opacity: 0, x: direction * -36 }
                  : { opacity: 0 }
              }
              transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
              className="flex flex-col justify-center"
            >
              {/* SLIDE 01: PORTADA CON ILUSTRACIÓN GEOMÉTRICA DE NODOS IA */}
              {slideIndex === 0 && renderCoverSlide(false)}

              {/* SLIDE 02: QUIÉN SOY (EDITORIAL ASYMMETRIC SPLIT — COMPACT CARDS + RIGHT-ALIGNED LABEL) */}
              {slideIndex === 1 && (
                <div className="flex flex-col gap-5">
                  {renderGeometricDivider(activeWorkshop.aboutSection.eyebrow)}

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.28, ease: [0.2, 0, 0, 1] }}
                      className="lg:col-span-6 flex flex-col gap-3"
                    >
                      <span className="font-mono text-xs uppercase text-[#C5A059]">
                        {activeWorkshop.aboutSection.role[lang]}
                      </span>
                      <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#E2E2E9] tracking-tight">
                        {activeWorkshop.aboutSection.name}
                        <span className="text-[#22E584]">.</span>
                      </h2>
                      <p className="font-headline text-base sm:text-lg text-[#E2E2E9]">
                        {activeWorkshop.aboutSection.headline[lang]}
                      </p>
                      <p className="font-body text-sm text-[#BACBBB] leading-relaxed">
                        {activeWorkshop.aboutSection.bio[lang]}
                      </p>
                    </motion.div>

                    {/* Right Column: Narrower Horizontal Experience Cards */}
                    <div className="lg:col-span-6 flex flex-col gap-3 w-full lg:max-w-md lg:ml-auto">
                      {activeWorkshop.aboutSection.highlights.map((item, idx) => (
                        <motion.div
                          key={item.id}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.26, delay: 0.06 + idx * 0.07, ease: [0.2, 0, 0, 1] }}
                          className="p-4 rounded bg-[#20242D] border border-white/[0.08] hover:border-[#22E584]/50 transition-colors flex flex-col gap-1.5"
                        >
                          <div className="flex items-center justify-between gap-3 min-h-[18px]">
                            {item.logoUrl ? (
                              <img
                                src={item.logoUrl}
                                alt={item.logoAlt}
                                className="h-3.5 w-auto object-contain"
                              />
                            ) : (
                              <div className="flex items-center gap-2">
                                <span className="w-2 h-2 bg-[#22E584] shrink-0" aria-hidden="true" />
                                <h3 className="font-headline text-base font-semibold text-[#E2E2E9]">
                                  {item.title[lang]}
                                </h3>
                              </div>
                            )}
                            <span className="font-mono text-[10px] uppercase text-[#22E584] ml-auto text-right">
                              {item.label[lang]}
                            </span>
                          </div>
                          {item.logoUrl && (
                            <h3 className="font-headline text-base font-semibold text-[#E2E2E9]">
                              {item.title[lang]}
                            </h3>
                          )}
                          <p className="font-body text-[13px] text-[#BACBBB] leading-snug">
                            {item.detail[lang]}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* SLIDE 03: PANORAMA DE DOLORES Y OBJETIVO */}
              {slideIndex === 2 && renderPainsSlide()}

              {/* SLIDE 04: ESTRUCTURA DE MÓDULOS (TARJETAS ALTAS CON ICONOS) */}
              {slideIndex === 3 && (
                <div className="flex flex-col gap-4">
                  {renderGeometricDivider(
                    isEs ? '02 · ESTRUCTURA DE MÓDULOS' : '02 · MODULE STRUCTURE'
                  )}
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#E2E2E9]">
                    {isEs ? 'Estructura de Módulos' : 'Module Structure'}
                  </h2>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
                    {activeWorkshop.modules.map((mod, modIdx) => (
                      <motion.div
                        key={mod.id}
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.28, delay: modIdx * 0.09, ease: [0.2, 0, 0, 1] }}
                        className="tech-visor p-5 rounded bg-[#20242D] border border-white/[0.08] hover:border-[#22E584] transition-colors flex flex-col justify-between gap-4"
                      >
                        <div className="flex flex-col gap-3">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              {moduleIcons[modIdx]}
                              <span className="font-mono text-xs uppercase text-[#22E584]">
                                {mod.code}
                              </span>
                            </div>
                            <span className="font-mono text-[11px] text-[#C5A059]">
                              0{modIdx + 1} / 03
                            </span>
                          </div>

                          <h3 className="font-headline text-lg font-bold text-[#E2E2E9]">
                            {mod.title[lang]}
                          </h3>

                          <div className="h-px w-full bg-white/[0.08]" />

                          <ul className="flex flex-col gap-2">
                            {mod.summaryBullets[lang].map((bullet, topicIdx) => (
                              <li key={bullet}>
                                <button
                                  type="button"
                                  onClick={() => goToSlide(getModuleStartSlide(activeWorkshop.modules, modIdx) + topicIdx)}
                                  className="text-left flex items-start gap-2 font-body text-[13px] text-[#BACBBB] hover:text-[#22E584] transition-colors group leading-snug"
                                >
                                  <span
                                    className="w-1.5 h-1.5 mt-1.5 bg-[#22E584] shrink-0"
                                    aria-hidden="true"
                                  />
                                  <span>{bullet}</span>
                                </button>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <button
                          type="button"
                          onClick={() => goToSlide(getModuleStartSlide(activeWorkshop.modules, modIdx))}
                          className="w-full inline-flex items-center justify-between px-3.5 py-2 rounded bg-[#12151B] border border-white/[0.1] hover:border-[#22E584] text-[#E2E2E9] hover:text-[#22E584] font-mono text-xs uppercase transition-colors"
                        >
                          <span>{isEs ? 'Abrir módulo' : 'Open module'}</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {/* PÁGINA DEDICADA PARA CADA PUNTO DE CADA MÓDULO + CIERRE DE MÓDULO */}
              {activeSlideEntry?.kind === 'topic' &&
                activeSlideEntry.topic &&
                renderTopicSlide(activeSlideEntry.mod, activeSlideEntry.topic)}

              {activeSlideEntry?.kind === 'module-closing' &&
                renderModuleClosingSlide(activeSlideEntry.mod, activeSlideEntry.modIdx, false)}

              {/* CIERRE DEL WORKSHOP */}
              {slideIndex === TOTAL_SLIDES - 1 && renderClosingSlide()}
            </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <DebatePromptModal
        open={debateModalOpen && Boolean(currentDebateSlide)}
        eyebrow={currentDebateSlide?.eyebrow ?? ''}
        title={currentDebateSlide?.title ?? ''}
        debatePrompt={currentDebateSlide?.debatePrompt ?? ''}
        promptExamples={currentDebateSlide?.promptExamples}
        comparison={currentDebateSlide?.comparison}
        lang={lang}
        canAdvance={slideIndex < TOTAL_SLIDES - 1}
        onClose={() => setDebateModalOpen(false)}
        onNextSlide={() => goToSlide(slideIndex + 1)}
      />
    </div>

    {/* PRINTABLE DECK FOR PDF EXPORT (1:1 DESIGN WITH LIVE SLIDES, EXCLUDING QUIÉN SOY & TECH LEAD GUIDE) */}
    <MotionConfig reducedMotion="always">
      <div
        className="hidden workshop-printable-deck bg-[#181B22] text-[#E2E2E9]"
        style={{ '--dot-color': '#2e333e' } as React.CSSProperties}
      >
        {[
          { key: 'cover', label: isEs ? '01 · Portada' : '01 · Cover', content: renderCoverSlide(true) },
          { key: 'pains', label: isEs ? '02 · Dolores y Objetivo' : '02 · Pains & Goal', content: renderPainsSlide() },
          { key: 'modules', label: isEs ? '03 · Estructura de Módulos' : '03 · Module Structure', content: renderModulesSlide(true) },
          ...slideEntries.map((entry) =>
            entry.kind === 'topic' && entry.topic
              ? {
                  key: entry.topic.code,
                  label: `${entry.mod.code} · ${entry.topic.shortTitle[lang]}`,
                  content: renderTopicSlide(entry.mod, entry.topic),
                }
              : {
                  key: `${entry.mod.id}-closing`,
                  label: `${entry.mod.code} · ${isEs ? 'Cierre' : 'Recap'}`,
                  content: renderModuleClosingSlide(entry.mod, entry.modIdx, true),
                }
          ),
          { key: 'closing', label: isEs ? '08 · Cierre' : '08 · Closing', content: renderClosingSlide() },
        ].map((slide, idx, arr) => (
          <section
            key={slide.key}
            className={`relative h-[100vh] w-full px-14 py-10 bg-[#181B22] text-[#E2E2E9] bg-dot-matrix flex flex-col justify-center overflow-hidden ${
              idx < arr.length - 1 ? 'break-after-page' : ''
            }`}
          >
            <AmbientHexagons />
            <div className="relative z-10 max-w-7xl w-full mx-auto">{slide.content}</div>
            <div className="absolute bottom-4 right-4 z-30 inline-flex items-center gap-3 px-3 py-2 rounded border border-white/[0.08] bg-[#20242D]/95">
              <div className="flex flex-col items-end text-right">
                <span className="font-mono text-[11px] uppercase text-[#BACBBB]">{slide.label}</span>
                <span className="font-mono text-[11px] text-[#22E584] tabular-nums">
                  {formatSlideNum(idx + 1)} / {formatSlideNum(arr.length)}
                </span>
              </div>
              <LBSeal size="sm" ariaLabel="Sello LB" />
            </div>
          </section>
        ))}
      </div>
    </MotionConfig>
    </>
  );
};
