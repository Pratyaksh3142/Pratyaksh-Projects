import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  AlertTriangle,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  List,
  Play,
  Search,
  X,
} from 'lucide-react';
import { OTHER_PROJECTS, type BuildCategory, type ProjectItem } from '../data/portfolio';
import { TierBadge } from './Badges';
import { DepthCard3D } from './DepthCard3D';

const CATEGORIES: BuildCategory[] = [
  'All',
  'Math & AI',
  '3D & Engines',
  'Cinema',
  'Audio & Sensing',
  'Systems & Agents',
];

const LIGHT_CHART_IDS = new Set([
  'project-buddha',
  'omnisim',
  'fold-and-cut',
  'wave-state-ai',
  'mayday-abhigyan-agents',
  'predictive-anc',
  'sensor-suite',
  'atmos-duo',
]);

export const ArchiveSection: React.FC<{ onJumpVideo: (t: number) => void }> = ({ onJumpVideo }) => {
  const [cat, setCat] = useState<BuildCategory>('All');
  const [query, setQuery] = useState('');
  const [layout, setLayout] = useState<'grid' | 'list'>('grid');
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const [imgIdx, setImgIdx] = useState(0);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return OTHER_PROJECTS.filter((p) => {
      if (cat !== 'All' && p.category !== cat) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    });
  }, [cat, query]);

  useEffect(() => {
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => window.clearTimeout(t);
  }, [cat, query, layout]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const openProject = (p: ProjectItem) => {
    setSelected(p);
    setImgIdx(0);
  };

  return (
    <section id="other-projects" className="atelier-deep relative z-10 border-t border-[#94B8FF]/12 py-24 md:py-28">
      <div className="mx-auto max-w-[1400px] px-5 md:px-12">
        <div className="section-reveal mb-10 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-mono-tech text-[11px] text-[#7DD3FC]">
              Other projects · {OTHER_PROJECTS.length} additional builds kept separate from the main showcase
            </p>
            <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-[#F1F5F9] md:text-5xl">
              Other projects
            </h2>
            <p className="mt-2.5 text-sm text-[#94A3B8]">
              Experiments, graphics engines, code-generated films, physics simulations, sensing apps, and hackathon builds outside the main focus.
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#64748B]" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter other projects..."
                className="w-52 rounded-full border border-[#94B8FF]/18 bg-[#070F20]/90 py-2 pl-9 pr-4 font-mono-tech text-[11px] text-[#F1F5F9] placeholder-[#64748B] outline-none transition focus:border-[#38BDF8] sm:w-64"
              />
            </div>
            <button
              onClick={() => setLayout(layout === 'grid' ? 'list' : 'grid')}
              className="rounded-full border border-[#94B8FF]/18 bg-[#070F20]/90 p-2.5 text-[#CBD5E1] transition hover:border-[#38BDF8] hover:text-[#7DD3FC]"
              aria-label="Toggle layout"
            >
              {layout === 'grid' ? <List className="h-4 w-4" /> : <LayoutGrid className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="section-reveal mb-10 flex flex-wrap gap-2 border-b border-[#94B8FF]/12 pb-6">
          {CATEGORIES.map((c) => {
            const active = cat === c;
            const count =
              c === 'All'
                ? OTHER_PROJECTS.length
                : OTHER_PROJECTS.filter((p) => p.category === c).length;
            return (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`rounded-full border px-3.5 py-1.5 font-mono-tech text-[11px] tabular-nums transition ${
                  active
                    ? 'border-[#38BDF8] bg-[#38BDF8] font-semibold text-[#040711]'
                    : 'border-[#94B8FF]/14 bg-transparent text-[#94A3B8] hover:border-[#38BDF8]/40 hover:text-[#F1F5F9]'
                }`}
              >
                {c} <span className={active ? 'opacity-75' : 'opacity-50'}>{count}</span>
              </button>
            );
          })}
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#94B8FF]/20 py-16 text-center">
            <p className="text-sm text-[#94A3B8]">No projects match &ldquo;{query}&rdquo;.</p>
            <button
              onClick={() => {
                setQuery('');
                setCat('All');
              }}
              className="mt-4 rounded-full border border-[#38BDF8]/55 px-4 py-1.5 font-mono-tech text-[11px] text-[#7DD3FC] hover:bg-[#38BDF8]/12"
            >
              Reset filters
            </button>
          </div>
        ) : layout === 'grid' ? (
          <div className="depth-perspective grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p, i) => {
              const isChart = LIGHT_CHART_IDS.has(p.id);
              return (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.06 }}
                  transition={{ duration: 0.5, delay: Math.min((i % 3) * 0.06, 0.18), ease: [0.22, 1, 0.36, 1] }}
                  className="flex"
                >
                  <DepthCard3D
                    as="button"
                    onClick={() => openProject(p)}
                    maxTilt={5}
                    glareOpacity={0.14}
                    glareColor={isChart ? 'rgba(56, 189, 248, 0.42)' : 'rgba(129, 140, 248, 0.42)'}
                    className="group glass-rim flex w-full flex-col rounded-2xl border border-[#94B8FF]/14 bg-[#091224]/86 text-left transition-colors duration-300 hover:border-[#38BDF8]/55"
                  >
                    <div
                      className={`relative aspect-[16/10] w-full overflow-hidden border-b border-[#94B8FF]/12 ${
                        isChart ? 'bg-[#EEF4FB] p-3' : 'bg-[#050B18]'
                      }`}
                    >
                      <img
                        src={p.images[0]}
                        alt={p.name}
                        loading="lazy"
                        className={`h-full w-full transition duration-500 group-hover:scale-105 ${
                          isChart ? 'rounded-md object-contain' : 'object-cover'
                        }`}
                      />
                      {!isChart && (
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#091224]/92 via-transparent to-[#040711]/25" />
                      )}
                      <div className="absolute left-3 top-3 rounded-md bg-[#040711]/90 px-1 py-1 shadow-md backdrop-blur-md">
                        <TierBadge tier={p.tier} />
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-center justify-between gap-2 font-mono-tech text-[10px] text-[#94A3B8]">
                        <span className="text-[#7DD3FC]">{p.category}</span>
                        <span className="tabular-nums">{p.date}</span>
                      </div>
                      <div className="mt-2 flex items-start justify-between gap-2">
                        <h3 className="text-base font-semibold leading-snug text-[#F1F5F9] transition group-hover:text-[#7DD3FC]">
                          {p.name}
                        </h3>
                        <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[#64748B] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#7DD3FC]" />
                      </div>
                      <p className="mt-1.5 line-clamp-2 text-[12px] leading-relaxed text-[#94A3B8]">
                        {p.tagline}
                      </p>
                      <div className="mt-auto flex items-baseline justify-between gap-3 border-t border-[#94B8FF]/10 pt-3.5">
                        <span className="font-mono-tech text-sm font-semibold tabular-nums text-[#F1F5F9]">
                          {p.headlineMetric}
                        </span>
                        <span className="truncate font-mono-tech text-[10px] text-[#64748B]">
                          {p.headlineLabel}
                        </span>
                      </div>
                    </div>
                  </DepthCard3D>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="border-t border-[#94B8FF]/14">
            {filtered.map((p, idx) => (
              <button
                key={p.id}
                onClick={() => openProject(p)}
                className="group grid w-full grid-cols-12 items-center gap-4 border-b border-[#94B8FF]/12 px-3 py-4 text-left transition hover:bg-[#38BDF8]/[0.04]"
              >
                <span className="col-span-1 hidden font-mono-tech text-[11px] tabular-nums text-[#64748B] sm:block">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div className="col-span-8 sm:col-span-5">
                  <div className="font-semibold text-[#F1F5F9] transition group-hover:text-[#7DD3FC]">
                    {p.name}
                  </div>
                  <div className="mt-0.5 text-xs text-[#94A3B8]">{p.tagline}</div>
                </div>
                <div className="hidden sm:col-span-2 sm:block">
                  <TierBadge tier={p.tier} />
                </div>
                <div className="col-span-3 font-mono-tech text-xs tabular-nums text-[#7DD3FC] sm:col-span-2">
                  {p.headlineMetric}
                </div>
                <div className="col-span-1 flex justify-end sm:col-span-2 sm:items-center sm:gap-3">
                  <span className="hidden font-mono-tech text-[10px] text-[#94A3B8] md:inline">{p.date}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#64748B] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#7DD3FC]" />
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Case Study Slide-Over Drawer */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex justify-end bg-[#020617]/80 backdrop-blur-sm"
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 32, stiffness: 320 }}
              onClick={(e) => e.stopPropagation()}
              className="relative h-full w-full max-w-2xl overflow-y-auto border-l border-[#94B8FF]/18 bg-[#070E1E] p-6 md:p-9"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#94B8FF]/14 pb-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <TierBadge tier={selected.tier} />
                    <span className="font-mono-tech text-[10px] text-[#7DD3FC]">
                      {selected.category} · {selected.date}
                    </span>
                  </div>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[#F1F5F9] md:text-3xl">
                    {selected.name}
                  </h3>
                  <p className="mt-1 text-sm text-[#94A3B8]">{selected.tagline}</p>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  className="shrink-0 rounded-full border border-[#94B8FF]/20 p-2 text-[#CBD5E1] transition hover:border-[#38BDF8] hover:text-[#7DD3FC]"
                  aria-label="Close case study"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {selected.images.length > 0 && (
                <div className="mt-6 shrink-0 overflow-hidden rounded-xl border border-[#94B8FF]/16 bg-[#040711]">
                  <div className="flex h-[280px] w-full items-center justify-center bg-[#060D1C] p-2 sm:h-[320px]">
                    <img
                      src={selected.images[imgIdx % selected.images.length]}
                      alt={`${selected.name} plate ${imgIdx + 1}`}
                      className="max-h-full max-w-full rounded object-contain"
                    />
                  </div>
                  {selected.images.length > 1 && (
                    <div className="flex items-center justify-between border-t border-[#94B8FF]/12 bg-[#070F20] px-4 py-2.5">
                      <button
                        onClick={() =>
                          setImgIdx((i) => (i - 1 + selected.images.length) % selected.images.length)
                        }
                        className="rounded-md p-1.5 text-[#CBD5E1] transition hover:bg-white/10 hover:text-white"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <span className="font-mono-tech text-[10px] tabular-nums text-[#94A3B8]">
                        Plate {(imgIdx % selected.images.length) + 1} / {selected.images.length}
                      </span>
                      <button
                        onClick={() => setImgIdx((i) => (i + 1) % selected.images.length)}
                        className="rounded-md p-1.5 text-[#CBD5E1] transition hover:bg-white/10 hover:text-white"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>
              )}

              <p className="mt-6 text-[14px] leading-relaxed text-[#E2E8F0]">{selected.summary}</p>

              <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-[#94B8FF]/14 py-5 sm:grid-cols-3">
                {selected.metrics.map((m) => (
                  <div key={m.label}>
                    <div className="font-mono-tech text-[10px] text-[#94A3B8]">{m.label}</div>
                    <div className="mt-1 font-mono-tech text-xs font-semibold tabular-nums text-[#F1F5F9]">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <h4 className="font-mono-tech text-[11px] text-[#7DD3FC]">Technical architecture</h4>
                <ul className="mt-3 space-y-2.5">
                  {selected.architecture.map((line, i) => (
                    <li key={i} className="flex gap-3 text-[13px] leading-relaxed text-[#CBD5E1]">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#38BDF8]" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {selected.caveat && (
                <div className="mt-6 flex gap-3 rounded-xl border border-[#38BDF8]/30 bg-[#38BDF8]/8 p-4 text-xs leading-relaxed text-[#BAE6FD]">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#7DD3FC]" />
                  <span>{selected.caveat}</span>
                </div>
              )}

              <div className="mt-7 flex flex-wrap gap-3 border-t border-[#94B8FF]/14 pt-6 pb-4">
                {selected.videoTimestamp !== undefined && (
                  <button
                    onClick={() => {
                      const ts = selected.videoTimestamp!;
                      setSelected(null);
                      onJumpVideo(ts);
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-[#38BDF8] px-5 py-2.5 font-mono-tech text-xs font-semibold text-[#040711] transition hover:bg-[#7DD3FC]"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" /> Watch in reel
                  </button>
                )}
                {selected.repoUrl && (
                  <a
                    href={selected.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#94B8FF]/22 bg-[#0B1325]/70 px-5 py-2.5 font-mono-tech text-xs text-[#F1F5F9] transition hover:border-[#38BDF8] hover:text-[#7DD3FC]"
                  >
                    Open repository <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
