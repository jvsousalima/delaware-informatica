import { lazy, Suspense } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { BusinessPlanSection } from './components/BusinessPlanSection';
import { LogisticsSection } from './components/LogisticsSection';
import { FaqAndFooter } from './components/FaqAndFooter';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

const ProspectingDashboard = lazy(() =>
  import('./pages/ProspectingDashboard').then((m) => ({ default: m.ProspectingDashboard }))
);

export function App() {
  const isProspectingRoute =
    typeof window !== 'undefined' &&
    window.location.pathname.replace(/\/+$/, '') === '/prospeccao';

  if (isProspectingRoute) {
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
    <div className="min-h-screen overflow-x-clip bg-[#090B0E] text-slate-100">
      <Navbar />
      <main>
        <Hero />
        <ServicesSection />
        <BusinessPlanSection />
        <LogisticsSection />
        <FaqAndFooter />
      </main>
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
