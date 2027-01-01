import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Lock, Maximize2, X } from 'lucide-react';

interface Capture {
  src: string;
  title: string;
  caption: string;
  badge: string;
  lightMat?: boolean;
}

const DHARA_CAPTURES: Capture[] = [
  {
    src: './assets/dhara_phantom.jpg',
    title: 'Operation Phantom Canopy',
    caption: 'Multi-sensor blue-carbon analysis workspace over the Earth globe (Sentinel-2 optical + ALOS-2 SAR + SWIR).',
    badge: 'UI CAPTURE',
  },
  {
    src: './assets/dhara_patna_dem.jpg',
    title: 'Patna DEM · SRTM 30m',
    caption: 'Self-healing .lipi execution console with sandboxed script security rejecting unsafe prototype access.',
    badge: 'CONSOLE CAPTURE',
  },
  {
    src: './assets/dhara_vyuha_sidebar.jpg',
    title: 'Vyuha Mission Catalog',
    caption: 'Early dev UI capture of maritime SAR and atmospheric mission layers over satellite terrain.',
    badge: 'DEV UI CAPTURE',
  },
  {
    src: './assets/dhara_hud.jpg',
    title: 'Planetary Orbital HUD',
    caption: 'Visual HUD concept visualization illustrating multi-target telemetry arcs across Europe and Asia.',
    badge: 'CONCEPT RENDER',
  },
];

const SAMVAAD_APP_CAPTURES: Capture[] = [
  {
    src: './assets/samvad_app_splash.jpg',
    title: 'Splash Screen',
    caption: 'Minimalist monochrome launch screen — SAMVAD by Sarvah.',
    badge: 'APP UI',
    lightMat: true,
  },
  {
    src: './assets/samvad_app_add_contact.jpg',
    title: 'Add Contact & QR Verify',
    caption: 'Verify contacts by Samvad ID (SVXXXXXXX) or QR scan with pill bottom navigation.',
    badge: 'APP UI',
    lightMat: true,
  },
  {
    src: './assets/samvad_app_chat.jpg',
    title: 'Real-Time 1:1 Chat',
    caption: 'Clean message bubbles, double-tick read receipts, and attachment / voice composer.',
    badge: 'APP UI',
    lightMat: true,
  },
  {
    src: './assets/samvad_app_contact_card.jpg',
    title: 'Contact Card & Filters',
    caption: 'All / Unread / Archive tabs with rounded monochrome contact profile card.',
    badge: 'APP UI',
    lightMat: true,
  },
  {
    src: './assets/samvad_app_groups_list.jpg',
    title: 'Groups Hub',
    caption: 'Live group search bar, quick-create button, and rounded pill navigation.',
    badge: 'APP UI',
    lightMat: true,
  },
  {
    src: './assets/samvad_app_create_group.jpg',
    title: 'Create Group Wizard',
    caption: '3-step guided group setup with optional photo, name limit counter, and description.',
    badge: 'APP UI',
    lightMat: true,
  },
  {
    src: './assets/samvad_app_groups_empty.jpg',
    title: 'Groups Empty State',
    caption: 'Calm minimalist empty state tuned for low-end 2 GB RAM Android devices.',
    badge: 'APP UI',
    lightMat: true,
  },
];

const SAMVAAD_BRAND_CAPTURES: Capture[] = [
  {
    src: './assets/samvad_brandkit.jpg',
    title: 'Minimalist Brand & Mobile UI System',
    caption: 'Complete monochrome identity system for Samvaad — “Clarity in every conversation.”',
    badge: 'BRAND & UI',
  },
  {
    src: './assets/samvad_print_mark.jpg',
    title: 'Typographic Identity Card',
    caption: 'Light-mode embossed geometric wordmark and speech-bubble icon study.',
    badge: 'IDENTITY',
    lightMat: true,
  },
  {
    src: './assets/samvad_logo.png',
    title: 'App Mark Geometry',
    caption: 'Single-stroke S / speech-bubble app icon shipping in v1.0.16 (Android & Web, 13+ OTA releases).',
    badge: 'APP MARK',
    lightMat: true,
  },
];

const ALL_SAMVAAD = [...SAMVAAD_APP_CAPTURES, ...SAMVAAD_BRAND_CAPTURES];

/**
 * Dedicated Private Intellectual Property section showcasing Dhara screenshots ONLY
 * and Samvaad visuals ONLY — zero source code, zero repository URLs, zero mixing.
 */
