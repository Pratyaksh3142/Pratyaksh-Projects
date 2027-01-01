import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  Download,
  FlaskConical,
  GitBranch,
  Play,
  ShieldCheck,
  Waves,
} from 'lucide-react';
import { AmbientField3D } from './components/AmbientField3D';
import { ArtifactStage3D } from './components/ArtifactStage3D';
import { DepthCard3D } from './components/DepthCard3D';
import { OrbitalEvidenceStage } from './components/OrbitalEvidenceStage';
import { ParticleMatrixBand } from './components/ParticleMatrixBand';
import { StippledGlobeCanvas } from './components/StippledGlobeCanvas';
import { VideoTheater } from './components/VideoTheater';
import { CinemaShowcase } from './components/CinemaShowcase';
import { ArchiveSection } from './components/ArchiveSection';
import { PdfSection } from './components/PdfSection';
import { ScrollProgressHUD } from './components/ScrollProgressHUD';
import { TierBadge } from './components/Badges';
import { PratyakshOdeLab } from './labs/PratyakshOdeLab';
import { DhunModemLab } from './labs/DhunModemLab';
import { LipiDslLab } from './labs/LipiDslLab';
import { usePortfolioScroll } from './hooks/usePortfolioScroll';
import {
  MAIN_PROJECTS,
  OTHER_PROJECTS,
  SECONDARY_PROJECTS,
  TIMELINE,
} from './data/portfolio';

const TICKER_ITEMS = [
  'PRADYUT 3×3 · 9,771,632 optical bits with zero errors',
  'PRADYUT-SoC · 121/121 Verilator RTL pass',
  'The Pratyaksh Framework · DOI 10.5281/zenodo.23012055',
  'CHAKRA · 0.9982 10-fold OOF AUROC · only 2 false positives',
  'Dhun 16-MFSK modem · 4/4 profiles pass at 44.1 & 48 kHz',
  '.lipi DSL shared across Dhara, CHAKRA & OmniSim',
  'Samvaad v1.0.16 · 13+ OTA releases for Android & Web',
];

const EQ_HEIGHTS = [
  0.42, 0.78, 0.56, 0.95, 0.64, 0.38, 0.88, 0.72, 0.5, 0.98, 0.6, 0.84,
  0.46, 0.92, 0.58, 0.76, 0.34, 0.86, 0.68, 0.96, 0.52, 0.74, 0.44, 0.9,
  0.62, 0.8, 0.48, 0.94, 0.55, 0.7, 0.4, 0.82,
];

function CountValue({
  target,
  decimals = 0,
  suffix = '',
  prefix = '',
}: {
  target: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
}) {
  const [val, setVal] = useState(target);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const start = performance.now();
    const dur = 1250;
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(target * eased);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target]);

  return (
    <>
      {prefix}
      {val.toFixed(decimals)}
      {suffix}
    </>
  );
}

