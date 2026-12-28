import { useEffect, useState } from 'react';
import { buildWhatsAppUrl, getOperatingStatus } from '../data/services';
import { WhatsAppIcon } from './WhatsAppIcon';

export function FloatingWhatsApp({ currentPath = '/' }) {
  const [status, setStatus] = useState(() => getOperatingStatus());

  useEffect(() => {
    const id = setInterval(() => setStatus(getOperatingStatus()), 60000);
    return () => clearInterval(id);
  }, []);

  const ctaLabel =
    currentPath === '/sites'
      ? 'Orçar Site'
      : currentPath === '/empresas'
        ? 'Proposta B2B'
        : 'Orçamento Grátis';

  const message =
    currentPath === '/sites'
      ? 'Olá! Vim pela aba Sites & Automações da Delaware Informática e gostaria de um orçamento.'
      : currentPath === '/empresas'
        ? 'Olá! Vim pela aba Para Empresas da Delaware Informática e gostaria de uma proposta de contrato mensal.'
        : 'Olá! Vim pelo site da Delaware Informática e gostaria de um orçamento grátis.';

  const url = buildWhatsAppUrl(message);

  return (
    <div className="fixed inset-x-3 bottom-3 z-50 md:hidden">
      <div className="flex items-center justify-between gap-3 rounded-2xl border border-emerald-500/30 bg-[#0D1117]/95 px-3.5 py-2.5 shadow-2xl shadow-black/70 backdrop-blur-xl">
        <div className="min-w-0 leading-tight">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-white">
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span className="uiverse-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400/70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>{status.isUrgencyOnly ? 'Plantão 24h' : 'Atendendo agora'}</span>
          </p>
          <p className="mt-0.5 font-mono text-[10px] text-slate-400">
            ★ 5,0 no Google · JP
          </p>
        </div>

        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar com a Delaware Informática no WhatsApp"
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-emerald-500 px-3.5 py-2.5 text-xs font-bold text-slate-950 transition-colors hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
        >
          <WhatsAppIcon className="h-4 w-4" />
          <span>{ctaLabel}</span>
        </a>
      </div>
    </div>
  );
}
