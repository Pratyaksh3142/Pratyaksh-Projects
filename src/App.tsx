import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Download,
  FlaskConical,
  GitBranch,
  Play,
  ShieldCheck,
  Waves,
} from 'lucide-react';
import { OrbitalScrollCinema } from './components/OrbitalScrollCinema';
import { ArtifactStage3D } from './components/ArtifactStage3D';
import { DepthCard3D } from './components/DepthCard3D';
import { TypographicManifestoBeat } from './components/TypographicManifestoBeat';
import { OrbitalEvidenceStage } from './components/OrbitalEvidenceStage';
import { ParticleMatrixBand } from './components/ParticleMatrixBand';
import { GlyphDomeCanvas } from './components/GlyphDomeCanvas';
import { VideoTheater } from './components/VideoTheater';
import { CinemaShowcase } from './components/CinemaShowcase';
import { ArchiveSection } from './components/ArchiveSection';
import { PortfolioFaqAccordion } from './components/PortfolioFaqAccordion';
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
    scrollTo('#reel', -72);
    window.setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.currentTime = time;
        videoRef.current.play().catch(() => {});
      }
    }, 520);
  };

  return (
    <div className="relative min-h-screen bg-[#000000] text-[#f5f4f0]">
      <div className="relative z-10">
        <ScrollProgressHUD onNavigate={(id) => scrollTo(id, -72)} />

        {/* Centered Floating Pill Navigation (dharaa.space architecture) */}
        <header className="pointer-events-none fixed inset-x-0 top-4 z-40 flex justify-center px-4">
          <nav
            aria-label="Primary navigation"
            className="nav-pill pointer-events-auto flex w-full max-w-[820px] items-center justify-between gap-3 rounded-full py-1.5 pl-2.5 pr-1.5 backdrop-blur-xl sm:gap-5"
          >
            <button
              onClick={() => scrollTo('#top', 0)}
              className="flex shrink-0 items-center gap-2 rounded-full pr-1 text-left transition hover:opacity-90"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#f5f4f0] font-mono-tech text-[10.5px] font-semibold text-[#060607]">
                PR
              </span>
              <span className="hidden font-mono-tech text-[11px] font-medium tracking-[0.02em] text-[#f5f4f0] sm:inline">
                Pratyaksh
              </span>
            </button>

            <div className="hidden items-center gap-5 font-mono-tech text-[11.5px] text-white/60 md:flex">
              {[
                ['#main-works', 'Main'],
                ['#labs', 'Labs'],
                ['#other-projects', `Archive`],
                ['#reel', 'Reel'],
                ['#dossier', 'Dossier'],
              ].map(([href, label]) => (
                <button
                  key={href}
                  onClick={() => scrollTo(href, -72)}
                  className="transition hover:text-[#f5f4f0]"
                >
                  {label}
                </button>
              ))}
            </div>

            <a
              href="https://github.com/Pratyaksh3142/Pratyaksh-Projects"
              target="_blank"
              rel="noreferrer"
              className="pill-primary inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono-tech text-[11px] font-medium"
            >
              <GitBranch className="h-3.5 w-3.5" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3 w-3 opacity-70" />
            </a>
          </nav>
        </header>

        {/* BEAT 0–3: Scroll-Scrubbed Orbital Opening Cinema (minimalist dharaa.space Hero) */}
        <OrbitalScrollCinema
          onExploreMain={() => scrollTo('#main-works', -72)}
          onOpenLabs={() => scrollTo('#labs', -72)}
        />

        {/* Proof Ticker */}
        <div className="overflow-hidden border-y border-white/[0.08] bg-[#06070b] py-3.5">
          <div className="animate-marquee flex w-max gap-12 whitespace-nowrap font-mono-tech text-[11px] text-white/65">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
              <span key={i} className="flex items-center gap-4">
                <span className="h-1.5 w-1.5 rounded-full bg-[#91c4ff] shadow-[0_0_8px_rgba(145,196,255,0.75)]" />
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* STAGE 3D — Interactive PRADYUT V3 CAD & Floorplan Stage directly beneath the opening cinema */}
        <section
          id="stage-3d"
          className="void-deep relative overflow-hidden py-24 md:py-32"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-12 mx-auto h-[420px] max-w-[1000px] rounded-full opacity-40"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(56,132,255,0.18) 0%, rgba(12,24,56,0.08) 48%, transparent 72%)',
            }}
          />
          <div className="relative z-10 mx-auto grid max-w-[1400px] items-center gap-12 px-5 md:px-12 lg:grid-cols-12">
            <div className="section-reveal lg:col-span-5">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#91c4ff]">
                Live CAD inspection · WebGL GLB &amp; OBJ
              </p>
              <h2 className="mt-4 text-4xl font-normal leading-[1.05] tracking-[-0.04em] text-[#f5f4f0] sm:text-5xl">
                Inspect real geometry,
                <span className="font-serif-accent text-ice block text-[1.12em]">
                  layer by layer.
                </span>
              </h2>
              <p className="mt-5 max-w-md text-[15px] font-light leading-relaxed text-[#a1a1a1]">
                Orbit the physical <strong className="font-medium text-[#f5f4f0]">PRADYUT 3×3 V3</strong> optical enclosure, toggle exploded view to reveal the internal slide mask and 9 PMMA fibers, or switch to the Yosys-proportional <strong className="font-medium text-[#f5f4f0]">PRADYUT-SoC</strong> conceptual die and Project Buddha meshes.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  onClick={() => scrollTo('#main-works', -72)}
                  className="pill-primary inline-flex items-center gap-2 rounded-full py-2 pl-5 pr-2 font-mono-tech text-[11.5px] font-medium"
                >
                  <span>Read main builds</span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#09090c] text-[#f5f4f0]">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </button>
                <button
                  onClick={() => scrollTo('#dossier', -72)}
                  className="pill-ghost inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-mono-tech text-[11.5px]"
                >
                  <BookOpen className="h-3.5 w-3.5 text-[#91c4ff]" /> PDF dossier
                </button>
              </div>

              <dl className="depth-perspective mt-10 grid grid-cols-3 gap-3 border-t border-white/[0.08] pt-6">
                <DepthCard3D
                  maxTilt={4.5}
                  glareOpacity={0.09}
                  glareColor="rgba(145,196,255,0.3)"
                  className="rounded-xl border border-white/[0.09] bg-[#090a0e] p-3.5"
                >
                  <dd className="font-mono-tech text-xl font-medium tabular-nums text-[#f5f4f0] sm:text-2xl">
                    <CountValue target={9.77} decimals={2} suffix="M" />
                  </dd>
                  <dt className="mt-1 font-mono-tech text-[10px] text-[#91c4ff]">0-error LED bits</dt>
                </DepthCard3D>
                <DepthCard3D
                  maxTilt={4.5}
                  glareOpacity={0.09}
                  glareColor="rgba(145,196,255,0.3)"
                  className="rounded-xl border border-white/[0.09] bg-[#090a0e] p-3.5"
                >
                  <dd className="font-mono-tech text-xl font-medium tabular-nums text-[#f5f4f0] sm:text-2xl">
                    <CountValue target={121} decimals={0} suffix="/121" />
                  </dd>
                  <dt className="mt-1 font-mono-tech text-[10px] text-[#91c4ff]">PRADYUT RTL pass</dt>
                </DepthCard3D>
                <DepthCard3D
                  maxTilt={4.5}
                  glareOpacity={0.09}
                  glareColor="rgba(145,196,255,0.3)"
                  className="rounded-xl border border-white/[0.09] bg-[#090a0e] p-3.5"
                >
                  <dd className="font-mono-tech text-xl font-medium tabular-nums text-[#f5f4f0] sm:text-2xl">
                    <CountValue target={0.9982} decimals={4} />
                  </dd>
                  <dt className="mt-1 font-mono-tech text-[10px] text-[#e8b996]">CHAKRA AUROC</dt>
                </DepthCard3D>
              </dl>
            </div>

            <div className="lg:col-span-7">
              <ArtifactStage3D />
            </div>
          </div>
        </section>

        {/* MAIN WORKS — 5 obsidian flagship bands */}
        <div id="main-works">
          {MAIN_PROJECTS.map((p, idx) => {
            const alt = idx % 2 === 1;
            const isChartMain = p.id === 'pratyaksh-framework' || p.id === 'chakra';

            return (
              <section
                key={p.id}
                className={`flagship-band relative overflow-hidden border-t border-white/[0.07] ${
                  alt ? 'void-deep' : 'void-bg'
                } py-24 md:py-32`}
              >
                {/* Monumental parallax serif watermark */}
                <div
                  aria-hidden="true"
                  className={`depth-watermark font-serif-accent pointer-events-none absolute select-none leading-none ${
                    idx % 2 === 0 ? 'left-4 top-8 md:left-10' : 'right-4 top-8 md:right-10'
                  } text-[140px] text-white/[0.032] md:text-[240px]`}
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
                        <span className="font-mono-tech text-[11px] font-medium tabular-nums text-[#91c4ff]">
                          Main {String(idx + 1).padStart(2, '0')} / {String(MAIN_PROJECTS.length).padStart(2, '0')}
                        </span>
                        <TierBadge tier={p.tier} />
                        <span className="font-mono-tech text-[10px] text-white/45">
                          {p.date}
                        </span>
                      </div>

                      <h2 className="reveal-item mt-4 text-3xl font-normal leading-[1.06] tracking-[-0.035em] text-[#f5f4f0] md:text-[44px]">
                        {p.name}
                      </h2>
                      <p className="reveal-item mt-2 text-lg font-light text-[#91c4ff]/90">
                        {p.tagline}
                      </p>
                      <p className="reveal-item mt-5 text-[15px] font-light leading-[1.7] text-[#a1a1a1]">
                        {p.summary}
                      </p>

                      <dl className="reveal-item mt-7 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-white/[0.09] py-5">
                        {p.metrics.slice(0, 6).map((m) => (
                          <div key={m.label}>
                            <dt className="font-mono-tech text-[10px] text-white/45">
                              {m.label}
                            </dt>
                            <dd className="mt-1 font-mono-tech text-xs font-medium tabular-nums text-[#f5f4f0]">
                              {m.value}
                            </dd>
                          </div>
                        ))}
                      </dl>

                      {p.caveat && (
                        <p className="reveal-item mt-5 border-l-2 border-[#e8b996]/75 pl-3.5 text-xs leading-relaxed text-[#e8d8ca]/85">
                          <strong className="font-medium text-[#e8b996]">
                            Verification note:
                          </strong>{' '}
                          {p.caveat}
                        </p>
                      )}

                      <div className="reveal-item mt-7 flex flex-wrap gap-3">
                        {p.videoTimestamp !== undefined && (
                          <button
                            onClick={() => jumpToVideo(p.videoTimestamp!)}
                            className="pill-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-mono-tech text-[11px] font-medium"
                          >
                            <Play className="h-3 w-3 fill-current" /> Watch chapter
                          </button>
                        )}
                        {p.id === 'dhun-modem' && (
                          <button
                            onClick={() => scrollTo('#labs', -72)}
                            className="pill-ghost inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 font-mono-tech text-[11px] font-medium"
                          >
                            <Waves className="h-3.5 w-3.5 text-[#91c4ff]" /> Play live modem
                          </button>
                        )}
                        {p.repoUrl && (
                          <a
                            href={p.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="pill-ghost inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 font-mono-tech text-[11px] font-medium"
                          >
                            Source repo <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Right 3D Visual Column */}
                    <div className="depth-perspective relative lg:col-span-7">
                      {/* Floating parallax proof chip */}
                      <div className="depth-chip pointer-events-none absolute -top-9 right-4 z-30 hidden rounded-xl border border-white/[0.14] bg-[#090a0e]/95 px-3.5 py-2 shadow-[0_18px_40px_-14px_rgba(0,0,0,0.85)] sm:block">
                        <div className="font-mono-tech text-sm font-medium tabular-nums text-[#eef6ff]">
                          {p.headlineMetric}
                        </div>
                        <div className="font-mono-tech text-[9px] text-[#e8b996]">
                          {p.headlineLabel}
                        </div>
                      </div>

                      {p.id === 'chakra' ? (
                        <div className="space-y-4">
                          <DepthCard3D
                            maxTilt={3.6}
                            glareOpacity={0.07}
                            glareColor="rgba(145,196,255,0.26)"
                            className="plate-curtain rounded-2xl border border-white/[0.12] bg-[#090a0e] p-3"
                          >
                            <div className="rounded-xl bg-[#f5f4f0] p-3">
                              <img
                                src="./assets/chakra_roc.png"
                                alt="CHAKRA earlier v3 Red-Team ROC curve"
                                className="mx-auto max-h-[280px] w-full object-contain"
                              />
                            </div>
                            <p className="mt-2.5 text-center font-mono-tech text-[10px] text-white/55">
                              Earlier v3 Red-Team ROC (Diffusion AUC 0.998 / DAE 1.000 vs old 0.961) · Table shows final v10 real-dataset audit
                            </p>
                          </DepthCard3D>
                          <DepthCard3D
                            maxTilt={3.2}
                            glareOpacity={0.08}
                            glareColor="rgba(145,196,255,0.28)"
                            className="rounded-2xl border border-white/[0.1] bg-[#06070b] p-5 text-[#f5f4f0]"
                          >
                            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[10px] text-[#f5f4f0]">
                              <span className="flex items-center gap-1.5">
                                <ShieldCheck className="h-3.5 w-3.5 text-[#91c4ff]" /> 7-Agent Zero-Knowledge .lipi Swarm
                              </span>
                              <span className="flex items-center gap-1.5 text-[#a1a1a1]">
                                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#e8b996]" />
                                ~80% fewer tokens vs JSON
                              </span>
                            </div>

                            {/* Living animated pipeline track */}
                            <div className="relative mb-3 h-[2px] w-full overflow-hidden rounded-full bg-white/[0.1]">
                              <div className="signal-dot h-full w-24 rounded-full bg-gradient-to-r from-transparent via-[#91c4ff] to-[#e8b996]" />
                            </div>

                            <div className="grid grid-cols-2 gap-2 font-mono-tech text-[10px] sm:grid-cols-4">
                              {[
                                ['1. Security', 'Vault PII → [ENT_XX]'],
                                ['2. DB + OSINT', 'Parallel lookup'],
                                ['3. Fraud ML', 'CatBoost v10 (651 feat)'],
                                ['4. SHAP + SAR', 'TreeSHAP → GenUI'],
                              ].map(([step, note]) => (
                                <div key={step} className="rounded-lg border border-white/[0.08] bg-[#0c0e14] p-2.5">
                                  <div className="font-medium text-[#eef6ff]">{step}</div>
                                  <div className="mt-1 text-white/50">{note}</div>
                                </div>
                              ))}
                            </div>
                            <pre className="mt-3 overflow-x-auto rounded-lg border border-white/[0.08] bg-[#030407] p-3 font-mono-tech text-[10px] leading-relaxed text-[#cfe4ff]">
                              {p.codeSnippet?.body}
                            </pre>
                          </DepthCard3D>
                        </div>
                      ) : p.id === 'dhun-modem' ? (
                        <div className="space-y-4">
                          <DepthCard3D
                            maxTilt={3.6}
                            glareOpacity={0.08}
                            glareColor="rgba(145,196,255,0.28)"
                            className="plate-curtain rounded-2xl border border-white/[0.1] bg-[#06070b] p-6 text-[#f5f4f0]"
                          >
                            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[10px] text-[#e5e5e5]">
                              <span className="flex flex-wrap items-center gap-2">
                                Dual-Tone 16-MFSK Packet Frame (CRC-16-CCITT · 0x1021)
                                <span className="inline-flex items-center gap-1 rounded-full border border-[#91c4ff]/30 bg-[#91c4ff]/10 px-2 py-0.5 text-[9px] text-[#cfe4ff]">
                                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#91c4ff]" />
                                  16.8–19.45 kHz
                                </span>
                              </span>
                            </div>

                            {/* Ice-blue / warm-amber harmonic carrier spectrum */}
                            <div
                              aria-hidden="true"
                              className="mb-5 flex h-14 items-end gap-[3px] rounded-xl border border-white/[0.08] bg-[#030407] px-3 py-2"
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
                                        ? 'linear-gradient(to top, rgba(56,132,255,0.32), #91c4ff)'
                                        : 'linear-gradient(to top, rgba(232,185,150,0.3), #e8b996)',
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
                                  className={`rounded-lg border bg-[#0c0e14] p-3 ${
                                    sIdx === 3 ? 'border-[#e8b996]/55' : 'border-white/[0.08]'
                                  }`}
                                >
                                  <div className={`font-medium ${sIdx === 3 ? 'text-[#e8b996]' : 'text-[#eef6ff]'}`}>{a}</div>
                                  <div className="mt-1 text-white/50">{b}</div>
                                </div>
                              ))}
                            </div>
                            <div className="mt-5 border-t border-white/[0.08] pt-4 text-xs leading-relaxed text-[#a1a1a1]">
                              <strong className="font-medium text-[#f5f4f0]">Why we pivoted from Arduino HC-SR04:</strong>{' '}
                              Onboard rangefinder firmware locked bursts to 8 cycles and blocked <span className="font-mono-tech text-[#cfe4ff]">pulseIn()</span> for 16 ms. Moving the entire PHY into Web Audio Goertzel DSP unlocked cross-platform Mac &amp; phone air-gapped transfer with zero extra hardware.
                            </div>
                          </DepthCard3D>
                          <div className="overflow-hidden rounded-xl border border-white/[0.1] bg-[#06070b]">
                            <img
                              src="./assets/dhun_spectrogram.png"
                              alt="Dhun 16-MFSK dual-tone spectrogram for PRATYAKSH 2026"
                              loading="lazy"
                              className="w-full object-contain"
                            />
                          </div>
                          <div className="overflow-hidden rounded-xl border border-white/[0.1] bg-[#06070b]">
                            <pre className="overflow-x-auto p-5 font-mono-tech text-[11px] leading-relaxed text-[#cfe4ff]">
                              {p.codeSnippet?.body}
                            </pre>
                          </div>
                        </div>
                      ) : (
                        <div className="grid gap-4 sm:grid-cols-12">
                          <DepthCard3D
                            maxTilt={3.6}
                            glareOpacity={0.08}
                            glareColor="rgba(145,196,255,0.28)"
                            className={`plate-curtain rounded-2xl border border-white/[0.1] sm:col-span-12 ${
                              isChartMain ? 'bg-[#090a0e] p-3' : 'bg-[#06070b]'
                            }`}
                          >
                            {isChartMain ? (
                              <div className="rounded-xl bg-[#f5f4f0] p-3">
                                <img
                                  src={p.images[0]}
                                  alt={p.name}
                                  loading="lazy"
                                  className="max-h-[400px] w-full object-contain"
                                />
                              </div>
                            ) : (
                              <img
                                src={p.images[0]}
                                alt={p.name}
                                loading="lazy"
                                className="max-h-[420px] w-full object-cover"
                              />
                            )}
                          </DepthCard3D>
                          {p.images.slice(1, 3).map((im, k) => (
                            <DepthCard3D
                              key={k}
                              maxTilt={4.0}
                              glareOpacity={0.08}
                              glareColor="rgba(145,196,255,0.28)"
                              className="rounded-xl border border-white/[0.1] bg-[#06070b] sm:col-span-6"
                            >
                              <img
                                src={im}
                                alt={`${p.name} plate ${k + 2}`}
                                loading="lazy"
                                className={`parallax-img h-48 w-full ${
                                  p.id === 'pratyaksh-framework' || im.endsWith('.png')
                                    ? 'bg-[#06070b] object-contain p-1.5'
                                    : 'object-cover'
                                }`}
                              />
                            </DepthCard3D>
                          ))}
                          {p.id === 'pratyaksh-framework' && p.codeSnippet && (
                            <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/[0.1] bg-[#06070b] px-5 py-4 text-[#f5f4f0] sm:col-span-12">
                              <pre className="overflow-x-auto font-mono-tech text-[11px] leading-relaxed text-[#cfe4ff]">
                                {p.codeSnippet.body}
                              </pre>
                              <div className="rounded-lg border border-[#91c4ff]/28 bg-[#0c0e14] px-3.5 py-2 text-right font-mono-tech">
                                <div className="flex items-center justify-end gap-1.5 text-[10px] text-[#a1a1a1]">
                                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#91c4ff]" />
                                  Asymptotically bounded
                                </div>
                                <div className="mt-0.5 text-sm font-medium text-[#eef6ff]">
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

        {/* Typographic Strike-through Manifesto Beat (dharaa.space signature) */}
        <TypographicManifestoBeat />

        {/* Orbital Stippled Evidence Stage + Telemetry Tethers */}
        <OrbitalEvidenceStage />

        {/* Interactive Live Labs */}
        <section id="labs" className="void-bg border-t border-white/[0.08] py-24 md:py-32">
          <div className="mx-auto max-w-[1400px] px-5 md:px-12">
            <div className="section-reveal mb-12 max-w-2xl">
              <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#91c4ff]">
                <FlaskConical className="h-3.5 w-3.5 text-[#91c4ff]" /> Interactive workbench
              </div>
              <h2 className="mt-3 text-4xl font-normal tracking-[-0.035em] text-[#f5f4f0] md:text-5xl">
                Test Pratyaksh, Dhun, and <span className="font-serif-accent text-ice-soft">.lipi live</span>
              </h2>
            </div>
            <div className="space-y-7">
              <div className="lab-panel rounded-2xl"><PratyakshOdeLab /></div>
              <div className="lab-panel rounded-2xl"><DhunModemLab /></div>
              <div className="lab-panel rounded-2xl"><LipiDslLab /></div>
            </div>
          </div>
        </section>

        {/* SECONDARY FOCUS — Dhara (overview only, NO repo link) & Samvaad */}
        <section id="secondary" className="void-deep relative z-10 border-t border-white/[0.08] py-24 md:py-28">
          <div className="mx-auto max-w-[1400px] px-5 md:px-12">
            <div className="section-reveal mb-12 max-w-2xl">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#91c4ff]">
                Also featured · private-repository platforms
              </p>
              <h2 className="mt-3 text-4xl font-normal tracking-[-0.035em] text-[#f5f4f0] md:text-5xl">
                Dhara and <span className="font-serif-accent text-ice-soft">Samvaad</span>
              </h2>
              <p className="mt-3 text-[15px] font-light text-[#a1a1a1]">
                Concise architectural overviews of two private platforms supporting the wider ecosystem. Zero source code or repository links are published.
              </p>
            </div>

            <div className="depth-perspective grid gap-8 lg:grid-cols-2">
              {SECONDARY_PROJECTS.map((p) => (
                <div key={p.id} className="secondary-float flex">
                  <DepthCard3D
                    as="article"
                    maxTilt={3.5}
                    glareOpacity={0.08}
                    glareColor="rgba(145,196,255,0.28)"
                    className="flex w-full flex-col rounded-2xl border border-white/[0.1] bg-[#090a0e] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                  >
                    <div className="aspect-[16/9] w-full overflow-hidden border-b border-white/[0.08] bg-[#040507]">
                      <img
                        src={p.images[0]}
                        alt={p.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 hover:scale-[1.03]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6 md:p-7">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <TierBadge tier={p.tier} />
                        <span className="font-mono-tech text-[10px] text-white/45">{p.date}</span>
                      </div>
                      <h3 className="mt-3 text-2xl font-normal tracking-tight text-[#f5f4f0]">
                        {p.name}
                      </h3>
                      <p className="mt-1 text-base font-light text-[#91c4ff]/90">
                        {p.tagline}
                      </p>
                      <p className="mt-3 text-[14px] font-light leading-relaxed text-[#a1a1a1]">
                        {p.summary}
                      </p>
                      <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-white/[0.08] pt-4 font-mono-tech text-[11px]">
                        {p.metrics.map((m) => (
                          <div key={m.label}>
                            <dt className="text-[9.5px] text-white/45">{m.label}</dt>
                            <dd className="mt-0.5 font-medium text-[#f5f4f0]">{m.value}</dd>
                          </div>
                        ))}
                      </dl>
                      {p.caveat && (
                        <p className="mt-4 border-l-2 border-[#e8b996]/70 pl-3 text-[11px] leading-relaxed text-[#e8d8ca]/85">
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

        {/* Video Reel Theater */}
        <VideoTheater videoRef={videoRef} />

        {/* Clear Visual Divider: Everything below is in OTHER PROJECTS */}
        <div className="void-bg border-t border-white/[0.08] py-9">
          <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4 px-5 md:px-12">
            <div className="flex items-center gap-2.5 font-mono-tech text-[11px] font-medium text-[#f5f4f0]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#e8b996]" />
              Extended archive · outside the main focus
            </div>
            <div className="font-mono-tech text-[11px] text-white/45">
              {OTHER_PROJECTS.length} additional builds stored under projects/other/
            </div>
          </div>
        </div>

        {/* OTHER PROJECTS */}
        <ArchiveSection onJumpVideo={jumpToVideo} />

        {/* Pinned Horizontal Cinema Gallery */}
        <CinemaShowcase onJumpVideo={jumpToVideo} />

        {/* Engineering Timeline */}
        <section id="timeline" className="void-deep border-t border-white/[0.08] py-24 md:py-28">
          <div className="mx-auto max-w-[1400px] px-5 md:px-12">
            <div className="section-reveal mb-12 max-w-2xl">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#91c4ff]">
                Chronology · Sep 2025 → Dec 2026
              </p>
              <h2 className="mt-3 text-4xl font-normal tracking-[-0.035em] text-[#f5f4f0] md:text-5xl">
                Fifteen months of <span className="font-serif-accent text-ice-soft">compounding builds</span>
              </h2>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {TIMELINE.map((t, i) => (
                <div
                  key={i}
                  className="timeline-card rounded-xl border border-white/[0.08] border-t-2 border-t-white/20 bg-[#090a0e] p-5 transition duration-200 hover:-translate-y-0.5 hover:border-t-[#91c4ff]"
                >
                  <div className="flex items-center justify-between font-mono-tech text-[11px] tabular-nums">
                    <span className="font-medium text-[#e8b996]">{t.date}</span>
                    <span className="text-white/35">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <h3 className="mt-3 text-base font-medium text-[#f5f4f0]">{t.title}</h3>
                  <p className="mt-2 text-[13px] font-light leading-relaxed text-[#a1a1a1]">{t.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Verification Notes Accordion (dharaa.space sticky-left FAQ layout) */}
        <PortfolioFaqAccordion />

        {/* 12-Page Focused PDF Dossier */}
        <PdfSection />

        {/* Crosshair Carrier Swath Banner */}
        <ParticleMatrixBand />

        {/* Dictionary-Entry Footer over GlyphDomeCanvas + bottom cobalt ambient glow */}
        <footer className="relative overflow-hidden border-t border-white/[0.08] bg-[#000000] pt-20 pb-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[340px]"
            style={{
              background:
                'radial-gradient(62% 88% at 50% 108%, rgba(56,132,255,0.22) 0%, rgba(16,40,92,0.08) 46%, transparent 78%)',
            }}
          />
          <GlyphDomeCanvas />

          <div className="relative z-10 mx-auto max-w-[1320px] px-5 md:px-12">
            <div className="grid gap-12 border-b border-white/[0.08] pb-14 lg:grid-cols-12">
              {/* Sanskrit Dictionary Definition */}
              <div className="lg:col-span-5">
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="text-3xl font-normal tracking-[-0.03em] text-[#f5f4f0]">
                    pratyaksh
                  </span>
                  <span className="font-mono-tech text-xs text-white/45">/pruh-TYUKSH/</span>
                  <span className="font-serif-accent text-base text-[#e8b996]">adj.</span>
                </div>
                <p className="mt-3 max-w-sm text-[14px] font-light leading-relaxed text-[#a1a1a1]">
                  From Sanskrit <span className="text-[#f5f4f0]">प्रत्यक्ष</span> —{' '}
                  <em>“perceptible, direct evidence, before the eyes.”</em> Build from first principles; verify against real silicon, measured waveforms, and machine-checked proofs.
                </p>
                <div className="mt-6 flex flex-wrap gap-2.5">
                  <a
                    href="https://github.com/Pratyaksh3142/Pratyaksh-Projects"
                    target="_blank"
                    rel="noreferrer"
                    className="pill-primary inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono-tech text-[11px] font-medium"
                  >
                    <GitBranch className="h-3.5 w-3.5" /> Pratyaksh-Projects
                  </a>
                  <a
                    href="https://doi.org/10.5281/zenodo.23012055"
                    target="_blank"
                    rel="noreferrer"
                    className="pill-ghost inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono-tech text-[11px]"
                  >
                    Zenodo DOI <ArrowUpRight className="h-3 w-3" />
                  </a>
                  <a
                    href="./media/Pratyaksh_Raj_Maker_Portfolio.pdf"
                    download
                    className="pill-ghost inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono-tech text-[11px]"
                  >
                    <Download className="h-3 w-3" /> PDF
                  </a>
                </div>
              </div>

              {/* 4 Mono Navigation Columns */}
              <div className="grid grid-cols-2 gap-8 font-mono-tech text-[11px] sm:grid-cols-4 lg:col-span-7">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.18em] text-[#91c4ff]">Main</div>
                  <ul className="mt-3 space-y-2.5 text-white/55">
                    <li><button onClick={() => scrollTo('#main-works', -72)} className="hover:text-[#f5f4f0]">PRADYUT 3×3</button></li>
                    <li><button onClick={() => scrollTo('#stage-3d', -72)} className="hover:text-[#f5f4f0]">PRADYUT-SoC</button></li>
                    <li><button onClick={() => scrollTo('#main-works', -72)} className="hover:text-[#f5f4f0]">Pratyaksh ODE</button></li>
                    <li><button onClick={() => scrollTo('#main-works', -72)} className="hover:text-[#f5f4f0]">CHAKRA &amp; Dhun</button></li>
                  </ul>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.18em] text-[#91c4ff]">Workbench</div>
                  <ul className="mt-3 space-y-2.5 text-white/55">
                    <li><button onClick={() => scrollTo('#labs', -72)} className="hover:text-[#f5f4f0]">ODE Arena</button></li>
                    <li><button onClick={() => scrollTo('#labs', -72)} className="hover:text-[#f5f4f0]">Dhun Modem</button></li>
                    <li><button onClick={() => scrollTo('#labs', -72)} className="hover:text-[#f5f4f0]">.lipi Compiler</button></li>
                    <li><button onClick={() => scrollTo('#evidence', -72)} className="hover:text-[#f5f4f0]">Evidence Stage</button></li>
                  </ul>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.18em] text-[#91c4ff]">Portfolio</div>
                  <ul className="mt-3 space-y-2.5 text-white/55">
                    <li><button onClick={() => scrollTo('#reel', -72)} className="hover:text-[#f5f4f0]">100s Reel</button></li>
                    <li><button onClick={() => scrollTo('#dossier', -72)} className="hover:text-[#f5f4f0]">12p Monograph</button></li>
                    <li><button onClick={() => scrollTo('#other-projects', -72)} className="hover:text-[#f5f4f0]">Other ({OTHER_PROJECTS.length})</button></li>
                    <li><button onClick={() => scrollTo('#faq', -72)} className="hover:text-[#f5f4f0]">Audit Notes</button></li>
                  </ul>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.18em] text-[#91c4ff]">Repos</div>
                  <ul className="mt-3 space-y-2.5 text-white/55">
                    <li>
                      <a href="https://github.com/Pratyaksh3142/Pratyaksh-Projects" target="_blank" rel="noreferrer" className="hover:text-[#f5f4f0]">
                        Pratyaksh-Projects
                      </a>
                    </li>
                    <li>
                      <a href="https://github.com/Pratyaksh3142/Projects-Pratyaksh-" target="_blank" rel="noreferrer" className="hover:text-[#f5f4f0]">
                        Projects-Pratyaksh-
                      </a>
                    </li>
                    <li className="text-white/30">Dhara (private)</li>
                    <li className="text-white/30">Samvaad (private)</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Monumental translucent wordmark */}
            <div className="select-none pt-10 text-center">
              <div className="text-[clamp(3.2rem,14vw,11rem)] font-medium leading-[0.86] tracking-[-0.06em] text-white/[0.11]">
                PRATYAKSH
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 font-mono-tech text-[10px] text-white/38">
                <span>Pratyaksh Raj · Maker Portfolio 2026</span>
                <span>5 Main · 2 Secondary (private) · {OTHER_PROJECTS.length} Archive</span>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
