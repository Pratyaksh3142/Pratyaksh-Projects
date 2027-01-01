import React, { useEffect, useRef } from 'react';

/**
 * Original sinusoidal dot-matrix signal swath banner inspired by orbital SAR / acoustic telemetry.
 * Pure Canvas 2D — ultra-lightweight (~0.2ms/frame), pauses off-screen & respects reduced motion.
 */
export const ParticleMatrixBand: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = hostRef.current;
    if (!canvas || !host) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      w = host.clientWidth || 1200;
      h = host.clientHeight || 220;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      const cols = Math.max(48, Math.floor(w / 14));
      const rows = 15;
      const dx = w / cols;
      const dy = h / (rows + 1);

      // Subtle background dot grid
      ctx.fillStyle = 'rgba(255,255,255,0.09)';
      for (let c = 0; c < cols; c++) {
        for (let r = 1; r <= rows; r++) {
          ctx.fillRect(c * dx + dx * 0.5 - 0.8, r * dy - 0.8, 1.6, 1.6);
        }
      }

      // Two opposing orbital / acoustic carrier waves rendered as vertical intensity bars
      for (let c = 0; c < cols; c++) {
        const u = c / cols;
        const x = c * dx + dx * 0.5;
        const wave1 = Math.sin(u * Math.PI * 3.8 - t * 0.95) * 0.34 + 0.5;
        const wave2 = Math.sin(u * Math.PI * 2.4 + t * 0.65 + 1.1) * 0.28 + 0.5;

        const bar1H = 12 + Math.abs(Math.sin(u * 12.0 - t * 1.3)) * 34;
        const peak1 = Math.abs(Math.cos(u * Math.PI * 3.8 - t * 0.95));
        ctx.fillStyle = peak1 > 0.78 ? 'rgba(217,43,33,0.92)' : 'rgba(255,255,255,0.68)';
        ctx.fillRect(x - 1, wave1 * h - bar1H * 0.5, 2, bar1H);

        const bar2H = 8 + Math.abs(Math.cos(u * 9.5 + t * 0.8)) * 22;
        ctx.fillStyle = 'rgba(255,255,255,0.28)';
        ctx.fillRect(x - 0.8, wave2 * h - bar2H * 0.5, 1.6, bar2H);
      }
    };

    if (reduced) {
      draw(0.8);
      window.addEventListener('resize', resize, { passive: true });
      return () => window.removeEventListener('resize', resize);
    }

    let inView = false;
    let hidden = document.hidden;
    let raf = 0;
    const t0 = performance.now();

    const loop = (now: number) => {
      raf = 0;
      if (!inView || hidden) return;
      draw((now - t0) * 0.001);
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (!raf && inView && !hidden) raf = requestAnimationFrame(loop);
    };

    const obs = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) start();
      },
      { rootMargin: '80px 0px' }
    );
    obs.observe(host);

    const onVis = () => {
      hidden = document.hidden;
      if (!hidden) start();
    };
    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('resize', () => { resize(); draw((performance.now() - t0) * 0.001); }, { passive: true });
    draw(0);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      obs.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  return (
    <div
      ref={hostRef}
      className="relative h-48 w-full overflow-hidden border-y border-white/10 bg-[#0a0a0a] md:h-60"
    >
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />
      <div className="pointer-events-none relative z-10 flex h-full flex-col items-center justify-center bg-gradient-to-r from-[#0a0a0a]/65 via-[#0a0a0a]/30 to-[#0a0a0a]/65 px-5 text-center">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#a3a3a3]">
          Optics · Silicon · Math · Acoustics
        </p>
        <div className="mt-2.5 text-2xl font-medium tracking-[-0.03em] text-[#ffffff] sm:text-4xl md:text-5xl">
          build real hardware. <span className="text-[#ff594f]">verify truth.</span>
        </div>
      </div>
    </div>
  );
};
