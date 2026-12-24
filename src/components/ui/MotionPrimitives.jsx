import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { Pause, Play } from 'lucide-react';
import { cn } from '../../lib/utils';

/**
 * React Bits inspired SplitHeadline: animates word-by-word opacity & subtle translate
 * cleanly on mount while respecting prefers-reduced-motion.
 */
export function SplitHeadline({ text, className, as = 'h1', delay = 0 }) {
  const shouldReduceMotion = useReducedMotion();
  const words = String(text).split(' ');
  const Tag = as;

  if (shouldReduceMotion) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag className={cn('flex flex-wrap gap-x-[0.26em] gap-y-[0.06em]', className)}>
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{
            duration: 0.42,
            delay: delay + index * 0.032,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="inline-block"
        >
          {word}{' '}
        </motion.span>
      ))}
    </Tag>
  );
}

/**
 * React Bits BlurFade: reveal container entering viewport once.
 */
export function BlurFade({ children, className, delay = 0, yOffset = 14 }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset, filter: 'blur(5px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.48, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * React Bits DotGrid / Interactive Radial Spotlight overlay.
 */
export function InteractiveSpotlight({ className }) {
  const containerRef = useRef(null);
  const [coords, setCoords] = useState({ x: 75, y: 15, active: false });

  function handlePointerMove(e) {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCoords({ x, y, active: true });
  }

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setCoords((prev) => ({ ...prev, active: false }))}
      className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: coords.active ? 1 : 0.72,
          background: `radial-gradient(640px circle at ${coords.x}% ${coords.y}%, rgba(16, 185, 129, 0.13), transparent 60%)`,
        }}
      />
    </div>
  );
}

/**
 * React Bits TiltedCard: gentle 3D pointer perspective tilt on fine pointers.
 */
export function TiltedCard({ children, className }) {
  const shouldReduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [4.5, -4.5]), { stiffness: 260, damping: 24 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-4.5, 4.5]), { stiffness: 260, damping: 24 });

  function onPointerMove(e) {
    if (shouldReduceMotion || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function onPointerLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      style={shouldReduceMotion ? undefined : { rotateX, rotateY, transformPerspective: 900 }}
      className={cn('will-change-transform', className)}
    >
      {children}
    </motion.div>
  );
}

/**
 * React Bits Magnet: subtle magnetic pull for high-priority CTAs on desktop pointers.
 */
export function MagnetWrapper({ children, className, strength = 0.18 }) {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef(null);
  const tx = useSpring(0, { stiffness: 280, damping: 20 });
  const ty = useSpring(0, { stiffness: 280, damping: 20 });

  function handleMove(e) {
    if (shouldReduceMotion || e.pointerType === 'touch' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    tx.set(dx);
    ty.set(dy);
  }

  function handleLeave() {
    tx.set(0);
    ty.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={shouldReduceMotion ? undefined : { x: tx, y: ty }}
      className={cn('inline-block', className)}
    >
      {children}
    </motion.div>
  );
}

/**
 * Magic UI BorderBeam: animated rotating gradient border highlight for featured cards.
 */
export function BorderBeam({ className, colorFrom = '#10b981', colorTo = '#38bdf8' }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute -inset-px rounded-[inherit] p-[1.5px] opacity-85 [mask:linear-gradient(#000_0_0)_content-box,linear-gradient(#000_0_0)] [mask-composite:exclude]',
        className
      )}
    >
      <span
        className="magic-border-spin block h-[200%] w-[200%] -translate-x-1/4 -translate-y-1/4"
        style={{
          background: `conic-gradient(from 0deg, transparent 0deg, transparent 250deg, ${colorFrom} 305deg, ${colorTo} 345deg, transparent 360deg)`,
        }}
      />
    </span>
  );
}

/**
 * Magic UI NumberTicker: tabular animated count-up when entering viewport.
 */
export function NumberTicker({ value, prefix = '', suffix = '', className }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const shouldReduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView || shouldReduceMotion) {
      setDisplay(value);
      return;
    }

    const durationMs = 700;
    const start = performance.now();
    let rafId = 0;

    function tick(now) {
      const progress = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(value * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    }

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, shouldReduceMotion, value]);

  return (
    <span ref={ref} className={cn('tabular-nums', className)}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

/**
 * Magic UI Marquee with WCAG 2.2.2 compliant Pause/Play control.
 */
export function MarqueeStrip({ items, label, className }) {
  const [paused, setPaused] = useState(false);

  return (
    <div className={cn('w-full', className)}>
      <div className="mb-3 flex items-center justify-between gap-3">
        <span className="font-mono text-xs font-medium uppercase tracking-wider text-slate-400">
          {label}
        </span>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-[#090B0E] px-2.5 py-1 font-mono text-[11px] text-slate-300 transition-colors hover:border-emerald-500/40 hover:text-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
        >
          {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
          <span>{paused ? 'Retomar faixa' : 'Pausar faixa'}</span>
        </button>
      </div>

      <div
        className="relative overflow-hidden rounded-lg border border-white/10 bg-[#090B0E] py-3 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div
          className="marquee-track flex w-max gap-3 px-3"
          style={{ animationPlayState: paused ? 'paused' : 'running' }}
        >
          {[...items, ...items].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex shrink-0 items-center gap-2 rounded-md border border-white/10 bg-[#11151B] px-3.5 py-1.5 font-mono text-xs text-slate-200"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
