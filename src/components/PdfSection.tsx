import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Download, ExternalLink, FileText } from 'lucide-react';

const SPREADS = [
  { page: '01', label: 'Cover', src: './assets/pdf_preview_01.jpg' },
  { page: '03', label: 'Pratyaksh Framework', src: './assets/pdf_preview_03.jpg' },
  { page: '06', label: 'PRADYUT 3×3 CAD', src: './assets/pdf_preview_06.jpg' },
  { page: '07', label: '4K Optical Proof', src: './assets/pdf_preview_07.jpg' },
  { page: '09', label: '.lipi DSL Grammar', src: './assets/pdf_preview_09.jpg' },
  { page: '12', label: 'ApexHorizon Engine', src: './assets/pdf_preview_12.jpg' },
  { page: '15', label: 'Code Cinema', src: './assets/pdf_preview_15.jpg' },
  { page: '18', label: 'Timeline & Index', src: './assets/pdf_preview_18.jpg' },
];

export const PdfSection: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const current = SPREADS[idx];

  return (
    <section id="dossier" className="paper-grid border-t border-black/10 py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-12">
        <div className="section-reveal grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 font-mono-tech text-[11px] text-[#8A5E14]">
              <FileText className="h-3.5 w-3.5" /> Archival print monograph · A4 landscape
            </div>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#111318] md:text-5xl">
              Eighteen-page engineering dossier
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#2F3542]">
              Alternating darkroom plates and cotton-paper technical spreads: equations, Lean 4 theorem listings,
              4K optical link proofs, Yosys synthesis breakdowns, <span className="font-mono-tech text-[13px]">.lipi</span> grammar
              across three engines, rendering pipelines, and honest caveats.
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-x-8 gap-y-5 border-y border-black/12 py-5 font-mono-tech text-xs">
              <div>
                <dt className="text-[10px] text-[#5C6370]">Format</dt>
                <dd className="mt-1 font-semibold tabular-nums text-[#111318]">297 × 210 mm · 18 pages</dd>
              </div>
              <div>
                <dt className="text-[10px] text-[#5C6370]">File size</dt>
                <dd className="mt-1 font-semibold tabular-nums text-[#111318]">10.7 MB PDF</dd>
              </div>
              <div>
                <dt className="text-[10px] text-[#5C6370]">Typesetting</dt>
                <dd className="mt-1 font-semibold text-[#111318]">Vector HTML/SVG → Chrome</dd>
              </div>
              <div>
                <dt className="text-[10px] text-[#5C6370]">Status</dt>
                <dd className="mt-1 font-semibold text-[#136B42]">Visually audited 18/18</dd>
              </div>
            </dl>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="./media/Pratyaksh_Raj_Maker_Portfolio.pdf"
                download="Pratyaksh_Raj_Maker_Portfolio_2026.pdf"
                className="inline-flex items-center gap-2 rounded-full bg-[#111318] px-6 py-3 font-mono-tech text-xs font-semibold text-[#F0ECE3] transition hover:bg-[#8A5E14]"
              >
                <Download className="h-4 w-4" /> Download PDF
              </a>
              <a
                href="./media/Pratyaksh_Raj_Maker_Portfolio.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-black/20 bg-white/75 px-6 py-3 font-mono-tech text-xs font-medium text-[#111318] transition hover:border-[#8A5E14] hover:text-[#8A5E14]"
              >
                Open fullscreen <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-black/15 bg-[#0D1016] shadow-[0_32px_80px_rgba(17,19,24,0.2)]">
              <div className="relative aspect-[297/210] w-full overflow-hidden bg-[#07080B]">
                <img
                  key={current.page}
                  src={current.src}
                  alt={`PDF Page ${current.page} — ${current.label}`}
                  className="h-full w-full object-contain"
                />
                <button
                  onClick={() => setIdx((i) => (i - 1 + SPREADS.length) % SPREADS.length)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-[#050608]/80 p-2 text-[#F0ECE3] backdrop-blur-md transition hover:border-[#D8A85C] hover:text-[#D8A85C]"
                  aria-label="Previous spread"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setIdx((i) => (i + 1) % SPREADS.length)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-[#050608]/80 p-2 text-[#F0ECE3] backdrop-blur-md transition hover:border-[#D8A85C] hover:text-[#D8A85C]"
                  aria-label="Next spread"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#090B10] px-4 py-3">
                <span className="font-mono-tech text-[11px] text-[#F0ECE3]">
                  <span className="text-[#D8A85C]">Page {current.page} / 18</span> · {current.label}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {SPREADS.map((sp, i) => (
                    <button
                      key={sp.page}
                      onClick={() => setIdx(i)}
                      className={`rounded px-2 py-1 font-mono-tech text-[10px] tabular-nums transition ${
                        i === idx
                          ? 'bg-[#D8A85C] font-semibold text-[#050608]'
                          : 'bg-white/6 text-[#9AA0AD] hover:bg-white/12 hover:text-white'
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
