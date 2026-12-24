import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { BusinessPlanSection } from './components/BusinessPlanSection';
import { LogisticsSection } from './components/LogisticsSection';
import { FaqAndFooter } from './components/FaqAndFooter';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { CyberBackground } from './components/ui/CyberBackground';
import { SitesPage } from './pages/SitesPage';
import { EmpresasPage } from './pages/EmpresasPage';

const ProspectingDashboard = lazy(() =>
  import('./pages/ProspectingDashboard').then((m) => ({ default: m.ProspectingDashboard }))
);

function getNormalizedPath() {
  if (typeof window === 'undefined') return '/';
  const clean = window.location.pathname.replace(/\/+$/, '');
  return clean || '/';
}

const PAGE_TITLES = {
  '/': 'Delaware Informática João Pessoa | Manutenção de PCs, Notebooks e Técnico 24h',
  '/sites': 'Criação de Sites e Automações em João Pessoa | Delaware Informática',
  '/empresas': 'Informática por Assinatura e Contratos para Empresas | Delaware Informática',
};

export function App() {
  const [currentPath, setCurrentPath] = useState(getNormalizedPath);

  useEffect(() => {
    const onPopState = () => setCurrentPath(getNormalizedPath());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (PAGE_TITLES[currentPath]) {
      document.title = PAGE_TITLES[currentPath];
    }
  }, [currentPath]);

  const handleNavigate = useCallback((target) => {
    if (typeof window === 'undefined') return;

    if (target.startsWith('/#')) {
      const hash = target.slice(1);
      if (getNormalizedPath() !== '/') {
        window.history.pushState({}, '', target);
        setCurrentPath('/');
        setTimeout(() => {
          const el = document.querySelector(hash);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      } else {
        const el = document.querySelector(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    const normalized = target.replace(/\/+$/, '') || '/';
    if (normalized !== getNormalizedPath()) {
      window.history.pushState({}, '', normalized);
      setCurrentPath(normalized);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  if (currentPath === '/prospeccao') {
    return (
      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center bg-[#090B0E] font-mono text-sm text-slate-400">
            Carregando painel...
          </div>
        }
      >
        <ProspectingDashboard />
      </Suspense>
    );
  }

  return (
    <div className="tech-grid-bg min-h-screen overflow-x-clip bg-[#090B0E] pb-24 text-slate-100 md:pb-0">
      <CyberBackground />
      <Navbar currentPath={currentPath} onNavigate={handleNavigate} />

      {currentPath === '/sites' ? (
        <main className="relative z-10">
          <SitesPage onNavigate={handleNavigate} />
        </main>
      ) : currentPath === '/empresas' ? (
        <main className="relative z-10">
          <EmpresasPage onNavigate={handleNavigate} />
        </main>
      ) : (
        <main className="relative z-10">
          <Hero />
          <ServicesSection />
          <BusinessPlanSection />
          <LogisticsSection onNavigate={handleNavigate} />
          <FaqAndFooter />
        </main>
      )}

      <FloatingWhatsApp currentPath={currentPath} />
    </div>
  );
}

export default App;
