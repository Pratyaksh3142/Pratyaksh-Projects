import { useRef } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Download,
  FlaskConical,
  GitBranch,
  Play,
} from 'lucide-react';
import { ArtifactStage3D } from './components/ArtifactStage3D';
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
import { PROJECTS, TIMELINE } from './data/portfolio';

const TICKER_ITEMS = [
  'DOI 10.5281/zenodo.23012055',
  '9,771,632 optical bits with zero errors',
  'PRADYUT-SoC 121/121 Verilator RTL pass',
  '131.5× faster 3D PDE (N=15,625)',
  '137 non-isomorphic Lie algebras (||J||₁ = 0)',
  '.lipi DSL across Dhara, CHAKRA & OmniSim',
  'Dhun 16-MFSK modem — 4/4 profiles pass',
  'ApexHorizon Swift 6 + Metal 3 ray tracing',
  'LET THERE — 1M particles at 1080p60 WebGPU',
];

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

  const featuredIds = [
    'pratyaksh-framework',
    'pradyut-photonic',
    'pradyut-soc',
    'dhara-lipi',
    'apex-horizon',
  ];
  const featured = featuredIds
    .map((id) => PROJECTS.find((p) => p.id === id)!)
    .filter(Boolean);

  return (
    <div className="relative min-h-screen bg-[#050608] text-[#F0ECE3]">
      <ScrollProgressHUD onNavigate={(id) => scrollTo(id, -60)} />

      {/* Minimal Architectural Header */}
      <header className="sticky top-0 z-40 border-b border-white/8 bg-[#050608]/88 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-3.5 md:px-12">
          <button
            onClick={() => scrollTo('#top', 0)}
            className="flex items-center gap-2.5 text-left"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-md border border-[#D8A85C]/55 bg-[#D8A85C]/10 font-mono-tech text-[11px] font-semibold text-[#D8A85C]">
              PR
            </span>
            <span className="font-mono-tech text-xs font-medium tracking-[0.08em] text-[#F0ECE3]">
              Pratyaksh Raj
            </span>
          </button>

          <nav className="hidden items-center gap-7 font-mono-tech text-[11px] text-[#9AA0AD] md:flex">
            {[
              ['#reel', 'Reel'],
              ['#flagships', 'Selected works'],
              ['#labs', 'Live labs'],
              ['#cinema', 'Cinema'],
              ['#archive', `Archive (${PROJECTS.length})`],
              ['#dossier', 'PDF dossier'],
            ].map(([href, label]) => (
              <button
                key={href}
                onClick={() => scrollTo(href, -56)}
                className="transition hover:text-[#F0ECE3]"
              >
                {label}
              </button>
            ))}
          </nav>

          <a
            href="https://github.com/Pratyaksh3142/Projects-Pratyaksh-"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] px-3.5 py-1.5 font-mono-tech text-[11px] text-[#F0ECE3] transition hover:border-[#D8A85C] hover:text-[#D8A85C]"
          >
            <GitBranch className="h-3.5 w-3.5" /> GitHub
          </a>
        </div>
      </header>

      {/* HERO — Swiss Asymmetric 12-Column Stage */}
      <section
        id="top"
        className="atelier-dark relative overflow-hidden pb-16 pt-12 md:pb-24 md:pt-16"
      >
        <div className="pointer-events-none absolute -left-32 top-0 h-[520px] w-[520px] rounded-full bg-[#D8A85C]/7 blur-[160px]" />
        <div className="pointer-events-none absolute -right-40 top-32 h-[480px] w-[480px] rounded-full bg-[#56CEE0]/6 blur-[170px]" />

        <div className="relative mx-auto grid max-w-[1400px] items-center gap-12 px-5 md:px-12 lg:grid-cols-12">
          <div className="hero-copy-parallax lg:col-span-5">
            <p className="hero-stagger font-mono-tech text-[11px] text-[#D8A85C]">
              Maker Portfolio · 2025 – 2026
            </p>
            <h1 className="hero-stagger mt-4 text-5xl font-semibold leading-[0.94] tracking-[-0.03em] text-[#F0ECE3] sm:text-6xl xl:text-[72px]">
              Pratyaksh Raj
            </h1>
            <p className="hero-stagger font-serif-editorial mt-2 text-3xl italic text-[#D8A85C] sm:text-4xl">
              From equations to silicon, light, and cinema
            </p>
            <p className="hero-stagger mt-6 max-w-md text-[15px] leading-relaxed text-[#CBD1DC]">
              An audited archive of {PROJECTS.length} engineering builds — differential-equation solvers
              proven in Lean 4, physical photonic hardware, synthesizable SystemVerilog RTL, an invented
              multi-domain DSL (<span className="font-mono-tech text-[13px] text-[#D8A85C]">.lipi</span>),
              near-ultrasonic DSP modems, and a custom Swift 6 / Metal 3 ray-traced driving engine.
            </p>

            <div className="hero-stagger mt-8 flex flex-wrap gap-3">
              <button
                onClick={() => jumpToVideo(0)}
                className="inline-flex items-center gap-2 rounded-full bg-[#D8A85C] px-6 py-3 font-mono-tech text-xs font-semibold text-[#050608] transition hover:bg-[#e7bd79]"
              >
                <Play className="h-3.5 w-3.5 fill-current" /> Watch 1:40 reel
              </button>
              <button
                onClick={() => scrollTo('#dossier', -56)}
                className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/[0.03] px-5 py-3 font-mono-tech text-xs text-[#F0ECE3] transition hover:border-[#D8A85C] hover:text-[#D8A85C]"
              >
                <BookOpen className="h-3.5 w-3.5" /> Read 18-page PDF
              </button>
              <button
                onClick={() => scrollTo('#labs', -56)}
                className="inline-flex items-center gap-2 rounded-full border border-[#56CEE0]/40 bg-[#56CEE0]/7 px-5 py-3 font-mono-tech text-xs text-[#56CEE0] transition hover:bg-[#56CEE0]/14"
              >
                <FlaskConical className="h-3.5 w-3.5" /> Try live labs
              </button>
            </div>

            {/* Quiet hairline key figures */}
            <dl className="hero-stagger mt-10 grid grid-cols-3 gap-6 border-t border-white/10 pt-6">
              <div>
                <dd className="font-mono-tech text-2xl font-semibold tabular-nums text-[#F0ECE3]">
                  {PROJECTS.length}
                </dd>
                <dt className="mt-1 font-mono-tech text-[10px] text-[#6A7180]">Audited builds</dt>
              </div>
              <div>
                <dd className="font-mono-tech text-2xl font-semibold tabular-nums text-[#38C985]">
                  9.77M
                </dd>
                <dt className="mt-1 font-mono-tech text-[10px] text-[#6A7180]">0-error LED bits</dt>
              </div>
              <div>
                <dd className="font-mono-tech text-2xl font-semibold tabular-nums text-[#D8A85C]">
                  121/121
                </dd>
                <dt className="mt-1 font-mono-tech text-[10px] text-[#6A7180]">RTL pass count</dt>
              </div>
            </dl>
          </div>

          <div className="hero-stage-shell lg:col-span-7">
            <ArtifactStage3D />
          </div>
        </div>
      </section>

      {/* Subtle Proof Marquee */}
      <div className="overflow-hidden border-y border-white/8 bg-[#090B10] py-3.5">
        <div className="animate-marquee flex w-max gap-12 whitespace-nowrap font-mono-tech text-[11px] text-[#9AA0AD]">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <span key={i} className="flex items-center gap-4">
              <span className="h-1 w-1 rounded-full bg-[#D8A85C]" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Video Reel Theater */}
      <VideoTheater videoRef={videoRef} />

      {/* Flagship Editorial Showcase — Asymmetric Swiss Bands with ScrollTrigger Reveals & Parallax */}
      <div id="flagships">
        {featured.map((p, idx) => {
          const light = idx % 2 === 1;
          const isChartMain = p.id === 'pratyaksh-framework';
          return (
            <section
              key={p.id}
              className={`flagship-band border-t ${
                light ? 'paper-grid border-black/10' : 'atelier-dark border-white/8'
              } py-24 md:py-32`}
            >
              <div className="mx-auto max-w-[1400px] px-5 md:px-12">
                <div
                  className={`grid items-center gap-12 lg:grid-cols-12 ${
                    idx % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''
                  }`}
                >
                  {/* Copy & Ruled Spec Column */}
                  <div className="lg:col-span-5">
                    <div className="reveal-item flex flex-wrap items-center gap-2.5">
                      <span
                        className={`font-mono-tech text-[11px] font-semibold tabular-nums ${
                          light ? 'text-[#8A5E14]' : 'text-[#D8A85C]'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')} / 05
                      </span>
                      <TierBadge tier={p.tier} light={light} />
                      <span
                        className={`font-mono-tech text-[10px] ${
                          light ? 'text-[#525866]' : 'text-[#6A7180]'
                        }`}
                      >
                        {p.date}
                      </span>
                    </div>

                    <h2
                      className={`reveal-item mt-4 text-3xl font-semibold leading-[1.06] tracking-tight md:text-[42px] ${
                        light ? 'text-[#111318]' : 'text-[#F0ECE3]'
                      }`}
                    >
                      {p.name}
                    </h2>
                    <p
                      className={`reveal-item font-serif-editorial mt-2 text-2xl italic ${
                        light ? 'text-[#8A5E14]' : 'text-[#D8A85C]'
                      }`}
                    >
                      {p.tagline}
                    </p>
                    <p
                      className={`reveal-item mt-5 text-[15px] leading-relaxed ${
                        light ? 'text-[#2D3340]' : 'text-[#CBD1DC]'
                      }`}
                    >
                      {p.summary}
                    </p>

                    {/* Open Hairline-Ruled Spec Table (no card box clutter!) */}
                    <dl
                      className={`reveal-item mt-7 grid grid-cols-2 gap-x-6 gap-y-4 border-y py-5 ${
                        light ? 'border-black/14' : 'border-white/10'
                      }`}
                    >
                      {p.metrics.slice(0, 4).map((m) => (
                        <div key={m.label}>
                          <dt
                            className={`font-mono-tech text-[10px] ${
                              light ? 'text-[#5C6370]' : 'text-[#6A7180]'
                            }`}
                          >
                            {m.label}
                          </dt>
                          <dd
                            className={`mt-1 font-mono-tech text-xs font-semibold tabular-nums ${
                              light ? 'text-[#111318]' : 'text-[#F0ECE3]'
                            }`}
                          >
                            {m.value}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    {p.caveat && (
                      <p
                        className={`reveal-item mt-5 border-l-2 pl-3.5 text-xs leading-relaxed ${
                          light
                            ? 'border-[#0B7A8C] text-[#383E4A]'
                            : 'border-[#56CEE0] text-[#9AA0AD]'
                        }`}
                      >
                        <strong className={light ? 'text-[#0B7A8C]' : 'text-[#56CEE0]'}>
                          Verification note:
                        </strong>{' '}
                        {p.caveat}
                      </p>
                    )}

                    <div className="reveal-item mt-7 flex flex-wrap gap-3">
                      {p.videoTimestamp !== undefined && (
                        <button
                          onClick={() => jumpToVideo(p.videoTimestamp!)}
                          className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-mono-tech text-[11px] font-semibold transition ${
                            light
                              ? 'bg-[#111318] text-[#F0ECE3] hover:bg-[#8A5E14]'
                              : 'bg-[#D8A85C] text-[#050608] hover:bg-[#e7bd79]'
                          }`}
                        >
                          <Play className="h-3 w-3 fill-current" /> Watch chapter
                        </button>
                      )}
                      {p.repoUrl && (
                        <a
                          href={p.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className={`inline-flex items-center gap-1.5 rounded-full border px-5 py-2.5 font-mono-tech text-[11px] transition ${
                            light
                              ? 'border-black/20 text-[#111318] hover:border-[#8A5E14] hover:text-[#8A5E14]'
                              : 'border-white/18 text-[#F0ECE3] hover:border-[#D8A85C] hover:text-[#D8A85C]'
                          }`}
                        >
                          Source repo <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Asymmetric Visual Plate Column */}
                  <div className="lg:col-span-7">
                    <div className="grid gap-4 sm:grid-cols-12">
                      <div
                        className={`plate-curtain overflow-hidden rounded-2xl border sm:col-span-12 ${
                          light
                            ? 'border-black/12 bg-white shadow-[0_24px_60px_rgba(17,19,24,0.12)]'
                            : 'border-white/10 bg-[#0B0E14] shadow-[0_24px_60px_rgba(0,0,0,0.45)]'
                        }`}
                      >
                        <img
                          src={p.images[0]}
                          alt={p.name}
                          loading="lazy"
                          className={`max-h-[420px] w-full ${
                            isChartMain ? 'bg-white object-contain p-3' : 'object-cover'
                          }`}
                        />
                      </div>
                      {p.images.slice(1, 3).map((im, k) => (
                        <div
                          key={k}
                          className={`overflow-hidden rounded-xl border sm:col-span-6 ${
                            light ? 'border-black/12 bg-white' : 'border-white/10 bg-[#0B0E14]'
                          }`}
                        >
                          <img
                            src={im}
                            alt={`${p.name} plate ${k + 2}`}
                            loading="lazy"
                            className={`parallax-img h-48 w-full ${
                              p.id === 'pratyaksh-framework' || im.endsWith('.png')
                                ? 'bg-[#0D1016] object-contain p-1.5'
                                : 'object-cover'
                            }`}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Scrubbed Typographic Statement Band */}
      <section
        id="manifesto"
        className="border-t border-white/10 bg-[#050608] py-28 md:py-40"
      >
        <div className="mx-auto max-w-[1200px] px-5 md:px-12">
          <div className="space-y-2 text-3xl font-semibold leading-[1.12] tracking-[-0.025em] text-[#F0ECE3] sm:text-5xl md:text-6xl">
            <div className="statement-line">Every equation linked to real simulation.</div>
            <div className="statement-line text-[#D8A85C]">Every benchmark audited against raw logs.</div>
            <div className="statement-line">Every hardware failure documented openly.</div>
          </div>
          <p className="mt-8 max-w-xl font-mono-tech text-xs text-[#6A7180]">
            Test the real systems directly in your browser below — zero pre-recorded fakes.
          </p>
        </div>
      </section>

      {/* Interactive Live Labs */}
      <section id="labs" className="atelier-dark border-t border-white/10 py-24 md:py-32">
        <div className="mx-auto max-w-[1400px] px-5 md:px-12">
          <div className="section-reveal mb-12 max-w-2xl">
            <div className="flex items-center gap-2 font-mono-tech text-[11px] text-[#56CEE0]">
              <FlaskConical className="h-3.5 w-3.5" /> Interactive workbench
            </div>
            <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-[#F0ECE3] md:text-5xl">
              Run the math, sound, and compiler
            </h2>
            <p className="mt-3 text-[15px] text-[#9AA0AD]">
              Live client-side implementations running the exact equations, frequency tables, and INI grammar from the repositories.
            </p>
          </div>
          <div className="space-y-7">
            <div className="lab-panel"><PratyakshOdeLab /></div>
            <div className="lab-panel"><DhunModemLab /></div>
            <div className="lab-panel"><LipiDslLab /></div>
          </div>
        </div>
      </section>

      {/* Pinned Horizontal Cinema Showcase (Desktop) / Responsive Grid (Mobile) */}
      <CinemaShowcase onJumpVideo={jumpToVideo} />

      {/* Complete 27-Build Filterable Archive + Case Study Drawer */}
      <ArchiveSection onJumpVideo={jumpToVideo} />

      {/* Engineering Timeline */}
      <section id="timeline" className="border-t border-white/10 bg-[#050608] py-24 md:py-32">
        <div className="mx-auto max-w-[1400px] px-5 md:px-12">
          <div className="section-reveal mb-12 max-w-2xl">
            <p className="font-mono-tech text-[11px] text-[#D8A85C]">
              Chronology · Sep 2025 → Dec 2026
            </p>
            <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-[#F0ECE3] md:text-5xl">
              Fifteen months of compounding builds
            </h2>
          </div>
          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {TIMELINE.map((t, i) => (
              <div
                key={i}
                className="timeline-card border-t border-white/16 pt-5 transition hover:border-[#D8A85C]"
              >
                <div className="flex items-center justify-between font-mono-tech text-[11px] tabular-nums">
                  <span className="font-semibold text-[#D8A85C]">{t.date}</span>
                  <span className="text-[#6A7180]">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="mt-3 text-base font-semibold text-[#F0ECE3]">{t.title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-[#9AA0AD]">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 18-Page PDF Dossier */}
      <PdfSection />

      {/* Clean Editorial Footer */}
      <footer className="border-t border-white/10 bg-[#050608] py-20">
        <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-10 px-5 md:flex-row md:items-end md:px-12">
          <div>
            <p className="font-mono-tech text-[11px] text-[#D8A85C]">
              Pratyaksh Raj · Maker Portfolio 2026
            </p>
            <div className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-[#F0ECE3] sm:text-4xl">
              Build from first principles. Verify with real physics.
            </div>
            <p className="mt-4 max-w-xl font-mono-tech text-[11px] leading-relaxed text-[#6A7180]">
              Every metric, CAD model, verification log, and caveat audited directly from local repositories on Dec 28, 2026. Zero personal documents or secrets included.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://github.com/Pratyaksh3142/Projects-Pratyaksh-"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#D8A85C] px-5 py-2.5 font-mono-tech text-xs font-semibold text-[#050608] transition hover:bg-[#e7bd79]"
            >
              <GitBranch className="h-3.5 w-3.5" /> Portfolio repo
            </a>
            <a
              href="https://doi.org/10.5281/zenodo.23012055"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/16 bg-white/[0.03] px-5 py-2.5 font-mono-tech text-xs text-[#F0ECE3] transition hover:border-[#D8A85C] hover:text-[#D8A85C]"
            >
              Zenodo DOI <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="./media/Pratyaksh_Raj_Maker_Portfolio.pdf"
              download
              className="inline-flex items-center gap-2 rounded-full border border-white/16 bg-white/[0.03] px-5 py-2.5 font-mono-tech text-xs text-[#F0ECE3] transition hover:border-[#56CEE0] hover:text-[#56CEE0]"
            >
              <Download className="h-3.5 w-3.5" /> PDF
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
