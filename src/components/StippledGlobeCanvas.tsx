import React, { useEffect, useRef } from 'react';

/**
 * Lightweight 2D-projected Fibonacci stippled globe with rotating great-circle arcs
 * and Signal Red atmospheric horizon rim — inspired by orbital earth telemetry.
 * Zero WebGL context overhead, ~0.3ms/frame, pauses automatically off-screen.
 */
export const StippledGlobeCanvas: React.FC<{ className?: string }> = ({ className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const size = 340;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Precompute Fibonacci sphere points
    const N = 760;
    const pts: [number, number, number, boolean][] = [];
    const ga = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const th = ga * i;
      const x = Math.cos(th) * r;
      const z = Math.sin(th) * r;
      // Sparse deterministic cluster mask for continent-like stippling
      const mask =
        Math.sin(x * 3.1 + y * 1.4) * Math.cos(z * 2.7 - y * 2.1) +
        0.35 * Math.sin(z * 5.2 + x * 4.4);
      if (mask > -0.1) {
        pts.push([x, y, z, mask > 0.72]);
      }
    }

    // Great-circle telemetry arcs (between surface pairs)
    const arcs: { a: [number, number, number]; b: [number, number, number] }[] = [
      { a: [0.3, 0.45, 0.84], b: [-0.7, 0.25, 0.66] },
      { a: [-0.45, 0.62, 0.64], b: [0.78, -0.15, 0.61] },
      { a: [0.65, 0.35, -0.67], b: [-0.25, 0.72, -0.64] },
      { a: [0.1, -0.4, 0.91], b: [0.85, 0.35, -0.39] },
    ];

    const project = (x: number, y: number, z: number, rot: number, cx: number, cy: number, R: number) => {
      const cr = Math.cos(rot);
      const sr = Math.sin(rot);
      const rx = x * cr + z * sr;
      const rz = -x * sr + z * cr;
      // Slight axial tilt
      const tilt = 0.28;
      const ty = y * Math.cos(tilt) - rz * Math.sin(tilt);
      const tz = y * Math.sin(tilt) + rz * Math.cos(tilt);
      return [cx + rx * R, cy - ty * R, tz];
    };

    const draw = (rot: number) => {
      ctx.clearRect(0, 0, size, size);
      const cx = size / 2;
      const cy = size / 2 + 4;
      const R = 132;

      // Subtle atmospheric Signal Red rim glow
      const rim = ctx.createRadialGradient(cx, cy, R * 0.78, cx, cy, R * 1.15);
      rim.addColorStop(0, 'rgba(255,255,255,0)');
      rim.addColorStop(0.58, 'rgba(217,43,33,0.14)');
      rim.addColorStop(0.75, 'rgba(255,255,255,0.06)');
      rim.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = rim;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.15, 0, Math.PI * 2);
      ctx.fill();

      // Subtle limb ring
      ctx.strokeStyle = 'rgba(255,255,255,0.14)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();

      // Great-circle elevated arcs
      for (const arc of arcs) {
        const steps = 28;
        ctx.beginPath();
        let started = false;
        for (let s = 0; s <= steps; s++) {
          const u = s / steps;
          const lx = arc.a[0] * (1 - u) + arc.b[0] * u;
          const ly = arc.a[1] * (1 - u) + arc.b[1] * u;
          const lz = arc.a[2] * (1 - u) + arc.b[2] * u;
          const len = Math.hypot(lx, ly, lz) || 1;
          const lift = 1 + Math.sin(u * Math.PI) * 0.24;
          const [px, py, pz] = project((lx / len) * lift, (ly / len) * lift, (lz / len) * lift, rot, cx, cy, R);
          if (pz > -0.15) {
            if (!started) { ctx.moveTo(px, py); started = true; }
            else ctx.lineTo(px, py);
          } else {
            started = false;
          }
        }
        ctx.strokeStyle = 'rgba(217,43,33,0.58)';
        ctx.lineWidth = 1.15;
        ctx.stroke();
      }

      // Stippled surface dots
      for (const [x, y, z, hi] of pts) {
        const [px, py, pz] = project(x, y, z, rot, cx, cy, R);
        if (pz < -0.2) continue;
        const alpha = Math.max(0.08, Math.min(0.92, (pz + 0.25) * 0.78));
        ctx.fillStyle = hi
          ? `rgba(217,43,33,${alpha.toFixed(2)})`
          : `rgba(255,255,255,${(alpha * 0.82).toFixed(2)})`;
        ctx.fillRect(px - 0.9, py - 0.9, hi ? 2.2 : 1.7, hi ? 2.2 : 1.7);
      }
    };

    if (reduced) {
      draw(0.4);
      return;
    }

    let inView = false;
    let hidden = document.hidden;
    let raf = 0;
    const t0 = performance.now();

    const loop = (now: number) => {
      raf = 0;
      if (!inView || hidden) return;
      draw((now - t0) * 0.00028);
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
    obs.observe(canvas);

    const onVis = () => {
      hidden = document.hidden;
      if (!hidden) start();
    };
    document.addEventListener('visibilitychange', onVis);
    draw(0);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      obs.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`h-[240px] w-[240px] sm:h-[300px] sm:w-[300px] ${className}`}
    />
  );
};
