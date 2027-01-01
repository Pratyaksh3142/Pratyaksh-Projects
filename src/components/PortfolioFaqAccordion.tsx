import React, { useState } from 'react';
import { ArrowUpRight, Plus, X } from 'lucide-react';

const ITEMS = [
  {
    n: '01',
    q: 'What is real hardware vs simulation across this portfolio?',
    a: 'Every project carries an explicit verification badge. PRADYUT 3×3 (9,771,632 zero-error optical bits over bare Red LED + 100 kΩ) and Dhun / SonicLink (4/4 acoustic 16-MFSK profiles at 44.1 & 48 kHz) are physically verified. PRADYUT-SoC is Verilator 5.054 + Icarus RTL verified (121/121 core, 20/20 top), while its 3D die render is a Yosys-proportional conceptual floorplan — not signed-off GDSII.',
  },
  {
    n: '02',
    q: 'Are failed experiments logged honestly?',
    a: 'Yes. PRADYUT’s high-speed turbo CYC=4 sweep (864.6 kbps) failed at 49.63% OK (4.92M bit errors) and is kept right beside passing results. The LM324N ×15 amplifier is seated awaiting Col 0 wiring, and BPW34 photodiodes remain on the hardware roadmap.',
  },
  {
    n: '03',
    q: 'What is The Pratyaksh Framework and what is formally proven?',
    a: 'A single-header C++20 matrix-free O(N) autonomous curvature-damped explicit ODE solver (Zenodo DOI: 10.5281/zenodo.23012055) backed by 5 machine-checked Lean 4.34.1 theorems (O(3) equivariance, norm/scale invariance, strictly positive denominator ≥ 6, non-symplectic contraction). Audit note: Hairer 1979 RAT and Peirce & Prevost (1986) full PDFs were not read during v1 drafting.',
  },
  {
    n: '04',
    q: 'Why does CHAKRA show both v3 plot and v10 table numbers?',
    a: 'Metrics tables report verbatim results from local v10_complete_model_and_feature_audit.md on the real 9,082-row dataset (81 mules, 103 leaked columns purged → 651 features, 10-Fold 5×2 CV OOF AUROC 0.9982 ± 0.0022, only 2 FP at thr 0.3900). chakra_roc.png is transparently labeled as the earlier v3 Red-Team experiment.',
  },
  {
    n: '05',
    q: 'Why are Dhara & Samvaad labeled Private Intellectual Property?',
    a: 'Both Dhara (geospatial multi-sensor intelligence + .lipi DSL) and Samvaad (v1.0.16 real-time messaging for Android & Web, 13+ OTA releases) are closed-source private intellectual property. Zero source code or repository links are published here — only selected interface captures and brand artifacts belonging strictly to each project.',
  },
  {
    n: '06',
    q: 'Is every project strictly separated with zero cross-contamination?',
    a: 'Yes. Every project card, gallery, and PDF spread shows imagery belonging solely to that build. Dhun shows its real 16-MFSK spectrogram, Predictive ANC shows measured WAV cancellation plots, Dhara and Samvaad have separate private IP galleries, and builds without captures carry explicit source-derived schematics.',
  },
  {
    n: '07',
    q: 'How is this portfolio organized?',
    a: 'Top 3 flagships first (PRADYUT 3×3 + SoC, Dhara, and The Pratyaksh Framework), followed by the centerpiece Art Films (Bihar Chronicles and LET THERE), the Private IP capture galleries (Dhara & Samvaad), and then More Projects & the searchable 21-build Archive (headlined by CHAKRA and Dhun / SonicLink).',
  },
];

export const PortfolioFaqAccordion: React.FC = () => {
  const [open, setOpen] = useState<number>(0);

  return (
    <section id="faq" className="void-bg border-t border-white/[0.08] py-24 md:py-32">
      <div className="mx-auto grid max-w-[1320px] gap-12 px-5 md:px-12 lg:grid-cols-12">
        {/* Sticky left editorial header (matching dharaa.space) */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <h2 className="text-4xl font-normal leading-[1.04] tracking-[-0.04em] text-[#f5f4f0] sm:text-5xl md:text-[3.5rem]">
              Verification
              <span className="font-serif-accent text-ice block text-[1.12em]">notes.</span>
            </h2>
            <p className="mt-5 max-w-sm text-[14.5px] font-light leading-[1.68] text-[#a1a1a1]">
              Direct answers on hardware proof, formal theorems, private repositories, audit caveats, and how this portfolio is organized.
            </p>
            <a
              href="https://github.com/Pratyaksh3142/Pratyaksh-Projects"
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-1.5 font-mono-tech text-[12.5px] text-white/60 transition hover:text-[#91c4ff]"
            >
              Inspect full repository <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Hairline-divided expandable items */}
        <div className="divide-y divide-white/[0.08] border-y border-white/[0.08] lg:col-span-7">
          {ITEMS.map((item, idx) => {
            const isOpen = open === idx;
            return (
              <div key={item.n} className="relative">
                {isOpen && <div className="active-ice-bar absolute inset-x-0 top-0 h-[1.5px]" />}
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-start gap-5 py-6 text-left transition hover:text-white"
                >
                  <span
                    className={`mt-1.5 font-mono-tech text-[10.5px] tabular-nums transition ${
                      isOpen ? 'text-[#91c4ff]' : 'text-white/35'
                    }`}
                  >
                    {item.n}
                  </span>
                  <span className="flex-1 text-[17px] font-normal tracking-[-0.015em] text-[#f5f4f0] sm:text-[18px]">
                    {item.q}
                  </span>
                  <span className={`mt-1 shrink-0 transition ${isOpen ? 'text-[#91c4ff]' : 'text-white/40'}`}>
                    {isOpen ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>
                {isOpen && (
                  <p className="pb-6 pl-9 pr-6 text-[15px] font-light leading-[1.72] text-[#a1a1a1]">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
