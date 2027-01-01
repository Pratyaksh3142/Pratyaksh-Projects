import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Download, ExternalLink, FileText } from 'lucide-react';
import { DepthCard3D } from './DepthCard3D';

const SPREADS = [
  { page: '01', label: 'Cover', src: './assets/pdf_preview_01.jpg' },
  { page: '02', label: '3-Tier Index', src: './assets/pdf_preview_02.jpg' },
  { page: '04', label: 'PRADYUT 4K Proof', src: './assets/pdf_preview_04.jpg' },
  { page: '05', label: 'PRADYUT-SoC RTL', src: './assets/pdf_preview_05.jpg' },
  { page: '06', label: 'Pratyaksh Framework', src: './assets/pdf_preview_06.jpg' },
  { page: '08', label: 'CHAKRA v10 Audit', src: './assets/pdf_preview_08.jpg' },
  { page: '09', label: 'Dhun 16-MFSK', src: './assets/pdf_preview_09.jpg' },
  { page: '10', label: 'Dhara & Samvaad', src: './assets/pdf_preview_10.jpg' },
];

export const PdfSection: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const current = SPREADS[idx];

  // Preload all PDF spread images so pagination flips instantaneously
  useEffect(() => {
    SPREADS.forEach((sp) => {
      const img = new Image();
      img.src = sp.src;
    });
  }, []);

  return (
    <section id="dossier" className="void-bg relative z-10 border-t border-white/[0.08] py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-12">
        <div className="section-reveal grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#91c4ff]">
              <FileText className="h-3.5 w-3.5 text-[#91c4ff]" /> Archival print monograph · A4 landscape
            </div>
            <h2 className="mt-3 text-4xl font-normal tracking-[-0.035em] text-[#f5f4f0] md:text-5xl">
              Twelve-page <span className="font-serif-accent text-ice-soft">focused dossier</span>
            </h2>
            <p className="mt-4 max-w-md text-[15px] font-light leading-relaxed text-[#a1a1a1]">
              Built around the exact portfolio hierarchy: <strong className="font-medium text-[#f5f4f0]">PRADYUT 3×3 &amp; SoC</strong>,{' '}
              <strong className="font-medium text-[#f5f4f0]">The Pratyaksh Framework</strong>, <strong className="font-medium text-[#f5f4f0]">CHAKRA</strong>, and <strong className="font-medium text-[#f5f4f0]">Dhun</strong> upfront,
              concise secondary spreads for <strong className="font-medium text-[#f5f4f0]">Dhara</strong> (no repo link) and <strong className="font-medium text-[#f5f4f0]">Samvaad</strong>,
              plus a compact archive of all 21 other projects.
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-x-8 gap-y-5 border-y border-white/[0.09] py-5 font-mono-tech text-xs">
              <div>
                <dt className="text-[10px] text-white/45">Format</dt>
                <dd className="mt-1 font-medium tabular-nums text-[#f5f4f0]">297 × 210 mm · 12 pages</dd>
              </div>
              <div>
                <dt className="text-[10px] text-white/45">Structure</dt>
                <dd className="mt-1 font-medium text-[#f5f4f0]">5 Main · 2 Second · 21 Other</dd>
              </div>
              <div>
                <dt className="text-[10px] text-white/45">Typesetting</dt>
                <dd className="mt-1 font-medium text-[#f5f4f0]">Vector HTML/SVG → Chrome</dd>
              </div>
              <div>
                <dt className="text-[10px] text-white/45">Status</dt>
                <dd className="mt-1 font-medium text-[#91c4ff]">Visually audited 12/12</dd>
              </div>
            </dl>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="./media/Pratyaksh_Raj_Maker_Portfolio.pdf"
                download="Pratyaksh_Raj_Maker_Portfolio_2026.pdf"
                className="pill-primary inline-flex items-center gap-2 rounded-full px-6 py-3 font-mono-tech text-xs font-medium"
              >
                <Download className="h-4 w-4" /> Download PDF
              </a>
              <a
                href="./media/Pratyaksh_Raj_Maker_Portfolio.pdf"
                target="_blank"
                rel="noreferrer"
                className="pill-ghost inline-flex items-center gap-2 rounded-full px-6 py-3 font-mono-tech text-xs font-medium"
              >
                Open fullscreen <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="depth-perspective lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl border border-white/[0.12] bg-[#06070b] shadow-[0_32px_90px_-34px_rgba(56,132,255,0.22)]">
              <div className="relative aspect-[297/210] w-full bg-[#090a0e]">
                <DepthCard3D
                  maxTilt={3.0}
                  glareOpacity={0.08}
                  glareColor="rgba(145,196,255,0.28)"
                  className="h-full w-full"
                >
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={current.page}
                      src={current.src}
                      alt={`PDF Page ${current.page} — ${current.label}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.22, ease: 'easeOut' }}
                      className="h-full w-full object-contain"
                    />
                  </AnimatePresence>
                </DepthCard3D>
                <button
                  type="button"
                  onClick={() => setIdx((i) => (i - 1 + SPREADS.length) % SPREADS.length)}
                  className="absolute left-3 top-1/2 z-30 -translate-y-1/2 rounded-full border border-white/20 bg-[#06070b]/90 p-2 text-[#f5f4f0] transition hover:border-[#f5f4f0] hover:bg-[#f5f4f0] hover:text-[#060607]"
                  aria-label="Previous spread"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIdx((i) => (i + 1) % SPREADS.length)}
                  className="absolute right-3 top-1/2 z-30 -translate-y-1/2 rounded-full border border-white/20 bg-[#06070b]/90 p-2 text-[#f5f4f0] transition hover:border-[#f5f4f0] hover:bg-[#f5f4f0] hover:text-[#060607]"
                  aria-label="Next spread"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <div className="relative z-30 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.09] bg-[#06070b] px-4 py-3">
                <span className="font-mono-tech text-[11px] text-[#f5f4f0]">
                  <span className="text-[#91c4ff]">Page {current.page} / 12</span> · {current.label}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {SPREADS.map((sp, i) => (
                    <button
                      type="button"
                      key={sp.page}
                      onClick={() => setIdx(i)}
                      className={`rounded-full px-2.5 py-1 font-mono-tech text-[10px] tabular-nums transition ${
                        i === idx
                          ? 'bg-[#f5f4f0] font-medium text-[#060607]'
                          : 'bg-white/[0.07] text-[#a1a1a1] hover:bg-white/[0.14] hover:text-[#f5f4f0]'
                      }`}
                    >
                      {sp.page}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
