import React, { useEffect, useRef } from 'react';

/**
 * Radial-masked ASCII / glyph-stippled dome rising behind the footer wordmark.
 * Pure Canvas 2D — ~0.1ms/frame, pauses automatically off-screen.
 */
export const GlyphDomeCanvas: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const glyphs = '·.:;+=x*#λΦΣ';
    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      w = canvas.parentElement?.clientWidth || 1280;
      h = 400;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      ctx.font = '10px "Geist Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const step = 22;
      const cx = w * 0.5;
      const cy = h * 1.48;
      const R = Math.max(w * 0.48, 520);

      for (let y = 24; y < h; y += step) {
        for (let x = 16; x < w; x += step) {
          const dx = x - cx;
          const dy = y - cy;
          const dist = Math.hypot(dx, dy);
          if (dist > R || dist < R * 0.62) continue;
          const shell = 1 - Math.abs(dist - R * 0.88) / (R * 0.24);
          if (shell <= 0) continue;
          const wave = 0.5 + 0.5 * Math.sin(x * 0.014 + y * 0.02 - t * 0.75);
          const alpha = Math.max(0, Math.min(0.42, shell * (0.14 + wave * 0.28)));
          const gIdx = Math.floor(((wave * 0.7 + shell * 0.3) * (glyphs.length - 1)) % glyphs.length);
          ctx.fillStyle = wave > 0.82 ? `rgba(145,196,255,${alpha.toFixed(2)})` : `rgba(255,255,255,${alpha.toFixed(2)})`;
          ctx.fillText(glyphs[gIdx], x, y);
        }
      }
    };

    draw(0);
    if (reduced) return;

    let inView = false;
    let raf = 0;
    const t0 = performance.now();
    const loop = (now: number) => {
      raf = 0;
      if (!inView || document.hidden) return;
      draw((now - t0) * 0.001);
      raf = requestAnimationFrame(loop);
    };
    const obs = new IntersectionObserver(([e]) => {
      inView = e.isIntersecting;
      if (inView && !raf) raf = requestAnimationFrame(loop);
    }, { rootMargin: '80px 0px' });
    obs.observe(canvas);
    window.addEventListener('resize', () => { resize(); draw((performance.now() - t0) * 0.001); }, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      obs.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[400px] w-full opacity-90"
      style={{
        maskImage: 'radial-gradient(72% 85% at 50% 100%, #000 20%, transparent 90%)',
        WebkitMaskImage: 'radial-gradient(72% 85% at 50% 100%, #000 20%, transparent 90%)',
      }}
    />
  );
};
