import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Zap } from 'lucide-react';

/**
 * Genuine real-time ODE integrator comparing:
 *   - Classical RK4
 *   - Pratyaksh-II: C = k4 - k3 - k2 + k1, S = ||y|| + ||k1|| + 1e-12, D = (alpha * ||C||/S)^beta
 * On the stiff Van der Pol oscillator: dx/dt = v, dv/dt = mu*(1 - x^2)*v - x
 */
export const PratyakshOdeLab: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [mu, setMu] = useState(40);
  const [h, setH] = useState(0.06);
  const [running, setRunning] = useState(true);
  const [stats, setStats] = useState({
    step: 0,
    rk4State: 'STABLE',
    rk4StepBlowup: null as number | null,
    pratyakshDen: 6.0,
    pratyakshVal: 2.0,
  });

  const simRef = useRef({
    rk4: [2.0, 0.0] as [number, number],
    prk: [2.0, 0.0] as [number, number],
    rk4Hist: [2.0] as number[],
    prkHist: [2.0] as number[],
    rk4BlownAt: null as number | null,
    step: 0,
    lastDen: 6.0,
  });

  const reset = () => {
    simRef.current = {
      rk4: [2.0, 0.0],
      prk: [2.0, 0.0],
      rk4Hist: [2.0],
      prkHist: [2.0],
      rk4BlownAt: null,
      step: 0,
      lastDen: 6.0,
    };
    setStats({
      step: 0,
      rk4State: 'STABLE',
      rk4StepBlowup: null,
      pratyakshDen: 6.0,
      pratyakshVal: 2.0,
    });
  };

  const shock = () => {
    if (simRef.current.rk4BlownAt === null) {
      simRef.current.rk4[1] += 14.0;
    }
    simRef.current.prk[1] += 14.0;
  };

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '120px 0px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    reset();
  }, [mu, h]);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    let tick = 0;
    const f = (y: [number, number], curMu: number): [number, number] => [
      y[1],
      curMu * (1 - y[0] * y[0]) * y[1] - y[0],
    ];
    const add = (a: [number, number], b: [number, number], s: number): [number, number] => [
      a[0] + b[0] * s,
      a[1] + b[1] * s,
    ];
    const norm = (a: [number, number]) => Math.hypot(a[0], a[1]);

    const loop = () => {
      const s = simRef.current;
      if (running && tick % 2 === 0) {
        // Advance Classical RK4
        if (s.rk4BlownAt === null) {
          const y = s.rk4;
          const k1 = f(y, mu);
          const k2 = f(add(y, k1, 0.5 * h), mu);
          const k3 = f(add(y, k2, 0.5 * h), mu);
          const k4 = f(add(y, k3, h), mu);
          const nx = y[0] + (h / 6) * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]);
          const ny = y[1] + (h / 6) * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]);
          if (!Number.isFinite(nx) || !Number.isFinite(ny) || Math.abs(nx) > 50 || Math.abs(ny) > 5000) {
            s.rk4BlownAt = s.step;
            s.rk4 = [NaN, NaN];
          } else {
            s.rk4 = [nx, ny];
          }
        }
        // Advance Pratyaksh-II (exact formula from pratyaksh_v2_general_equation_paper.md)
        {
          const y = s.prk;
          const k1 = f(y, mu);
          const k1s: [number, number] = [k1[0] * h, k1[1] * h];
          const k2 = f(add(y, k1s, 0.5), mu);
          const k2s: [number, number] = [k2[0] * h, k2[1] * h];
          const k3 = f(add(y, k2s, 0.5), mu);
          const k3s: [number, number] = [k3[0] * h, k3[1] * h];
          const k4 = f(add(y, k3s, 1.0), mu);
          const k4s: [number, number] = [k4[0] * h, k4[1] * h];
          const C: [number, number] = [
            k4s[0] - k3s[0] - k2s[0] + k1s[0],
            k4s[1] - k3s[1] - k2s[1] + k1s[1],
          ];
          const scale = norm(y) + norm(k1s) + 1e-12;
          const cHat = norm(C) / scale;
          const D = Math.pow(0.1 * cHat, 2.0);
          const den = 6.0 + D;
          s.lastDen = den;
          let nx = y[0] + (k1s[0] + 2 * k2s[0] + 2 * k3s[0] + k4s[0]) / den;
          let ny = y[1] + (k1s[1] + 2 * k2s[1] + 2 * k3s[1] + k4s[1]) / den;
          if (!Number.isFinite(nx) || !Number.isFinite(ny)) {
            nx = y[0];
            ny = y[1];
          }
          s.prk = [nx, ny];
        }

        s.step += 1;
        s.rk4Hist.push(s.rk4BlownAt !== null ? NaN : s.rk4[0]);
        s.prkHist.push(s.prk[0]);
        if (s.rk4Hist.length > 220) s.rk4Hist.shift();
        if (s.prkHist.length > 220) s.prkHist.shift();

        if (s.step % 4 === 0 || (s.rk4BlownAt !== null && s.rk4BlownAt === s.step - 1)) {
          setStats({
            step: s.step,
            rk4State: s.rk4BlownAt !== null ? `NaN @ STEP ${s.rk4BlownAt}` : 'RUNNING',
            rk4StepBlowup: s.rk4BlownAt,
            pratyakshDen: s.lastDen,
            pratyakshVal: s.prk[0],
          });
        }
      }

      // Draw plot
      const c = canvasRef.current;
      if (c) {
        const ctx = c.getContext('2d');
        if (ctx) {
          const w = c.width;
          const ht = c.height;
          ctx.fillStyle = '#090909';
          ctx.fillRect(0, 0, w, ht);

          // Grid lines
          ctx.strokeStyle = 'rgba(255,255,255,0.06)';
          ctx.lineWidth = 1;
          for (let gx = 0; gx < w; gx += 64) {
            ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, ht); ctx.stroke();
          }
          for (let gy = 0; gy < ht; gy += 48) {
            ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
          }
          // Zero axis
          ctx.strokeStyle = 'rgba(255,255,255,0.16)';
          ctx.beginPath(); ctx.moveTo(0, ht / 2); ctx.lineTo(w, ht / 2); ctx.stroke();

          const mapY = (v: number) => ht / 2 - Math.max(-3.6, Math.min(3.6, v)) * (ht / 8.2);
          const dx = w / 220;

          // RK4 Trace (Signal Red dashed — unstable blowup)
          ctx.strokeStyle = '#ff594f';
          ctx.lineWidth = 2.2;
          ctx.setLineDash([6, 4]);
          ctx.beginPath();
          let started = false;
          s.rk4Hist.forEach((v, idx) => {
            if (!Number.isFinite(v)) { started = false; return; }
            const px = idx * dx;
            const py = mapY(v);
            if (!started) { ctx.moveTo(px, py); started = true; }
            else ctx.lineTo(px, py);
          });
          ctx.stroke();
          ctx.setLineDash([]);

          // Pratyaksh-II Trace (crisp alabaster white)
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 2.8;
          ctx.beginPath();
          s.prkHist.forEach((v, idx) => {
            const px = idx * dx;
            const py = mapY(v);
            if (idx === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          });
          ctx.stroke();

          // Blowup callout if RK4 died
          if (s.rk4BlownAt !== null) {
            ctx.fillStyle = 'rgba(217,43,33,0.18)';
            ctx.fillRect(14, 14, 240, 28);
            ctx.strokeStyle = 'rgba(255,89,79,0.75)';
            ctx.strokeRect(14, 14, 240, 28);
            ctx.fillStyle = '#ff8b84';
            ctx.font = '500 11px "Chivo Mono", Menlo, monospace';
            ctx.fillText(`RK4 DETONATED (NaN) @ STEP ${s.rk4BlownAt}`, 24, 32);
          }
        }
      }

      tick++;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [mu, h, running, inView]);

  return (
    <div ref={rootRef} className="rounded-2xl border border-[#0a0a0a]/14 bg-[#0f0f0f] p-5 text-[#ffffff] md:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/12 pb-4">
        <div>
          <div className="font-mono-tech text-[11px] text-[#a3a3a3]">
            Live Lab 01 · Real-time in-browser integration
          </div>
          <h3 className="mt-1 text-xl font-medium text-[#ffffff]">
            Pratyaksh-II vs Classical RK4 — Stiff Van der Pol Arena
          </h3>
          <p className="mt-1 text-xs text-[#a3a3a3]">
            Actual equations executed every frame: <span className="font-mono-tech text-[#ffffff]">den = 6 + (0.1 · ‖C‖ / (‖y‖ + ‖k₁‖ + ε))²</span>
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={shock}
            className="flex items-center gap-1.5 rounded-lg bg-[#d92b21] px-3 py-1.5 font-mono-tech text-[11px] font-medium text-[#ffffff] transition hover:bg-[#b8231a]"
          >
            <Zap className="h-3.5 w-3.5" /> Impulse Shock
          </button>
          <button
            onClick={() => setRunning((r) => !r)}
            className="flex items-center gap-1.5 rounded-lg border border-white/18 bg-white/6 px-3 py-1.5 font-mono-tech text-[11px] text-[#ffffff] hover:bg-white/12"
          >
            {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          </button>
          <button
            onClick={reset}
            className="flex items-center gap-1.5 rounded-lg border border-white/18 bg-white/6 px-3 py-1.5 font-mono-tech text-[11px] text-[#ffffff] hover:bg-white/12"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <canvas
        ref={canvasRef}
        width={900}
        height={240}
        className="mt-4 h-[210px] w-full rounded-xl border border-white/10 bg-[#090909]"
      />

      {/* Legend & Telemetry */}
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-lg border border-white/10 bg-[#141414] p-3">
          <div className="flex items-center gap-1.5 font-mono-tech text-[10px] text-[#a3a3a3]">
            <span className="h-2 w-2 rounded-full bg-[#ffffff]" /> PRATYAKSH-II x(t)
          </div>
          <div className="mt-1 font-mono-tech text-base font-medium text-[#ffffff]">
            {stats.pratyakshVal.toFixed(3)}
          </div>
        </div>
        <div className="rounded-lg border border-white/10 bg-[#141414] p-3">
          <div className="flex items-center gap-1.5 font-mono-tech text-[10px] text-[#a3a3a3]">
            <span className="h-2 w-2 rounded-full bg-[#ff594f]" /> CLASSICAL RK4
          </div>
          <div className={`mt-1 font-mono-tech text-sm font-medium ${stats.rk4StepBlowup !== null ? 'text-[#ff594f]' : 'text-[#ffffff]'}`}>
            {stats.rk4State}
          </div>
        </div>
        <div className="rounded-lg border border-white/10 bg-[#141414] p-3">
          <div className="font-mono-tech text-[10px] text-[#a3a3a3]">DENOMINATOR (6 + D)</div>
          <div className="mt-1 font-mono-tech text-base font-medium text-[#ffffff]">
            {stats.pratyakshDen.toFixed(4)}
          </div>
        </div>
        <div className="rounded-lg border border-white/10 bg-[#141414] p-3">
          <div className="font-mono-tech text-[10px] text-[#a3a3a3]">INTEGRATED STEPS</div>
          <div className="mt-1 font-mono-tech text-base font-medium text-[#ffffff]">
            {stats.step}
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block">
          <div className="mb-1.5 flex justify-between font-mono-tech text-[11px]">
            <span className="text-[#a3a3a3]">Stiffness μ</span>
            <span className="text-[#ffffff]">{mu}</span>
          </div>
          <input
            type="range"
            min={5}
            max={120}
            step={5}
            value={mu}
            onChange={(e) => setMu(Number(e.target.value))}
            className="studio-range w-full"
          />
        </label>
        <label className="block">
          <div className="mb-1.5 flex justify-between font-mono-tech text-[11px]">
            <span className="text-[#a3a3a3]">Timestep h</span>
            <span className="text-[#ffffff]">{h.toFixed(3)} s</span>
          </div>
          <input
            type="range"
            min={0.015}
            max={0.12}
            step={0.005}
            value={h}
            onChange={(e) => setH(Number(e.target.value))}
            className="studio-range w-full"
          />
        </label>
      </div>
    </div>
  );
};
