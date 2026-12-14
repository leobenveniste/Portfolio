import React, { useCallback, useEffect, useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { I18nProvider } from './context/I18nContext';
import { Header, type AppView } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectModal } from './components/ProjectModal';
import { BrandManualView } from './components/BrandManualView';
import { WorkshopView } from './components/WorkshopView';
import { ProjectsBoardView } from './components/ProjectsBoardView';
import { PortfolioView } from './components/PortfolioView';
import { WebsitesView } from './components/WebsitesView';

function resolveViewFromHash(): AppView {
  if (typeof window === 'undefined') return 'cv';
  if (window.location.hash === '#portfolio') return 'portfolio';
  if (window.location.hash === '#manual-de-marca') return 'brand-manual';
  if (window.location.hash === '#workshop' || window.location.hash.startsWith('#workshop/')) return 'workshop';
  if (window.location.hash === '#tablero-proyectos') return 'projects';
  if (window.location.hash === '#websites') return 'websites';
  return 'cv';
}

const PortfolioContent: React.FC = () => {
  const [view, setView] = useState<AppView>(resolveViewFromHash);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [cvSpotlight, setCvSpotlight] = useState({ x: 0, y: 0, active: false });

  const handleCvMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCvSpotlight({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  useEffect(() => {
    const handleHashChange = () => {
      setView(resolveViewFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleSelectView = useCallback((nextView: AppView) => {
    const targetHash =
      nextView === 'portfolio'
        ? '#portfolio'
        : nextView === 'brand-manual'
          ? '#manual-de-marca'
          : nextView === 'workshop'
            ? '#workshop'
            : nextView === 'projects'
              ? '#tablero-proyectos'
              : nextView === 'websites'
                ? '#websites'
                : '#cv';

    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Header activeView={view} onSelectView={handleSelectView} />

      {view === 'portfolio' ? (
        <main id="portfolio" className="flex-1 flex flex-col scroll-mt-20">
          <PortfolioView onOpenProject={setSelectedProjectId} />
        </main>
      ) : view === 'brand-manual' ? (
        <main id="manual-de-marca" className="flex-1 flex flex-col scroll-mt-20">
          <BrandManualView />
        </main>
      ) : view === 'workshop' ? (
        <main id="workshop" className="flex-1 flex flex-col scroll-mt-20">
          <WorkshopView />
        </main>
      ) : view === 'projects' ? (
        <main id="tablero-proyectos" className="flex-1 flex flex-col scroll-mt-20">
          <ProjectsBoardView />
        </main>
      ) : view === 'websites' ? (
        <main id="websites" className="flex-1 flex flex-col scroll-mt-20">
          <WebsitesView />
        </main>
      ) : (
        <main
          id="cv"
          onMouseMove={handleCvMouseMove}
          onMouseLeave={() => setCvSpotlight((prev) => ({ ...prev, active: false }))}
          className="flex-1 relative bg-dot-matrix overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: cvSpotlight.active ? 1 : 0,
              background: `radial-gradient(560px circle at ${cvSpotlight.x}px ${cvSpotlight.y}px, rgba(28, 231, 131, 0.08), transparent 65%)`,
            }}
          />
          <div className="relative z-10">
            <HeroSection />
            <AboutSection />
            <ServicesSection />
            <ExperienceSection />
          </div>
        </main>
      )}

      <ProjectModal
        projectId={selectedProjectId}
        onClose={() => setSelectedProjectId(null)}
        onSelectProject={setSelectedProjectId}
      />
    </div>
  );
};

export function App() {
  return (
    <ThemeProvider>
      <I18nProvider>
        <PortfolioContent />
      </I18nProvider>
    </ThemeProvider>
  );
}

export default App;