export const PrivateIpGallery: React.FC = () => {
  const [activeSet, setActiveSet] = useState<'all' | 'dhara' | 'samvaad'>('all');
  const [lightbox, setLightbox] = useState<{ project: string; items: Capture[]; idx: number } | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!lightbox) return;
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowRight') {
        setLightbox((lb) => (lb ? { ...lb, idx: (lb.idx + 1) % lb.items.length } : null));
      }
      if (e.key === 'ArrowLeft') {
        setLightbox((lb) => (lb ? { ...lb, idx: (lb.idx - 1 + lb.items.length) % lb.items.length } : null));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  return (
    <section id="private-ip" className="void-bg relative z-10 border-t border-white/[0.08] py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-12">
        <div className="section-reveal mb-12 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#e8b996]/35 bg-[#e8b996]/[0.07] px-3 py-1 font-mono-tech text-[10.5px] uppercase tracking-[0.14em] text-[#e8b996]">
              <Lock className="h-3 w-3" /> Private Intellectual Property · Source Closed
            </div>
            <h2 className="mt-4 text-4xl font-normal tracking-[-0.035em] text-[#f5f4f0] md:text-5xl">
              Dhara &amp; Samvaad <span className="font-serif-accent text-ice-soft">captures.</span>
            </h2>
            <p className="mt-3 text-[15px] font-light leading-relaxed text-[#a1a1a1]">
              Both <strong className="font-medium text-[#f5f4f0]">Dhara</strong> and <strong className="font-medium text-[#f5f4f0]">Samvaad</strong> are private intellectual property projects. Source code and repositories are not public — only selected interface captures and brand artifacts belonging exclusively to each product are shown below.
            </p>
          </div>

          <div className="flex items-center gap-2">
            {(
              [
                ['all', 'Both'],
                ['dhara', 'Dhara only (4)'],
                ['samvaad', 'Samvaad only (10)'],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => setActiveSet(k)}
                className={`rounded-full border px-3.5 py-1.5 font-mono-tech text-[11px] transition ${
                  activeSet === k
                    ? 'border-[#f5f4f0] bg-[#f5f4f0] font-medium text-[#060607]'
                    : 'border-white/[0.12] bg-[#090a0e] text-[#a1a1a1] hover:border-[#91c4ff]/45 hover:text-[#f5f4f0]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* DHARA ONLY */}
        {(activeSet === 'all' || activeSet === 'dhara') && (
          <div className="mb-14">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3 border-b border-white/[0.08] pb-4">
              <div>
                <h3 className="text-2xl font-normal tracking-tight text-[#f5f4f0]">
                  Dhara <span className="ml-2 font-mono-tech text-[11px] text-[#e8b996]">PRIVATE IP · NO PUBLIC REPO</span>
                </h3>
                <p className="mt-1 text-sm font-light text-[#a1a1a1]">
                  Planetary geospatial intelligence engine &amp; invented <span className="font-mono-tech text-[#cfe4ff]">.lipi</span> declarative language.
                </p>
              </div>
              <span className="font-mono-tech text-[10.5px] text-white/45">
                4 Dhara captures · zero external images
              </span>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {DHARA_CAPTURES.map((c, idx) => (
                <button
                  key={c.src}
                  type="button"
                  onClick={() => setLightbox({ project: 'Dhara · Private IP', items: DHARA_CAPTURES, idx })}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-[#090a0e] text-left transition hover:border-[#91c4ff]/45"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-white/[0.08] bg-[#040507]">
                    <img
                      src={c.src}
                      alt={`Dhara — ${c.title}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                    />
                    <span className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-[#06070b]/85 text-[#f5f4f0] opacity-0 transition group-hover:opacity-100">
                      <Maximize2 className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <span className="font-mono-tech text-[9.5px] uppercase tracking-[0.12em] text-[#91c4ff]">
                      {c.badge}
                    </span>
                    <div className="mt-1.5 text-sm font-medium text-[#f5f4f0]">{c.title}</div>
                    <p className="mt-1 text-xs font-light leading-relaxed text-[#a1a1a1]">{c.caption}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* SAMVAAD ONLY */}
        {(activeSet === 'all' || activeSet === 'samvaad') && (
          <div>
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3 border-b border-white/[0.08] pb-4">
              <div>
                <h3 className="text-2xl font-normal tracking-tight text-[#f5f4f0]">
                  Samvaad <span className="ml-2 font-mono-tech text-[11px] text-[#e8b996]">PRIVATE IP · v1.0.16 · NO PUBLIC REPO</span>
                </h3>
                <p className="mt-1 text-sm font-light text-[#a1a1a1]">
                  Minimalist real-time messaging platform (React + Capacitor Android + Firebase, 13+ OTA releases tuned for 2 GB RAM devices).
                </p>
              </div>
              <span className="font-mono-tech text-[10.5px] text-white/45">
                7 real Android screenshots + 3 brand assets · zero external images
              </span>
            </div>

            {/* 7 Real Android App Screenshots (Phone Portrait Framing) */}
            <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
              {SAMVAAD_APP_CAPTURES.map((c, idx) => (
                <button
                  key={c.src}
                  type="button"
                  onClick={() => setLightbox({ project: 'Samvaad · Private IP', items: ALL_SAMVAAD, idx })}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-[#090a0e] text-left transition hover:border-[#91c4ff]/45"
                >
                  <div className="relative aspect-[9/19] w-full overflow-hidden border-b border-white/[0.08] bg-[#ffffff]">
                    <img
                      src={c.src}
                      alt={`Samvaad — ${c.title}`}
                      loading="lazy"
                      className="h-full w-full object-contain transition duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full border border-white/20 bg-[#06070b]/85 text-[#f5f4f0] opacity-0 transition group-hover:opacity-100">
                      <Maximize2 className="h-3 w-3" />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-3">
                    <span className="font-mono-tech text-[8.5px] uppercase tracking-[0.12em] text-[#91c4ff]">
                      {c.badge}
                    </span>
                    <div className="mt-1 text-[11.5px] font-medium leading-snug text-[#f5f4f0]">{c.title}</div>
                  </div>
                </button>
              ))}
            </div>

            {/* 3 Brand & Identity Assets */}
            <div className="grid gap-5 sm:grid-cols-3">
              {SAMVAAD_BRAND_CAPTURES.map((c, idx) => (
                <button
                  key={c.src}
                  type="button"
                  onClick={() =>
                    setLightbox({
                      project: 'Samvaad · Private IP',
                      items: ALL_SAMVAAD,
                      idx: SAMVAAD_APP_CAPTURES.length + idx,
                    })
                  }
                  className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-[#090a0e] text-left transition hover:border-[#91c4ff]/45"
                >
                  <div
                    className={`relative aspect-[4/3] w-full overflow-hidden border-b border-white/[0.08] ${
                      c.lightMat ? 'bg-[#f5f4f0] p-4' : 'bg-[#040507]'
                    }`}
                  >
                    <img
                      src={c.src}
                      alt={`Samvaad — ${c.title}`}
                      loading="lazy"
                      className={`h-full w-full transition duration-500 group-hover:scale-[1.03] ${
                        c.lightMat ? 'object-contain' : 'object-cover'
                      }`}
                    />
                    <span className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-[#06070b]/85 text-[#f5f4f0] opacity-0 transition group-hover:opacity-100">
                      <Maximize2 className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <span className="font-mono-tech text-[9.5px] uppercase tracking-[0.12em] text-[#91c4ff]">
                      {c.badge}
                    </span>
                    <div className="mt-1.5 text-sm font-medium text-[#f5f4f0]">{c.title}</div>
                    <p className="mt-1 text-xs font-light leading-relaxed text-[#a1a1a1]">{c.caption}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Obsidian Lightbox Modal */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 backdrop-blur-sm sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-white/[0.14] bg-[#06070b]"
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-3">
                <div className="flex items-center gap-3 font-mono-tech text-[11px]">
                  <span className="text-[#e8b996]">{lightbox.project}</span>
                  <span className="text-white/40">
                    {lightbox.idx + 1} / {lightbox.items.length}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  className="rounded-full border border-white/18 p-1.5 text-[#f5f4f0] transition hover:border-[#91c4ff] hover:text-[#91c4ff]"
                  aria-label="Close capture preview"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div
                className={`relative flex max-h-[70vh] items-center justify-center p-4 ${
                  lightbox.items[lightbox.idx].lightMat ? 'bg-[#f5f4f0]' : 'bg-[#030407]'
                }`}
              >
                <img
                  src={lightbox.items[lightbox.idx].src}
                  alt={lightbox.items[lightbox.idx].title}
                  className="max-h-[65vh] w-auto rounded object-contain"
                />
                {lightbox.items.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightbox((lb) =>
                          lb ? { ...lb, idx: (lb.idx - 1 + lb.items.length) % lb.items.length } : null
                        )
                      }
                      className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-[#06070b]/90 p-2 text-[#f5f4f0] hover:border-[#f5f4f0]"
                      aria-label="Previous capture"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightbox((lb) => (lb ? { ...lb, idx: (lb.idx + 1) % lb.items.length } : null))
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-[#06070b]/90 p-2 text-[#f5f4f0] hover:border-[#f5f4f0]"
                      aria-label="Next capture"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}
              </div>
              <div className="border-t border-white/[0.08] px-5 py-4">
                <div className="text-base font-medium text-[#f5f4f0]">
                  {lightbox.items[lightbox.idx].title}
                </div>
                <p className="mt-1 text-xs font-light text-[#a1a1a1]">
                  {lightbox.items[lightbox.idx].caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
