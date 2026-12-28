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
import { PROJECTS, type BuildCategory, type ProjectItem } from '../data/portfolio';
import { TierBadge } from './Badges';

const CATEGORIES: BuildCategory[] = [
  'All',
  'Math & AI',
  'Silicon & Optics',
  'Geospatial & DSL',
  'Audio & Sensing',
  '3D & Engines',
  'Cinema',
  'Systems & Agents',
];

const LIGHT_CHART_IDS = new Set([
  'pratyaksh-framework',
  'project-buddha',
  'omnisim',
  'rocket-geometry',
  'fold-and-cut',
  'wave-state-ai',
  'chakra',
  'mayday-abhigyan-agents',
  'predictive-anc',
  'sensor-suite',
  'atmos-duo',
  'dhun-modem',
]);

export const ArchiveSection: React.FC<{ onJumpVideo: (t: number) => void }> = ({ onJumpVideo }) => {
  const [cat, setCat] = useState<BuildCategory>('All');
  const [query, setQuery] = useState('');
  const [layout, setLayout] = useState<'grid' | 'list'>('grid');
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const [imgIdx, setImgIdx] = useState(0);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((p) => {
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
    <section id="archive" className="relative border-t border-white/10 bg-[#07090D] py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-12">
        <div className="section-reveal mb-10 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-mono-tech text-[11px] text-[#D8A85C]">
              Complete archive · {PROJECTS.length} documented builds and suites
            </p>
            <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-[#F0ECE3] md:text-5xl">
              Every project, audited honestly
            </h2>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6A7180]" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter by name or stack..."
                className="w-52 rounded-full border border-white/14 bg-[#0D1016] py-2 pl-9 pr-4 font-mono-tech text-[11px] text-[#F0ECE3] placeholder-[#6A7180] outline-none transition focus:border-[#D8A85C] sm:w-64"
              />
            </div>
            <button
              onClick={() => setLayout(layout === 'grid' ? 'list' : 'grid')}
              className="rounded-full border border-white/14 bg-[#0D1016] p-2.5 text-[#CBD1DC] transition hover:border-[#D8A85C] hover:text-[#D8A85C]"
              aria-label="Toggle layout"
            >
              {layout === 'grid' ? <List className="h-4 w-4" /> : <LayoutGrid className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="section-reveal mb-10 flex flex-wrap gap-2 border-b border-white/10 pb-6">
          {CATEGORIES.map((c) => {
            const active = cat === c;
            const count = c === 'All' ? PROJECTS.length : PROJECTS.filter((p) => p.category === c).length;
            return (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`rounded-full border px-3.5 py-1.5 font-mono-tech text-[11px] tabular-nums transition ${
                  active
                    ? 'border-[#D8A85C] bg-[#D8A85C] font-semibold text-[#050608]'
                    : 'border-white/10 bg-transparent text-[#9AA0AD] hover:border-white/30 hover:text-[#F0ECE3]'
                }`}
              >
                {c} <span className={active ? 'opacity-75' : 'opacity-45'}>{count}</span>
              </button>
            );
          })}
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/15 py-16 text-center">
            <p className="text-sm text-[#9AA0AD]">No builds match &ldquo;{query}&rdquo;.</p>
            <button
              onClick={() => {
                setQuery('');
                setCat('All');
              }}
              className="mt-4 rounded-full border border-[#D8A85C]/60 px-4 py-1.5 font-mono-tech text-[11px] text-[#D8A85C] hover:bg-[#D8A85C]/10"
            >
              Reset filters
            </button>
          </div>
        ) : layout === 'grid' ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p) => {
              const isChart = LIGHT_CHART_IDS.has(p.id);
              return (
                <button
                  key={p.id}
                  onClick={() => openProject(p)}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0B0E14] text-left transition duration-300 hover:-translate-y-1 hover:border-[#D8A85C]/55 hover:shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
                >
                  <div
                    className={`relative aspect-[16/10] w-full overflow-hidden border-b border-white/8 ${
                      isChart ? 'bg-[#ECEAE4] p-3' : 'bg-[#07080B]'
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
                    {/* Crisp dark gradient scrim only on dark photo cards */}
                    {!isChart && (
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0E14]/90 via-transparent to-black/25" />
                    )}
                    {/* High-contrast opaque dark badge pill over ANY image tone */}
                    <div className="absolute left-3 top-3 rounded-md bg-[#050608]/92 px-1 py-1 shadow-md backdrop-blur-md">
                      <TierBadge tier={p.tier} />
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between gap-2 font-mono-tech text-[10px] text-[#9AA0AD]">
                      <span className="text-[#D8A85C]">{p.category}</span>
                      <span className="tabular-nums">{p.date}</span>
                    </div>
                    <div className="mt-2 flex items-start justify-between gap-2">
                      <h3 className="text-lg font-semibold leading-snug text-[#F0ECE3] transition group-hover:text-[#D8A85C]">
                        {p.name}
                      </h3>
                      <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[#6A7180] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D8A85C]" />
                    </div>
                    <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-[#9AA0AD]">
                      {p.tagline}
                    </p>
                    <div className="mt-auto flex items-baseline justify-between gap-3 border-t border-white/8 pt-4">
                      <span className="font-mono-tech text-[15px] font-semibold tabular-nums text-[#F0ECE3]">
                        {p.headlineMetric}
                      </span>
                      <span className="truncate font-mono-tech text-[10px] text-[#6A7180]">
                        {p.headlineLabel}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="border-t border-white/10">
            {filtered.map((p, idx) => (
              <button
                key={p.id}
                onClick={() => openProject(p)}
                className="group grid w-full grid-cols-12 items-center gap-4 border-b border-white/10 px-3 py-5 text-left transition hover:bg-white/[0.025]"
              >
                <span className="col-span-1 hidden font-mono-tech text-[11px] tabular-nums text-[#6A7180] sm:block">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div className="col-span-8 sm:col-span-5">
                  <div className="font-semibold text-[#F0ECE3] transition group-hover:text-[#D8A85C]">
                    {p.name}
                  </div>
                  <div className="mt-0.5 text-xs text-[#9AA0AD]">{p.tagline}</div>
                </div>
                <div className="hidden sm:col-span-2 sm:block">
                  <TierBadge tier={p.tier} />
                </div>
                <div className="col-span-3 font-mono-tech text-xs tabular-nums text-[#D8A85C] sm:col-span-2">
                  {p.headlineMetric}
                </div>
                <div className="col-span-1 flex justify-end sm:col-span-2 sm:items-center sm:gap-3">
                  <span className="hidden font-mono-tech text-[10px] text-[#9AA0AD] md:inline">{p.date}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#6A7180] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D8A85C]" />
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Case Study Slide-Over Drawer (fixed: block flow + shrink-0 so image carousel never collapses!) */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex justify-end bg-black/78 backdrop-blur-sm"
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 32, stiffness: 320 }}
              onClick={(e) => e.stopPropagation()}
              className="relative h-full w-full max-w-2xl overflow-y-auto border-l border-white/12 bg-[#090B10] p-6 md:p-9"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <TierBadge tier={selected.tier} />
                    <span className="font-mono-tech text-[10px] text-[#D8A85C]">
                      {selected.category} · {selected.date}
                    </span>
                  </div>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[#F0ECE3] md:text-3xl">
                    {selected.name}
                  </h3>
                  <p className="mt-1 text-sm text-[#9AA0AD]">{selected.tagline}</p>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  className="shrink-0 rounded-full border border-white/15 p-2 text-[#CBD1DC] transition hover:border-[#D8A85C] hover:text-[#D8A85C]"
                  aria-label="Close case study"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Uncollapsable Plate Carousel */}
              {selected.images.length > 0 && (
                <div className="mt-6 shrink-0 overflow-hidden rounded-xl border border-white/12 bg-[#050608]">
                  <div className="flex h-[280px] w-full items-center justify-center bg-[#0D1016] p-2 sm:h-[320px]">
                    <img
                      src={selected.images[imgIdx % selected.images.length]}
                      alt={`${selected.name} plate ${imgIdx + 1}`}
                      className="max-h-full max-w-full rounded object-contain"
                    />
                  </div>
                  {selected.images.length > 1 && (
                    <div className="flex items-center justify-between border-t border-white/10 bg-[#0A0D12] px-4 py-2.5">
                      <button
                        onClick={() =>
                          setImgIdx((i) => (i - 1 + selected.images.length) % selected.images.length)
                        }
                        className="rounded-md p-1.5 text-[#CBD1DC] transition hover:bg-white/10 hover:text-white"
                        aria-label="Previous plate"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <span className="font-mono-tech text-[10px] tabular-nums text-[#9AA0AD]">
                        Plate {(imgIdx % selected.images.length) + 1} / {selected.images.length}
                      </span>
                      <button
                        onClick={() => setImgIdx((i) => (i + 1) % selected.images.length)}
                        className="rounded-md p-1.5 text-[#CBD1DC] transition hover:bg-white/10 hover:text-white"
                        aria-label="Next plate"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>
              )}

              <p className="mt-6 text-[14px] leading-relaxed text-[#DCE0E8]">{selected.summary}</p>

              {/* Verified Metrics — clean hairline ruled table */}
              <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-white/10 py-5 sm:grid-cols-3">
                {selected.metrics.map((m) => (
                  <div key={m.label}>
                    <div className="font-mono-tech text-[10px] text-[#6A7180]">{m.label}</div>
                    <div className="mt-1 font-mono-tech text-xs font-semibold tabular-nums text-[#F0ECE3]">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Architecture */}
              <div className="mt-6">
                <h4 className="font-mono-tech text-[11px] text-[#D8A85C]">Technical architecture</h4>
                <ul className="mt-3 space-y-2.5">
                  {selected.architecture.map((line, i) => (
                    <li key={i} className="flex gap-3 text-[13px] leading-relaxed text-[#CBD1DC]">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#D8A85C]" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {selected.codeSnippet && (
                <div className="mt-6">
                  <div className="mb-2 font-mono-tech text-[10px] text-[#56CEE0]">
                    {selected.codeSnippet.title}
                  </div>
                  <pre className="overflow-x-auto rounded-xl border border-white/12 bg-[#050608] p-4 font-mono-tech text-[11px] leading-relaxed text-[#DCE2EE]">
                    {selected.codeSnippet.body}
                  </pre>
                </div>
              )}

              {selected.caveat && (
                <div className="mt-6 flex gap-3 rounded-xl border border-[#56CEE0]/30 bg-[#56CEE0]/6 p-4 text-xs leading-relaxed text-[#CBEAF0]">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#56CEE0]" />
                  <span>{selected.caveat}</span>
                </div>
              )}

              <div className="mt-7 flex flex-wrap gap-3 border-t border-white/10 pt-6 pb-4">
                {selected.videoTimestamp !== undefined && (
                  <button
                    onClick={() => {
                      const ts = selected.videoTimestamp!;
                      setSelected(null);
                      onJumpVideo(ts);
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-[#D8A85C] px-5 py-2.5 font-mono-tech text-xs font-semibold text-[#050608] transition hover:bg-[#e7bd79]"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" /> Watch in reel
                  </button>
                )}
                {selected.repoUrl && (
                  <a
                    href={selected.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/[0.04] px-5 py-2.5 font-mono-tech text-xs text-[#F0ECE3] transition hover:border-[#D8A85C] hover:text-[#D8A85C]"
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
