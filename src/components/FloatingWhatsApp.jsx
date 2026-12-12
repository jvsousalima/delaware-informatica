import { buildWhatsAppUrl } from '../data/services';
import { WhatsAppIcon } from './WhatsAppIcon';
import { MagnetWrapper } from './ui/MotionPrimitives';

export function FloatingWhatsApp() {
  const url = buildWhatsAppUrl(
    'Olá! Vim pelo site da Delaware Informática e gostaria de agendar um atendimento.'
  );

  return (
    <div className="fixed bottom-5 right-5 z-50 md:hidden">
      <MagnetWrapper strength={0.22}>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar com a Delaware Informática no WhatsApp"
          className="inline-flex items-center gap-2.5 rounded-full bg-emerald-500 px-4 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-950/50 transition-colors hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
        >
          <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
            <span className="uiverse-ping absolute inline-flex h-full w-full rounded-full bg-slate-950/40" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-slate-950" />
          </span>
          <WhatsAppIcon className="h-5 w-5" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
      </MagnetWrapper>
    </div>
  );
}
