import { useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  FlaskConical,
  GitBranch,
  Lock,
  Play,
  ShieldCheck,
  Waves,
} from 'lucide-react';
import { HeroDomeIntro } from './components/HeroDomeIntro';
import { ArtifactStage3D } from './components/ArtifactStage3D';
import { PradyutBenchGallery } from './components/PradyutBenchGallery';
import { DepthCard3D } from './components/DepthCard3D';
import { OrbitalEvidenceStage } from './components/OrbitalEvidenceStage';
import { ArtFilmsSection } from './components/ArtFilmsSection';
import { PrivateIpGallery } from './components/PrivateIpGallery';
import { ArchiveSection } from './components/ArchiveSection';
import { TypographicManifestoBeat } from './components/TypographicManifestoBeat';
import { VideoTheater } from './components/VideoTheater';
import { PortfolioFaqAccordion } from './components/PortfolioFaqAccordion';
import { PdfSection } from './components/PdfSection';
import { ParticleMatrixBand } from './components/ParticleMatrixBand';
import { GlyphDomeCanvas } from './components/GlyphDomeCanvas';
import { ScrollProgressHUD } from './components/ScrollProgressHUD';
import { TierBadge } from './components/Badges';
import { PratyakshOdeLab } from './labs/PratyakshOdeLab';
import { DhunModemLab } from './labs/DhunModemLab';
import { LipiDslLab } from './labs/LipiDslLab';
import { usePortfolioScroll } from './hooks/usePortfolioScroll';
import { OTHER_PROJECTS, PROJECTS } from './data/portfolio';

const TICKER_ITEMS = [
  'Top 01 · PRADYUT 3×3 (9,771,632 optical bits, 0 err) + SoC (121/121 RTL)',
  'Top 02 · Dhara (Private IP · .lipi geospatial intelligence)',
  'Top 03 · The Pratyaksh Framework (DOI 10.5281/zenodo.23012055 · 5 Lean 4 theorems)',
  'Art Films · Bihar Chronicles (16 monuments, Cycles) & LET THERE (WebGPU 1M particles)',
  'Private IP · Dhara & Samvaad v1.0.16 (closed-source captures only)',
  'Archive · CHAKRA (0.9982 OOF AUROC), Dhun 16-MFSK (4/4 PASS) + 21 builds',
];

const EQ_HEIGHTS = [
  0.42, 0.78, 0.56, 0.95, 0.64, 0.38, 0.88, 0.72, 0.5, 0.98, 0.6, 0.84,
  0.46, 0.92, 0.58, 0.76, 0.34, 0.86, 0.68, 0.96, 0.52, 0.74, 0.44, 0.9,
];

type LabTab = 'pratyaksh' | 'dhun' | 'lipi';

