import React, { useEffect, useRef } from 'react';
import { ArrowRight, Play } from 'lucide-react';

interface HeroDomeIntroProps {
  onExploreTopThree: () => void;
  onWatchReel: () => void;
}

/**
 * Compact 100vh obsidian Hero keeping dharaa.space's glyph-stippled planetary dome
 * and sweeping cobalt/amber orbital rim, without a confusing multi-screen scroll trap.
 */
export const HeroDomeIntro: React.FC<HeroDomeIntroProps> = ({
  onExploreTopThree,
  onWatchReel,
}) => {
  const hostRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.35);
    const glyphs = '·.:;+=*x#λΣΦ';
    let w = 0;
    let h = 0;

    const resize = () => {
      w = host.clientWidth || window.innerWidth;
      h = host.clientHeight || window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);

      // Subtle starfield dust
      ctx.fillStyle = 'rgba(255,255,255,0.28)';
      for (let i = 0; i < 62; i++) {
        const sx = (((Math.sin(i * 19.3) * 0.5 + 0.5) * w + t * (i % 3 === 0 ? 3 : -1.6)) % w + w) % w;
        const sy = (Math.cos(i * 41.7) * 0.5 + 0.5) * h * 0.78;
        ctx.globalAlpha = 0.08 + 0.18 * (0.5 + 0.5 * Math.sin(t * 0.8 + i));
        ctx.fillRect(sx, sy, 1.4, 1.4);
      }
      ctx.globalAlpha = 1;

      // Planetary dome centered below headline
      const cx = w * 0.5;
      const cy = h * 1.44;
      const R = Math.max(w * 0.58, 620);

      // Atmospheric cobalt-to-amber rim glow
      const rim = ctx.createRadialGradient(cx, cy, R * 0.86, cx, cy, R * 1.09);
      rim.addColorStop(0, 'rgba(0,0,0,0)');
      rim.addColorStop(0.28, 'rgba(56,132,255,0.20)');
      rim.addColorStop(0.54, 'rgba(145,196,255,0.34)');
      rim.addColorStop(0.76, 'rgba(232,185,150,0.22)');
      rim.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = rim;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.09, Math.PI, Math.PI * 2);
      ctx.fill();

      // Solid dark inner planet mask
      ctx.fillStyle = '#030408';
      ctx.beginPath();
      ctx.arc(cx, cy, R * 0.89, 0, Math.PI * 2);
      ctx.fill();

      // ASCII / glyph-stippled dome band
      ctx.font = '10px "Geist Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const step = 22;
      const yStart = Math.max(h * 0.44, cy - R * 1.02);
      for (let y = yStart; y < h; y += step) {
        for (let x = 16; x < w; x += step) {
          const dist = Math.hypot(x - cx, y - cy);
          if (dist > R * 0.99 || dist < R * 0.68) continue;
          const shell = 1 - Math.abs(dist - R * 0.9) / (R * 0.22);
          if (shell <= 0) continue;
          const wave = 0.5 + 0.5 * Math.sin(x * 0.013 + y * 0.02 - t * 0.65);
          const alpha = Math.max(0, Math.min(0.42, shell * (0.1 + wave * 0.3)));
          const idx = Math.floor(((wave * 0.72 + shell * 0.28) * (glyphs.length - 1)) % glyphs.length);
          ctx.fillStyle =
            wave > 0.82
              ? `rgba(145,196,255,${alpha.toFixed(2)})`
              : wave < 0.2
                ? `rgba(232,185,150,${(alpha * 0.8).toFixed(2)})`
                : `rgba(255,255,255,${(alpha * 0.78).toFixed(2)})`;
          ctx.fillText(glyphs[idx], x, y);
        }
      }

      // Sweeping orbital flare arc
      ctx.save();
      ctx.strokeStyle = 'rgba(220,236,255,0.42)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 0.94, Math.PI * 1.18, Math.PI * 1.82);
      ctx.stroke();

      // Slow traveling beacon on the arc
      const ang = Math.PI * 1.24 + ((Math.sin(t * 0.28) + 1) * 0.5) * Math.PI * 0.52;
      const bx = cx + Math.cos(ang) * R * 0.94;
      const by = cy + Math.sin(ang) * R * 0.94;
      const bGlow = ctx.createRadialGradient(bx, by, 0, bx, by, 26);
      bGlow.addColorStop(0, 'rgba(238,246,255,0.9)');
      bGlow.addColorStop(0.35, 'rgba(145,196,255,0.35)');
      bGlow.addColorStop(1, 'rgba(145,196,255,0)');
      ctx.fillStyle = bGlow;
      ctx.beginPath();
      ctx.arc(bx, by, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    draw(0);
    if (reduced) return;

    let inView = true;
    let raf = 0;
    const t0 = performance.now();
    const loop = (now: number) => {
      raf = 0;
      if (!inView || document.hidden) return;
      draw((now - t0) * 0.001);
      raf = requestAnimationFrame(loop);
    };
    const obs = new IntersectionObserver(
      ([e]) => {
        inView = e.isIntersecting;
        if (inView && !raf) raf = requestAnimationFrame(loop);
      },
      { rootMargin: '80px 0px' }
    );
    obs.observe(host);
    const onResize = () => {
      resize();
      draw((performance.now() - t0) * 0.001);
    };
    window.addEventListener('resize', onResize, { passive: true });
    raf = requestAnimationFrame(loop);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      obs.disconnect();
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <section
      id="top"
      ref={hostRef}
      className="relative flex min-h-[92vh] w-full flex-col items-center justify-center overflow-hidden bg-[#000000] px-6 pb-24 pt-28"
    >
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#91c4ff]">
          Maker Portfolio · 2025 – 2026
        </p>

        <h1 className="mt-6 text-4xl font-normal leading-[1.06] tracking-[-0.04em] text-[#f5f4f0] sm:text-6xl lg:text-[4.8rem]">
          I am Pratyaksh Raj
          <span className="mt-2 block">
            <span className="font-serif-accent text-ice-soft text-[1.12em]">
              and here is what I built.
            </span>
          </span>
        </h1>

        <p
          className="mx-auto mt-6 max-w-xl text-[15.5px] font-light leading-[1.68] text-[#c8ced8] sm:text-[17px]"
          style={{ textShadow: '0 2px 18px rgba(0,0,0,0.85)' }}
        >
          Physical optical hardware, closed-source planetary intelligence, formally proven numerical solvers,
          code-generated art films, and twenty-plus independent systems.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
          <button
            onClick={onExploreTopThree}
            className="pill-primary inline-flex items-center gap-3 rounded-full py-2 pl-6 pr-2 text-[13.5px] font-medium tracking-[-0.01em]"
          >
            <span>See main 7 projects</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#09090c] text-[#f5f4f0]">
              <ArrowRight className="h-4 w-4" />
            </span>
          </button>
          <button
            onClick={onWatchReel}
            className="pill-ghost inline-flex items-center gap-2 rounded-full px-6 py-3 text-[13.5px] font-medium tracking-[-0.01em]"
          >
            <Play className="h-3.5 w-3.5 fill-current text-[#91c4ff]" />
            <span>Watch 100s reel</span>
          </button>
        </div>

        {/* Clean 3-item summary strip anchoring the portfolio immediately */}
        <div className="mx-auto mt-14 grid max-w-2xl grid-cols-3 gap-4 border-t border-white/[0.1] pt-6">
          <div>
            <div className="font-mono-tech text-lg font-medium tabular-nums text-[#f5f4f0] sm:text-2xl">
              Main 7
            </div>
            <div className="mt-0.5 font-mono-tech text-[9.5px] uppercase tracking-[0.12em] text-[#91c4ff]">
              Pradyut · Dharaa · Pratyaksh · Buddha · Dhun · CHAKRA · PAARTH
            </div>
          </div>
          <div className="border-x border-white/[0.08] px-2">
            <div className="font-mono-tech text-lg font-medium tabular-nums text-[#f5f4f0] sm:text-2xl">
              2 Films
            </div>
            <div className="mt-0.5 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#e8b996]">
              Bihar Chronicles · LET THERE
            </div>
          </div>
          <div>
            <div className="font-mono-tech text-lg font-medium tabular-nums text-[#f5f4f0] sm:text-2xl">
              28 Builds
            </div>
            <div className="mt-0.5 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-white/50">
              Archive + Private IP
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
