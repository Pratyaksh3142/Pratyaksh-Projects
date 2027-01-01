import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera, ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';

interface BenchPhoto {
  src: string;
  title: string;
  caption: string;
  badge: string;
  group: 'optics' | 'enclosure';
  contain?: boolean;
}

const BENCH_PHOTOS: BenchPhoto[] = [
  // Category A — Actual LEDs, Optical Fibers & Live Trace (8)
  {
    src: './assets/pradyut_bench_red_uno.jpg',
    title: 'Bare Red LED + UNO Driver',
    caption: 'ATmega328P Arduino UNO driving the bare Red TX LED with inline resistor over jumper leads.',
    badge: 'BENCH PHOTO',
    group: 'optics',
  },
  {
    src: './assets/pradyut_bench_red_rx_couple.jpg',
    title: 'Red TX ↔ Clear RX Optical Coupling',
    caption: 'Direct head-to-head LED-as-photodiode coupling right beside the Arduino UNO header.',
    badge: 'BENCH PHOTO',
    group: 'optics',
  },
  {
    src: './assets/pradyut_bench_rx_resistor.jpg',
    title: 'RX LED + 100 kΩ Load Resistor',
    caption: 'Close-up of the clear RX LED legs wired directly across the 100 kΩ shunt resistor to jumper leads.',
    badge: 'MACRO WIRING',
    group: 'optics',
  },
  {
    src: './assets/pradyut_bench_green_uno.jpg',
    title: 'Green LED Optical Bench Test',
    caption: 'Alternate green-channel TX LED coupled into the RX LED on the live Arduino UNO rig.',
    badge: 'BENCH PHOTO',
    group: 'optics',
  },
  {
    src: './assets/pradyut_bench_fiber_white.jpg',
    title: 'Stripped PMMA Optical Fiber Core',
    caption: 'Macro shot of the stripped optical fiber tip guiding white illumination down the core.',
    badge: 'OPTICAL FIBER',
    group: 'optics',
  },
  {
    src: './assets/pradyut_bench_fiber_green.jpg',
    title: 'Green Beam Out of Cut Fiber',
    caption: 'Coupled green LED light exiting cleanly from the cut optical fiber jacket during alignment.',
    badge: 'OPTICAL FIBER',
    group: 'optics',
  },
  {
    src: './assets/pradyut_bench_lm324n_bb.jpg',
    title: 'LM324N Op-Amp on Breadboard',
    caption: 'ST LM324N quad op-amp seated on full-size breadboard (Col 0 TIA wiring still pending).',
    badge: 'WIP HARDWARE',
    group: 'optics',
  },
  {
    src: './assets/pradyut_bench_live_wave.jpg',
    title: 'Live 1.1 V ACBG Square Wave',
    caption: 'Real optical fiber RX trace crossing the 1.1 V threshold (OFF 202.3 · ON 245.8 · DELTA +43.4).',
    badge: 'LIVE TRACE',
    group: 'optics',
    contain: true,
  },
  // Category B — Real 3D-Printed Enclosure & Optical Masks (8)
  {
    src: './assets/pradyut_print_testfit.jpg',
    title: 'Assembled Shell Test-Fit',
    caption: 'Matte-black 3D-printed superellipse enclosure held with bands during fit check, showing front IO vents.',
    badge: '3D PRINT',
    group: 'enclosure',
  },
  {
    src: './assets/pradyut_print_tub_standoffs.jpg',
    title: 'Bottom Tub & Internal Standoffs',
    caption: 'Interior of the base tub showing 4 corner M3 standoffs and 4 internal PCB/Arduino mounting bosses.',
    badge: 'ENCLOSURE',
    group: 'enclosure',
  },
  {
    src: './assets/pradyut_print_bezel_lid.jpg',
    title: 'Top Bezel & Sliding Dust Lid',
    caption: 'Upper optical window bezel with sliding slotted shutter lid during dry-fit alignment.',
    badge: 'MECHANICAL',
    group: 'enclosure',
  },
  {
    src: './assets/pradyut_print_pei_plate.jpg',
    title: 'Mid-Deck on Gold PEI Build Plate',
    caption: 'Freshly printed optical mid-deck plate resting on the textured PEI sheet before removal.',
    badge: 'FABRICATION',
    group: 'enclosure',
  },
  {
    src: './assets/pradyut_print_middeck.jpg',
    title: 'Mid-Deck Mounting Plate',
    caption: 'Textured bottom face of the internal mid-deck showing M3 fastener pattern and switch cutout.',
    badge: 'CHASSIS',
    group: 'enclosure',
  },
  {
    src: './assets/pradyut_print_flatlay_masks.jpg',
    title: 'Enclosure & 3×3 Mask Flat-Lay',
    caption: 'Base tub, upper bezel, optical baffle, and individual 3×3 weight slide-mask plates.',
    badge: 'OPTICAL MASKS',
    group: 'enclosure',
  },
  {
    src: './assets/pradyut_print_optical_kit.jpg',
    title: 'Optical Sub-Assemblies Kit',
    caption: 'TX/RX 3-hole fiber blocks, orange-banded weight mask stack, 3-slot baffle, and slotted emitter plate.',
    badge: 'SUB-ASSEMBLY',
    group: 'enclosure',
  },
  {
    src: './assets/pradyut_print_masks_detail.jpg',
    title: 'Mask Stack & Baffle Macro',
    caption: 'Close-up of the precision-printed optical aperture cards, hole grids, and 3-channel baffle.',
    badge: 'MACRO PRINT',
    group: 'enclosure',
  },
];

