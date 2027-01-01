import React, { useEffect, useState } from 'react';

const CORRIDORS = ['OPTICAL COMPUTING', 'SYSTEMVERILOG', 'LEAN 4 PROOFS', 'ACOUSTIC DSP', 'ZERO-KNOWLEDGE'];
const FINAL_WORDS = ['THE UNKNOWN', 'REAL SILICON', 'OPEN SCIENCE'];

/**
 * Editorial typographic beat echoing dharaa.space's strike-through morph + cycling mono ticker.
 */
export const TypographicManifestoBeat: React.FC = () => {
  const [wordIdx, setWordIdx] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => {
      setWordIdx((i) => (i + 1) % FINAL_WORDS.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="void-bg relative overflow-hidden border-t border-white/[0.06] py-32 md:py-44">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <h2 className="text-4xl font-normal leading-[1.12] tracking-[-0.04em] text-[#f5f4f0] sm:text-6xl md:text-[4.4rem]">
          Built from first principles.
          <span className="mt-2 block">
            <span className="font-serif-accent text-ice text-[1.1em]">Proven in </span>
            <span className="relative inline-block">
              <span className="font-serif-accent text-white/30">slides.</span>
              {/* Hand-drawn warm amber strike-through SVG */}
              <svg
                viewBox="0 0 180 28"
                aria-hidden="true"
                className="pointer-events-none absolute -left-2 top-[52%] h-6 w-[112%] -translate-y-1/2"
              >
                <path
                  d="M4 17 C 55 11, 120 13, 174 10"
                  stroke="#e8b996"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
              {/* Handwritten warm amber annotation above */}
              <span
                className="font-script absolute -right-6 -top-10 -rotate-8 text-5xl font-semibold tracking-wide text-[#e8b996] sm:-right-8 sm:-top-12 sm:text-6xl"
                style={{ filter: 'drop-shadow(0 0 24px rgba(232,185,150,0.4))' }}
              >
                hardware
              </span>
            </span>
          </span>
        </h2>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 font-mono-tech text-[10.5px] uppercase tracking-[0.2em] text-white/38 sm:text-[11px]">
          {CORRIDORS.map((c) => (
            <React.Fragment key={c}>
              <span>{c}</span>
              <span className="text-white/20">·</span>
            </React.Fragment>
          ))}
          <span className="min-w-[116px] text-left font-medium text-[#f5f4f0]">
            {FINAL_WORDS[wordIdx]}
          </span>
        </div>
      </div>
    </section>
  );
};
