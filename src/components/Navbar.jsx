import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CONTACT, buildWhatsAppUrl, getOperatingStatus } from '../data/services';
import { WhatsAppIcon } from './WhatsAppIcon';
import { MagnetWrapper } from './ui/MotionPrimitives';

export function Navbar({ currentPath = '/', onNavigate }) {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState(() => getOperatingStatus());

  useEffect(() => {
    const id = setInterval(() => setStatus(getOperatingStatus()), 60000);
    return () => clearInterval(id);
  }, []);

  const navTabs = [
    { path: '/', label: 'Manutenção' },
    { path: '/sites', label: 'Sites & Automações' },
    { path: '/empresas', label: 'Empresas' },
    { path: '/#servicos', label: 'Serviços' },
    { path: '/#atendimento', label: 'Atendimento' },
  ];

  const generalWaUrl = buildWhatsAppUrl(
    currentPath === '/sites'
      ? 'Olá! Vim pela aba Sites & Automações da Delaware Informática e gostaria de um orçamento.'
      : currentPath === '/empresas'
        ? 'Olá! Vim pela aba Para Empresas da Delaware Informática e gostaria de uma proposta de contrato mensal.'
        : 'Olá! Vim pelo site da Delaware Informática e gostaria de agendar um atendimento.'
  );

  const handleLinkClick = (e, path) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate(path);
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#090B0E]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="group flex items-center gap-3 rounded-lg px-1 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
        >
          <img
            src="/logo-delaware.jpg"
            alt="Logotipo da Delaware Informática"
            width="44"
            height="44"
            className="h-11 w-11 rounded-lg border border-white/10 object-cover transition-colors group-hover:border-emerald-400/60"
          />
          <div className="leading-tight whitespace-nowrap">
            <span className="block font-display text-base font-semibold tracking-tight text-slate-100">
              {CONTACT.brand}
            </span>
            <span className="block font-mono text-[11px] text-slate-400">
              Miramar · João Pessoa
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Navegação principal">
          {navTabs.map((item) => {
            const isActive = !item.path.startsWith('/#') && currentPath === item.path;
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                aria-current={isActive ? 'page' : undefined}
                className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                  isActive
                    ? 'border border-emerald-500/40 bg-emerald-500/12 text-emerald-300'
                    : 'text-slate-300 hover:bg-white/[0.05] hover:text-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <span
            title={status.detailLabel}
            className="hidden items-center gap-1.5 whitespace-nowrap rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] font-medium text-emerald-300 xl:inline-flex"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
            {status.shortLabel}
          </span>
          <MagnetWrapper strength={0.14}>
            <a
              href={generalWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>Orçamento Grátis</span>
            </a>
          </MagnetWrapper>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-[#11151B] p-2 text-slate-300 hover:bg-white/5 hover:text-white md:hidden"
          aria-expanded={open}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#0D1015]/95 px-4 py-4 backdrop-blur-md md:hidden">
          <nav className="flex flex-col gap-2" aria-label="Menu mobile">
            {navTabs.map((item) => {
              const isActive = !item.path.startsWith('/#') && currentPath === item.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                    isActive
                      ? 'border border-emerald-500/40 bg-emerald-500/12 text-emerald-300'
                      : 'text-slate-200 hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href={generalWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>WhatsApp {CONTACT.phoneDisplay}</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