export function App() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const { scrollTo } = usePortfolioScroll();
  const [labTab, setLabTab] = useState<LabTab>('pratyaksh');

  const pradyutHw = PROJECTS.find((p) => p.id === 'pradyut-photonic')!;
  const pradyutSoc = PROJECTS.find((p) => p.id === 'pradyut-soc')!;
  const dhara = PROJECTS.find((p) => p.id === 'dhara-lipi')!;
  const pratyaksh = PROJECTS.find((p) => p.id === 'pratyaksh-framework')!;
  const buddha = PROJECTS.find((p) => p.id === 'project-buddha')!;
  const chakra = PROJECTS.find((p) => p.id === 'chakra')!;
  const dhun = PROJECTS.find((p) => p.id === 'dhun-modem')!;
  const paarth = PROJECTS.find((p) => p.id === 'paarth-awakens')!;

  const jumpToVideo = (time: number) => {
    scrollTo('#reel', -72);
    window.setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.currentTime = time;
        videoRef.current.play().catch(() => {});
      }
    }, 520);
  };

  const openLab = (tab: LabTab) => {
    setLabTab(tab);
    scrollTo('#labs', -72);
  };

  return (
    <div className="relative min-h-screen bg-[#000000] text-[#f5f4f0]">
      <div className="relative z-10">
        <ScrollProgressHUD onNavigate={(id) => scrollTo(id, -72)} />

        {/* Centered Floating Pill Navigation (5 crisp links — zero clutter) */}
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
                ['#top-three', 'Main 7'],
                ['#art-films', 'Art Films'],
                ['#private-ip', 'Private IP'],
                ['#archive', 'Archive'],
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

        {/* 1. DIRECT, UNFORGETTABLE HERO */}
        <HeroDomeIntro
          onExploreTopThree={() => scrollTo('#top-three', -72)}
          onWatchReel={() => scrollTo('#reel', -72)}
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

        {/* 2. MAIN SEVEN PROJECTS: PRADYUT · DHARAA · PRATYAKSH · BUDDHA · DHUN · CHAKRA · PAARTH */}
        <section id="top-three" className="void-bg relative">
          {/* Compact Main-7 Section Intro */}
          <div className="mx-auto max-w-[1400px] px-5 pt-24 pb-8 md:px-12 md:pt-28">
            <div className="section-reveal flex flex-wrap items-end justify-between gap-6 border-b border-white/[0.08] pb-8">
              <div>
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#91c4ff]">
                  Selected flagships · 01 – 07
                </p>
                <h2 className="mt-3 text-4xl font-normal tracking-[-0.035em] text-[#f5f4f0] md:text-5xl">
                  Main seven <span className="font-serif-accent text-ice-soft">projects.</span>
                </h2>
              </div>
              <div className="flex flex-wrap gap-2 font-mono-tech text-[10.5px]">
                <span className="rounded-full border border-white/[0.12] bg-[#090a0e] px-3 py-1 text-white/75">01 Pradyut</span>
                <span className="rounded-full border border-[#e8b996]/35 bg-[#e8b996]/[0.06] px-3 py-1 text-[#e8b996]">02 Dharaa (IP)</span>
                <span className="rounded-full border border-white/[0.12] bg-[#090a0e] px-3 py-1 text-white/75">03 Pratyaksh</span>
                <span className="rounded-full border border-white/[0.12] bg-[#090a0e] px-3 py-1 text-white/75">04 Buddha</span>
                <span className="rounded-full border border-white/[0.12] bg-[#090a0e] px-3 py-1 text-white/75">05 Dhun</span>
                <span className="rounded-full border border-white/[0.12] bg-[#090a0e] px-3 py-1 text-white/75">06 CHAKRA</span>
                <span className="rounded-full border border-white/[0.12] bg-[#090a0e] px-3 py-1 text-white/75">07 PAARTH</span>
              </div>
            </div>
          </div>

          {/* ─── 01: PRADYUT (Optical Hardware + SystemVerilog SoC + Live 3D Stage) ─── */}
          <article className="flagship-band relative overflow-hidden py-16 md:py-24">
            <div
              aria-hidden="true"
              className="depth-watermark font-serif-accent pointer-events-none absolute left-4 top-6 select-none text-[140px] leading-none text-white/[0.03] md:left-10 md:text-[240px]"
            >
              01
            </div>
            <div className="relative z-10 mx-auto max-w-[1400px] px-5 md:px-12">
              <div className="grid items-center gap-12 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <div className="reveal-item flex flex-wrap items-center gap-2.5">
                    <span className="font-mono-tech text-[11px] font-medium tabular-nums text-[#91c4ff]">
                      Top 01 / 07
                    </span>
                    <TierBadge tier={pradyutHw.tier} />
                    <TierBadge tier={pradyutSoc.tier} />
                  </div>

                  <h3 className="reveal-item mt-4 text-4xl font-normal leading-[1.04] tracking-[-0.035em] text-[#f5f4f0] md:text-[48px]">
                    Pradyut
                  </h3>
                  <p className="reveal-item mt-2 text-lg font-light text-[#91c4ff]/90">
                    Optical 3×3 matrix hardware &amp; SystemVerilog silicon accelerator
                  </p>
                  <p className="reveal-item mt-5 text-[15px] font-light leading-[1.7] text-[#a1a1a1]">
                    Two halves of one optical computing stack: a physical <strong className="font-medium text-[#f5f4f0]">PRADYUT 3×3</strong> enclosure transferring native 4K UHD images over a bare Red LED with zero errors, paired with the synthesizable <strong className="font-medium text-[#f5f4f0]">PRADYUT-SoC</strong> SystemVerilog ASIC verified cycle-by-cycle in Verilator &amp; Icarus.
                  </p>

                  <dl className="reveal-item mt-7 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-white/[0.09] py-5">
                    <div>
                      <dt className="font-mono-tech text-[10px] text-white/45">4K Optical Bits</dt>
                      <dd className="mt-1 font-mono-tech text-xs font-medium tabular-nums text-[#f5f4f0]">9,771,632 · 0 errors</dd>
                    </div>
                    <div>
                      <dt className="font-mono-tech text-[10px] text-white/45">Optical Throughput</dt>
                      <dd className="mt-1 font-mono-tech text-xs font-medium tabular-nums text-[#f5f4f0]">393.20 kbps · 1 Mbps UART</dd>
                    </div>
                    <div>
                      <dt className="font-mono-tech text-[10px] text-white/45">Verilator / Icarus RTL</dt>
                      <dd className="mt-1 font-mono-tech text-xs font-medium tabular-nums text-[#f5f4f0]">121/121 core · 20/20 top</dd>
                    </div>
                    <div>
                      <dt className="font-mono-tech text-[10px] text-white/45">Yosys 0.72 Synthesis</dt>
                      <dd className="mt-1 font-mono-tech text-xs font-medium tabular-nums text-[#f5f4f0]">17,474 Full / 13,957 Tiny</dd>
                    </div>
                    <div>
                      <dt className="font-mono-tech text-[10px] text-white/45">SHA-256 Proof</dt>
                      <dd className="mt-1 font-mono-tech text-xs font-medium text-[#f5f4f0]">ffb0c3d2...ed4ef</dd>
                    </div>
                    <div>
                      <dt className="font-mono-tech text-[10px] text-white/45">Hardware / CAD</dt>
                      <dd className="mt-1 font-mono-tech text-xs font-medium text-[#f5f4f0]">44 STLs · 12 SV modules</dd>
                    </div>
                  </dl>

                  <p className="reveal-item mt-5 border-l-2 border-[#e8b996]/75 pl-3.5 text-xs leading-relaxed text-[#e8d8ca]/85">
                    <strong className="font-medium text-[#e8b996]">Verification notes:</strong>{' '}
                    Turbo CYC=4 (864.6 kbps) failed at 49.63% OK and is logged openly. BPW34 photodiodes are roadmap; the SoC die model is a Yosys-proportional conceptual floorplan (NOT signed-off GDSII).
                  </p>

                  <div className="reveal-item mt-7 flex flex-wrap gap-3">
                    <button
                      onClick={() => jumpToVideo(22.5)}
                      className="pill-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-mono-tech text-[11px] font-medium"
                    >
                      <Play className="h-3 w-3 fill-current" /> Watch optical chapter
                    </button>
                    <button
                      onClick={() => jumpToVideo(34.0)}
                      className="pill-ghost inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 font-mono-tech text-[11px] font-medium"
                    >
                      <Play className="h-3 w-3 fill-current text-[#91c4ff]" /> Watch SoC RTL
                    </button>
                  </div>
                </div>

                {/* Live 3D Stage + Real Hardware Proof Strip */}
                <div className="lg:col-span-7">
                  <ArtifactStage3D />
                  <div className="mt-4 grid grid-cols-3 gap-3">
                    {[
                      { src: './assets/pradyut_hero.jpg', label: 'PRADYUT 3×3 V3 Render' },
                      { src: './assets/pradyut_4k_optical.jpg', label: '4K LED Optical Proof' },
                      { src: './assets/soc_synth_abfp.png', label: 'SoC Yosys ABFP Synth' },
                    ].map((tile) => (
                      <div
                        key={tile.src}
                        className="overflow-hidden rounded-xl border border-white/[0.09] bg-[#06070b]"
                      >
                        <img
                          src={tile.src}
                          alt={tile.label}
                          loading="lazy"
                          className="h-24 w-full object-cover sm:h-28"
                        />
                        <div className="truncate px-2.5 py-1.5 font-mono-tech text-[9.5px] text-white/55">
                          {tile.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <PradyutBenchGallery />
            </div>
          </article>

          {/* ─── 02: DHARA (Private Intellectual Property) ─── */}
          <article className="flagship-band void-deep relative overflow-hidden border-t border-white/[0.07] py-20 md:py-28">
            <div
              aria-hidden="true"
              className="depth-watermark font-serif-accent pointer-events-none absolute right-4 top-6 select-none text-[140px] leading-none text-white/[0.03] md:right-10 md:text-[240px]"
            >
              02
            </div>
            <div className="relative z-10 mx-auto max-w-[1400px] px-5 md:px-12">
              <div className="grid items-center gap-12 lg:grid-cols-12 lg:[&>*:first-child]:order-2">
                <div className="lg:col-span-5">
                  <div className="reveal-item flex flex-wrap items-center gap-2.5">
                    <span className="font-mono-tech text-[11px] font-medium tabular-nums text-[#91c4ff]">
                      Top 02 / 07
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e8b996]/40 bg-[#e8b996]/[0.08] px-2.5 py-0.5 font-mono-tech text-[10px] font-medium text-[#e8b996]">
                      <Lock className="h-2.5 w-2.5" /> PRIVATE IP
                    </span>
                    <span className="font-mono-tech text-[10px] text-white/45">{dhara.date}</span>
                  </div>

                  <h3 className="reveal-item mt-4 text-4xl font-normal leading-[1.04] tracking-[-0.035em] text-[#f5f4f0] md:text-[48px]">
                    Dhara
                  </h3>
                  <p className="reveal-item mt-2 text-lg font-light text-[#91c4ff]/90">
                    Planetary geospatial intelligence &amp; the <span className="font-mono-tech text-[16px]">.lipi</span> DSL
                  </p>
                  <p className="reveal-item mt-5 text-[15px] font-light leading-[1.7] text-[#a1a1a1]">
                    Multi-sensor Earth intelligence platform powered by <strong className="font-medium text-[#f5f4f0]">.lipi (LiPi-DSL)</strong> — an invented declarative INI-style language unifying satellite imagery, SAR radar, elevation, and live REST event feeds in one auditable format. That same grammar powers <strong className="font-medium text-[#f5f4f0]">CHAKRA</strong> and <strong className="font-medium text-[#f5f4f0]">OmniSim</strong>.
                  </p>

                  <dl className="reveal-item mt-7 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-white/[0.09] py-5">
                    {dhara.metrics.map((m) => (
                      <div key={m.label}>
                        <dt className="font-mono-tech text-[10px] text-white/45">{m.label}</dt>
                        <dd className="mt-1 font-mono-tech text-xs font-medium text-[#f5f4f0]">{m.value}</dd>
                      </div>
                    ))}
                  </dl>

                  <p className="reveal-item mt-5 border-l-2 border-[#e8b996]/75 pl-3.5 text-xs leading-relaxed text-[#e8d8ca]/85">
                    <strong className="font-medium text-[#e8b996]">Private intellectual property:</strong>{' '}
                    Dhara&apos;s source repository and internal engine remain strictly closed. Only high-level overview notes, standalone <span className="font-mono-tech">.lipi</span> examples, and selected UI captures are shown.
                  </p>

                  <div className="reveal-item mt-7 flex flex-wrap gap-3">
                    <a
                      href="https://dharaa.space"
                      target="_blank"
                      rel="noreferrer"
                      className="pill-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-mono-tech text-[11px] font-medium"
                    >
                      Visit dharaa.space <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <button
                      onClick={() => scrollTo('#private-ip', -72)}
                      className="pill-ghost inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-mono-tech text-[11px] font-medium"
                    >
                      <ArrowDown className="h-3.5 w-3.5" /> View 12 screenshots
                    </button>
                    <button
                      onClick={() => openLab('lipi')}
                      className="pill-ghost inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 font-mono-tech text-[11px] font-medium"
                    >
                      Try .lipi live
                    </button>
                  </div>
                </div>

                <div className="depth-perspective space-y-4 lg:col-span-7">
                  <DepthCard3D
                    maxTilt={3.2}
                    glareOpacity={0.07}
                    glareColor="rgba(145,196,255,0.28)"
                    className="plate-curtain rounded-2xl border border-white/[0.11] bg-[#06070b]"
                  >
                    <img
                      src="./assets/dhara_wildfire.jpg"
                      alt="Dhara live 3D globe displaying NASA EONET wildfire vectors"
                      loading="lazy"
                      className="max-h-[420px] w-full object-cover"
                    />
                  </DepthCard3D>
                  <div className="overflow-hidden rounded-xl border border-white/[0.1] bg-[#06070b]">
                    <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-2 font-mono-tech text-[10px]">
                      <span className="text-[#91c4ff]">Standalone example · wildfire_vectors.lipi</span>
                      <span className="text-[#e8b996]">No private source exposed</span>
                    </div>
                    <pre className="overflow-x-auto p-4 font-mono-tech text-[11px] leading-relaxed text-[#cfe4ff]">
                      {dhara.codeSnippet?.body}
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* ─── 03: THE PRATYAKSH FRAMEWORK ─── */}
          <article className="flagship-band void-bg relative overflow-hidden border-t border-white/[0.07] py-20 md:py-28">
            <div
              aria-hidden="true"
              className="depth-watermark font-serif-accent pointer-events-none absolute left-4 top-6 select-none text-[140px] leading-none text-white/[0.03] md:left-10 md:text-[240px]"
            >
              03
            </div>
            <div className="relative z-10 mx-auto max-w-[1400px] px-5 md:px-12">
              <div className="grid items-center gap-12 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <div className="reveal-item flex flex-wrap items-center gap-2.5">
                    <span className="font-mono-tech text-[11px] font-medium tabular-nums text-[#91c4ff]">
                      Top 03 / 07
                    </span>
                    <TierBadge tier={pratyaksh.tier} />
                    <span className="font-mono-tech text-[10px] text-white/45">{pratyaksh.date}</span>
                  </div>

                  <h3 className="reveal-item mt-4 text-4xl font-normal leading-[1.04] tracking-[-0.035em] text-[#f5f4f0] md:text-[46px]">
                    The Pratyaksh Framework
                  </h3>
                  <p className="reveal-item mt-2 text-lg font-light text-[#91c4ff]/90">
                    {pratyaksh.tagline}
                  </p>
                  <p className="reveal-item mt-5 text-[15px] font-light leading-[1.7] text-[#a1a1a1]">
                    {pratyaksh.summary}
                  </p>

                  <dl className="reveal-item mt-7 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-white/[0.09] py-5">
                    {pratyaksh.metrics.map((m) => (
                      <div key={m.label}>
                        <dt className="font-mono-tech text-[10px] text-white/45">{m.label}</dt>
                        <dd className="mt-1 font-mono-tech text-xs font-medium tabular-nums text-[#f5f4f0]">{m.value}</dd>
                      </div>
                    ))}
                  </dl>

                  {pratyaksh.caveat && (
                    <p className="reveal-item mt-5 border-l-2 border-[#e8b996]/75 pl-3.5 text-xs leading-relaxed text-[#e8d8ca]/85">
                      <strong className="font-medium text-[#e8b996]">Audit note:</strong>{' '}
                      {pratyaksh.caveat}
                    </p>
                  )}

                  <div className="reveal-item mt-7 flex flex-wrap gap-3">
                    <button
                      onClick={() => openLab('pratyaksh')}
                      className="pill-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-mono-tech text-[11px] font-medium"
                    >
                      <FlaskConical className="h-3.5 w-3.5" /> Test solver live
                    </button>
                    <a
                      href={pratyaksh.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="pill-ghost inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 font-mono-tech text-[11px] font-medium"
                    >
                      GitHub repo <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href="https://doi.org/10.5281/zenodo.23012055"
                      target="_blank"
                      rel="noreferrer"
                      className="pill-ghost inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 font-mono-tech text-[11px] font-medium"
                    >
                      Zenodo DOI <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                <div className="depth-perspective grid gap-4 sm:grid-cols-12 lg:col-span-7">
                  <DepthCard3D
                    maxTilt={3.2}
                    glareOpacity={0.07}
                    glareColor="rgba(145,196,255,0.26)"
                    className="plate-curtain rounded-2xl border border-white/[0.1] bg-[#090a0e] p-3 sm:col-span-12"
                  >
                    <div className="rounded-xl bg-[#f5f4f0] p-3">
                      <img
                        src="./assets/pratyaksh_dahlquist.png"
                        alt="Pratyaksh Framework Dahlquist stability region"
                        loading="lazy"
                        className="max-h-[360px] w-full object-contain"
                      />
                    </div>
                  </DepthCard3D>
                  <div className="overflow-hidden rounded-xl border border-white/[0.1] bg-[#06070b] p-2 sm:col-span-6">
                    <img
                      src="./assets/pratyaksh_scaling.png"
                      alt="Pratyaksh Framework scaling benchmark"
                      loading="lazy"
                      className="h-44 w-full object-contain"
                    />
                  </div>
                  <div className="overflow-hidden rounded-xl border border-white/[0.1] bg-[#06070b] p-2 sm:col-span-6">
                    <img
                      src="./assets/pratyaksh_3d_state.png"
                      alt="Pratyaksh Framework 3D state space"
                      loading="lazy"
                      className="h-44 w-full object-contain"
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/[0.1] bg-[#06070b] px-5 py-4 sm:col-span-12">
                    <pre className="overflow-x-auto font-mono-tech text-[11px] leading-relaxed text-[#cfe4ff]">
                      {pratyaksh.codeSnippet?.body}
                    </pre>
                    <div className="rounded-lg border border-[#91c4ff]/28 bg-[#0c0e14] px-3.5 py-2 text-right font-mono-tech">
                      <div className="flex items-center justify-end gap-1.5 text-[10px] text-[#a1a1a1]">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#91c4ff]" />
                        Asymptotically bounded
                      </div>
                      <div className="mt-0.5 text-sm font-medium text-[#eef6ff]">|R(z)| → 1.0000</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>
          {/* ─── 04 – 07: BUDDHA · DHUN · CHAKRA · PAARTH ─── */}
          <div id="main-core-four" className="void-deep relative border-t border-white/[0.08] py-20 md:py-24">
            <div className="mx-auto max-w-[1400px] px-5 md:px-12">
              <div className="section-reveal mb-10 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#91c4ff]">
                    Core systems · 04 – 07
                  </p>
                  <h3 className="mt-2 text-3xl font-normal tracking-[-0.03em] text-[#f5f4f0] md:text-4xl">
                    Buddha, Dhun, CHAKRA &amp; <span className="font-serif-accent text-ice-soft">PAARTH.</span>
                  </h3>
                </div>
                <span className="font-mono-tech text-[10.5px] text-white/45">
                  Completing the 7 main portfolio projects
                </span>
              </div>

              <div className="grid gap-7 lg:grid-cols-2">
                {/* 04: PROJECT BUDDHA */}
                <article className="flex flex-col rounded-2xl border border-white/[0.1] bg-[#090a0e] p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-[#91c4ff]">
                      Main 04 / 07 · AI Discovery
                    </span>
                    <TierBadge tier={buddha.tier} />
                  </div>
                  <h3 className="mt-3 text-2xl font-normal tracking-tight text-[#f5f4f0]">
                    {buddha.name}
                  </h3>
                  <p className="mt-1 text-sm font-light text-[#a1a1a1]">{buddha.tagline}</p>
                  <div className="mt-4 rounded-xl bg-[#f5f4f0] p-2.5">
                    <img
                      src="./assets/buddha_arenas.png"
                      alt="Project Buddha scientific discovery arenas"
                      loading="lazy"
                      className="h-52 w-full object-contain"
                    />
                  </div>
                  <dl className="mt-4 grid grid-cols-3 gap-3 border-t border-white/[0.08] pt-4 font-mono-tech">
                    <div>
                      <dt className="text-[9.5px] text-white/45">Lie Algebras</dt>
                      <dd className="mt-0.5 text-sm font-medium text-[#f5f4f0]">137</dd>
                    </div>
                    <div>
                      <dt className="text-[9.5px] text-white/45">Compression</dt>
                      <dd className="mt-0.5 text-sm font-medium text-[#91c4ff]">8.56×</dd>
                    </div>
                    <div>
                      <dt className="text-[9.5px] text-white/45">Nozzle Defect</dt>
                      <dd className="mt-0.5 text-sm font-medium text-[#e8b996]">−97.5%</dd>
                    </div>
                  </dl>
                  <p className="mt-3 border-l-2 border-[#e8b996]/60 pl-3 text-[11px] font-light text-[#e8d8ca]/80">
                    {buddha.caveat}
                  </p>
                  <div className="mt-auto flex flex-wrap gap-2.5 pt-5">
                    {buddha.repoUrl && (
                      <a
                        href={buddha.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="pill-ghost inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono-tech text-[10.5px]"
                      >
                        GitHub Repo <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                    <button
                      onClick={() => jumpToVideo(16.0)}
                      className="pill-ghost inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono-tech text-[10.5px]"
                    >
                      <Play className="h-3 w-3 fill-current text-[#91c4ff]" /> Watch in reel
                    </button>
                  </div>
                </article>

                {/* 05: DHUN / SONICLINK */}
                <article className="flex flex-col rounded-2xl border border-white/[0.1] bg-[#090a0e] p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Waves className="h-4 w-4 text-[#e8b996]" />
                      <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-[#e8b996]">
                        Main 05 / 07 · Acoustic Modem
                      </span>
                    </div>
                    <TierBadge tier={dhun.tier} />
                  </div>
                  <h3 className="mt-3 text-2xl font-normal tracking-tight text-[#f5f4f0]">
                    {dhun.name}
                  </h3>
                  <p className="mt-1 text-sm font-light text-[#a1a1a1]">{dhun.tagline}</p>
                  <div className="mt-4 overflow-hidden rounded-xl border border-white/[0.08] bg-[#030407]">
                    <img
                      src="./assets/dhun_spectrogram.png"
                      alt="Dhun 16-MFSK dual-tone spectrogram"
                      loading="lazy"
                      className="h-44 w-full object-contain"
                    />
                    <div aria-hidden="true" className="flex h-8 items-end gap-[2px] border-t border-white/[0.06] px-3 py-1">
                      {EQ_HEIGHTS.map((ht, barIdx) => (
                        <span
                          key={barIdx}
                          className="eq-bar flex-1 rounded-t-sm"
                          style={{
                            height: `${Math.round(ht * 100)}%`,
                            animationDelay: `${(barIdx * -0.14).toFixed(2)}s`,
                            background:
                              barIdx < 12
                                ? 'linear-gradient(to top, rgba(56,132,255,0.28), #91c4ff)'
                                : 'linear-gradient(to top, rgba(232,185,150,0.26), #e8b996)',
                          }}
                        />
                      ))}
                    </div>
                  </div>
                  <dl className="mt-4 grid grid-cols-3 gap-3 border-t border-white/[0.08] pt-4 font-mono-tech">
                    <div>
                      <dt className="text-[9.5px] text-white/45">Profiles</dt>
                      <dd className="mt-0.5 text-sm font-medium text-[#f5f4f0]">4 / 4 PASS</dd>
                    </div>
                    <div>
                      <dt className="text-[9.5px] text-white/45">Turbo Rate</dt>
                      <dd className="mt-0.5 text-sm font-medium text-[#91c4ff]">36.2 B/s</dd>
                    </div>
                    <div>
                      <dt className="text-[9.5px] text-white/45">Checksum</dt>
                      <dd className="mt-0.5 text-sm font-medium text-[#e8b996]">CRC-16</dd>
                    </div>
                  </dl>
                  <div className="mt-auto flex flex-wrap gap-2.5 pt-5">
                    <button
                      onClick={() => openLab('dhun')}
                      className="pill-primary inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono-tech text-[10.5px] font-medium"
                    >
                      <Waves className="h-3 w-3" /> Play live modem
                    </button>
                    <button
                      onClick={() => jumpToVideo(48.0)}
                      className="pill-ghost inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono-tech text-[10.5px]"
                    >
                      <Play className="h-3 w-3 fill-current text-[#91c4ff]" /> Watch in reel
                    </button>
                  </div>
                </article>

                {/* 06: CHAKRA */}
                <article className="flex flex-col rounded-2xl border border-white/[0.1] bg-[#090a0e] p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="h-4 w-4 text-[#91c4ff]" />
                      <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-[#91c4ff]">
                        Main 06 / 07 · Fraud Swarm
                      </span>
                    </div>
                    <TierBadge tier={chakra.tier} />
                  </div>
                  <h3 className="mt-3 text-2xl font-normal tracking-tight text-[#f5f4f0]">
                    {chakra.name}
                  </h3>
                  <p className="mt-1 text-sm font-light text-[#a1a1a1]">{chakra.tagline}</p>
                  <div className="mt-4 rounded-xl bg-[#f5f4f0] p-2.5">
                    <img
                      src="./assets/chakra_roc.png"
                      alt="CHAKRA earlier v3 Red-Team ROC curve"
                      loading="lazy"
                      className="h-52 w-full object-contain"
                    />
                  </div>
                  <p className="mt-2 font-mono-tech text-[9.5px] text-white/45">
                    Earlier v3 Red-Team ROC (Diffusion 0.998 / DAE 1.000) · Metrics below reflect v10 real-dataset audit
                  </p>
                  <dl className="mt-4 grid grid-cols-3 gap-3 border-t border-white/[0.08] pt-4 font-mono-tech">
                    <div>
                      <dt className="text-[9.5px] text-white/45">OOF AUROC</dt>
                      <dd className="mt-0.5 text-sm font-medium text-[#f5f4f0]">0.9982</dd>
                    </div>
                    <div>
                      <dt className="text-[9.5px] text-white/45">False Pos</dt>
                      <dd className="mt-0.5 text-sm font-medium text-[#91c4ff]">2 FP</dd>
                    </div>
                    <div>
                      <dt className="text-[9.5px] text-white/45">Leaks Purged</dt>
                      <dd className="mt-0.5 text-sm font-medium text-[#e8b996]">103 → 651</dd>
                    </div>
                  </dl>
                  <div className="mt-auto flex flex-wrap gap-2.5 pt-5">
                    <button
                      onClick={() => jumpToVideo(91.5)}
                      className="pill-ghost inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono-tech text-[10.5px]"
                    >
                      <Play className="h-3 w-3 fill-current text-[#91c4ff]" /> Watch in reel
                    </button>
                    <button
                      onClick={() => openLab('lipi')}
                      className="pill-ghost inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono-tech text-[10.5px]"
                    >
                      Inspect .lipi swarm
                    </button>
                  </div>
                </article>

                {/* 07: PAARTH AWAKENS */}
                <article className="flex flex-col rounded-2xl border border-white/[0.1] bg-[#090a0e] p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-[#e8b996]">
                      Main 07 / 07 · Native macOS
                    </span>
                    <TierBadge tier={paarth.tier} />
                  </div>
                  <h3 className="mt-3 text-2xl font-normal tracking-tight text-[#f5f4f0]">
                    {paarth.name}
                  </h3>
                  <p className="mt-1 text-sm font-light text-[#a1a1a1]">{paarth.tagline}</p>
                  <div className="mt-4 rounded-xl bg-[#f5f4f0] p-2.5">
                    <img
                      src="./assets/paarth_awakens_arch.png"
                      alt="PAARTH Awakens Rust 2024 + AppKit architecture schematic"
                      loading="lazy"
                      className="h-52 w-full object-contain"
                    />
                  </div>
                  <dl className="mt-4 grid grid-cols-3 gap-3 border-t border-white/[0.08] pt-4 font-mono-tech">
                    <div>
                      <dt className="text-[9.5px] text-white/45">Authored LOC</dt>
                      <dd className="mt-0.5 text-sm font-medium text-[#f5f4f0]">5,747</dd>
                    </div>
                    <div>
                      <dt className="text-[9.5px] text-white/45">Runtime</dt>
                      <dd className="mt-0.5 text-sm font-medium text-[#91c4ff]">Rust 2024</dd>
                    </div>
                    <div>
                      <dt className="text-[9.5px] text-white/45">Overlay</dt>
                      <dd className="mt-0.5 text-sm font-medium text-[#e8b996]">⌥Space 3D</dd>
                    </div>
                  </dl>
                  <p className="mt-3 text-[12px] font-light leading-relaxed text-[#a1a1a1]">
                    {paarth.summary}
                  </p>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* 3. STIPPLED ORBITAL EVIDENCE STAGE */}
        <OrbitalEvidenceStage />

        {/* 4. ART FILMS: BIHAR CHRONICLES & LET THERE */}
        <ArtFilmsSection onJumpVideo={jumpToVideo} />

        {/* 5. PRIVATE INTELLECTUAL PROPERTY: DHARA & SAMVAAD SCREENSHOTS ONLY */}
        <PrivateIpGallery />

        {/* 6. OTHER PROJECTS ARCHIVE (19 REMAINING BUILDS) */}
        <section id="archive" className="void-deep relative z-10 border-t border-white/[0.08] py-20 md:py-24">
          <div className="mx-auto max-w-[1400px] px-5 md:px-12">
            <div className="section-reveal mb-2 max-w-2xl">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#91c4ff]">
                Extended archive · {OTHER_PROJECTS.length} builds
              </p>
              <h2 className="mt-3 text-4xl font-normal tracking-[-0.035em] text-[#f5f4f0] md:text-5xl">
                Other <span className="font-serif-accent text-ice-soft">projects.</span>
              </h2>
              <p className="mt-3 text-[15px] font-light text-[#a1a1a1]">
                Every additional engine, cinema piece, sensing tool, math study, and hackathon build outside the 7 main projects.
              </p>
            </div>
          </div>

          <ArchiveSection onJumpVideo={jumpToVideo} />
        </section>

        {/* 7. COMPACT 3-TAB INTERACTIVE WORKBENCH */}
        <section id="labs" className="void-bg border-t border-white/[0.08] py-24 md:py-28">
          <div className="mx-auto max-w-[1400px] px-5 md:px-12">
            <div className="section-reveal mb-8 flex flex-wrap items-end justify-between gap-6">
              <div>
                <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#91c4ff]">
                  <FlaskConical className="h-3.5 w-3.5" /> Interactive workbench
                </div>
                <h2 className="mt-3 text-4xl font-normal tracking-[-0.035em] text-[#f5f4f0] md:text-5xl">
                  Try the systems <span className="font-serif-accent text-ice-soft">live.</span>
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {(
                  [
                    ['pratyaksh', '01 Pratyaksh-II ODE'],
                    ['dhun', '02 Dhun Modem'],
                    ['lipi', '03 .lipi Compiler'],
                  ] as const
                ).map(([k, label]) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setLabTab(k)}
                    className={`rounded-full border px-4 py-2 font-mono-tech text-[11px] transition ${
                      labTab === k
                        ? 'border-[#f5f4f0] bg-[#f5f4f0] font-medium text-[#060607]'
                        : 'border-white/[0.12] bg-[#090a0e] text-[#a1a1a1] hover:border-[#91c4ff]/45 hover:text-[#f5f4f0]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="lab-panel rounded-2xl">
              {labTab === 'pratyaksh' && <PratyakshOdeLab />}
              {labTab === 'dhun' && <DhunModemLab />}
              {labTab === 'lipi' && <LipiDslLab />}
            </div>
          </div>
        </section>

        {/* 8. 100s SHOWCASE REEL */}
        <VideoTheater videoRef={videoRef} />

        {/* 9. TYPOGRAPHIC BEAT */}
        <TypographicManifestoBeat />

        {/* 10. VERIFICATION NOTES FAQ */}
        <PortfolioFaqAccordion />

        {/* 11. 12-PAGE PDF DOSSIER */}
        <PdfSection />

        {/* 12. CROSSHAIR WAVE BAND */}
        <ParticleMatrixBand />

        {/* 13. DICTIONARY-ENTRY FOOTER */}
        <footer className="relative overflow-hidden border-t border-white/[0.08] bg-[#000000] pb-8 pt-20">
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

              <div className="grid grid-cols-2 gap-8 font-mono-tech text-[11px] sm:grid-cols-4 lg:col-span-7">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.18em] text-[#91c4ff]">Main Seven</div>
                  <ul className="mt-3 space-y-2 text-white/55">
                    <li><button onClick={() => scrollTo('#top-three', -72)} className="hover:text-[#f5f4f0]">01 Pradyut</button></li>
                    <li><button onClick={() => scrollTo('#top-three', -72)} className="hover:text-[#f5f4f0]">02 Dharaa (IP)</button></li>
                    <li><button onClick={() => scrollTo('#top-three', -72)} className="hover:text-[#f5f4f0]">03 Pratyaksh</button></li>
                    <li><button onClick={() => scrollTo('#main-core-four', -72)} className="hover:text-[#f5f4f0]">04 Buddha · 05 Dhun</button></li>
                    <li><button onClick={() => scrollTo('#main-core-four', -72)} className="hover:text-[#f5f4f0]">06 CHAKRA · 07 PAARTH</button></li>
                  </ul>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.18em] text-[#91c4ff]">Films &amp; IP</div>
                  <ul className="mt-3 space-y-2.5 text-white/55">
                    <li><button onClick={() => scrollTo('#art-films', -72)} className="hover:text-[#f5f4f0]">Bihar Chronicles</button></li>
                    <li><button onClick={() => scrollTo('#art-films', -72)} className="hover:text-[#f5f4f0]">LET THERE</button></li>
                    <li><button onClick={() => scrollTo('#private-ip', -72)} className="hover:text-[#f5f4f0]">Dhara Captures</button></li>
                    <li><button onClick={() => scrollTo('#private-ip', -72)} className="hover:text-[#f5f4f0]">Samvaad Captures</button></li>
                  </ul>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.18em] text-[#91c4ff]">Explore</div>
                  <ul className="mt-3 space-y-2.5 text-white/55">
                    <li><button onClick={() => scrollTo('#archive', -72)} className="hover:text-[#f5f4f0]">CHAKRA &amp; Dhun</button></li>
                    <li><button onClick={() => scrollTo('#other-projects', -72)} className="hover:text-[#f5f4f0]">Archive ({OTHER_PROJECTS.length})</button></li>
                    <li><button onClick={() => scrollTo('#labs', -72)} className="hover:text-[#f5f4f0]">Live Workbench</button></li>
                    <li><button onClick={() => scrollTo('#dossier', -72)} className="hover:text-[#f5f4f0]">PDF Dossier</button></li>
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
                    <li>
                      <a href="https://dharaa.space" target="_blank" rel="noreferrer" className="text-[#e8b996]/85 hover:text-[#f5f4f0]">
                        dharaa.space (Private IP)
                      </a>
                    </li>
                    <li className="text-white/30">Samvaad (Private IP)</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="select-none pt-10 text-center">
              <div className="text-[clamp(3.2rem,14vw,11rem)] font-medium leading-[0.86] tracking-[-0.06em] text-white/[0.11]">
                PRATYAKSH
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 font-mono-tech text-[10px] text-white/38">
                <span>I am Pratyaksh Raj · Maker Portfolio 2026</span>
                <span>Top 3 · 2 Art Films · 2 Private IP · {OTHER_PROJECTS.length + 2} Archived</span>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
