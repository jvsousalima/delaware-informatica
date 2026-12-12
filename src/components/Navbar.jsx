import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CONTACT, buildWhatsAppUrl } from '../data/services';
import { WhatsAppIcon } from './WhatsAppIcon';
import { MagnetWrapper } from './ui/MotionPrimitives';
import { UiverseStatusPill } from './ui/UiverseElements';

export function Navbar() {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { href: '#servicos', label: 'Serviços' },
    { href: '#empresas', label: 'Empresas' },
    { href: '#atendimento', label: 'Atendimento' },
    { href: '#duvidas', label: 'Dúvidas' },
  ];

  const generalWaUrl = buildWhatsAppUrl(
    'Olá! Vim pelo site da Delaware Informática e gostaria de agendar um atendimento.'
  );

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#090B0E]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#topo"
          className="group flex items-center gap-3 rounded-lg px-1 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-500/35 bg-emerald-500/10 text-emerald-400 transition-colors group-hover:border-emerald-400/70 group-hover:bg-emerald-500/20">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <rect x="4" y="4" width="16" height="16" rx="2" />
              <rect x="9" y="9" width="6" height="6" />
              <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
            </svg>
          </span>
          <div className="leading-tight">
            <span className="block font-display text-base font-semibold tracking-tight text-slate-100">
              {CONTACT.brand}
            </span>
            <span className="block font-mono text-[11px] text-slate-400">
              Miramar · João Pessoa
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Navegação principal">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-300 transition-colors hover:bg-white/[0.05] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <UiverseStatusPill className="hidden lg:inline-flex">BANCADA ATIVA</UiverseStatusPill>
          <MagnetWrapper strength={0.14}>
            <a
              href={generalWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Chamar no WhatsApp</span>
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
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/5"
              >
                {item.label}
              </a>
            ))}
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
