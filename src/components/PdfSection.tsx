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
    <section id="dossier" className="paper-grid relative z-10 border-t border-[#94B8FF]/14 py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-12">
        <div className="section-reveal grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 font-mono-tech text-[11px] text-[#7DD3FC]">
              <FileText className="h-3.5 w-3.5" /> Archival print monograph · A4 landscape
            </div>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#F1F5F9] md:text-5xl">
              Twelve-page focused dossier
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#CBD5E1]">
              Built around the exact portfolio hierarchy: <strong className="text-[#F1F5F9]">PRADYUT 3×3 &amp; SoC</strong>,{' '}
              <strong className="text-[#F1F5F9]">The Pratyaksh Framework</strong>, <strong className="text-[#F1F5F9]">CHAKRA</strong>, and <strong className="text-[#F1F5F9]">Dhun</strong> upfront,
              concise secondary spreads for <strong className="text-[#F1F5F9]">Dhara</strong> (no repo link) and <strong className="text-[#F1F5F9]">Samvaad</strong>,
              plus a compact archive of all 21 other projects.
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-x-8 gap-y-5 border-y border-[#94B8FF]/14 py-5 font-mono-tech text-xs">
              <div>
                <dt className="text-[10px] text-[#94A3B8]">Format</dt>
                <dd className="mt-1 font-semibold tabular-nums text-[#F1F5F9]">297 × 210 mm · 12 pages</dd>
              </div>
              <div>
                <dt className="text-[10px] text-[#94A3B8]">Structure</dt>
                <dd className="mt-1 font-semibold text-[#F1F5F9]">5 Main · 2 Second · 21 Other</dd>
              </div>
              <div>
                <dt className="text-[10px] text-[#94A3B8]">Typesetting</dt>
                <dd className="mt-1 font-semibold text-[#F1F5F9]">Vector HTML/SVG → Chrome</dd>
              </div>
              <div>
                <dt className="text-[10px] text-[#94A3B8]">Status</dt>
                <dd className="mt-1 font-semibold text-[#5EEAD4]">Visually audited 12/12</dd>
              </div>
            </dl>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="./media/Pratyaksh_Raj_Maker_Portfolio.pdf"
                download="Pratyaksh_Raj_Maker_Portfolio_2026.pdf"
                className="inline-flex items-center gap-2 rounded-full bg-[#38BDF8] px-6 py-3 font-mono-tech text-xs font-semibold text-[#040711] shadow-[0_10px_28px_rgba(56,189,248,0.28)] transition hover:bg-[#7DD3FC]"
              >
                <Download className="h-4 w-4" /> Download PDF
              </a>
              <a
                href="./media/Pratyaksh_Raj_Maker_Portfolio.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#94B8FF]/22 bg-[#0B1325]/75 px-6 py-3 font-mono-tech text-xs font-medium text-[#F1F5F9] transition hover:border-[#38BDF8] hover:text-[#7DD3FC]"
              >
                Open fullscreen <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="depth-perspective lg:col-span-7">
            <div className="glass-rim relative overflow-hidden rounded-2xl border border-[#94B8FF]/22 bg-[#070E1E]">
              <div className="relative aspect-[297/210] w-full bg-[#060D1C]">
                <DepthCard3D
                  maxTilt={3.2}
                  glareOpacity={0.14}
                  glareColor="rgba(56,189,248,0.42)"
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
                  className="absolute left-3 top-1/2 z-30 -translate-y-1/2 rounded-full border border-[#94B8FF]/25 bg-[#040711]/85 p-2 text-[#F1F5F9] backdrop-blur-md transition hover:border-[#38BDF8] hover:text-[#7DD3FC]"
                  aria-label="Previous spread"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIdx((i) => (i + 1) % SPREADS.length)}
                  className="absolute right-3 top-1/2 z-30 -translate-y-1/2 rounded-full border border-[#94B8FF]/25 bg-[#040711]/85 p-2 text-[#F1F5F9] backdrop-blur-md transition hover:border-[#38BDF8] hover:text-[#7DD3FC]"
                  aria-label="Next spread"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <div className="relative z-30 flex flex-wrap items-center justify-between gap-3 border-t border-[#94B8FF]/14 bg-[#070F20] px-4 py-3">
                <span className="font-mono-tech text-[11px] text-[#F1F5F9]">
                  <span className="text-[#7DD3FC]">Page {current.page} / 12</span> · {current.label}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {SPREADS.map((sp, i) => (
                    <button
                      type="button"
                      key={sp.page}
                      onClick={() => setIdx(i)}
                      className={`rounded px-2 py-1 font-mono-tech text-[10px] tabular-nums transition ${
                        i === idx
                          ? 'bg-[#38BDF8] font-semibold text-[#040711]'
                          : 'bg-[#94B8FF]/10 text-[#94A3B8] hover:bg-[#94B8FF]/20 hover:text-white'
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
