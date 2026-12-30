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
  Sparkles,
  Waves,
} from 'lucide-react';
import { AmbientField3D } from './components/AmbientField3D';
import { ArtifactStage3D } from './components/ArtifactStage3D';
import { DepthCard3D } from './components/DepthCard3D';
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
    <div className="relative min-h-screen bg-[#040711] text-[#F1F5F9]">
      {/* Full-viewport living sapphire/indigo WebGL 3D optical field */}
      <AmbientField3D />

      <div className="relative z-10">
        <ScrollProgressHUD onNavigate={(id) => scrollTo(id, -60)} />

        {/* Minimal Architectural Header */}
        <header className="sticky top-0 z-40 border-b border-[#94B8FF]/14 bg-[#040711]/76 backdrop-blur-xl">
          <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-3.5 md:px-12">
            <button
              onClick={() => scrollTo('#top', 0)}
              className="flex items-center gap-2.5 text-left"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-md border border-[#38BDF8]/55 bg-[#38BDF8]/12 font-mono-tech text-[11px] font-semibold text-[#7DD3FC] shadow-[0_0_16px_rgba(56,189,248,0.28)]">
                PR
              </span>
              <span className="font-mono-tech text-xs font-medium tracking-[0.08em] text-[#F1F5F9]">
                Pratyaksh Raj
              </span>
            </button>

            <nav className="hidden items-center gap-7 font-mono-tech text-[11px] text-[#94A3B8] md:flex">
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
                  className="transition hover:text-[#7DD3FC]"
                >
                  {label}
                </button>
              ))}
            </nav>

            <a
              href="https://github.com/Pratyaksh3142/Projects-Pratyaksh-"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#94B8FF]/22 bg-[#0B1325]/65 px-3.5 py-1.5 font-mono-tech text-[11px] text-[#F1F5F9] transition hover:border-[#38BDF8] hover:text-[#7DD3FC]"
            >
              <GitBranch className="h-3.5 w-3.5" /> GitHub
            </a>
          </div>
        </header>

        {/* HERO — Unified midnight sapphire optical space */}
        <section
          id="top"
          className="atelier-dark relative overflow-hidden pb-16 pt-12 md:pb-24 md:pt-16"
        >
          <div className="animate-aura pointer-events-none absolute -left-32 -top-10 h-[560px] w-[560px] rounded-full bg-[#38BDF8]/16 blur-[155px]" />
          <div
            className="animate-aura pointer-events-none absolute -right-36 top-28 h-[520px] w-[520px] rounded-full bg-[#818CF8]/14 blur-[165px]"
            style={{ animationDelay: '-5s' }}
          />

          <div className="relative mx-auto grid max-w-[1400px] items-center gap-12 px-5 md:px-12 lg:grid-cols-12">
            <div className="hero-copy-parallax lg:col-span-5">
              <p className="hero-stagger inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/35 bg-[#38BDF8]/10 px-3 py-1 font-mono-tech text-[11px] text-[#7DD3FC] backdrop-blur-sm">
                <Sparkles className="h-3 w-3" /> Maker Portfolio · 2025 – 2026
              </p>
              <h1 className="hero-stagger mt-5 text-5xl font-semibold leading-[0.94] tracking-[-0.03em] text-[#F1F5F9] sm:text-6xl xl:text-[74px]">
                Pratyaksh Raj
              </h1>
              <p className="hero-stagger font-serif-editorial mt-2 text-3xl italic text-[#7DD3FC] sm:text-4xl">
                Pradyut, Pratyaksh, Chakra, and Dhun
              </p>
              <p className="hero-stagger mt-6 max-w-md text-[15px] leading-relaxed text-[#CBD5E1]">
                Four primary engineering builds spanning physical optical computing &amp; SystemVerilog silicon
                (<strong className="text-[#F1F5F9]">Pradyut</strong>), formally proven numerical solvers
                (<strong className="text-[#F1F5F9]">The Pratyaksh Framework</strong>), leak-audited fraud AI
                &amp; zero-knowledge <span className="font-mono-tech text-[13px] text-[#7DD3FC]">.lipi</span> swarms
                (<strong className="text-[#F1F5F9]">CHAKRA</strong>), and near-ultrasonic acoustic networking
                (<strong className="text-[#F1F5F9]">Dhun</strong>).
              </p>

              <div className="hero-stagger mt-8 flex flex-wrap gap-3">
                <button
                  onClick={() => scrollTo('#main-works', -56)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#38BDF8] px-6 py-3 font-mono-tech text-xs font-semibold text-[#040711] shadow-[0_10px_30px_rgba(56,189,248,0.34)] transition hover:bg-[#7DD3FC]"
                >
                  Explore main builds
                </button>
                <button
                  onClick={() => scrollTo('#labs', -56)}
                  className="inline-flex items-center gap-2 rounded-full border border-[#818CF8]/45 bg-[#818CF8]/10 px-5 py-3 font-mono-tech text-xs text-[#C7D2FE] backdrop-blur-sm transition hover:bg-[#818CF8]/20"
                >
                  <FlaskConical className="h-3.5 w-3.5" /> Try live labs
                </button>
                <button
                  onClick={() => scrollTo('#dossier', -56)}
                  className="inline-flex items-center gap-2 rounded-full border border-[#94B8FF]/22 bg-[#0B1325]/65 px-5 py-3 font-mono-tech text-xs text-[#F1F5F9] backdrop-blur-sm transition hover:border-[#38BDF8] hover:text-[#7DD3FC]"
                >
                  <BookOpen className="h-3.5 w-3.5" /> PDF dossier
                </button>
              </div>

              {/* Unified restrained KPI palette — crisp platinum figures, sky micro-labels */}
              <dl className="hero-stagger depth-perspective mt-10 grid grid-cols-3 gap-3.5 border-t border-[#94B8FF]/14 pt-6">
                <DepthCard3D maxTilt={7} glareOpacity={0.2} glareColor="rgba(56,189,248,0.48)" className="rounded-xl border border-[#94B8FF]/16 bg-[#091224]/78 p-3 backdrop-blur-md">
                  <dd className="font-mono-tech text-xl font-semibold tabular-nums text-[#F1F5F9] sm:text-2xl">
                    <CountValue target={9.77} decimals={2} suffix="M" />
                  </dd>
                  <dt className="mt-1 font-mono-tech text-[10px] text-[#7DD3FC]">0-error LED bits</dt>
                </DepthCard3D>
                <DepthCard3D maxTilt={7} glareOpacity={0.2} glareColor="rgba(56,189,248,0.48)" className="rounded-xl border border-[#94B8FF]/16 bg-[#091224]/78 p-3 backdrop-blur-md">
                  <dd className="font-mono-tech text-xl font-semibold tabular-nums text-[#F1F5F9] sm:text-2xl">
                    <CountValue target={121} decimals={0} suffix="/121" />
                  </dd>
                  <dt className="mt-1 font-mono-tech text-[10px] text-[#7DD3FC]">PRADYUT RTL pass</dt>
                </DepthCard3D>
                <DepthCard3D maxTilt={7} glareOpacity={0.2} glareColor="rgba(129,140,248,0.48)" className="rounded-xl border border-[#94B8FF]/16 bg-[#091224]/78 p-3 backdrop-blur-md">
                  <dd className="font-mono-tech text-xl font-semibold tabular-nums text-[#F1F5F9] sm:text-2xl">
                    <CountValue target={0.9982} decimals={4} />
                  </dd>
                  <dt className="mt-1 font-mono-tech text-[10px] text-[#A5B4FC]">CHAKRA AUROC</dt>
                </DepthCard3D>
              </dl>
            </div>

            <div className="hero-stage-shell hero-stage-parallax lg:col-span-7">
              <ArtifactStage3D />
            </div>
          </div>

          <button
            onClick={() => scrollTo('#main-works', -56)}
            className="scroll-cue mx-auto mt-10 hidden items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#94A3B8] transition hover:text-[#7DD3FC] md:flex"
          >
            Scroll to explore in depth <ChevronDown className="h-3.5 w-3.5" />
          </button>
        </section>

        {/* Proof Ticker */}
        <div className="overflow-hidden border-y border-[#94B8FF]/12 bg-[#060D1D]/82 py-3.5 backdrop-blur-md">
          <div className="animate-marquee flex w-max gap-12 whitespace-nowrap font-mono-tech text-[11px] text-[#94A3B8]">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
              <span key={i} className="flex items-center gap-4">
                <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8] shadow-[0_0_8px_#38BDF8]" />
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* MAIN WORKS — Continuous tonal sapphire bays over living 3D optical space */}
        <div id="main-works">
          {MAIN_PROJECTS.map((p, idx) => {
            const alt = idx % 2 === 1;
            const isChartMain = p.id === 'pratyaksh-framework' || p.id === 'chakra';
            const auraColor = alt ? 'bg-[#818CF8]/14' : 'bg-[#38BDF8]/13';

            return (
              <section
                key={p.id}
                className={`flagship-band relative overflow-hidden border-t border-[#94B8FF]/12 ${
                  alt ? 'paper-grid' : 'atelier-dark'
                } py-24 md:py-32`}
              >
                {/* Ambient breathing sapphire/indigo optical aura */}
                <div
                  aria-hidden="true"
                  className={`animate-aura pointer-events-none absolute ${
                    idx % 2 === 0 ? '-right-36 top-16' : '-left-32 bottom-10'
                  } h-[460px] w-[460px] rounded-full ${auraColor} blur-[150px]`}
                />

                {/* Monumental translucent parallax index watermark */}
                <div
                  aria-hidden="true"
                  className={`depth-watermark pointer-events-none absolute select-none font-serif-editorial italic leading-none ${
                    idx % 2 === 0 ? 'left-4 top-8 md:left-10' : 'right-4 top-8 md:right-10'
                  } text-[140px] md:text-[230px] text-[#7DD3FC]/[0.05]`}
                >
                  0{idx + 1}
                </div>

                <div className="relative z-10 mx-auto max-w-[1400px] px-5 md:px-12">
                  <div
                    className={`grid items-center gap-12 lg:grid-cols-12 ${
                      alt ? 'lg:[&>*:first-child]:order-2' : ''
                    }`}
                  >
                    <div className="lg:col-span-5">
                      <div className="reveal-item flex flex-wrap items-center gap-2.5">
                        <span className="font-mono-tech text-[11px] font-semibold tabular-nums text-[#7DD3FC]">
                          Main {String(idx + 1).padStart(2, '0')} / {String(MAIN_PROJECTS.length).padStart(2, '0')}
                        </span>
                        <TierBadge tier={p.tier} />
                        <span className="font-mono-tech text-[10px] text-[#94A3B8]">
                          {p.date}
                        </span>
                      </div>

                      <h2 className="reveal-item mt-4 text-3xl font-semibold leading-[1.06] tracking-tight text-[#F1F5F9] md:text-[42px]">
                        {p.name}
                      </h2>
                      <p className="reveal-item font-serif-editorial mt-2 text-2xl italic text-[#A5B4FC]">
                        {p.tagline}
                      </p>
                      <p className="reveal-item mt-5 text-[15px] leading-relaxed text-[#CBD5E1]">
                        {p.summary}
                      </p>

                      <dl className="reveal-item mt-7 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-[#94B8FF]/14 py-5">
                        {p.metrics.slice(0, 6).map((m) => (
                          <div key={m.label}>
                            <dt className="font-mono-tech text-[10px] text-[#94A3B8]">
                              {m.label}
                            </dt>
                            <dd className="mt-1 font-mono-tech text-xs font-semibold tabular-nums text-[#F1F5F9]">
                              {m.value}
                            </dd>
                          </div>
                        ))}
                      </dl>

                      {p.caveat && (
                        <p className="reveal-item mt-5 border-l-2 border-[#38BDF8]/70 pl-3.5 text-xs leading-relaxed text-[#94A3B8]">
                          <strong className="text-[#7DD3FC]">Verification note:</strong> {p.caveat}
                        </p>
                      )}

                      <div className="reveal-item mt-7 flex flex-wrap gap-3">
                        {p.videoTimestamp !== undefined && (
                          <button
                            onClick={() => jumpToVideo(p.videoTimestamp!)}
                            className="inline-flex items-center gap-2 rounded-full bg-[#38BDF8] px-5 py-2.5 font-mono-tech text-[11px] font-semibold text-[#040711] shadow-[0_8px_24px_rgba(56,189,248,0.28)] transition hover:bg-[#7DD3FC]"
                          >
                            <Play className="h-3 w-3 fill-current" /> Watch chapter
                          </button>
                        )}
                        {p.id === 'dhun-modem' && (
                          <button
                            onClick={() => scrollTo('#labs', -56)}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#818CF8]/45 bg-[#818CF8]/10 px-5 py-2.5 font-mono-tech text-[11px] text-[#C7D2FE] transition hover:bg-[#818CF8]/20"
                          >
                            <Waves className="h-3.5 w-3.5" /> Play live modem
                          </button>
                        )}
                        {p.repoUrl && (
                          <a
                            href={p.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#94B8FF]/22 bg-[#0B1325]/65 px-5 py-2.5 font-mono-tech text-[11px] text-[#F1F5F9] transition hover:border-[#38BDF8] hover:text-[#7DD3FC]"
                          >
                            Source repo <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Visual Stage Column */}
                    <div className="depth-perspective relative lg:col-span-7">
                      {/* Floating parallax proof chip */}
                      <div className="depth-chip pointer-events-none absolute -top-9 right-4 z-30 hidden rounded-xl border border-[#38BDF8]/40 bg-[#070E1E]/92 px-3.5 py-2 shadow-[0_18px_42px_rgba(2,6,23,0.68)] backdrop-blur-md sm:block">
                        <div className="font-mono-tech text-sm font-semibold tabular-nums text-[#F1F5F9]">
                          {p.headlineMetric}
                        </div>
                        <div className="font-mono-tech text-[9px] text-[#7DD3FC]">
                          {p.headlineLabel}
                        </div>
                      </div>

                      {p.id === 'chakra' ? (
                        <div className="space-y-4">
                          <DepthCard3D
                            maxTilt={4.5}
                            glareOpacity={0.12}
                            glareColor="rgba(56,189,248,0.4)"
                            className="plate-curtain chart-mat rounded-2xl p-4"
                          >
                            <img
                              src="./assets/chakra_roc.png"
                              alt="CHAKRA ROC curve"
                              className="mx-auto max-h-[300px] w-full object-contain"
                            />
                          </DepthCard3D>
                          <DepthCard3D
                            maxTilt={3.5}
                            glareOpacity={0.12}
                            glareColor="rgba(129,140,248,0.42)"
                            className="glass-rim rounded-2xl border border-[#94B8FF]/18 bg-[#070E1E]/92 p-5 text-[#E2E8F0]"
                          >
                            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[10px] text-[#7DD3FC]">
                              <span className="flex items-center gap-1.5">
                                <ShieldCheck className="h-3.5 w-3.5" /> 7-Agent Zero-Knowledge .lipi Swarm
                              </span>
                              <span className="flex items-center gap-1.5 text-[#A5B4FC]">
                                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#2DD4BF]" />
                                ~80% fewer tokens vs JSON
                              </span>
                            </div>

                            {/* Living animated pipeline track */}
                            <div className="relative mb-3 h-[2px] w-full overflow-hidden rounded-full bg-[#94B8FF]/14">
                              <div className="signal-dot h-full w-24 rounded-full bg-gradient-to-r from-transparent via-[#38BDF8] to-[#818CF8]" />
                            </div>

                            <div className="grid grid-cols-2 gap-2 font-mono-tech text-[10px] sm:grid-cols-4">
                              {[
                                ['1. Security', 'Vault PII → [ENT_XX]', 'border-[#2DD4BF]/35'],
                                ['2. DB + OSINT', 'Parallel lookup', 'border-[#38BDF8]/35'],
                                ['3. Fraud ML', 'CatBoost v10 (651 feat)', 'border-[#818CF8]/35'],
                                ['4. SHAP + SAR', 'TreeSHAP → GenUI', 'border-[#94B8FF]/20'],
                              ].map(([step, note, bdr]) => (
                                <div key={step} className={`rounded-lg border bg-[#040711] p-2.5 ${bdr}`}>
                                  <div className="font-semibold text-[#F1F5F9]">{step}</div>
                                  <div className="mt-1 text-[#94A3B8]">{note}</div>
                                </div>
                              ))}
                            </div>
                            <pre className="mt-3 overflow-x-auto rounded-lg border border-[#94B8FF]/12 bg-[#040711] p-3 font-mono-tech text-[10px] leading-relaxed text-[#BAE6FD]">
                              {p.codeSnippet?.body}
                            </pre>
                          </DepthCard3D>
                        </div>
                      ) : p.id === 'dhun-modem' ? (
                        <div className="space-y-4">
                          <DepthCard3D
                            maxTilt={4.5}
                            glareOpacity={0.14}
                            glareColor="rgba(56,189,248,0.45)"
                            className="plate-curtain glass-rim rounded-2xl border border-[#94B8FF]/18 bg-[#091224]/92 p-6"
                          >
                            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[10px] text-[#7DD3FC]">
                              <span className="flex items-center gap-2">
                                Dual-Tone 16-MFSK Packet Frame (CRC-16-CCITT · 0x1021)
                                <span className="inline-flex items-center gap-1 rounded border border-[#2DD4BF]/35 bg-[#2DD4BF]/10 px-1.5 py-0.5 text-[9px] text-[#5EEAD4]">
                                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#2DD4BF]" />
                                  16.8–19.45 kHz
                                </span>
                              </span>
                            </div>

                            {/* Living GPU-composited sapphire/indigo harmonic carrier spectrum */}
                            <div
                              aria-hidden="true"
                              className="mb-5 flex h-14 items-end gap-[3px] rounded-xl border border-[#94B8FF]/14 bg-[#040711] px-3 py-2"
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
                                        ? 'linear-gradient(to top, rgba(56,189,248,0.22), #38BDF8)'
                                        : 'linear-gradient(to top, rgba(129,140,248,0.24), #818CF8)',
                                  }}
                                />
                              ))}
                            </div>

                            <div className="grid grid-cols-2 gap-2 font-mono-tech text-[10px] sm:grid-cols-4">
                              {[
                                ['SYNC 1', '16.80 kHz · 55 ms', 'border-[#38BDF8]/45 text-[#7DD3FC]'],
                                ['SYNC 2', '19.35 kHz · 55 ms', 'border-[#38BDF8]/45 text-[#7DD3FC]'],
                                ['SOF + HDR', '0x53 · ver/len (4 B)', 'border-[#818CF8]/45 text-[#C7D2FE]'],
                                ['DATA + CRC', 'Band A+B · 16-bit', 'border-[#2DD4BF]/45 text-[#5EEAD4]'],
                              ].map(([a, b, cls]) => (
                                <div key={a} className={`rounded-lg border bg-[#040711] p-3 ${cls}`}>
                                  <div className="font-semibold">{a}</div>
                                  <div className="mt-1 text-[#CBD5E1]">{b}</div>
                                </div>
                              ))}
                            </div>
                            <div className="mt-5 border-t border-[#94B8FF]/12 pt-4 text-xs leading-relaxed text-[#94A3B8]">
                              <strong className="text-[#F1F5F9]">Why we pivoted from Arduino HC-SR04:</strong>{' '}
                              Onboard rangefinder firmware locked bursts to 8 cycles and blocked <span className="font-mono-tech">pulseIn()</span> for 16 ms. Moving the entire PHY into Web Audio Goertzel DSP unlocked cross-platform Mac &amp; phone air-gapped transfer with zero extra hardware.
                            </div>
                          </DepthCard3D>
                          <div className="glass-rim overflow-hidden rounded-xl border border-[#94B8FF]/16 bg-[#050B18]/95">
                            <pre className="overflow-x-auto p-5 font-mono-tech text-[11px] leading-relaxed text-[#BAE6FD]">
                              {p.codeSnippet?.body}
                            </pre>
                          </div>
                        </div>
                      ) : (
                        <div className="grid gap-4 sm:grid-cols-12">
                          <DepthCard3D
                            maxTilt={4.2}
                            glareOpacity={0.14}
                            glareColor={alt ? 'rgba(129,140,248,0.42)' : 'rgba(56,189,248,0.45)'}
                            className={`plate-curtain rounded-2xl sm:col-span-12 ${
                              isChartMain
                                ? 'chart-mat'
                                : 'glass-rim border border-[#94B8FF]/18 bg-[#091224]/92'
                            }`}
                          >
                            <img
                              src={p.images[0]}
                              alt={p.name}
                              loading="lazy"
                              className={`max-h-[420px] w-full ${
                                isChartMain ? 'object-contain p-3' : 'object-cover'
                              }`}
                            />
                          </DepthCard3D>
                          {p.images.slice(1, 3).map((im, k) => (
                            <DepthCard3D
                              key={k}
                              maxTilt={5}
                              glareOpacity={0.12}
                              className="glass-rim rounded-xl border border-[#94B8FF]/16 bg-[#091224]/92 sm:col-span-6"
                            >
                              <img
                                src={im}
                                alt={`${p.name} plate ${k + 2}`}
                                loading="lazy"
                                className={`parallax-img h-48 w-full ${
                                  p.id === 'pratyaksh-framework' || im.endsWith('.png')
                                    ? 'bg-[#060D1C] object-contain p-1.5'
                                    : 'object-cover'
                                }`}
                              />
                            </DepthCard3D>
                          ))}
                          {p.id === 'pratyaksh-framework' && p.codeSnippet && (
                            <div className="glass-rim flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#94B8FF]/18 bg-[#060D1C]/95 px-5 py-4 sm:col-span-12">
                              <pre className="overflow-x-auto font-mono-tech text-[11px] leading-relaxed text-[#BAE6FD]">
                                {p.codeSnippet.body}
                              </pre>
                              <div className="rounded-lg border border-[#2DD4BF]/35 bg-[#2DD4BF]/10 px-3.5 py-2 text-right font-mono-tech">
                                <div className="flex items-center justify-end gap-1.5 text-[10px] text-[#5EEAD4]">
                                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#2DD4BF]" />
                                  Asymptotically bounded
                                </div>
                                <div className="mt-0.5 text-sm font-semibold text-[#F1F5F9]">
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

        {/* Scrubbed 3D Perspective Ethos Statement */}
        <section
          id="manifesto"
          className="atelier-deep relative overflow-hidden border-t border-[#94B8FF]/12 py-28 md:py-36"
        >
          <div className="mx-auto max-w-[1200px] px-5 md:px-12">
            <div className="manifesto-rule mb-12 h-[1px] w-full origin-center bg-gradient-to-r from-transparent via-[#38BDF8]/70 to-transparent" />
            <div className="depth-perspective space-y-2 text-3xl font-semibold leading-[1.12] tracking-[-0.025em] text-[#F1F5F9] sm:text-5xl md:text-6xl">
              <div className="statement-line">Every equation linked to real simulation.</div>
              <div className="statement-line text-[#7DD3FC]">Every benchmark audited against raw logs.</div>
              <div className="statement-line">Every hardware failure documented openly.</div>
            </div>
            <div className="manifesto-rule mt-12 h-[1px] w-full origin-center bg-gradient-to-r from-transparent via-[#818CF8]/65 to-transparent" />
          </div>
        </section>

        {/* Interactive Live Labs */}
        <section id="labs" className="atelier-dark border-t border-[#94B8FF]/12 py-24 md:py-32">
          <div className="mx-auto max-w-[1400px] px-5 md:px-12">
            <div className="section-reveal mb-12 max-w-2xl">
              <div className="flex items-center gap-2 font-mono-tech text-[11px] text-[#7DD3FC]">
                <FlaskConical className="h-3.5 w-3.5" /> Interactive workbench
              </div>
              <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-[#F1F5F9] md:text-5xl">
                Test Pratyaksh, Dhun, and .lipi live
              </h2>
            </div>
            <div className="space-y-7">
              <div className="lab-panel glass-rim rounded-2xl"><PratyakshOdeLab /></div>
              <div className="lab-panel glass-rim rounded-2xl"><DhunModemLab /></div>
              <div className="lab-panel glass-rim rounded-2xl"><LipiDslLab /></div>
            </div>
          </div>
        </section>

        {/* SECONDARY FOCUS — Cohesive lifted sapphire glass bay (NO jarring cream jump!) */}
        <section id="secondary" className="paper-grid relative z-10 border-t border-[#94B8FF]/14 py-24 md:py-28">
          <div className="mx-auto max-w-[1400px] px-5 md:px-12">
            <div className="section-reveal mb-12 max-w-2xl">
              <p className="font-mono-tech text-[11px] text-[#7DD3FC]">
                Also featured · secondary highlights
              </p>
              <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-[#F1F5F9] md:text-5xl">
                Dhara and Samvaad
              </h2>
              <p className="mt-3 text-[15px] text-[#CBD5E1]">
                Concise overviews of two private-repository platforms supporting the wider ecosystem.
              </p>
            </div>

            <div className="depth-perspective grid gap-8 lg:grid-cols-2">
              {SECONDARY_PROJECTS.map((p) => (
                <div key={p.id} className="secondary-float flex">
                  <DepthCard3D
                    as="article"
                    maxTilt={4}
                    glareOpacity={0.14}
                    glareColor="rgba(56,189,248,0.42)"
                    className="glass-rim flex w-full flex-col rounded-2xl border border-[#94B8FF]/18 bg-[#091224]/86 backdrop-blur-md"
                  >
                    <div className="aspect-[16/9] w-full overflow-hidden border-b border-[#94B8FF]/14 bg-[#050B18]">
                      <img
                        src={p.images[0]}
                        alt={p.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6 md:p-7">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <TierBadge tier={p.tier} />
                        <span className="font-mono-tech text-[10px] text-[#94A3B8]">{p.date}</span>
                      </div>
                      <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[#F1F5F9]">
                        {p.name}
                      </h3>
                      <p className="font-serif-editorial mt-1 text-xl italic text-[#A5B4FC]">
                        {p.tagline}
                      </p>
                      <p className="mt-3 text-[13.5px] leading-relaxed text-[#CBD5E1]">
                        {p.summary}
                      </p>
                      <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-[#94B8FF]/14 pt-4 font-mono-tech text-[11px]">
                        {p.metrics.map((m) => (
                          <div key={m.label}>
                            <dt className="text-[9.5px] text-[#94A3B8]">{m.label}</dt>
                            <dd className="mt-0.5 font-semibold text-[#F1F5F9]">{m.value}</dd>
                          </div>
                        ))}
                      </dl>
                      {p.caveat && (
                        <p className="mt-4 border-l-2 border-[#38BDF8]/70 pl-3 text-[11px] leading-relaxed text-[#94A3B8]">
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
        <div className="atelier-dark border-t border-[#38BDF8]/28 py-10">
          <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4 px-5 md:px-12">
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#7DD3FC]">
              Extended Archive · Outside the Main Focus
            </div>
            <div className="font-mono-tech text-[11px] text-[#94A3B8]">
              {OTHER_PROJECTS.length} additional builds stored under projects/other/
            </div>
          </div>
        </div>

        {/* OTHER PROJECTS */}
        <ArchiveSection onJumpVideo={jumpToVideo} />

        {/* Pinned Horizontal Cinema Gallery */}
        <CinemaShowcase onJumpVideo={jumpToVideo} />

        {/* Engineering Timeline */}
        <section id="timeline" className="atelier-dark border-t border-[#94B8FF]/12 py-24 md:py-28">
          <div className="mx-auto max-w-[1400px] px-5 md:px-12">
            <div className="section-reveal mb-12 max-w-2xl">
              <p className="font-mono-tech text-[11px] text-[#7DD3FC]">
                Chronology · Sep 2025 → Dec 2026
              </p>
              <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-[#F1F5F9] md:text-5xl">
                Fifteen months of compounding builds
              </h2>
            </div>
            <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {TIMELINE.map((t, i) => (
                <div
                  key={i}
                  className="timeline-card rounded-xl border border-[#94B8FF]/14 border-t-2 border-t-[#38BDF8]/35 bg-[#091224]/70 p-5 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-t-[#38BDF8] hover:bg-[#0C1730]/90"
                >
                  <div className="flex items-center justify-between font-mono-tech text-[11px] tabular-nums">
                    <span className="font-semibold text-[#7DD3FC]">{t.date}</span>
                    <span className="text-[#64748B]">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <h3 className="mt-3 text-base font-semibold text-[#F1F5F9]">{t.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#94A3B8]">{t.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 12-Page Focused PDF Dossier */}
        <PdfSection />

        {/* Footer */}
        <footer className="atelier-dark border-t border-[#94B8FF]/12 py-20">
          <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-10 px-5 md:flex-row md:items-end md:px-12">
            <div>
              <p className="font-mono-tech text-[11px] text-[#7DD3FC]">
                Pratyaksh Raj · Maker Portfolio 2026
              </p>
              <div className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-[#F1F5F9] sm:text-4xl">
                Build from first principles. Verify with real physics.
              </div>
              <p className="mt-4 max-w-xl font-mono-tech text-[11px] leading-relaxed text-[#94A3B8]">
                Main: PRADYUT, The Pratyaksh Framework, CHAKRA &amp; Dhun · Secondary: Dhara (overview + .lipi examples, private repo) &amp; Samvaad · Plus {OTHER_PROJECTS.length} other archived builds.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://github.com/Pratyaksh3142/Projects-Pratyaksh-"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#38BDF8] px-5 py-2.5 font-mono-tech text-xs font-semibold text-[#040711] shadow-[0_8px_24px_rgba(56,189,248,0.28)] transition hover:bg-[#7DD3FC]"
              >
                <GitBranch className="h-3.5 w-3.5" /> Portfolio repo
              </a>
              <a
                href="https://doi.org/10.5281/zenodo.23012055"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#94B8FF]/22 bg-[#0B1325]/70 px-5 py-2.5 font-mono-tech text-xs text-[#F1F5F9] transition hover:border-[#38BDF8] hover:text-[#7DD3FC]"
              >
                Zenodo DOI <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="./media/Pratyaksh_Raj_Maker_Portfolio.pdf"
                download
                className="inline-flex items-center gap-2 rounded-full border border-[#94B8FF]/22 bg-[#0B1325]/70 px-5 py-2.5 font-mono-tech text-xs text-[#F1F5F9] transition hover:border-[#818CF8] hover:text-[#C7D2FE]"
              >
                <Download className="h-3.5 w-3.5" /> PDF
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