export const PradyutBenchGallery: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'optics' | 'enclosure'>('all');
  const [idx, setIdx] = useState<number | null>(null);
  const visible = filter === 'all' ? BENCH_PHOTOS : BENCH_PHOTOS.filter((p) => p.group === filter);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (idx === null) return;
      if (e.key === 'Escape') setIdx(null);
      if (e.key === 'ArrowRight') setIdx((i) => (i === null ? null : (i + 1) % visible.length));
      if (e.key === 'ArrowLeft') setIdx((i) => (i === null ? null : (i - 1 + visible.length) % visible.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [idx, visible.length]);

  return (
    <div id="pradyut-bench" className="mt-14 border-t border-white/[0.08] pt-12">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 font-mono-tech text-[10.5px] uppercase tracking-[0.16em] text-[#91c4ff]">
            <Camera className="h-3.5 w-3.5" /> Real Hardware · Unedited &amp; Cropped Bench Photos
          </div>
          <h4 className="mt-2 text-2xl font-normal tracking-tight text-[#f5f4f0] sm:text-3xl">
            LEDs, optical fibers &amp; <span className="font-serif-accent text-ice-soft">3D-printed chassis.</span>
          </h4>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              ['all', 'All (16)'],
              ['optics', 'LEDs & Fibers (8)'],
              ['enclosure', '3D-Printed Parts (8)'],
            ] as const
          ).map(([k, label]) => (
            <button
              key={k}
              type="button"
              onClick={() => {
                setFilter(k);
                setIdx(null);
              }}
              className={`rounded-full border px-3 py-1 font-mono-tech text-[10.5px] transition ${
                filter === k
                  ? 'border-[#f5f4f0] bg-[#f5f4f0] font-medium text-[#060607]'
                  : 'border-white/[0.12] bg-[#090a0e] text-[#a1a1a1] hover:border-[#91c4ff]/45 hover:text-[#f5f4f0]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {visible.map((ph, i) => (
          <button
            key={ph.src}
            type="button"
            onClick={() => setIdx(i)}
            className="group flex flex-col overflow-hidden rounded-xl border border-white/[0.09] bg-[#090a0e] text-left transition hover:border-[#91c4ff]/45"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-white/[0.08] bg-[#040507]">
              <img
                src={ph.src}
                alt={ph.title}
                loading="lazy"
                className={`h-full w-full transition duration-500 group-hover:scale-[1.04] ${
                  ph.contain ? 'bg-[#030407] object-contain p-1' : 'object-cover'
                }`}
              />
              <span className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-[#06070b]/85 text-[#f5f4f0] opacity-0 transition group-hover:opacity-100">
                <Maximize2 className="h-3.5 w-3.5" />
              </span>
            </div>
            <div className="flex flex-1 flex-col p-3.5">
              <span className="font-mono-tech text-[9.5px] uppercase tracking-[0.12em] text-[#e8b996]">
                {ph.badge}
              </span>
              <div className="mt-1 text-xs font-medium text-[#f5f4f0]">{ph.title}</div>
              <p className="mt-1 line-clamp-2 text-[11px] font-light leading-relaxed text-[#a1a1a1]">
                {ph.caption}
              </p>
            </div>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {idx !== null && visible[idx] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIdx(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 backdrop-blur-sm sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/[0.14] bg-[#06070b]"
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-3">
                <div className="flex items-center gap-3 font-mono-tech text-[11px]">
                  <span className="text-[#91c4ff]">
                    PRADYUT · {visible[idx].group === 'enclosure' ? '3D-Printed Enclosure' : 'Real Bench Photo'}
                  </span>
                  <span className="text-white/40">{idx + 1} / {visible.length}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setIdx(null)}
                  className="rounded-full border border-white/18 p-1.5 text-[#f5f4f0] transition hover:border-[#91c4ff]"
                  aria-label="Close bench photo"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="relative flex max-h-[72vh] items-center justify-center bg-[#030407] p-4">
                <img
                  src={visible[idx].src}
                  alt={visible[idx].title}
                  className="max-h-[66vh] w-auto rounded object-contain"
                />
                <button
                  type="button"
                  onClick={() => setIdx((i) => (i === null ? null : (i - 1 + visible.length) % visible.length))}
                  className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-[#06070b]/90 p-2 text-[#f5f4f0] hover:border-[#f5f4f0]"
                  aria-label="Previous photo"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIdx((i) => (i === null ? null : (i + 1) % visible.length))}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-[#06070b]/90 p-2 text-[#f5f4f0] hover:border-[#f5f4f0]"
                  aria-label="Next photo"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
              <div className="border-t border-white/[0.08] px-5 py-4">
                <div className="text-base font-medium text-[#f5f4f0]">{visible[idx].title}</div>
                <p className="mt-1 text-xs font-light text-[#a1a1a1]">{visible[idx].caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