export function App() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const { scrollTo } = usePortfolioScroll();

  const jumpToVideo = (time: number) => {
    scrollTo('#reel', -64);
    window.setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.currentTime = time;
        videoRef.current.play().catch(() => {});
      }
    }, 520);
  };

  return (
    <div className="relative min-h-screen bg-[#ffffff] text-[#0a0a0a]">
      <div className="relative z-10">
        <ScrollProgressHUD onNavigate={(id) => scrollTo(id, -60)} />

        {/* Opaque Architectural Header (tasteskill 2.5: fixed, hairline, zero blur clutter) */}
        <header className="sticky top-0 z-40 border-b border-[#0a0a0a]/12 bg-[#ffffff]">
          <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-3.5 md:px-12">
            <button
              onClick={() => scrollTo('#top', 0)}
              className="flex items-center gap-2.5 text-left"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#0a0a0a] font-mono-tech text-[11px] font-medium text-[#ffffff]">
                PR
              </span>
              <span className="font-mono-tech text-xs font-medium tracking-[0.04em] text-[#0a0a0a]">
                Pratyaksh Raj
              </span>
            </button>

            <nav className="hidden items-center gap-7 font-mono-tech text-[12px] text-[#595959] md:flex">
              {[
                ['#main-works', 'Main works'],
                ['#labs', 'Live labs'],
                ['#secondary', 'Dhara & Samvaad'],
                ['#reel', 'Reel'],
                ['#other-projects', `Other (${OTHER_PROJECTS.length})`],
                ['#dossier', 'PDF dossier'],
              ].map(([href, label]) => (
                <button
                  key={href}
                  onClick={() => scrollTo(href, -56)}
                  className="transition hover:text-[#0a0a0a]"
                >
                  {label}
                </button>
              ))}
            </nav>

            <a
              href="https://github.com/Pratyaksh3142/Projects-Pratyaksh-"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#0a0a0a]/18 bg-[#ffffff] px-3.5 py-1.5 font-mono-tech text-[11px] font-medium text-[#0a0a0a] transition hover:border-[#0a0a0a] hover:bg-[#f2f2f2]"
            >
              <GitBranch className="h-3.5 w-3.5" /> GitHub
            </a>
          </div>
        </header>

        {/* HERO — Scoped drafted 3D optical field only inside Hero so scroll is locked 60-120fps! */}
        <section
          id="top"
          className="relative overflow-hidden bg-[#ffffff] pb-16 pt-12 md:pb-24 md:pt-16"
        >
          <AmbientField3D />
          <div className="surface-white-hero pointer-events-none absolute inset-0 z-[1]" aria-hidden="true" />
          <div className="relative z-10 mx-auto grid max-w-[1400px] items-center gap-12 px-5 md:px-12 lg:grid-cols-12">
            <div className="hero-copy-parallax lg:col-span-5">
              <p className="hero-stagger inline-flex items-center gap-2 font-mono-tech text-[12px] text-[#595959]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#d92b21]" />
                Maker Portfolio · 2025 – 2026
              </p>
              <h1 className="hero-stagger mt-4 text-5xl font-medium leading-[0.98] tracking-[-0.04em] text-[#0a0a0a] sm:text-6xl xl:text-[72px]">
                Pratyaksh Raj
              </h1>
              <p className="hero-stagger mt-3 text-xl font-normal tracking-[-0.015em] text-[#595959] sm:text-2xl">
                Pradyut, Pratyaksh, Chakra, and Dhun
              </p>
              <p className="hero-stagger mt-6 max-w-md text-[15px] leading-relaxed text-[#262626]">
                Four primary engineering builds spanning physical optical computing &amp; SystemVerilog silicon
                (<strong className="font-medium text-[#0a0a0a]">Pradyut</strong>), formally proven numerical solvers
                (<strong className="font-medium text-[#0a0a0a]">The Pratyaksh Framework</strong>), leak-audited fraud AI
                &amp; zero-knowledge <span className="font-mono-tech text-[13px] text-[#0a0a0a]">.lipi</span> swarms
                (<strong className="font-medium text-[#0a0a0a]">CHAKRA</strong>), and near-ultrasonic acoustic networking
                (<strong className="font-medium text-[#0a0a0a]">Dhun</strong>).
              </p>

              <div className="hero-stagger mt-8 flex flex-wrap gap-3">
                <button
                  onClick={() => scrollTo('#main-works', -56)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#d92b21] px-6 py-3 font-mono-tech text-xs font-medium text-[#ffffff] transition hover:bg-[#b8231a]"
                >
                  Explore main builds
                </button>
                <button
                  onClick={() => scrollTo('#labs', -56)}
                  className="inline-flex items-center gap-2 rounded-full border border-[#0a0a0a]/20 bg-[#ffffff] px-5 py-3 font-mono-tech text-xs font-medium text-[#0a0a0a] transition hover:border-[#0a0a0a] hover:bg-[#f2f2f2]"
                >
                  <FlaskConical className="h-3.5 w-3.5" /> Try live labs
                </button>
                <button
                  onClick={() => scrollTo('#dossier', -56)}
                  className="inline-flex items-center gap-2 rounded-full border border-[#0a0a0a]/20 bg-[#ffffff] px-5 py-3 font-mono-tech text-xs font-medium text-[#0a0a0a] transition hover:border-[#0a0a0a] hover:bg-[#f2f2f2]"
                >
                  <BookOpen className="h-3.5 w-3.5" /> PDF dossier
                </button>
              </div>

              <dl className="hero-stagger depth-perspective mt-10 grid grid-cols-3 gap-3.5 border-t border-[#0a0a0a]/12 pt-6">
                <DepthCard3D maxTilt={5} glareOpacity={0.08} className="rounded-xl border border-[#0a0a0a]/12 bg-[#f2f2f2] p-3.5">
                  <dd className="font-mono-tech text-xl font-medium tabular-nums text-[#0a0a0a] sm:text-2xl">
                    <CountValue target={9.77} decimals={2} suffix="M" />
                  </dd>
                  <dt className="mt-1 font-mono-tech text-[10px] text-[#595959]">0-error LED bits</dt>
                </DepthCard3D>
                <DepthCard3D maxTilt={5} glareOpacity={0.08} className="rounded-xl border border-[#0a0a0a]/12 bg-[#f2f2f2] p-3.5">
                  <dd className="font-mono-tech text-xl font-medium tabular-nums text-[#0a0a0a] sm:text-2xl">
                    <CountValue target={121} decimals={0} suffix="/121" />
                  </dd>
                  <dt className="mt-1 font-mono-tech text-[10px] text-[#595959]">PRADYUT RTL pass</dt>
                </DepthCard3D>
                <DepthCard3D maxTilt={5} glareOpacity={0.08} className="rounded-xl border border-[#0a0a0a]/12 bg-[#f2f2f2] p-3.5">
                  <dd className="font-mono-tech text-xl font-medium tabular-nums text-[#0a0a0a] sm:text-2xl">
                    <CountValue target={0.9982} decimals={4} />
                  </dd>
                  <dt className="mt-1 font-mono-tech text-[10px] text-[#595959]">CHAKRA AUROC</dt>
                </DepthCard3D>
              </dl>
            </div>

            <div className="hero-stage-shell hero-stage-parallax lg:col-span-7">
              <ArtifactStage3D />
            </div>
          </div>

          <button
            onClick={() => scrollTo('#main-works', -56)}
            className="scroll-cue relative z-10 mx-auto mt-10 hidden items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#595959] transition hover:text-[#0a0a0a] md:flex"
          >
            Scroll to explore in depth <ChevronDown className="h-3.5 w-3.5" />
          </button>
        </section>

        {/* Proof Ticker */}
        <div className="overflow-hidden border-y border-[#0a0a0a]/12 bg-[#f2f2f2] py-3.5">
          <div className="animate-marquee flex w-max gap-12 whitespace-nowrap font-mono-tech text-[11px] text-[#262626]">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
              <span key={i} className="flex items-center gap-4">
                <span className="h-1.5 w-1.5 rounded-full bg-[#d92b21]" />
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* MAIN WORKS — Clean white / stone alternating rhythm (90-95% neutral, single Signal Red accent) */}
        <div id="main-works">
          {MAIN_PROJECTS.map((p, idx) => {
            const alt = idx % 2 === 1;
            const isChartMain = p.id === 'pratyaksh-framework' || p.id === 'chakra';

            return (
              <section
                key={p.id}
                className={`flagship-band relative overflow-hidden border-t border-[#0a0a0a]/10 ${
                  alt ? 'surface-stone' : 'surface-white'
                } py-24 md:py-32`}
              >
                {/* Monumental parallax index watermark */}
                <div
                  aria-hidden="true"
                  className={`depth-watermark pointer-events-none absolute select-none font-editorial font-medium leading-none ${
                    idx % 2 === 0 ? 'left-4 top-8 md:left-10' : 'right-4 top-8 md:right-10'
                  } text-[140px] md:text-[230px] text-[#0a0a0a]/[0.045]`}
                >
                  0{idx + 1}
                </div>

                <div className="relative z-10 mx-auto max-w-[1400px] px-5 md:px-12">
                  <div
                    className={`grid items-center gap-12 lg:grid-cols-12 ${
                      idx % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''
                    }`}
                  >
                    <div className="lg:col-span-5">
                      <div className="reveal-item flex flex-wrap items-center gap-2.5">
                        <span className="font-mono-tech text-[11px] font-medium tabular-nums text-[#d92b21]">
                          Main {String(idx + 1).padStart(2, '0')} / {String(MAIN_PROJECTS.length).padStart(2, '0')}
                        </span>
                        <TierBadge tier={p.tier} light />
                        <span className="font-mono-tech text-[10px] text-[#595959]">
                          {p.date}
                        </span>
                      </div>

                      <h2 className="reveal-item mt-4 text-3xl font-medium leading-[1.06] tracking-[-0.03em] text-[#0a0a0a] md:text-[42px]">
                        {p.name}
                      </h2>
                      <p className="reveal-item mt-2 text-lg font-normal text-[#595959]">
                        {p.tagline}
                      </p>
                      <p className="reveal-item mt-5 text-[15px] leading-relaxed text-[#262626]">
                        {p.summary}
                      </p>

                      <dl className="reveal-item mt-7 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-[#0a0a0a]/14 py-5">
                        {p.metrics.slice(0, 6).map((m) => (
                          <div key={m.label}>
                            <dt className="font-mono-tech text-[10px] text-[#595959]">
                              {m.label}
                            </dt>
                            <dd className="mt-1 font-mono-tech text-xs font-medium tabular-nums text-[#0a0a0a]">
                              {m.value}
                            </dd>
                          </div>
                        ))}
                      </dl>

                      {p.caveat && (
                        <p className="reveal-item mt-5 border-l-2 border-[#d92b21] pl-3.5 text-xs leading-relaxed text-[#404040]">
                          <strong className="font-medium text-[#0a0a0a]">
                            Verification note:
                          </strong>{' '}
                          {p.caveat}
                        </p>
                      )}

                      <div className="reveal-item mt-7 flex flex-wrap gap-3">
                        {p.videoTimestamp !== undefined && (
                          <button
                            onClick={() => jumpToVideo(p.videoTimestamp!)}
                            className="inline-flex items-center gap-2 rounded-full bg-[#d92b21] px-5 py-2.5 font-mono-tech text-[11px] font-medium text-[#ffffff] transition hover:bg-[#b8231a]"
                          >
                            <Play className="h-3 w-3 fill-current" /> Watch chapter
                          </button>
                        )}
                        {p.id === 'dhun-modem' && (
                          <button
                            onClick={() => scrollTo('#labs', -56)}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#0a0a0a]/22 bg-[#ffffff] px-5 py-2.5 font-mono-tech text-[11px] font-medium text-[#0a0a0a] transition hover:border-[#0a0a0a] hover:bg-[#f2f2f2]"
                          >
                            <Waves className="h-3.5 w-3.5" /> Play live modem
                          </button>
                        )}
                        {p.repoUrl && (
                          <a
                            href={p.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#0a0a0a]/22 bg-[#ffffff] px-5 py-2.5 font-mono-tech text-[11px] font-medium text-[#0a0a0a] transition hover:border-[#0a0a0a] hover:bg-[#f2f2f2]"
                          >
                            Source repo <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Right 3D Visual Column */}
                    <div className="depth-perspective relative lg:col-span-7">
                      {/* Floating parallax proof chip */}
                      <div className="depth-chip plate-shadow pointer-events-none absolute -top-9 right-4 z-30 hidden rounded-xl border border-[#0a0a0a]/14 bg-[#0a0a0a] px-3.5 py-2 text-[#ffffff] sm:block">
                        <div className="font-mono-tech text-sm font-medium tabular-nums text-[#ffffff]">
                          {p.headlineMetric}
                        </div>
                        <div className="font-mono-tech text-[9px] text-[#a3a3a3]">
                          {p.headlineLabel}
                        </div>
                      </div>

                      {p.id === 'chakra' ? (
                        <div className="space-y-4">
                          <DepthCard3D
                            maxTilt={3.8}
                            glareOpacity={0.06}
                            className="plate-curtain plate-shadow rounded-2xl border border-[#0a0a0a]/12 bg-[#ffffff] p-4"
                          >
                            <img
                              src="./assets/chakra_roc.png"
                              alt="CHAKRA earlier v3 Red-Team ROC curve"
                              className="mx-auto max-h-[290px] w-full object-contain"
                            />
                            <p className="mt-2 border-t border-[#0a0a0a]/10 pt-2 text-center font-mono-tech text-[10px] text-[#595959]">
                              Earlier v3 Red-Team ROC (Diffusion AUC 0.998 / DAE 1.000 vs old 0.961) · Table shows final v10 real-dataset audit
                            </p>
                          </DepthCard3D>
                          <DepthCard3D
                            maxTilt={3.2}
                            glareOpacity={0.08}
                            glareColor="rgba(255,255,255,0.28)"
                            className="plate-shadow rounded-2xl border border-[#0a0a0a]/16 bg-[#0f0f0f] p-5 text-[#e5e5e5]"
                          >
                            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[10px] text-[#ffffff]">
                              <span className="flex items-center gap-1.5">
                                <ShieldCheck className="h-3.5 w-3.5 text-[#ff594f]" /> 7-Agent Zero-Knowledge .lipi Swarm
                              </span>
                              <span className="flex items-center gap-1.5 text-[#a3a3a3]">
                                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#d92b21]" />
                                ~80% fewer tokens vs JSON
                              </span>
                            </div>

                            {/* Living animated pipeline track */}
                            <div className="relative mb-3 h-[2px] w-full overflow-hidden rounded-full bg-white/12">
                              <div className="signal-dot h-full w-24 rounded-full bg-gradient-to-r from-transparent via-[#d92b21] to-[#ffffff]" />
                            </div>

                            <div className="grid grid-cols-2 gap-2 font-mono-tech text-[10px] sm:grid-cols-4">
                              {[
                                ['1. Security', 'Vault PII → [ENT_XX]'],
                                ['2. DB + OSINT', 'Parallel lookup'],
                                ['3. Fraud ML', 'CatBoost v10 (651 feat)'],
                                ['4. SHAP + SAR', 'TreeSHAP → GenUI'],
                              ].map(([step, note]) => (
                                <div key={step} className="rounded-lg border border-white/12 bg-[#161616] p-2.5">
                                  <div className="font-medium text-[#ffffff]">{step}</div>
                                  <div className="mt-1 text-[#a3a3a3]">{note}</div>
                                </div>
                              ))}
                            </div>
                            <pre className="mt-3 overflow-x-auto rounded-lg border border-white/10 bg-[#090909] p-3 font-mono-tech text-[10px] leading-relaxed text-[#e5e5e5]">
                              {p.codeSnippet?.body}
                            </pre>
                          </DepthCard3D>
                        </div>
                      ) : p.id === 'dhun-modem' ? (
                        <div className="space-y-4">
                          <DepthCard3D
                            maxTilt={3.8}
                            glareOpacity={0.08}
                            glareColor="rgba(255,255,255,0.28)"
                            className="plate-curtain plate-shadow rounded-2xl border border-[#0a0a0a]/16 bg-[#0f0f0f] p-6 text-[#ffffff]"
                          >
                            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[10px] text-[#e5e5e5]">
                              <span className="flex items-center gap-2">
                                Dual-Tone 16-MFSK Packet Frame (CRC-16-CCITT · 0x1021)
                                <span className="inline-flex items-center gap-1 rounded border border-white/18 bg-white/8 px-1.5 py-0.5 text-[9px] text-[#ffffff]">
                                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#d92b21]" />
                                  16.8–19.45 kHz
                                </span>
                              </span>
                            </div>

                            {/* Living monochrome + Signal Red harmonic carrier spectrum */}
                            <div
                              aria-hidden="true"
                              className="mb-5 flex h-14 items-end gap-[3px] rounded-xl border border-white/10 bg-[#090909] px-3 py-2"
                            >
                              {EQ_HEIGHTS.map((ht, barIdx) => (
                                <span
                                  key={barIdx}
                                  className="eq-bar flex-1 rounded-t-sm"
                                  style={{
                                    height: `${Math.round(ht * 100)}%`,
                                    animationDelay: `${(barIdx * -0.14).toFixed(2)}s`,
                                    animationDuration: `${(1.1 + (barIdx % 5) * 0.22).toFixed(2)}s`,
                                    background:
                                      barIdx < 16
                                        ? 'linear-gradient(to top, rgba(255,255,255,0.28), #ffffff)'
                                        : 'linear-gradient(to top, rgba(217,43,33,0.32), #d92b21)',
                                  }}
                                />
                              ))}
                            </div>

                            <div className="grid grid-cols-2 gap-2 font-mono-tech text-[10px] sm:grid-cols-4">
                              {[
                                ['SYNC 1', '16.80 kHz · 55 ms'],
                                ['SYNC 2', '19.35 kHz · 55 ms'],
                                ['SOF + HDR', '0x53 · ver/len (4 B)'],
                                ['DATA + CRC', 'Band A+B · 16-bit'],
                              ].map(([a, b], sIdx) => (
                                <div
                                  key={a}
                                  className={`rounded-lg border bg-[#161616] p-3 ${
                                    sIdx === 3 ? 'border-[#d92b21]/70' : 'border-white/12'
                                  }`}
                                >
                                  <div className={`font-medium ${sIdx === 3 ? 'text-[#ff594f]' : 'text-[#ffffff]'}`}>{a}</div>
                                  <div className="mt-1 text-[#a3a3a3]">{b}</div>
                                </div>
                              ))}
                            </div>
                            <div className="mt-5 border-t border-white/12 pt-4 text-xs leading-relaxed text-[#a3a3a3]">
                              <strong className="font-medium text-[#ffffff]">Why we pivoted from Arduino HC-SR04:</strong>{' '}
                              Onboard rangefinder firmware locked bursts to 8 cycles and blocked <span className="font-mono-tech text-[#e5e5e5]">pulseIn()</span> for 16 ms. Moving the entire PHY into Web Audio Goertzel DSP unlocked cross-platform Mac &amp; phone air-gapped transfer with zero extra hardware.
                            </div>
                          </DepthCard3D>
                          <div className="plate-shadow overflow-hidden rounded-xl border border-[#0a0a0a]/14 bg-[#0a0a0a]">
                            <img
                              src="./assets/dhun_spectrogram.png"
                              alt="Dhun 16-MFSK dual-tone spectrogram for PRATYAKSH 2026"
                              loading="lazy"
                              className="w-full object-contain"
                            />
                          </div>
                          <div className="plate-shadow overflow-hidden rounded-xl border border-[#0a0a0a]/14 bg-[#0f0f0f]">
                            <pre className="overflow-x-auto p-5 font-mono-tech text-[11px] leading-relaxed text-[#e5e5e5]">
                              {p.codeSnippet?.body}
                            </pre>
                          </div>
                        </div>
                      ) : (
                        <div className="grid gap-4 sm:grid-cols-12">
                          <DepthCard3D
                            maxTilt={3.8}
                            glareOpacity={0.07}
                            className="plate-curtain plate-shadow rounded-2xl border border-[#0a0a0a]/12 bg-[#ffffff] sm:col-span-12"
                          >
                            <img
                              src={p.images[0]}
                              alt={p.name}
                              loading="lazy"
                              className={`max-h-[420px] w-full ${
                                isChartMain ? 'bg-[#ffffff] object-contain p-3' : 'object-cover'
                              }`}
                            />
                          </DepthCard3D>
                          {p.images.slice(1, 3).map((im, k) => (
                            <DepthCard3D
                              key={k}
                              maxTilt={4.2}
                              glareOpacity={0.07}
                              className="plate-shadow rounded-xl border border-[#0a0a0a]/12 bg-[#ffffff] sm:col-span-6"
                            >
                              <img
                                src={im}
                                alt={`${p.name} plate ${k + 2}`}
                                loading="lazy"
                                className={`parallax-img h-48 w-full ${
                                  p.id === 'pratyaksh-framework' || im.endsWith('.png')
                                    ? 'bg-[#0f0f0f] object-contain p-1.5'
                                    : 'object-cover'
                                }`}
                              />
                            </DepthCard3D>
                          ))}
                          {p.id === 'pratyaksh-framework' && p.codeSnippet && (
                            <div className="plate-shadow flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#0a0a0a]/16 bg-[#0f0f0f] px-5 py-4 text-[#ffffff] sm:col-span-12">
                              <pre className="overflow-x-auto font-mono-tech text-[11px] leading-relaxed text-[#e5e5e5]">
                                {p.codeSnippet.body}
                              </pre>
                              <div className="rounded-lg border border-white/16 bg-[#161616] px-3.5 py-2 text-right font-mono-tech">
                                <div className="flex items-center justify-end gap-1.5 text-[10px] text-[#a3a3a3]">
                                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#d92b21]" />
                                  Asymptotically bounded
                                </div>
                                <div className="mt-0.5 text-sm font-medium text-[#ffffff]">
                                  |R(z)| → 1.0000
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        {/* Contrast Dark Band — Stippled Orbital Sensor + Telemetry Tethers + Scrubbed Manifesto */}
        <section
          id="manifesto"
          className="surface-dark relative overflow-hidden border-t border-white/10 py-24 md:py-32"
        >
          <div className="mx-auto max-w-[1200px] px-5 md:px-12">
            <div className="manifesto-rule mb-10 h-[1px] w-full origin-center bg-gradient-to-r from-transparent via-white/40 to-transparent" />
            <div className="depth-perspective space-y-2 text-center text-3xl font-medium leading-[1.12] tracking-[-0.03em] text-[#ffffff] sm:text-5xl">
              <div className="statement-line">Every equation linked to real simulation.</div>
              <div className="statement-line text-[#d92b21]">Every benchmark audited against raw logs.</div>
              <div className="statement-line">Every hardware failure documented openly.</div>
            </div>
            <div className="mt-10">
              <OrbitalEvidenceStage />
            </div>
            <div className="manifesto-rule mt-12 h-[1px] w-full origin-center bg-gradient-to-r from-transparent via-[#d92b21]/75 to-transparent" />
          </div>
        </section>

        {/* Interactive Live Labs (Matte black instruments on neutral stone surface) */}
        <section id="labs" className="surface-stone border-t border-[#0a0a0a]/10 py-24 md:py-32">
          <div className="mx-auto max-w-[1400px] px-5 md:px-12">
            <div className="section-reveal mb-12 max-w-2xl">
              <div className="flex items-center gap-2 font-mono-tech text-[12px] text-[#595959]">
                <FlaskConical className="h-3.5 w-3.5 text-[#d92b21]" /> Interactive workbench
              </div>
              <h2 className="mt-2.5 text-3xl font-medium tracking-tight text-[#0a0a0a] md:text-5xl">
                Test Pratyaksh, Dhun, and .lipi live
              </h2>
            </div>
            <div className="space-y-7">
              <div className="lab-panel plate-shadow rounded-2xl"><PratyakshOdeLab /></div>
              <div className="lab-panel plate-shadow rounded-2xl"><DhunModemLab /></div>
              <div className="lab-panel plate-shadow rounded-2xl"><LipiDslLab /></div>
            </div>
          </div>
        </section>

        {/* SECONDARY FOCUS — Dhara (overview only, NO repo link) & Samvaad */}
        <section id="secondary" className="surface-white relative z-10 border-t border-[#0a0a0a]/10 py-24 md:py-28">
          <div className="mx-auto max-w-[1400px] px-5 md:px-12">
            <div className="section-reveal mb-12 max-w-2xl">
              <p className="font-mono-tech text-[12px] text-[#595959]">
                Also featured · secondary highlights
              </p>
              <h2 className="mt-2.5 text-3xl font-medium tracking-tight text-[#0a0a0a] md:text-5xl">
                Dhara and Samvaad
              </h2>
              <p className="mt-3 text-[15px] text-[#404040]">
                Concise overviews of two private-repository platforms supporting the wider ecosystem.
              </p>
            </div>

            <div className="depth-perspective grid gap-8 lg:grid-cols-2">
              {SECONDARY_PROJECTS.map((p) => (
                <div key={p.id} className="secondary-float flex">
                  <DepthCard3D
                    as="article"
                    maxTilt={3.5}
                    glareOpacity={0.07}
                    className="plate-shadow flex w-full flex-col rounded-2xl border border-[#0a0a0a]/12 bg-[#f2f2f2]"
                  >
                    <div className="aspect-[16/9] w-full overflow-hidden border-b border-[#0a0a0a]/10 bg-[#0a0a0a]">
                      <img
                        src={p.images[0]}
                        alt={p.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 hover:scale-[1.03]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6 md:p-7">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <TierBadge tier={p.tier} light />
                        <span className="font-mono-tech text-[10px] text-[#595959]">{p.date}</span>
                      </div>
                      <h3 className="mt-3 text-2xl font-medium tracking-tight text-[#0a0a0a]">
                        {p.name}
                      </h3>
                      <p className="mt-1 text-base font-normal text-[#595959]">
                        {p.tagline}
                      </p>
                      <p className="mt-3 text-[14px] leading-relaxed text-[#262626]">
                        {p.summary}
                      </p>
                      <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-[#0a0a0a]/12 pt-4 font-mono-tech text-[11px]">
                        {p.metrics.map((m) => (
                          <div key={m.label}>
                            <dt className="text-[9.5px] text-[#595959]">{m.label}</dt>
                            <dd className="mt-0.5 font-medium text-[#0a0a0a]">{m.value}</dd>
                          </div>
                        ))}
                      </dl>
                      {p.caveat && (
                        <p className="mt-4 border-l-2 border-[#d92b21] pl-3 text-[11px] leading-relaxed text-[#404040]">
                          {p.caveat}
                        </p>
                      )}
                    </div>
                  </DepthCard3D>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Orbital / Acoustic Dot-Matrix Carrier Signal Swath Band */}
        <ParticleMatrixBand />

        {/* Video Reel Theater (Dark band) */}
        <VideoTheater videoRef={videoRef} />

        {/* Clear Visual Divider: Everything below is in OTHER PROJECTS */}
        <div className="surface-white border-t border-[#0a0a0a]/12 py-10">
          <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4 px-5 md:px-12">
            <div className="flex items-center gap-2.5 font-mono-tech text-[11px] font-medium text-[#0a0a0a]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#d92b21]" />
              Extended archive · outside the main focus
            </div>
            <div className="font-mono-tech text-[11px] text-[#595959]">
              {OTHER_PROJECTS.length} additional builds stored under projects/other/
            </div>
          </div>
        </div>

        {/* OTHER PROJECTS */}
        <ArchiveSection onJumpVideo={jumpToVideo} />

        {/* Pinned Horizontal Cinema Gallery (Dark band) */}
        <CinemaShowcase onJumpVideo={jumpToVideo} />

        {/* Engineering Timeline */}
        <section id="timeline" className="surface-white border-t border-[#0a0a0a]/10 py-24 md:py-28">
          <div className="mx-auto max-w-[1400px] px-5 md:px-12">
            <div className="section-reveal mb-12 max-w-2xl">
              <p className="font-mono-tech text-[12px] text-[#595959]">
                Chronology · Sep 2025 → Dec 2026
              </p>
              <h2 className="mt-2.5 text-3xl font-medium tracking-tight text-[#0a0a0a] md:text-5xl">
                Fifteen months of compounding builds
              </h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {TIMELINE.map((t, i) => (
                <div
                  key={i}
                  className="timeline-card rounded-xl border border-[#0a0a0a]/12 border-t-2 border-t-[#0a0a0a]/25 bg-[#f2f2f2] p-5 transition duration-200 hover:-translate-y-0.5 hover:border-t-[#d92b21]"
                >
                  <div className="flex items-center justify-between font-mono-tech text-[11px] tabular-nums">
                    <span className="font-medium text-[#d92b21]">{t.date}</span>
                    <span className="text-[#595959]">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <h3 className="mt-3 text-base font-medium text-[#0a0a0a]">{t.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#404040]">{t.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 12-Page Focused PDF Dossier */}
        <PdfSection />

        {/* Footer (Dark closing band with stippled Fibonacci globe & great-circle arcs) */}
        <footer className="surface-dark relative overflow-hidden border-t border-white/10 py-20">
          <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-10 px-5 md:flex-row md:items-center md:px-12">
            <div className="flex-1">
              <p className="font-mono-tech text-[12px] text-[#a3a3a3]">
                Pratyaksh Raj · Maker Portfolio 2026
              </p>
              <div className="mt-3 max-w-2xl text-3xl font-medium tracking-tight text-[#ffffff] sm:text-4xl">
                Build from first principles. Verify with real physics.
              </div>
              <p className="mt-4 max-w-xl font-mono-tech text-[11px] leading-relaxed text-[#a3a3a3]">
                Main: PRADYUT, The Pratyaksh Framework, CHAKRA &amp; Dhun · Secondary: Dhara (overview + .lipi examples, private repo) &amp; Samvaad · Plus {OTHER_PROJECTS.length} other archived builds.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="https://github.com/Pratyaksh3142/Projects-Pratyaksh-"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#d92b21] px-5 py-2.5 font-mono-tech text-xs font-medium text-[#ffffff] transition hover:bg-[#b8231a]"
                >
                  <GitBranch className="h-3.5 w-3.5" /> Portfolio repo
                </a>
                <a
                  href="https://doi.org/10.5281/zenodo.23012055"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/22 bg-white/[0.05] px-5 py-2.5 font-mono-tech text-xs text-[#ffffff] transition hover:border-white/50 hover:bg-white/[0.1]"
                >
                  Zenodo DOI <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="./media/Pratyaksh_Raj_Maker_Portfolio.pdf"
                  download
                  className="inline-flex items-center gap-2 rounded-full border border-white/22 bg-white/[0.05] px-5 py-2.5 font-mono-tech text-xs text-[#ffffff] transition hover:border-white/50 hover:bg-white/[0.1]"
                >
                  <Download className="h-3.5 w-3.5" /> PDF
                </a>
              </div>
            </div>
            <div className="shrink-0 self-center md:self-auto">
              <StippledGlobeCanvas />
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
