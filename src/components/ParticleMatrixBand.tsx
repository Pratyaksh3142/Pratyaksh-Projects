import React, { useEffect, useRef } from 'react';

/**
 * Interactive crosshair dot-matrix orbital / acoustic ground-track signal swath banner
 * featuring Pixelify Sans display type and dual ice-blue / warm amber carrier peaks.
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
    let ptrX = -999;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      w = host.clientWidth || 1280;
      h = host.clientHeight || 320;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      const cols = Math.max(56, Math.floor(w / 12));
      const rows = 19;
      const dx = w / cols;
      const dy = h / (rows + 1);

      // Background subtle dot-matrix world grid
      ctx.fillStyle = 'rgba(145,196,255,0.09)';
      for (let c = 0; c < cols; c++) {
        for (let r = 1; r <= rows; r++) {
          ctx.fillRect(c * dx + dx * 0.5 - 0.8, r * dy - 0.8, 1.5, 1.5);
        }
      }

      // Two sinusoidal ground-track carrier waves rendered as vertical intensity bars
      for (let c = 0; c < cols; c++) {
        const u = c / cols;
        const x = c * dx + dx * 0.5;
        const prox = ptrX > 0 ? Math.max(0, 1 - Math.abs(x - ptrX) / 140) : 0;

        const w1 = Math.sin(u * Math.PI * 3.6 - t * 0.85) * 0.31 + 0.5;
        const w2 = Math.sin(u * Math.PI * 2.5 + t * 0.62 + 1.0) * 0.27 + 0.5;

        const bar1H = 14 + Math.abs(Math.sin(u * 13.0 - t * 1.25)) * 42 + prox * 28;
        const peak1 = Math.abs(Math.cos(u * Math.PI * 3.6 - t * 0.85));
        ctx.fillStyle = peak1 > 0.78 || prox > 0.45
          ? 'rgba(232,185,150,0.92)'
          : peak1 > 0.42
            ? 'rgba(145,196,255,0.78)'
            : 'rgba(255,255,255,0.58)';
        ctx.fillRect(x - 1, w1 * h - bar1H * 0.5, 2, bar1H);

        const bar2H = 10 + Math.abs(Math.cos(u * 9.8 + t * 0.78)) * 28;
        ctx.fillStyle = 'rgba(145,196,255,0.28)';
        ctx.fillRect(x - 0.8, w2 * h - bar2H * 0.5, 1.6, bar2H);
      }

      if (ptrX > 0) {
        ctx.strokeStyle = 'rgba(145,196,255,0.28)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(ptrX, 0);
        ctx.lineTo(ptrX, h);
        ctx.stroke();
      }
    };

    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      ptrX = e.clientX - r.left;
    };
    const onLeave = () => { ptrX = -999; };
    host.addEventListener('pointermove', onMove, { passive: true });
    host.addEventListener('pointerleave', onLeave, { passive: true });

    if (reduced) {
      draw(0.8);
      return () => {
        host.removeEventListener('pointermove', onMove);
        host.removeEventListener('pointerleave', onLeave);
      };
    }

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
    obs.observe(host);
    window.addEventListener('resize', () => { resize(); draw((performance.now() - t0) * 0.001); }, { passive: true });
    draw(0);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      obs.disconnect();
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div
      ref={hostRef}
      className="relative h-[280px] w-full cursor-crosshair overflow-hidden border-y border-white/[0.08] bg-[#000000] md:h-[340px]"
    >
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />
      <div className="pointer-events-none relative z-10 flex h-full flex-col items-center justify-center bg-gradient-to-r from-[#000000]/70 via-[#000000]/28 to-[#000000]/70 px-5 text-center">
        <div className="font-pixel text-3xl leading-none tracking-[0.02em] text-[#ffffff] sm:text-5xl md:text-[3.2rem]">
          see physics. <span className="text-ice">verify truth.</span>
        </div>
      </div>
    </div>
  );
};
