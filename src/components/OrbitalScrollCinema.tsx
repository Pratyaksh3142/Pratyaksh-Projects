import React, { useEffect, useRef } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

interface OrbitalScrollCinemaProps {
  onExploreMain: () => void;
  onOpenLabs: () => void;
}

/**
 * Scroll-scrubbed 4-beat opening cinema inspired by dharaa.space:
 *   0.00–0.28: Minimalist centered Hero over ASCII/glyph-stippled dome + orbital flare arcs
 *   0.28–0.52: Dome disperses into drifting starfield particles
 *   0.52–0.78: Particles coalesce into a rotating Fibonacci point-cloud globe + great-circle arcs
 *   0.78–1.00: Luminous cobalt-blue → warm amber/cream atmospheric horizon rises cleanly
 * Pure DPR-capped Canvas 2D (< 1.5ms/frame) with IntersectionObserver off-screen pause.
 */
export const OrbitalScrollCinema: React.FC<OrbitalScrollCinemaProps> = ({
  onExploreMain,
  onOpenLabs,
}) => {
  const outerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef(0);
  const beat0Ref = useRef<HTMLDivElement>(null);
  const beat1Ref = useRef<HTMLDivElement>(null);
  const beat2Ref = useRef<HTMLDivElement>(null);
  const beat3Ref = useRef<HTMLDivElement>(null);
  const cueRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const canvas = canvasRef.current;
    if (!outer || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.35);
    let w = 0;
    let h = 0;

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // Precompute Fibonacci sphere points + scattered dispersion targets
    const N = 880;
    const ga = Math.PI * (3 - Math.sqrt(5));
    const spherePts = Array.from({ length: N }, (_, i) => {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const th = ga * i;
      const x = Math.cos(th) * r;
      const z = Math.sin(th) * r;
      const mask =
        Math.sin(x * 3.2 + y * 1.3) * Math.cos(z * 2.8 - y * 2.0) +
        0.38 * Math.sin(z * 5.0 + x * 4.2);
      // Deterministic scatter vectors
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233) * 43758.5453;
      const dx = ((s1 - Math.floor(s1)) - 0.5) * 1.9;
      const dy = ((s2 - Math.floor(s2)) - 0.5) * 1.4;
      return {
        x,
        y,
        z,
        land: mask > -0.12,
        hi: mask > 0.72,
        dx,
        dy,
        tw: (i * 0.37) % (Math.PI * 2),
      };
    });

    const arcs: { a: [number, number, number]; b: [number, number, number] }[] = [
      { a: [0.35, 0.48, 0.8], b: [-0.68, 0.28, 0.68] },
      { a: [-0.42, 0.58, 0.7], b: [0.8, -0.12, 0.58] },
      { a: [0.64, 0.38, -0.66], b: [-0.28, 0.74, -0.6] },
      { a: [0.05, -0.45, 0.89], b: [0.82, 0.36, -0.44] },
    ];

    const glyphs = '·.:;+=*x#λΣΦ';
    const clamp = (v: number, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
    const smooth = (a: number, b: number, x: number) => {
      const t = clamp((x - a) / (b - a));
      return t * t * (3 - 2 * t);
    };

    const project = (x: number, y: number, z: number, rot: number, cx: number, cy: number, R: number) => {
      const cr = Math.cos(rot);
      const sr = Math.sin(rot);
      const rx = x * cr + z * sr;
      const rz = -x * sr + z * cr;
      const tilt = 0.26;
      const ty = y * Math.cos(tilt) - rz * Math.sin(tilt);
      const tz = y * Math.sin(tilt) + rz * Math.cos(tilt);
      return [cx + rx * R, cy - ty * R, tz] as const;
    };

    const draw = (t: number, p: number) => {
      ctx.clearRect(0, 0, w, h);

      // Subtle starfield dust across the entire void
      ctx.fillStyle = 'rgba(255,255,255,0.22)';
      for (let i = 0; i < 64; i++) {
        const sx = ((Math.sin(i * 19.3) * 0.5 + 0.5) * w + t * (i % 3 === 0 ? 4 : -2)) % w;
        const sy = (Math.cos(i * 41.7) * 0.5 + 0.5) * h;
        const a = 0.1 + 0.2 * (0.5 + 0.5 * Math.sin(t * 0.9 + i));
        ctx.globalAlpha = a;
        ctx.fillRect((sx + w) % w, sy, 1.4, 1.4);
      }
      ctx.globalAlpha = 1;

      // ─── BEAT 0: ASCII/Glyph Planetary Dome + Sweeping Orbital Flare Arcs (Hero) ───
      const domeFade = 1 - smooth(0.18, 0.36, p);
      if (domeFade > 0.01) {
        const cx = w * 0.5;
        const cy = h * 1.42 + p * 180;
        const R = Math.max(w * 0.56, 600);

        // Sweeping luminous flare arcs curving above the dome
        const arcGrad = ctx.createRadialGradient(cx, cy, R * 0.85, cx, cy, R * 1.06);
        arcGrad.addColorStop(0, 'rgba(0,0,0,0)');
        arcGrad.addColorStop(0.55, `rgba(145,196,255,${(0.16 * domeFade).toFixed(3)})`);
        arcGrad.addColorStop(0.76, `rgba(232,185,150,${(0.11 * domeFade).toFixed(3)})`);
        arcGrad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = arcGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, R * 1.06, Math.PI * 1.08, Math.PI * 1.92);
        ctx.lineTo(cx, cy);
        ctx.closePath();
        ctx.fill();

        // Twin hairline sweeping orbital streaks
        ctx.strokeStyle = `rgba(238,246,255,${(0.32 * domeFade).toFixed(3)})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(cx, cy, R * 0.94, Math.PI * 1.18, Math.PI * 1.82);
        ctx.stroke();

        // Crisp ASCII/glyph dome stipple
        ctx.font = '10px "Geist Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const step = w < 768 ? 28 : 24;
        const startY = Math.max(h * 0.52, cy - R);
        for (let y = startY; y < h + 8; y += step) {
          for (let x = 14; x < w; x += step) {
            const dist = Math.hypot(x - cx, y - cy);
            if (dist > R || dist < R * 0.68) continue;
            const shell = 1 - Math.abs(dist - R * 0.88) / (R * 0.2);
            if (shell <= 0) continue;
            const wave = 0.5 + 0.5 * Math.sin(x * 0.012 + y * 0.018 - t * 0.85);
            const alpha = Math.min(0.45, shell * (0.14 + wave * 0.28)) * domeFade;
            const g = glyphs[Math.floor(((wave * 0.7 + shell * 0.3) * (glyphs.length - 1)) % glyphs.length)];
            ctx.fillStyle = wave > 0.78
              ? `rgba(145,196,255,${alpha.toFixed(3)})`
              : `rgba(255,255,255,${alpha.toFixed(3)})`;
            ctx.fillText(g, x, y);
          }
        }
      }

      // ─── BEATS 1–3: Dispersing Particles → Coalescing Globe → Horizon Shift ───
      const particleVis = smooth(0.16, 0.3, p) * (1 - smooth(0.92, 1.0, p));
      if (particleVis > 0.01) {
        // gather = 0 (scattered field) -> 1 (tight rotating globe)
        const gather = smooth(0.4, 0.64, p);
        const shiftRight = smooth(0.5, 0.78, p) * (w < 900 ? 0 : w * 0.16);
        const cx = w * 0.5 + shiftRight;
        const cy = h * 0.5 - smooth(0.76, 0.98, p) * h * 0.14;
        const R = Math.min(w, h) * 0.34;
        const rot = t * 0.16 + p * 2.2;

        // Great-circle arcs appear once globe coalesces
        const arcVis = smooth(0.56, 0.74, p) * (1 - smooth(0.84, 0.96, p));
        if (arcVis > 0.02) {
          for (const arc of arcs) {
            ctx.beginPath();
            let started = false;
            for (let s = 0; s <= 26; s++) {
              const u = s / 26;
              const lx = arc.a[0] * (1 - u) + arc.b[0] * u;
              const ly = arc.a[1] * (1 - u) + arc.b[1] * u;
              const lz = arc.a[2] * (1 - u) + arc.b[2] * u;
              const len = Math.hypot(lx, ly, lz) || 1;
              const lift = 1 + Math.sin(u * Math.PI) * 0.25;
              const [px, py, pz] = project((lx / len) * lift, (ly / len) * lift, (lz / len) * lift, rot, cx, cy, R);
              if (pz > -0.25) {
                if (!started) { ctx.moveTo(px, py); started = true; }
                else ctx.lineTo(px, py);
              } else {
                started = false;
              }
            }
            ctx.strokeStyle = `rgba(145,196,255,${(0.38 * arcVis).toFixed(3)})`;
            ctx.lineWidth = 1.05;
            ctx.stroke();
          }
        }

        // Morphing points
        for (const pt of spherePts) {
          const [gx, gy, gz] = project(pt.x, pt.y, pt.z, rot, cx, cy, R);
          if (gather > 0.5 && gz < -0.3 && !pt.hi) continue;
          const sx = cx + pt.dx * w * 0.62 + Math.sin(t * 0.35 + pt.tw) * 26;
          const sy = cy + pt.dy * h * 0.62 + Math.cos(t * 0.28 + pt.tw) * 18;
          const px = sx + (gx - sx) * gather;
          const py = sy + (gy - sy) * gather;
          const depthA = gather > 0.15 ? clamp((gz + 0.45) * 0.85, 0.08, 0.95) : 0.68;
          const alpha = particleVis * (pt.land ? depthA : depthA * 0.35);
          ctx.fillStyle = pt.hi
            ? `rgba(232,185,150,${alpha.toFixed(2)})`
            : `rgba(230,241,255,${alpha.toFixed(2)})`;
          ctx.fillRect(px - 0.9, py - 0.9, pt.hi ? 2.2 : 1.7, pt.hi ? 2.2 : 1.7);
        }
      }

      // ─── BEAT 3: Luminous Cobalt-Blue → Warm Amber/Cream Atmospheric Horizon ───
      const horVis = smooth(0.68, 0.9, p);
      if (horVis > 0.01) {
        const cx = w * 0.5;
        const R = Math.max(w * 0.72, 760);
        const rise = (1 - smooth(0.7, 0.98, p)) * 220;
        const cy = h + R * 0.79 + rise;

        const atmos = ctx.createRadialGradient(cx, cy, R * 0.93, cx, cy, R * 1.18);
        atmos.addColorStop(0, `rgba(20,55,130,${(0.95 * horVis).toFixed(3)})`);
        atmos.addColorStop(0.28, `rgba(68,128,245,${(0.88 * horVis).toFixed(3)})`);
        atmos.addColorStop(0.46, `rgba(248,238,224,${(0.92 * horVis).toFixed(3)})`);
        atmos.addColorStop(0.62, `rgba(232,185,150,${(0.42 * horVis).toFixed(3)})`);
        atmos.addColorStop(1, 'rgba(0,0,0,0)');

        ctx.fillStyle = atmos;
        ctx.beginPath();
        ctx.arc(cx, cy, R * 1.18, 0, Math.PI * 2);
        ctx.fill();

        // Dark planetary body inside horizon crest
        ctx.fillStyle = '#04060b';
        ctx.beginPath();
        ctx.arc(cx, cy, R * 0.94, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const bandOpacity = (p: number, inA: number, inB: number, outA: number, outB: number) => {
      if (p <= inA || p >= outB) return 0;
      if (p < inB) return smooth(inA, inB, p);
      if (p > outA) return 1 - smooth(outA, outB, p);
      return 1;
    };

    const applyOverlay = (el: HTMLDivElement | null, o: number, dy: number, interactive = false) => {
      if (!el) return;
      el.style.opacity = o.toFixed(3);
      el.style.transform = `translate3d(0, ${dy.toFixed(1)}px, 0)`;
      if (interactive) {
        el.style.pointerEvents = o > 0.35 ? 'auto' : 'none';
      }
    };

    const updateProgress = () => {
      const rect = outer.getBoundingClientRect();
      const total = Math.max(1, outer.offsetHeight - window.innerHeight);
      const p = clamp(-rect.top / total);
      progressRef.current = p;

      // Disjoint scroll-scrubbed opacity windows — zero overlapping headlines!
      const o0 = 1 - smooth(0.14, 0.23, p);
      const o1 = bandOpacity(p, 0.27, 0.33, 0.43, 0.49);
      const o2 = bandOpacity(p, 0.53, 0.59, 0.69, 0.75);
      const o3 = smooth(0.79, 0.86, p);

      applyOverlay(beat0Ref.current, o0, -p * 65, true);
      applyOverlay(beat1Ref.current, o1, (1 - o1) * 18);
      applyOverlay(beat2Ref.current, o2, (1 - o2) * 18);
      applyOverlay(beat3Ref.current, o3, (1 - o3) * 18);
      if (cueRef.current) cueRef.current.style.opacity = (1 - smooth(0.03, 0.11, p)).toFixed(3);
    };

    const onResize = () => { resize(); draw(0, progressRef.current); updateProgress(); };
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    updateProgress();
    draw(0, progressRef.current);

    if (reduced) {
      return () => {
        window.removeEventListener('scroll', updateProgress);
        window.removeEventListener('resize', onResize);
      };
    }

    let inView = true;
    let raf = 0;
    const t0 = performance.now();
    const loop = (now: number) => {
      raf = 0;
      if (!inView || document.hidden) return;
      draw((now - t0) * 0.001, progressRef.current);
      raf = requestAnimationFrame(loop);
    };
    const obs = new IntersectionObserver(
      ([e]) => {
        inView = e.isIntersecting;
        if (inView && !raf) raf = requestAnimationFrame(loop);
      },
      { rootMargin: '120px 0px' }
    );
    obs.observe(outer);
    const onVis = () => {
      if (!document.hidden && inView && !raf) raf = requestAnimationFrame(loop);
    };
    document.addEventListener('visibilitychange', onVis);
    raf = requestAnimationFrame(loop);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      obs.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <section id="top" ref={outerRef} className="relative h-[320vh] bg-[#060607]">
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden bg-[#000000]">
        <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />

        {/* BEAT 0: Centered Minimalist dharaa-style Hero */}
        <div
          ref={beat0Ref}
          className="relative z-10 mx-auto max-w-4xl px-6 text-center will-change-[opacity,transform]"
        >
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-white/50">
            Maker Portfolio · 2025 – 2026
          </p>
          <h1 className="mt-5 text-5xl font-normal leading-[1.03] tracking-[-0.045em] text-[#f5f4f0] sm:text-7xl lg:text-[5.4rem]">
            Pratyaksh Raj
            <span className="mt-1 block">
              <span className="font-light text-white/58">physics, </span>
              <span className="font-serif-accent text-ice-soft text-[1.12em]">silicon &amp; code</span>
            </span>
          </h1>
          <p
            className="mx-auto mt-6 max-w-xl text-[16px] font-light leading-[1.62] text-[#c8ced8] sm:text-[17px]"
            style={{ textShadow: '0 2px 18px rgba(0,0,0,0.85)' }}
          >
            Physical optical computing, SystemVerilog ASICs, formally proven ODE solvers,
            leak-audited fraud AI, and near-ultrasonic acoustic DSP — built and verified end to end.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <button
              onClick={onExploreMain}
              className="pill-primary inline-flex items-center gap-3 rounded-full py-2 pl-6 pr-2 text-[13.5px] font-medium tracking-[-0.01em]"
            >
              <span>Explore main builds</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#09090c] text-[#f5f4f0]">
                <ArrowRight className="h-4 w-4" />
              </span>
            </button>
            <button
              onClick={onOpenLabs}
              className="pill-ghost inline-flex items-center gap-2 rounded-full px-6 py-3 text-[13.5px] font-medium tracking-[-0.01em]"
            >
              <span>Try live labs</span>
              <ArrowUpRight className="h-4 w-4 text-white/65" />
            </button>
          </div>
        </div>

        {/* BEAT 1: Particle Dispersion */}
        <div
          ref={beat1Ref}
          style={{ opacity: 0 }}
          className="pointer-events-none absolute inset-x-0 z-10 mx-auto max-w-4xl px-6 text-center will-change-[opacity,transform]"
        >
          <h2 className="text-4xl font-normal leading-[1.05] tracking-[-0.04em] text-[#f5f4f0] sm:text-6xl">
            Four disciplines.{' '}
            <span className="font-serif-accent text-ice text-[1.1em]">Zero shortcuts.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-[15px] font-light text-[#b8c0cc]">
            Pradyut photonics &amp; RTL · The Pratyaksh Framework · CHAKRA · Dhun acoustic modem.
          </p>
        </div>

        {/* BEAT 2: Stippled Globe & Arcs (Left-aligned like dharaa.space) */}
        <div
          ref={beat2Ref}
          style={{ opacity: 0 }}
          className="pointer-events-none absolute inset-x-0 z-10 mx-auto max-w-[1280px] px-6 md:px-14 will-change-[opacity,transform]"
        >
          <div className="max-w-lg text-left">
            <h2 className="text-4xl font-normal leading-[1.06] tracking-[-0.04em] text-[#f5f4f0] sm:text-6xl">
              Connecting physics
              <span className="font-serif-accent text-ice block text-[1.12em]">to real silicon.</span>
            </h2>
            <p className="mt-4 text-[15px] font-light leading-relaxed text-[#b8c0cc]">
              Every simulation, theorem, benchmark log, and hardware failure published openly side by side.
            </p>
          </div>
        </div>

        {/* BEAT 3: Atmospheric Horizon Rim */}
        <div
          ref={beat3Ref}
          style={{ opacity: 0 }}
          className="pointer-events-none absolute inset-x-0 top-[30%] z-10 mx-auto max-w-4xl px-6 text-center will-change-[opacity,transform]"
        >
          <h2 className="text-4xl font-normal leading-[1.06] tracking-[-0.04em] text-[#f5f4f0] sm:text-6xl">
            One maker portfolio,{' '}
            <span className="font-serif-accent text-ice-soft block text-[1.12em] sm:inline">
              built on evidence.
            </span>
          </h2>
          <p className="mx-auto mt-4 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-white/60">
            9.77M 0-error LED bits · 121/121 RTL pass · 0.9982 OOF AUROC
          </p>
        </div>

        {/* Subtle bottom scroll indicator on Beat 0 */}
        <div
          ref={cueRef}
          className="pointer-events-none absolute bottom-6 left-1/2 z-10 -translate-x-1/2 font-mono-tech text-[10px] uppercase tracking-[0.22em] text-white/45"
        >
          Scroll to descend through orbit
        </div>
      </div>
    </section>
  );
};
