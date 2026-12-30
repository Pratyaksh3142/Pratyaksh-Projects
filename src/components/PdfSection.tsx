import React, { useState } from 'react';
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

  return (
    <section id="dossier" className="surface-stone relative z-10 border-t border-[#0a0a0a]/10 py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-12">
        <div className="section-reveal grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 font-mono-tech text-[12px] text-[#595959]">
              <FileText className="h-3.5 w-3.5 text-[#d92b21]" /> Archival print monograph · A4 landscape
            </div>
            <h2 className="mt-3 text-3xl font-medium tracking-tight text-[#0a0a0a] md:text-5xl">
              Twelve-page focused dossier
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#262626]">
              Built around the exact portfolio hierarchy: <strong>PRADYUT 3×3 &amp; SoC</strong>,{' '}
              <strong>The Pratyaksh Framework</strong>, <strong>CHAKRA</strong>, and <strong>Dhun</strong> upfront,
              concise secondary spreads for <strong>Dhara</strong> (no repo link) and <strong>Samvaad</strong>,
              plus a compact archive of all 21 other projects.
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-x-8 gap-y-5 border-y border-[#0a0a0a]/14 py-5 font-mono-tech text-xs">
              <div>
                <dt className="text-[10px] text-[#595959]">Format</dt>
                <dd className="mt-1 font-medium tabular-nums text-[#0a0a0a]">297 × 210 mm · 12 pages</dd>
              </div>
              <div>
                <dt className="text-[10px] text-[#595959]">Structure</dt>
                <dd className="mt-1 font-medium text-[#0a0a0a]">5 Main · 2 Second · 21 Other</dd>
              </div>
              <div>
                <dt className="text-[10px] text-[#595959]">Typesetting</dt>
                <dd className="mt-1 font-medium text-[#0a0a0a]">Vector HTML/SVG → Chrome</dd>
              </div>
              <div>
                <dt className="text-[10px] text-[#595959]">Status</dt>
                <dd className="mt-1 font-medium text-[#0a0a0a]">Visually audited 12/12</dd>
              </div>
            </dl>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="./media/Pratyaksh_Raj_Maker_Portfolio.pdf"
                download="Pratyaksh_Raj_Maker_Portfolio_2026.pdf"
                className="inline-flex items-center gap-2 rounded-full bg-[#d92b21] px-6 py-3 font-mono-tech text-xs font-medium text-[#ffffff] transition hover:bg-[#b8231a]"
              >
                <Download className="h-4 w-4" /> Download PDF
              </a>
              <a
                href="./media/Pratyaksh_Raj_Maker_Portfolio.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#0a0a0a]/20 bg-[#ffffff] px-6 py-3 font-mono-tech text-xs font-medium text-[#0a0a0a] transition hover:border-[#0a0a0a]"
              >
                Open fullscreen <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="depth-perspective lg:col-span-7">
            <div className="plate-shadow relative overflow-hidden rounded-2xl border border-[#0a0a0a]/16 bg-[#0a0a0a]">
              <div className="relative aspect-[297/210] w-full bg-[#141414]">
                <DepthCard3D
                  maxTilt={3.2}
                  glareOpacity={0.08}
                  glareColor="rgba(255,255,255,0.28)"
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
                  className="absolute left-3 top-1/2 z-30 -translate-y-1/2 rounded-full border border-white/22 bg-[#0a0a0a]/85 p-2 text-[#ffffff] backdrop-blur-md transition hover:border-[#d92b21] hover:bg-[#d92b21]"
                  aria-label="Previous spread"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIdx((i) => (i + 1) % SPREADS.length)}
                  className="absolute right-3 top-1/2 z-30 -translate-y-1/2 rounded-full border border-white/22 bg-[#0a0a0a]/85 p-2 text-[#ffffff] backdrop-blur-md transition hover:border-[#d92b21] hover:bg-[#d92b21]"
                  aria-label="Next spread"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <div className="relative z-30 flex flex-wrap items-center justify-between gap-3 border-t border-white/12 bg-[#0a0a0a] px-4 py-3">
                <span className="font-mono-tech text-[11px] text-[#ffffff]">
                  <span className="text-[#ff594f]">Page {current.page} / 12</span> · {current.label}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {SPREADS.map((sp, i) => (
                    <button
                      type="button"
                      key={sp.page}
                      onClick={() => setIdx(i)}
                      className={`rounded px-2 py-1 font-mono-tech text-[10px] tabular-nums transition ${
                        i === idx
                          ? 'bg-[#d92b21] font-medium text-[#ffffff]'
                          : 'bg-white/8 text-[#a3a3a3] hover:bg-white/16 hover:text-white'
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
