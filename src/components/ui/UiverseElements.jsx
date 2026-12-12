import { cn } from '../../lib/utils';

/**
 * Uiverse-inspired pulsing technical status badge.
 */
export function UiverseStatusPill({ children, className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-semibold tracking-wide text-emerald-300',
        className
      )}
    >
      <span className="relative flex h-2 w-2" aria-hidden="true">
        <span className="uiverse-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
      </span>
      {children}
    </span>
  );
}

/**
 * Uiverse-inspired primary CTA link button with Magic UI shimmer sweep overlay.
 */
export function UiverseShimmerLink({ href, children, className, target = '_blank', rel = 'noopener noreferrer', ...rest }) {
  return (
    <a
      href={href}
      target={target}
      rel={rel}
      className={cn(
        'uiverse-shimmer-btn group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_8px_28px_-6px_rgba(16,185,129,0.5)] transition-colors duration-200 hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300',
        className
      )}
      {...rest}
    >
      <span className="uiverse-shimmer-streak pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/35 to-transparent" aria-hidden="true" />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </a>
  );
}
