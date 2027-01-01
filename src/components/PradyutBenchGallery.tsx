import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera, ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';

interface BenchPhoto {
  src: string;
  title: string;
  caption: string;
  badge: string;
  contain?: boolean;
}

const BENCH_PHOTOS: BenchPhoto[] = [
  {
    src: './assets/pradyut_bench_red_uno.jpg',
    title: 'Bare Red LED + UNO Driver',
    caption: 'ATmega328P Arduino UNO driving the bare Red TX LED with inline resistor over jumper leads.',
    badge: 'BENCH PHOTO',
  },
  {
    src: './assets/pradyut_bench_red_rx_couple.jpg',
    title: 'Red TX ↔ Clear RX Optical Coupling',
    caption: 'Direct head-to-head LED-as-photodiode coupling right beside the Arduino UNO header.',
    badge: 'BENCH PHOTO',
  },
  {
    src: './assets/pradyut_bench_rx_resistor.jpg',
    title: 'RX LED + 100 kΩ Load Resistor',
    caption: 'Close-up of the clear RX LED legs wired directly across the 100 kΩ shunt resistor to jumper leads.',
    badge: 'MACRO WIRING',
  },
  {
    src: './assets/pradyut_bench_green_uno.jpg',
    title: 'Green LED Optical Bench Test',
    caption: 'Alternate green-channel TX LED coupled into the RX LED on the live Arduino UNO rig.',
    badge: 'BENCH PHOTO',
  },
  {
    src: './assets/pradyut_bench_fiber_white.jpg',
    title: 'Stripped PMMA Optical Fiber Core',
    caption: 'Macro shot of the stripped optical fiber tip guiding white illumination down the core.',
    badge: 'OPTICAL FIBER',
  },
  {
    src: './assets/pradyut_bench_fiber_green.jpg',
    title: 'Green Beam Out of Cut Fiber',
    caption: 'Coupled green LED light exiting cleanly from the cut optical fiber jacket during alignment.',
    badge: 'OPTICAL FIBER',
  },
  {
    src: './assets/pradyut_bench_lm324n_bb.jpg',
    title: 'LM324N Op-Amp on Breadboard',
    caption: 'ST LM324N quad op-amp seated on full-size breadboard (Col 0 TIA wiring still pending).',
    badge: 'WIP HARDWARE',
  },
  {
    src: './assets/pradyut_bench_live_wave.jpg',
    title: 'Live 1.1 V ACBG Square Wave',
    caption: 'Real optical fiber RX trace crossing the 1.1 V threshold (OFF 202.3 · ON 245.8 · DELTA +43.4).',
    badge: 'LIVE TRACE',
    contain: true,
  },
];

export const PradyutBenchGallery: React.FC = () => {
  const [idx, setIdx] = useState<number | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (idx === null) return;
      if (e.key === 'Escape') setIdx(null);
      if (e.key === 'ArrowRight') setIdx((i) => (i === null ? null : (i + 1) % BENCH_PHOTOS.length));
      if (e.key === 'ArrowLeft') setIdx((i) => (i === null ? null : (i - 1 + BENCH_PHOTOS.length) % BENCH_PHOTOS.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [idx]);

  return (
    <div id="pradyut-bench" className="mt-14 border-t border-white/[0.08] pt-12">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 font-mono-tech text-[10.5px] uppercase tracking-[0.16em] text-[#91c4ff]">
            <Camera className="h-3.5 w-3.5" /> Real Bench Hardware · Unedited Phone Photos
          </div>
          <h4 className="mt-2 text-2xl font-normal tracking-tight text-[#f5f4f0] sm:text-3xl">
            Actual LEDs, optical fibers &amp; <span className="font-serif-accent text-ice-soft">connections.</span>
          </h4>
        </div>
        <span className="font-mono-tech text-[10.5px] text-white/45">
          8 real bench photos · Dec 20 – 28, 2026
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {BENCH_PHOTOS.map((ph, i) => (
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
        {idx !== null && (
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
                  <span className="text-[#91c4ff]">PRADYUT · Real Bench Photo</span>
                  <span className="text-white/40">{idx + 1} / {BENCH_PHOTOS.length}</span>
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
                  src={BENCH_PHOTOS[idx].src}
                  alt={BENCH_PHOTOS[idx].title}
                  className="max-h-[66vh] w-auto rounded object-contain"
                />
                <button
                  type="button"
                  onClick={() => setIdx((i) => (i === null ? null : (i - 1 + BENCH_PHOTOS.length) % BENCH_PHOTOS.length))}
                  className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-[#06070b]/90 p-2 text-[#f5f4f0] hover:border-[#f5f4f0]"
                  aria-label="Previous photo"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIdx((i) => (i === null ? null : (i + 1) % BENCH_PHOTOS.length))}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-[#06070b]/90 p-2 text-[#f5f4f0] hover:border-[#f5f4f0]"
                  aria-label="Next photo"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
              <div className="border-t border-white/[0.08] px-5 py-4">
                <div className="text-base font-medium text-[#f5f4f0]">{BENCH_PHOTOS[idx].title}</div>
                <p className="mt-1 text-xs font-light text-[#a1a1a1]">{BENCH_PHOTOS[idx].caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
