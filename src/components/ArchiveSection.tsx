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
  'rocket-geometry',
  'fold-and-cut',
  'wave-state-ai',
  'predictive-anc',
  'sensor-suite',
  'atmos-duo',
  'astro-station',
  'nospeaker',
  'paarth-awakens',
  'wild-horizon',
  'maayaa-rainforest',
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
    <section id="other-projects" className="void-bg relative z-10 border-t border-white/[0.08] py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-12">
        <div className="section-reveal mb-10 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#91c4ff]">
              Other projects · {OTHER_PROJECTS.length} archived builds
            </p>
            <h2 className="mt-3 text-4xl font-normal tracking-[-0.035em] text-[#f5f4f0] md:text-5xl">
              Extended <span className="font-serif-accent text-ice-soft">archive</span>
            </h2>
            <p className="mt-2.5 text-[15px] font-light text-[#a1a1a1]">
              Experiments, graphics engines, code-generated films, physics simulations, sensing apps, and hackathon builds kept separate from the main focus.
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-white/40" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter other projects..."
                className="w-52 rounded-full border border-white/[0.14] bg-[#090a0e] py-2 pl-9 pr-4 font-mono-tech text-[11px] text-[#f5f4f0] placeholder-white/35 outline-none transition focus:border-[#91c4ff]/65 sm:w-64"
              />
            </div>
            <button
              onClick={() => setLayout(layout === 'grid' ? 'list' : 'grid')}
              className="rounded-full border border-white/[0.14] bg-[#090a0e] p-2.5 text-[#f5f4f0] transition hover:border-[#91c4ff]/55 hover:text-[#91c4ff]"
              aria-label="Toggle layout"
            >
              {layout === 'grid' ? <List className="h-4 w-4" /> : <LayoutGrid className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="section-reveal mb-10 flex flex-wrap gap-2 border-b border-white/[0.08] pb-6">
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
                    ? 'border-[#f5f4f0] bg-[#f5f4f0] font-medium text-[#060607]'
                    : 'border-white/[0.12] bg-[#090a0e] text-[#a1a1a1] hover:border-[#91c4ff]/45 hover:text-[#f5f4f0]'
                }`}
              >
                {c} <span className={active ? 'opacity-65' : 'opacity-45'}>{count}</span>
              </button>
            );
          })}
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/[0.16] bg-[#090a0e] py-16 text-center">
            <p className="text-sm text-[#a1a1a1]">No projects match &ldquo;{query}&rdquo;.</p>
            <button
              onClick={() => {
                setQuery('');
                setCat('All');
              }}
              className="mt-4 rounded-full border border-[#91c4ff]/50 px-4 py-1.5 font-mono-tech text-[11px] font-medium text-[#91c4ff] transition hover:bg-[#91c4ff] hover:text-[#060607]"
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
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.06 }}
                  transition={{ duration: 0.45, delay: Math.min((i % 3) * 0.05, 0.15), ease: [0.22, 1, 0.36, 1] }}
                  className="flex"
                >
                  <DepthCard3D
                    as="button"
                    onClick={() => openProject(p)}
                    maxTilt={3.6}
                    glareOpacity={0.08}
                    glareColor="rgba(145, 196, 255, 0.28)"
                    className="group flex w-full flex-col rounded-2xl border border-white/[0.09] bg-[#090a0e] text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-colors duration-200 hover:border-[#91c4ff]/45"
                  >
                    <div
                      className={`relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08] ${
                        isChart ? 'bg-[#f5f4f0] p-2.5' : 'bg-[#040507]'
                      }`}
                    >
                      <img
                        src={p.images[0]}
                        alt={p.name}
                        loading="lazy"
                        className={`h-full w-full transition duration-500 group-hover:scale-[1.03] ${
                          isChart ? 'rounded-md object-contain' : 'object-cover'
                        }`}
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[10px]">
                        <TierBadge tier={p.tier} />
                        <span className="tabular-nums text-white/45">{p.date}</span>
                      </div>
                      <div className="mt-3 flex items-center justify-between gap-2 font-mono-tech text-[10px]">
                        <span className="font-medium text-[#91c4ff]">{p.category}</span>
                      </div>
                      <div className="mt-1 flex items-start justify-between gap-2">
                        <h3 className="text-base font-medium leading-snug text-[#f5f4f0] transition group-hover:text-[#91c4ff]">
                          {p.name}
                        </h3>
                        <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-white/35 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#91c4ff]" />
                      </div>
                      <p className="mt-1.5 line-clamp-2 text-[13px] font-light leading-relaxed text-[#a1a1a1]">
                        {p.tagline}
                      </p>
                      <div className="mt-auto flex items-baseline justify-between gap-3 border-t border-white/[0.08] pt-3.5">
                        <span className="font-mono-tech text-sm font-medium tabular-nums text-[#f5f4f0]">
                          {p.headlineMetric}
                        </span>
                        <span className="truncate font-mono-tech text-[10px] text-[#e8b996]/90">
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
          <div className="overflow-hidden rounded-2xl border border-white/[0.09] bg-[#090a0e]">
            {filtered.map((p, idx) => (
              <button
                key={p.id}
                onClick={() => openProject(p)}
                className="group grid w-full grid-cols-12 items-center gap-4 border-b border-white/[0.07] px-4 py-4 text-left transition last:border-b-0 hover:bg-white/[0.03]"
              >
                <span className="col-span-1 hidden font-mono-tech text-[11px] tabular-nums text-white/35 sm:block">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div className="col-span-8 sm:col-span-5">
                  <div className="font-medium text-[#f5f4f0] transition group-hover:text-[#91c4ff]">
                    {p.name}
                  </div>
                  <div className="mt-0.5 text-xs font-light text-[#a1a1a1]">{p.tagline}</div>
                </div>
                <div className="hidden sm:col-span-2 sm:block">
                  <TierBadge tier={p.tier} />
                </div>
                <div className="col-span-3 font-mono-tech text-xs font-medium tabular-nums text-[#f5f4f0] sm:col-span-2">
                  {p.headlineMetric}
                </div>
                <div className="col-span-1 flex justify-end sm:col-span-2 sm:items-center sm:gap-3">
                  <span className="hidden font-mono-tech text-[10px] text-white/40 md:inline">{p.date}</span>
                  <ArrowUpRight className="h-4 w-4 text-white/35 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#91c4ff]" />
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Case Study Slide-Over Drawer (Obsidian) */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 32, stiffness: 320 }}
              onClick={(e) => e.stopPropagation()}
              className="relative h-full w-full max-w-2xl overflow-y-auto border-l border-white/[0.12] bg-[#06070b] p-6 text-[#f5f4f0] md:p-9"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/[0.1] pb-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <TierBadge tier={selected.tier} />
                    <span className="font-mono-tech text-[10px] text-[#a1a1a1]">
                      {selected.category} · {selected.date}
                    </span>
                  </div>
                  <h3 className="mt-3 text-2xl font-normal tracking-tight text-[#f5f4f0] md:text-3xl">
                    {selected.name}
                  </h3>
                  <p className="mt-1 text-sm font-light text-[#a1a1a1]">{selected.tagline}</p>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  className="shrink-0 rounded-full border border-white/[0.18] p-2 text-[#f5f4f0] transition hover:border-[#91c4ff] hover:text-[#91c4ff]"
                  aria-label="Close case study"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {selected.images.length > 0 && (
                <div className="mt-6 shrink-0 overflow-hidden rounded-xl border border-white/[0.1] bg-[#0c0e14]">
                  <div
                    className={`flex h-[280px] w-full items-center justify-center p-2.5 sm:h-[320px] ${
                      LIGHT_CHART_IDS.has(selected.id) ? 'bg-[#f5f4f0]' : 'bg-[#040507]'
                    }`}
                  >
                    <img
                      src={selected.images[imgIdx % selected.images.length]}
                      alt={`${selected.name} plate ${imgIdx + 1}`}
                      className="max-h-full max-w-full rounded object-contain"
                    />
                  </div>
                  {selected.images.length > 1 && (
                    <div className="flex items-center justify-between border-t border-white/[0.08] bg-[#090a0e] px-4 py-2.5">
                      <button
                        onClick={() =>
                          setImgIdx((i) => (i - 1 + selected.images.length) % selected.images.length)
                        }
                        className="rounded-md p-1.5 text-[#f5f4f0] transition hover:bg-white/[0.08]"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <span className="font-mono-tech text-[10px] tabular-nums text-[#a1a1a1]">
                        Plate {(imgIdx % selected.images.length) + 1} / {selected.images.length}
                      </span>
                      <button
                        onClick={() => setImgIdx((i) => (i + 1) % selected.images.length)}
                        className="rounded-md p-1.5 text-[#f5f4f0] transition hover:bg-white/[0.08]"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>
              )}

              <p className="mt-6 text-[15px] font-light leading-relaxed text-[#d6d6d2]">{selected.summary}</p>

              <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-white/[0.09] py-5 sm:grid-cols-3">
                {selected.metrics.map((m) => (
                  <div key={m.label}>
                    <div className="font-mono-tech text-[10px] text-white/45">{m.label}</div>
                    <div className="mt-1 font-mono-tech text-xs font-medium tabular-nums text-[#f5f4f0]">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <h4 className="font-mono-tech text-[11px] font-medium text-[#91c4ff]">Technical architecture</h4>
                <ul className="mt-3 space-y-2.5">
                  {selected.architecture.map((line, i) => (
                    <li key={i} className="flex gap-3 text-[13.5px] font-light leading-relaxed text-[#d4d4d0]">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#91c4ff]" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {selected.caveat && (
                <div className="mt-6 flex gap-3 rounded-xl border border-[#e8b996]/30 bg-[#e8b996]/[0.06] p-4 text-xs leading-relaxed text-[#e8d8ca]">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#e8b996]" />
                  <span>{selected.caveat}</span>
                </div>
              )}

              <div className="mt-7 flex flex-wrap gap-3 border-t border-white/[0.09] pb-4 pt-6">
                {selected.videoTimestamp !== undefined && (
                  <button
                    onClick={() => {
                      const ts = selected.videoTimestamp!;
                      setSelected(null);
                      onJumpVideo(ts);
                    }}
                    className="pill-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-mono-tech text-xs font-medium"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" /> Watch in reel
                  </button>
                )}
                {selected.repoUrl && (
                  <a
                    href={selected.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="pill-ghost inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-mono-tech text-xs"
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
