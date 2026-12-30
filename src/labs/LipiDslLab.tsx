import React, { useMemo, useState } from 'react';
import { Code2 } from 'lucide-react';

const LIPI_SAMPLES = {
  dhara: {
    label: 'Dhara · Geospatial',
    badge: '260 plugins · 201 mission files',
    src: `[META]
id = patna_agri_flood_risk
domain = HYDROLOGY
h3_resolution = 8

[SOURCE]
provider = GEE_SCRIPT
datasets = ESA_WorldCover_v200, Sentinel2_SR, USGS_SRTM_30m, CHIRPS

[PHYSICS]
index = AFRI_COMPOSITE
threshold = 0.40
high_risk_area_km2 = 893

[RENDER]
primitive = REGION
palette = AMBER_CRIMSON`,
  },
  chakra: {
    label: 'CHAKRA · ZK Swarm',
    badge: '~80% fewer tokens vs JSON',
    src: `[SECURITY_VAULT_STATE]
entity_alias = [ENT_0419]
pii_exposed_to_llm = false

[PREDICTION_MATRIX]
model = CatBoost_v10_DualMode
oof_auroc = 0.9982
oof_auprc = 0.9481
efficiency_fp = 2

[SHAP_ATTENTION_WEIGHTS]
top_driver = F3811_TOT_TXNAMT_L7D
secondary = F3805_TOT_TXNAMT_L14D

[REGULATORY_APPROVAL]
status = ESCALATE_SAR`,
  },
  omnisim: {
    label: 'OmniSim · Physics',
    badge: 'SI unit parser · LBM/Euler/PINN',
    src: `[simulation]
title = Starship_Hypersonic_Reentry
solver = RUSANOV_COMPRESSIBLE_EULER

[domain]
length_x = 4m
length_y = 2m
duration = 20s

[flow]
mach_number = 15.0
stagnation_temp = 4991K
ambient_pressure = 120Pa`,
  },
} as const;

type DomainKey = keyof typeof LIPI_SAMPLES;

function parseLipi(raw: string) {
  const ast: Record<string, Record<string, string>> = {};
  let section = 'ROOT';
  for (const line of raw.split('\n')) {
    const t = line.trim();
    if (!t || t.startsWith('#')) continue;
    const sec = t.match(/^\[([A-Za-z0-9_]+)\]$/);
    if (sec) {
      section = sec[1];
      ast[section] = ast[section] || {};
      continue;
    }
    const eq = t.indexOf('=');
    if (eq > 0) {
      const k = t.slice(0, eq).trim();
      const v = t.slice(eq + 1).trim();
      ast[section] = ast[section] || {};
      ast[section][k] = v;
    }
  }
  return ast;
}

export const LipiDslLab: React.FC = () => {
  const [domain, setDomain] = useState<DomainKey>('dhara');
  const [source, setSource] = useState<string>(LIPI_SAMPLES.dhara.src);
  const ast = useMemo(() => parseLipi(source), [source]);

  return (
    <div className="rounded-2xl border border-white/12 bg-[#0E1117] p-5 md:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#D8A85C]">
            Live Lab 03 · Invented Language Compiler (Sanskrit lipi = “script”)
          </div>
          <h3 className="mt-1 text-xl font-bold text-[#F4F1EA]">
            .lipi DSL (LiPi-DSL) — Edit Live &amp; Inspect Parsed AST
          </h3>
          <p className="mt-1 text-xs text-[#9AA0AD]">
            One clean INI-style grammar shared across Dhara, CHAKRA, and OmniSim. Edit below to watch the live AST update.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(LIPI_SAMPLES) as DomainKey[]).map((k) => (
            <button
              key={k}
              onClick={() => {
                setDomain(k);
                setSource(LIPI_SAMPLES[k].src);
              }}
              className={`rounded-lg border px-2.5 py-1.5 font-mono-tech text-[10px] uppercase tracking-wider transition ${
                domain === k
                  ? 'border-[#D8A85C] bg-[#D8A85C]/15 text-[#D8A85C]'
                  : 'border-white/12 text-[#9AA0AD] hover:text-white'
              }`}
            >
              {LIPI_SAMPLES[k].label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div>
          <div className="mb-1.5 flex items-center justify-between font-mono-tech text-[10px] text-[#9AA0AD]">
            <span className="flex items-center gap-1.5"><Code2 className="h-3.5 w-3.5 text-[#D8A85C]" /> INPUT.LIPI</span>
            <span className="text-[#4DD4E8]">{LIPI_SAMPLES[domain].badge}</span>
          </div>
          <textarea
            value={source}
            onChange={(e) => setSource(e.target.value)}
            rows={14}
            spellCheck={false}
            className="w-full rounded-xl border border-white/12 bg-[#090C12] p-3.5 font-mono-tech text-[12px] leading-relaxed text-[#DCE2EE] outline-none focus:border-[#D8A85C]"
          />
        </div>
        <div>
          <div className="mb-1.5 font-mono-tech text-[10px] text-[#9AA0AD]">
            PARSED AST ({Object.keys(ast).length} SECTIONS)
          </div>
          <pre className="h-[292px] overflow-auto rounded-xl border border-[#4DD4E8]/25 bg-[#090C12] p-3.5 font-mono-tech text-[11px] leading-relaxed text-[#9CE7F2]">
            {JSON.stringify(ast, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
};
