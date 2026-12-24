import { useEffect, useRef } from 'react';

const TOKENS = [
  '0', '1', '{', '}', '</>', '=>', '&&', '||', '[]', '()', ';', '#', '$', '>_',
  'sudo', 'ping', 'RAM', 'SSD', 'CPU', 'GPU', '0x1F', '0xFF', 'git', 'npm', 'ssh', 'ok',
];

const COLORS = ['16, 185, 129', '16, 185, 129', '16, 185, 129', '56, 189, 248'];

/**
 * Fixed full-page animated background: falling code rain over a slowly moving neon grid.
 * Pure canvas, pointer-events disabled, paused when the tab is hidden and static
 * when the visitor prefers reduced motion.
 */
export function CyberBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const FONT_SIZE = 15;
    const COL_WIDTH = 26;

    let width = 0;
    let height = 0;
    let drops = [];
    let rafId = 0;
    let last = 0;
    let gridOffset = 0;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cols = Math.ceil(width / COL_WIDTH);
      drops = Array.from({ length: cols }, (_, i) => ({
        x: i * COL_WIDTH + 6,
        y: Math.random() * -height,
        speed: 30 + Math.random() * 70,
        len: 8 + Math.floor(Math.random() * 14),
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        seed: Math.random() * 1000,
        active: Math.random() < 0.8,
      }));
    }

    function drawGrid() {
      const step = 56;
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(16, 185, 129, 0.07)';
      ctx.beginPath();
      for (let x = 0; x <= width; x += step) {
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, height);
      }
      const offset = gridOffset % step;
      for (let y = -step + offset; y <= height; y += step) {
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(width, y + 0.5);
      }
      ctx.stroke();
    }

    function drawRain(dt) {
      ctx.font = `${FONT_SIZE}px "JetBrains Mono", ui-monospace, monospace`;
      ctx.textBaseline = 'top';
      for (const d of drops) {
        if (!d.active) {
          if (Math.random() < 0.006) d.active = true;
          continue;
        }
        d.y += d.speed * dt;
        const tail = d.len * FONT_SIZE;
        if (d.y - tail > height) {
          d.y = Math.random() * -200;
          d.speed = 30 + Math.random() * 70;
          d.len = 8 + Math.floor(Math.random() * 14);
          d.color = COLORS[Math.floor(Math.random() * COLORS.length)];
          d.active = Math.random() < 0.9;
          continue;
        }
        for (let i = 0; i < d.len; i += 1) {
          const y = d.y - i * FONT_SIZE;
          if (y < -FONT_SIZE || y > height) continue;
          const fade = 1 - i / d.len;
          const idx = Math.abs(Math.floor(d.seed + i * 7 + Math.floor(d.y / 90))) % TOKENS.length;
          const alpha = i === 0 ? 0.35 : 0.2 * fade * fade;
          ctx.fillStyle = i === 0 ? `rgba(226, 255, 244, ${alpha})` : `rgba(${d.color}, ${alpha})`;
          ctx.fillText(TOKENS[idx], d.x, y);
        }
      }
    }

    function frame(now) {
      const dt = Math.min((now - last) / 1000 || 0.016, 0.05);
      last = now;
      gridOffset += 6 * dt;
      ctx.clearRect(0, 0, width, height);
      drawRain(dt);
      rafId = requestAnimationFrame(frame);
    }

    function start() {
      if (reduceMotion || rafId) return;
      last = performance.now();
      rafId = requestAnimationFrame(frame);
    }

    function stop() {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
    }

    function onVisibility() {
      if (document.hidden) stop();
      else start();
    }

    resize();
    if (reduceMotion) {
      for (const d of drops) d.y = Math.random() * height;
      drawRain(0);
    } else {
      start();
    }

    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      stop();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      <canvas ref={canvasRef} className="absolute inset-0" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,transparent_0%,rgba(9,11,14,0.65)_70%,rgba(9,11,14,0.9)_100%)]" />
    </div>
  );
}
