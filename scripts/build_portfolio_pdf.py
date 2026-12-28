#!/usr/bin/env python3
"""
Pratyaksh Raj — Maker Portfolio 2026 PDF Dossier Builder
18 A4-Landscape editorial monograph spreads (297 x 210 mm), alternating Obsidian Atelier
dark plates and Warm Archival Paper (#F4F1EA) technical sheets.
Rendered via headless Google Chrome --print-to-pdf for razor-sharp typography & vector SVGs.
Outputs:
  - public/media/Pratyaksh_Raj_Maker_Portfolio.pdf
  - docs/Pratyaksh_Raj_Maker_Portfolio.pdf
"""
import os
import shutil
import subprocess
from pathlib import Path

ROOT = Path("/Users/pi3.142/.gemini/antigravity/scratch/pratyaksh-maker-portfolio")
ASSETS = ROOT / "public" / "assets"
OUT_HTML = ROOT / "scripts" / "portfolio_dossier.html"
OUT_PDF = ROOT / "public" / "media" / "Pratyaksh_Raj_Maker_Portfolio.pdf"
DOCS_PDF = ROOT / "docs" / "Pratyaksh_Raj_Maker_Portfolio.pdf"
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"


def img_uri(filename: str) -> str:
    p = ASSETS / filename
    assert p.exists(), f"Missing asset: {p}"
    return p.as_uri()


def build_html() -> str:
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>Pratyaksh Raj — Maker Portfolio 2026</title>
<style>
  @page {{
    size: 297mm 210mm;
    margin: 0;
  }}
  * {{
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }}
  body {{
    font-family: "Avenir Next", "Helvetica Neue", Helvetica, Arial, sans-serif;
    background: #07080B;
    color: #F4F1EA;
  }}
  .mono {{
    font-family: "SF Mono", "Menlo", monospace;
    letter-spacing: 0.02em;
  }}
  .serif {{
    font-family: "New York", "Georgia", serif;
    font-style: italic;
  }}
  .display {{
    font-family: "DIN Condensed", "Avenir Next Condensed", "Avenir Next", sans-serif;
    font-weight: 700;
    letter-spacing: 0.02em;
    line-height: 0.92;
  }}
  .page {{
    width: 297mm;
    height: 210mm;
    position: relative;
    overflow: hidden;
    page-break-after: always;
    break-after: page;
    padding: 13mm 15mm 12mm;
    display: flex;
    flex-direction: column;
  }}
  .page:last-child {{
    page-break-after: auto;
    break-after: auto;
  }}
  .dark {{
    background: #07080B;
    color: #F4F1EA;
    background-image:
      linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px);
    background-size: 16mm 16mm;
  }}
  .light {{
    background: #F4F1EA;
    color: #111318;
    background-image:
      linear-gradient(rgba(17,19,24,0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(17,19,24,0.03) 1px, transparent 1px);
    background-size: 16mm 16mm;
  }}
  .topbar {{
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 3.5mm;
    margin-bottom: 5mm;
    border-bottom: 0.35mm solid rgba(255,255,255,0.14);
    font-size: 7.2pt;
    text-transform: uppercase;
    letter-spacing: 0.14em;
  }}
  .light .topbar {{
    border-bottom-color: rgba(17,19,24,0.18);
  }}
  .topbar .left {{
    display: flex;
    gap: 5mm;
    align-items: center;
  }}
  .accent {{ color: #D8A85C; }}
  .light .accent {{ color: #9C6F23; }}
  .cyan {{ color: #4DD4E8; }}
  .light .cyan {{ color: #0B7A8C; }}
  .green {{ color: #38C985; }}
  .light .green {{ color: #16794C; }}
  .muted {{ color: #9AA0AD; }}
  .light .muted {{ color: #525866; }}

  .badge {{
    display: inline-block;
    padding: 1.1mm 2.8mm;
    border-radius: 1.2mm;
    font-family: "SF Mono", "Menlo", monospace;
    font-size: 6.4pt;
    letter-spacing: 0.08em;
    font-weight: 600;
    border: 0.35mm solid currentColor;
  }}
  .badge-green {{ color: #38C985; background: rgba(56,201,133,0.08); }}
  .light .badge-green {{ color: #136B42; background: rgba(19,107,66,0.07); }}
  .badge-brass {{ color: #D8A85C; background: rgba(216,168,92,0.09); }}
  .light .badge-brass {{ color: #8A5E14; background: rgba(138,94,20,0.07); }}
  .badge-cyan {{ color: #4DD4E8; background: rgba(77,212,232,0.08); }}
  .light .badge-cyan {{ color: #0B6A7A; background: rgba(11,106,122,0.07); }}
  .badge-muted {{ color: #9AA0AD; background: rgba(154,160,173,0.08); }}
  .light .badge-muted {{ color: #4B5260; background: rgba(75,82,96,0.08); }}

  .footer {{
    margin-top: auto;
    padding-top: 2.5mm;
    border-top: 0.25mm solid rgba(255,255,255,0.1);
    display: flex;
    justify-content: space-between;
    font-size: 6.5pt;
    letter-spacing: 0.08em;
    color: #848A96;
  }}
  .light .footer {{
    border-top-color: rgba(17,19,24,0.15);
    color: #5C6370;
  }}

  .grid-2 {{ display: grid; grid-template-columns: 1fr 1fr; gap: 6mm; }}
  .grid-3 {{ display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 5mm; }}
  .grid-4 {{ display: grid; grid-template-columns: repeat(4, 1fr); gap: 4mm; }}
  .grid-60-40 {{ display: grid; grid-template-columns: 1.45fr 1fr; gap: 6mm; }}
  .grid-40-60 {{ display: grid; grid-template-columns: 1fr 1.45fr; gap: 6mm; }}

  .card {{
    background: rgba(255,255,255,0.035);
    border: 0.3mm solid rgba(255,255,255,0.11);
    border-radius: 2mm;
    padding: 4mm;
  }}
  .light .card {{
    background: rgba(255,255,255,0.72);
    border: 0.3mm solid rgba(17,19,24,0.14);
  }}
  .frame {{
    border-radius: 2mm;
    overflow: hidden;
    border: 0.3mm solid rgba(255,255,255,0.14);
    background: #0D1016;
  }}
  .light .frame {{
    border-color: rgba(17,19,24,0.16);
    background: #FFFFFF;
  }}
  .frame img {{
    width: 100%;
    height: 100%;
    display: block;
    object-fit: cover;
  }}
  .frame-contain {{
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 2mm;
    background: #FFFFFF;
  }}
  .frame-contain img {{
    object-fit: contain;
  }}
  .frame-contain-dark {{
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 2mm;
    background: #0D111A;
  }}
  .frame-contain-dark img {{ object-fit: contain; }}

  h1 {{ font-size: 32pt; line-height: 0.98; font-weight: 700; letter-spacing: -0.02em; }}
  h2 {{ font-size: 21pt; line-height: 1.08; font-weight: 700; letter-spacing: -0.015em; margin-bottom: 2.5mm; }}
  h3 {{ font-size: 10pt; font-weight: 700; letter-spacing: 0.01em; margin-bottom: 1.5mm; }}
  p {{ font-size: 8.6pt; line-height: 1.48; }}
  .lead {{ font-size: 10.2pt; line-height: 1.48; }}
  .caption {{ font-size: 6.7pt; color: #9AA0AD; margin-top: 1.6mm; line-height: 1.35; font-family: "SF Mono","Menlo",monospace; }}
  .light .caption {{ color: #545B68; }}

  .kpi-row {{ display: grid; grid-template-columns: repeat(4, 1fr); gap: 3.5mm; margin: 3.5mm 0; }}
  .kpi {{
    border-left: 0.9mm solid #D8A85C;
    padding-left: 3mm;
  }}
  .light .kpi {{ border-left-color: #9C6F23; }}
  .kpi .v {{ font-family: "SF Mono","Menlo",monospace; font-size: 14.5pt; font-weight: 700; line-height: 1.1; }}
  .kpi .k {{ font-size: 6.3pt; text-transform: uppercase; letter-spacing: 0.09em; color: #9AA0AD; margin-top: 0.8mm; }}
  .light .kpi .k {{ color: #525866; }}

  pre.code {{
    background: #0B0E14;
    color: #DCE2EE;
    border: 0.3mm solid rgba(216,168,92,0.35);
    border-radius: 1.8mm;
    padding: 3.4mm 4mm;
    font-family: "SF Mono","Menlo",monospace;
    font-size: 6.9pt;
    line-height: 1.48;
    white-space: pre-wrap;
    overflow: hidden;
  }}
  table {{
    width: 100%;
    border-collapse: collapse;
    font-size: 7.4pt;
  }}
  th {{
    text-align: left;
    font-family: "SF Mono","Menlo",monospace;
    font-size: 6.2pt;
    text-transform: uppercase;
    letter-spacing: 0.09em;
    padding: 2mm 2.2mm;
    border-bottom: 0.4mm solid rgba(255,255,255,0.22);
    color: #D8A85C;
  }}
  .light th {{
    border-bottom-color: rgba(17,19,24,0.28);
    color: #8A5E14;
  }}
  td {{
    padding: 1.75mm 2.2mm;
    border-bottom: 0.2mm solid rgba(255,255,255,0.08);
    vertical-align: top;
    line-height: 1.35;
  }}
  .light td {{ border-bottom-color: rgba(17,19,24,0.1); }}
  .note {{
    margin-top: 2.5mm;
    padding: 2.4mm 3.2mm;
    border-left: 0.8mm solid #4DD4E8;
    background: rgba(77,212,232,0.06);
    font-size: 7.1pt;
    line-height: 1.4;
  }}
  .light .note {{
    border-left-color: #0B7A8C;
    background: rgba(11,122,140,0.06);
  }}
</style>
</head>
<body>

<!-- PAGE 1: COVER -->
<section class="page dark" style="padding:0;">
  <img src="{img_uri('pradyut_hero.jpg')}" style="position:absolute; right:0; top:0; width:64%; height:100%; object-fit:cover; opacity:0.62;" />
  <div style="position:absolute; inset:0; background:linear-gradient(90deg, #07080B 34%, rgba(7,8,11,0.88) 52%, rgba(7,8,11,0.18) 100%);"></div>
  <div style="position:relative; z-index:2; height:100%; padding:16mm 18mm; display:flex; flex-direction:column; justify-content:space-between;">
    <div style="display:flex; justify-content:space-between; align-items:center; font-size:7.5pt; letter-spacing:0.18em;" class="mono">
      <span class="accent">ENGINEERING MONOGRAPH  //  2026 EDITION</span>
      <span style="color:#E6E2DA;">PRATYAKSH3142</span>
    </div>
    <div style="max-width:148mm;">
      <div style="width:24mm; height:0.9mm; background:#D8A85C; margin-bottom:7mm;"></div>
      <div class="mono accent" style="font-size:8pt; letter-spacing:0.2em; margin-bottom:4mm;">SELECTED WORKS  ·  2025 – 2026</div>
      <div class="display" style="font-size:78pt; color:#F4F1EA;">PRATYAKSH RAJ</div>
      <div class="serif accent" style="font-size:34pt; margin-top:2mm;">Maker Portfolio</div>
      <p style="margin-top:7mm; font-size:10.5pt; color:#CBD1DC; line-height:1.58; max-width:128mm;">
        A verified archive of first-principles numerical solvers, physical photonic hardware,
        synthesizable SystemVerilog silicon, an invented multi-domain DSL (<span class="mono accent">.lipi</span>),
        near-ultrasonic DSP modems, a custom Swift 6 / Metal 3 ray-traced driving engine, and code-generated cinema.
      </p>
      <div style="display:flex; flex-wrap:wrap; gap:2.2mm; margin-top:7mm;">
        <span class="badge badge-green">DOI: 10.5281/zenodo.23012055</span>
        <span class="badge badge-brass">9,771,632 / 9,771,632 OPTICAL BITS</span>
        <span class="badge badge-cyan">121/121 RTL PASS</span>
        <span class="badge badge-muted">24+ BUILDS</span>
      </div>
    </div>
    <div style="display:flex; justify-content:space-between; align-items:end; font-size:7pt; color:#9AA0AD;" class="mono">
      <span>github.com/Pratyaksh3142/Projects-Pratyaksh-</span>
      <span>HONEST STATUS LABELS: HW VERIFIED · RTL VERIFIED · FORMALLY PROVEN · SIMULATED · ROADMAP</span>
    </div>
  </div>
</section>

<!-- PAGE 2: INDEX & MAKER MANIFESTO -->
<section class="page light">
  <div class="topbar">
    <div class="left"><span class="accent mono">00</span><strong>Index &amp; Maker Manifesto</strong></div>
    <span class="badge badge-brass">COMPLETE AUDIT · 139 CONVERSATIONS</span>
  </div>
  <div class="grid-40-60" style="flex:1; align-items:stretch;">
    <div style="display:flex; flex-direction:column; justify-content:space-between;">
      <div>
        <h2>Build from first principles.<br/><span class="serif accent">Verify with real physics.</span></h2>
        <p style="margin-top:3.5mm; font-size:9.1pt; line-height:1.58;">
          Every artifact in this portfolio began with an uncompromising question: <em>why accept a black box when the equation,
          transducer, shader, compiler, or gate array can be built and measured directly?</em> When an HC-SR04 rangefinder locked
          out ultrasonic modulation, I rebuilt the physical layer in Web Audio Goertzel DSP. When classical RK4 blew up on stiff
          dynamics, I derived a curvature-damped explicit family, verified it in Lean 4.34.1, and linked it straight into my own
          Swift 6 / Metal 3 driving engine.
        </p>
        <div class="kpi-row" style="grid-template-columns:1fr 1fr; margin-top:6mm;">
          <div class="kpi"><div class="v">24+</div><div class="k">Audited Builds Across 6 Pillars</div></div>
          <div class="kpi"><div class="v">139</div><div class="k">Local Engineering Conversations</div></div>
          <div class="kpi"><div class="v">44 STL / 38 SVG</div><div class="k">PRADYUT Manufacturing Files</div></div>
          <div class="kpi"><div class="v">11 MP4</div><div class="k">Remotion Studio Rendered Films</div></div>
        </div>
      </div>
      <div class="card">
        <h3>Evidence &amp; Honesty Convention</h3>
        <p style="font-size:7.6pt; color:#3D4350;">
          Every claim in this dossier is pulled verbatim from local source code, logs, benchmarks, and SHA-256 checks.
          Simulated demos, conceptual floorplans, failed high-speed sweeps, upstream forks, and pending roadmaps are labeled explicitly.
        </p>
        <div style="display:flex; flex-wrap:wrap; gap:1.8mm; margin-top:2.5mm;">
          <span class="badge badge-green">HW VERIFIED</span>
          <span class="badge badge-cyan">RTL VERIFIED</span>
          <span class="badge badge-green">FORMALLY PROVEN</span>
          <span class="badge badge-brass">LIVE ENGINE</span>
          <span class="badge badge-muted">SIMULATED / ROADMAP</span>
        </div>
      </div>
    </div>
    <div class="card" style="padding:5mm;">
      <div class="mono accent" style="font-size:7pt; letter-spacing:0.16em; margin-bottom:3mm;">CONTENTS</div>
      <table>
        <thead><tr><th style="width:12mm;">Pages</th><th style="width:46mm;">Chapter</th><th>Flagship Builds &amp; Key Evidence</th></tr></thead>
        <tbody>
          <tr><td class="mono">03–04</td><td><strong>The Pratyaksh Framework</strong></td><td>C++20 ODE solver, Lean 4.34.1 proofs, DOI 10.5281/zenodo.23012055, 131.5× 3D PDE</td></tr>
          <tr><td class="mono">05</td><td><strong>Project Buddha &amp; Wave-State</strong></td><td>137 Lie algebras, BdG Pairformer, 5 arenas, No-Three-in-a-Line, Rocket Nozzle CAD</td></tr>
          <tr><td class="mono">06–07</td><td><strong>PRADYUT 3×3 Photonic Chip</strong></td><td>V3 Cycles CAD, bare-metal ATmega328P, <strong>4K UHD Blue Marble 0-error optical link</strong></td></tr>
          <tr><td class="mono">08</td><td><strong>PRADYUT-SoC Silicon ASIC</strong></td><td>12 SystemVerilog modules, 121/121 RTL PASS, Yosys 0.72 cells, live Verilator 3D game</td></tr>
          <tr><td class="mono">09–10</td><td><strong>Dhara &amp; .lipi DSL</strong></td><td>Invented <em>LiPi-DSL</em> across Dhara, CHAKRA &amp; OmniSim · 482 commits, 260 plugins</td></tr>
          <tr><td class="mono">11</td><td><strong>Dhun &amp; Sensing Lab</strong></td><td>Dual-Tone 16-MFSK modem (4/4 PASS), AtmosDuo, Predictive ANC, 8 sensor apps, AstroStation</td></tr>
          <tr><td class="mono">12–13</td><td><strong>ApexHorizon Engine</strong></td><td>Custom Swift 6 + Metal 3 ray-traced driving engine linked to Pratyaksh C++20 ODEs</td></tr>
          <tr><td class="mono">14</td><td><strong>OmniSim &amp; 3D Worlds</strong></td><td>D2Q9/D3Q19 LBM, Mach 15 bow shock, PINN, Fjord, Wild Horizon, MAAYAA, Rockets, Origami</td></tr>
          <tr><td class="mono">15–16</td><td><strong>Code-Generated Cinema</strong></td><td><em>LET THERE</em> (WebGPU), <em>Bihar Chronicles</em> (Cycles), <em>Nature Explorer</em>, <em>Samurai Sumi-e</em></td></tr>
          <tr><td class="mono">17</td><td><strong>Applied AI &amp; Hackathons</strong></td><td>PAARTH Awakens (Rust), CHAKRA (0.9985 AUROC), MayDay, Abhigyan, AI Browser, Passport</td></tr>
          <tr><td class="mono">18</td><td><strong>Timeline &amp; Audit Ledger</strong></td><td>Sep 2025 → Dec 2026 engineering chronology, honest caveats, repo links</td></tr>
        </tbody>
      </table>
    </div>
  </div>
  <div class="footer"><span>PRATYAKSH RAJ — MAKER PORTFOLIO 2026</span><span>PAGE 02 / 18</span></div>
</section>

<!-- PAGE 3: THE PRATYAKSH FRAMEWORK (I) -->
<section class="page dark">
  <div class="topbar">
    <div class="left"><span class="accent mono">01</span><strong>The Pratyaksh Framework — Theory &amp; Formal Verification</strong></div>
    <span class="badge badge-green">PUBLISHED DOI · LEAN 4.34.1 VERIFIED</span>
  </div>
  <div class="grid-40-60" style="flex:1;">
    <div style="display:flex; flex-direction:column; gap:3.5mm;">
      <h2>Autonomous Curvature-Damped Explicit RK4</h2>
      <p class="muted">
        Matrix-free <span class="mono">O(N)</span> single-header C++20 solver (<span class="mono">pratyaksh.hpp</span>, 221 lines) eliminating dense Newton Jacobians and explicit stiffness blowups on PDEs, Neural ODEs, battery thermal runaway, and game physics.
      </p>
      <div class="card">
        <div class="mono accent" style="font-size:6.5pt; margin-bottom:1.5mm;">V1 PUBLISHED — DOI: 10.5281/zenodo.23012055</div>
        <div class="mono" style="font-size:7.6pt; line-height:1.55;">
          D(C, K₁) = ‖C‖² / (‖K₁‖² + 10⁻¹⁴)<br/>
          yₙ₊₁ = yₙ + [(K₁+2K₂+2K₃+K₄)/6] / (1 + 0.5·D)<br/>
          <span class="muted">Formula A (O(h²) TVD):</span> Cₐ = K₄ − 2K₃ + K₂<br/>
          <span class="muted">Formula B (O(h⁴)):</span> Cᵦ = K₄ − K₃ − K₂ + K₁
        </div>
      </div>
      <div class="card">
        <div class="mono cyan" style="font-size:6.5pt; margin-bottom:1.5mm;">V2 / PRATYAKSH-II — DYNAMIC MIXED SCALE (α=0.1, β=2.0)</div>
        <pre class="code" style="border:none; padding:1.5mm 0 0; background:transparent; font-size:6.8pt;">C     = k4 - k3 - k2 + k1
scale = ||y|| + ||k1|| + 1e-12
C_hat = ||C|| / scale
D     = (0.1 * C_hat) ** 2.0
y_new = y + (k1 + 2*k2 + 2*k3 + k4) / (6.0 + D)</pre>
        <p style="font-size:6.8pt; margin-top:1.5mm;" class="muted">Perturbation <span class="mono">O(h⁶) → O(h⁷)</span> update error, decoupled from RK4's <span class="mono">O(h⁵)</span> LTE. On stiff real axis: <span class="mono">lim |R(z)| = 1.0000</span> (bounded, not L-stable decay).</p>
      </div>
      <div class="card">
        <h3 class="green">5 Lean 4.34.1 Machine-Checked Theorems</h3>
        <p style="font-size:7.1pt;" class="mono">
          1. curvature_equivariance (orthogonal Q)<br/>
          2. curvature_norm_invariance (O(3)/SO(3))<br/>
          3. denominator_strictly_positive (den ≥ 6)<br/>
          4. scale_invariance (||Qy||+||Qk₁||+ε)<br/>
          5. contractive_never_symplectic (det &lt; 1)
        </p>
      </div>
    </div>
    <div style="display:flex; flex-direction:column; gap:3.5mm;">
      <div class="frame frame-contain" style="height:103mm;"><img src="{img_uri('pratyaksh_dahlquist.png')}" /></div>
      <div class="caption">Dahlquist stiff axis Re(z) ∈ [−100, 0]. At Re(z) = −1000: Forward Euler = 999.00, RK4 = 4.15×10¹⁰, DOPRI5 = 8.29×10¹², Radau IIA = 0.0029, Pratyaksh-II = 1.0000 (zero Jacobian).</div>
      <div class="kpi-row" style="margin-top:auto;">
        <div class="kpi"><div class="v">3.9934</div><div class="k">Empirical Order</div></div>
        <div class="kpi"><div class="v">9.99e-16</div><div class="k">tanh(20t) Error</div></div>
        <div class="kpi"><div class="v">0 TV</div><div class="k">Burgers Violations</div></div>
        <div class="kpi"><div class="v">2,000</div><div class="k">VdP μ=500 Steps</div></div>
      </div>
      <div class="note">
        <strong>Audit Caveat (from local full_audit_report.md):</strong> During v1 drafting, Hairer 1979 RAT and Peirce &amp; Prevost 1986 full PDFs were not read directly; cited honestly. Companion solvers: <strong>AERI-2 v10</strong> (Padé [1,1], 2,000-ODE Brusselator in 10.33 ms) &amp; <strong>Pratyaksh-LMM</strong> (symbolic Noether-invariant curvature search).
      </div>
    </div>
  </div>
  <div class="footer"><span>THE PRATYAKSH FRAMEWORK · github.com/Pratyaksh3142/The-Pratyaksh-Framework</span><span>PAGE 03 / 18</span></div>
</section>

<!-- PAGE 4: THE PRATYAKSH FRAMEWORK (II) -->
<section class="page light">
  <div class="topbar">
    <div class="left"><span class="accent mono">01</span><strong>The Pratyaksh Framework — Scaling &amp; Real-World Crucibles</strong></div>
    <span class="badge badge-brass">C++20 · WEBGL2 · SYMPY CAS</span>
  </div>
  <div class="grid-60-40" style="flex:1;">
    <div style="display:flex; flex-direction:column; gap:3.5mm;">
      <div class="frame frame-contain" style="height:82mm;"><img src="{img_uri('pratyaksh_scaling.png')}" /></div>
      <div class="caption">Per-step latency &amp; RAM vs sparse implicit (IDAKLU-style): 1D N=1,000 (5.5× / 6.3× RAM), 2D N=2,500 (4.2× / 13.4× RAM), 3D N=15,625 (131.5× faster / 9.1× less RAM).</div>
      <table>
        <thead><tr><th>Benchmark / System</th><th>Baseline</th><th>Pratyaksh</th><th>Outcome</th></tr></thead>
        <tbody>
          <tr><td>3D Reaction-Diffusion (N=15,625)</td><td>280.421 ms</td><td><strong>2.132 ms</strong></td><td>131.5× faster · 9.1× less RAM</td></tr>
          <tr><td>Solid-State Battery Dendrites (49,152 ODEs)</td><td>RK4 NaN @ 41 · BDF 410.8 ms</td><td><strong>8.57 ms</strong></td><td>48× faster (25× explicit CFL)</td></tr>
          <tr><td>CFD Burgers Shock (N=200, ν=1e-4)</td><td>RK4 NaN · Newton 527.83 ms</td><td><strong>0.05 ms</strong></td><td>10,265.6× faster · strict TVD</td></tr>
          <tr><td>2,000-D Brusselator (2.88× CFL)</td><td>RK4 NaN @ Step 9</td><td><strong>0.44% err</strong></td><td>Formula A survived stably</td></tr>
          <tr><td>Neural ODE (dt=0.02)</td><td>RK4 NaN · BDF 6.4 ms</td><td><strong>2.7 ms</strong></td><td>2.3× faster</td></tr>
          <tr><td>Multi-scale y'=−5y (15 orders of mag.)</td><td>RK4 1.3516e-6</td><td><strong>1.3520e-6</strong></td><td>Scale invariant [10⁻⁶, 10⁹]</td></tr>
        </tbody>
      </table>
    </div>
    <div style="display:flex; flex-direction:column; gap:3.5mm;">
      <div class="frame frame-contain" style="height:82mm;"><img src="{img_uri('pratyaksh_3d_state.png')}" /></div>
      <div class="caption">3D stiff reaction-diffusion field state integrated at 2.1 ms/step with zero matrix fill-in.</div>
      <div class="frame frame-contain" style="height:62mm;"><img src="{img_uri('pratyaksh_dendrite.png')}" /></div>
      <div class="caption">Solid-state battery lithium dendrite morphology (49,152 coupled ODEs). Companion interactive WebGL2 lab models up to 1,048,576 state vars; also feeds directly into ApexHorizon's C++ vehicle physics.</div>
    </div>
  </div>
  <div class="footer"><span>VERIFIED BENCHMARK DATA · LOCAL REPO BENCHMARKS/</span><span>PAGE 04 / 18</span></div>
</section>

<!-- PAGE 5: PROJECT BUDDHA & WAVE-STATE AI -->
<section class="page dark">
  <div class="topbar">
    <div class="left"><span class="accent mono">02</span><strong>Project Buddha &amp; Wave-State AI — Autonomous Discovery</strong></div>
    <span class="badge badge-cyan">RUST · PYTORCH METAL · LEAN 4.35</span>
  </div>
  <div style="display:flex; justify-content:space-between; align-items:end; margin-bottom:3.5mm;">
    <div>
      <h2>Non-Autoregressive Scientific Discovery Engine</h2>
      <p class="serif accent" style="font-size:10.5pt;">“BUDDHA doesn't suppose. It searches, proves, and discovers.”</p>
    </div>
    <div class="mono muted" style="font-size:6.8pt; text-align:right;">github.com/Pratyaksh3142/The-Project-Buddha<br/>Lineage: Omni-Compiler → Phase 0 → v2.0 → v19.5 (1.205B params)</div>
  </div>
  <div class="grid-3" style="margin-bottom:3.5mm;">
    <div class="card">
      <div class="mono accent" style="font-size:6.4pt;">PHASE 1 · 5.0 HR APPLE M2</div>
      <div class="mono" style="font-size:16pt; font-weight:700; margin:1mm 0;">137</div>
      <p style="font-size:7.2pt;" class="muted">Unique non-isomorphic Lie algebras discovered from 453,008 episodes with <span class="mono">‖J‖₁ = 0.0000000000</span> (incl. so(3), su(2), Heisenberg).</p>
    </div>
    <div class="card">
      <div class="mono cyan" style="font-size:6.4pt;">V2.0 BILEVEL ENGINE</div>
      <div class="mono" style="font-size:16pt; font-weight:700; margin:1mm 0;">6 / 6 PASS</div>
      <p style="font-size:7.2pt;" class="muted">MCTS + Pairformer + PyTorch BdG autograd inner solver + SymPy/PSLQ distiller. Zero-shot <span class="mono">dim(so(10))=45</span>, <span class="mono">dim(su(10))=99</span>, Chern C=1.</p>
    </div>
    <div class="card">
      <div class="mono green" style="font-size:6.4pt;">OMNI-COMPILER · RUST→C++17</div>
      <div class="mono" style="font-size:16pt; font-weight:700; margin:1mm 0;">93–240 µs</div>
      <p style="font-size:7.2pt;" class="muted">AST transpiler injecting Pratyaksh-II into native C++17: Harmonic 118µs, VdP μ=100 210µs, Robertson 10⁷ stiffness 240µs.</p>
    </div>
  </div>
  <div class="grid-3" style="flex:1;">
    <div>
      <div class="frame frame-contain" style="height:74mm;"><img src="{img_uri('buddha_arenas.png')}" /></div>
      <div class="caption">5 Real-World Arenas (Ep 5.76M): Lossless compression 32,768→<strong>3,828 B (8.56×)</strong>, Rubik's Cube <strong>3.52× fewer nodes</strong> (5,695 vs 20,018), Pratyaksh-II ODE RMSE 0.01965 (5.1× vs v1).</div>
    </div>
    <div>
      <div class="frame frame-contain" style="height:74mm;"><img src="{img_uri('buddha_no3_plot.png')}" /></div>
      <div class="caption">No-Three-in-a-Line verified 0-collinear witnesses (Ep 6.3M): n=30→52 (1.73n), n=60→101, n=120→199, n=240→381, <strong>n=480→729 (1.5188n)</strong>, beating Hall 1.5n.</div>
    </div>
    <div>
      <div class="frame frame-contain" style="height:74mm;"><img src="{img_uri('buddha_rocket_profile.png')}" /></div>
      <div class="caption">Apple M2 Metal zero-bias rocket nozzle: defect 4.056→0.103 (−97.5%, 39.17s). Exported <strong>rocket_nozzle_buddha_cad.obj</strong> (2,880 verts, interactive on website).</div>
    </div>
  </div>
  <div class="note" style="margin-top:3mm;">
    <strong>Rigorous Self-Audit:</strong> Grid witnesses up to n=480 are empirical verified sets, not an analytic infinite-family proof (2n for n≤66 is known). v15.1 X-ray diagnostic caught 3 inference-layer bugs (flow step overshoot, RAG head cosine collapse 0.996, HoloRMS saturation). Companion build: <strong>Wave-State AI</strong> — 5-node Kuramoto Oscillatory Neural Network Ising solver.
  </div>
  <div class="footer"><span>PROJECT BUDDHA · v6–v19.5 · ERDŐS #36 (0.40415 JSON / v14.2 0.381482)</span><span>PAGE 05 / 18</span></div>
</section>

<!-- PAGE 6: PRADYUT 3x3 PHOTONIC MATRIX PROCESSOR -->
<section class="page light">
  <div class="topbar">
    <div class="left"><span class="accent mono">03</span><strong>PRADYUT 3×3 — Physical Photonic Matrix Processor</strong></div>
    <span class="badge badge-brass">44 STLs · 38 SVGs · 13h 56m FDM</span>
  </div>
  <div class="grid-60-40" style="flex:1;">
    <div style="display:flex; flex-direction:column; gap:3.5mm;">
      <div class="frame" style="height:105mm;"><img src="{img_uri('pradyut_hero.jpg')}" /></div>
      <div class="grid-2" style="gap:3.5mm;">
        <div class="frame" style="height:44mm;"><img src="{img_uri('pradyut_topdown.jpg')}" /></div>
        <div class="frame" style="height:44mm;"><img src="{img_uri('pradyut_glow.jpg')}" /></div>
      </div>
    </div>
    <div style="display:flex; flex-direction:column; gap:3.5mm;">
      <h2>Computing with Light in a 180 mm Monolith</h2>
      <p>
        A physical 3×3 binary optical matrix-vector multiplier combining custom industrial CAD (V3 superellipse, n=8.5, matte-black PLA, brass seam ring, 2 mm acrylic lid), swappable 75×25×1.2 mm microscope-slide weight masks, 9× PMMA fiber cores, and bare-metal ATmega328P firmware.
      </p>
      <div class="kpi-row" style="grid-template-columns:1fr 1fr; margin:1.5mm 0;">
        <div class="kpi"><div class="v">1 Mbps</div><div class="k">Bare-Metal UART (0.0% Err)</div></div>
        <div class="kpi"><div class="v">62.5 ns</div><div class="k">Single-Cycle PORTD Flip</div></div>
        <div class="kpi"><div class="v">4,402 B</div><div class="k">Flash (int main() · No SDK)</div></div>
        <div class="kpi"><div class="v">435.6 g</div><div class="k">4 CuraEngine PLA Plates</div></div>
      </div>
      <div class="frame frame-contain" style="height:56mm;"><img src="{img_uri('pradyut_blueprint.png')}" /></div>
      <div class="caption">V3 mechanical blueprint (180×180×54 mm), Ø4.4 mm apertures, 12 mm Y / 6.6 mm Z pitch. Interactive assembled/exploded GLB loaded live in the 3D website hero.</div>
      <div class="card">
        <div class="mono accent" style="font-size:6.4pt;">MANUFACTURING STACK ON DISK</div>
        <p style="font-size:7.4pt; margin-top:1mm;">33 <span class="mono">.ino</span> firmware sketches (4,240 LOC) · 44 watertight STLs · 38 CNC/laser SVGs · 11 GLBs · 6 Blends · 10-page Master Dossier PDF · 45s Cycles launch film.</p>
      </div>
    </div>
  </div>
  <div class="footer"><span>PRADYUT 3×3 · MECHANICAL, OPTICAL &amp; EMBEDDED STACK</span><span>PAGE 06 / 18</span></div>
</section>

<!-- PAGE 7: PRADYUT 3x3 REAL HARDWARE BENCHMARK -->
<section class="page dark">
  <div class="topbar">
    <div class="left"><span class="accent mono">03</span><strong>PRADYUT 3×3 — Verified Hardware Optical Transfer</strong></div>
    <span class="badge badge-green">HW VERIFIED · SHA-256 MATCH</span>
  </div>
  <div class="grid-60-40" style="flex:1;">
    <div style="display:flex; flex-direction:column; gap:3.5mm;">
      <div class="frame frame-contain-dark" style="height:112mm;"><img src="{img_uri('pradyut_4k_optical.jpg')}" /></div>
      <div class="caption">REAL HARDWARE PROOF: Native 3840×2160 NASA Blue Marble JPEG (1,221,454 B) transmitted over bare clear Red LED + 100 kΩ + 1.1 V ACBG at <strong>393.20 kbps optical</strong> (24.851 s optical; 53.153 s wall incl. USB). Local SHA-256 re-verified identical: <span class="mono">ffb0c3d2...ed4ef</span>.</div>
      <table>
        <thead><tr><th>Hardware Experiment</th><th>Status</th><th>Measured Result</th></tr></thead>
        <tbody>
          <tr><td>4K UHD Optical Transfer (PAD=4)</td><td><span class="badge badge-green">PASS</span></td><td><strong>9,771,632 / 9,771,632 bits (0 err) · 393.20 kbps</strong></td></tr>
          <tr><td>48×48 Optical Image Burst</td><td><span class="badge badge-green">PASS</span></td><td>2,304 / 2,304 bits (100.0%) · 123.7 bps · HI≈66 / LO=0</td></tr>
          <tr><td>100 kΩ PRBS Sweep (~28.5 kbps)</td><td><span class="badge badge-green">PASS</span></td><td>~96% mean acc · 100% best burst (10 µs settle)</td></tr>
          <tr><td>4K Turbo CYC=4 (864.6 kbps)</td><td><span class="badge badge-muted">FAIL</span></td><td>49.63% OK · 4,921,906 errors (SHA mismatch)</td></tr>
        </tbody>
      </table>
    </div>
    <div style="display:flex; flex-direction:column; gap:3.5mm;">
      <div class="frame frame-contain" style="height:78mm;"><img src="{img_uri('pradyut_lm324n.png')}" /></div>
      <div class="caption">Active Column-0 analog front-end: LM324N ×15 amplifier seated on breadboard (retired noisy rev-bias float stage).</div>
      <div class="frame frame-contain" style="height:56mm;"><img src="{img_uri('pradyut_48x48.png')}" /></div>
      <div class="caption">Live 48×48 optical image transfer across 9× (16×16) tiles (100.0% recovery).</div>
      <div class="note">
        <strong>Current Bench State (Dec 28, 2026):</strong> Optical serial link is verified at 0 errors over 4K UHD. The analog matrix amp (LM324N ×15) is seated on breadboard awaiting Col 0 wiring; <strong>BPW34 photodiodes are roadmap (not yet owned).</strong>
      </div>
    </div>
  </div>
  <div class="footer"><span>REAL HARDWARE TELEMETRY · ZERO MOCKS · FAILED SWEEPS LOGGED HONESTLY</span><span>PAGE 07 / 18</span></div>
</section>

<!-- PAGE 8: PRADYUT-SoC SILICON ASIC -->
<section class="page light">
  <div class="topbar">
    <div class="left"><span class="accent mono">04</span><strong>PRADYUT-SoC — Optical Matrix Accelerator ASIC</strong></div>
    <span class="badge badge-cyan">RTL VERIFIED · YOSYS 0.72 · VERILATOR 5.054</span>
  </div>
  <div class="grid-2" style="flex:1;">
    <div style="display:flex; flex-direction:column; gap:3.5mm;">
      <div class="frame" style="height:74mm;"><img src="{img_uri('soc_die_hero.jpg')}" /></div>
      <div class="caption">Yosys-proportional 3D conceptual floorplan — Full (17,474 cells) vs Tiny (13,957 cells). <strong>Explicitly NOT signed-off GDSII</strong>; cloud SKY130 TinyTapeout CI workflow configured (gds.yaml, 25 MHz, 48% density).</div>
      <div class="frame" style="height:70mm;"><img src="{img_uri('soc_rtl_game.jpg')}" /></div>
      <div class="caption">PHOTON RUN: live 3D wireframe game executing SO(3) matrix rotation cycle-by-cycle on Verilator-compiled <span class="mono">pradyut_core.sv</span> (52,419 cyc = 1.05 ms @ 50 MHz, 49.6% ABFP pruned, max err vs FP64 = 0.0071).</div>
    </div>
    <div style="display:flex; flex-direction:column; gap:3.5mm;">
      <h2>12 Synthesizable SystemVerilog Modules</h2>
      <p>Zero latches, zero vendor primitives. Signed <span class="mono">int32</span> dual-rail bit-sliced 3×3 matrix-vector multiply, 40-bit shift-add accumulators, 12-state FSM, burst/per-slice Correlated Double Sampling, <strong>ABFP zero-bit-plane pruning</strong>, Wishbone B4 (RV32) &amp; AXI4-Lite (RV64) RISC-V wrapper + Linux UIO driver &amp; Device Tree.</p>
      <div class="frame frame-contain-dark" style="height:56mm;"><img src="{img_uri('soc_synth_abfp.png')}" /></div>
      <div class="caption">Yosys 0.72+post generic cells: Core 10,590 · MMIO 2,360 · UART proto 2,255 · Tiny drops UART bridge (−20.1%).</div>
      <table>
        <thead><tr><th>Verification Suite</th><th>Result</th><th>Highlight</th></tr></thead>
        <tbody>
          <tr><td>Verilator 5.054 <span class="mono">tb_pradyut_core</span></td><td><span class="badge badge-green">121/121</span></td><td>0.004 s · ABFP 70 vs 280 cyc (<strong>4.00×</strong>)</td></tr>
          <tr><td>Icarus Verilog <span class="mono">tb_pradyut_top</span></td><td><span class="badge badge-green">20/20</span></td><td>SPI Mode-0 + 1 Mbps UART v2.0 + ADC</td></tr>
          <tr><td>RTL vs <span class="mono">opu_host.py</span> bit-exact</td><td><span class="badge badge-green">12/12</span></td><td>14 / 16 / 29-bit exact match</td></tr>
          <tr><td>C Driver Mock-MMIO Q8 Cube</td><td><span class="badge badge-green">33/33</span></td><td><strong>87.5%</strong> slices pruned · max err 0.0041</td></tr>
        </tbody>
      </table>
      <div class="note"><strong>CI Status:</strong> Zero local <span class="mono">.gds</span> files. <span class="mono">info_tiny.yaml</span> cites 112,433 µm² pre-resizer SKY130 cell area (0.311 mm², 8×2 tiles) as CI-documented config comment.</div>
    </div>
  </div>
  <div class="footer"><span>PRADYUT-SoC · github.com/Pratyaksh3142/Pradyut · 2,862 RTL LOC</span><span>PAGE 08 / 18</span></div>
</section>

<!-- PAGE 9: DHARA / DHARAA & .LIPI DSL (I) -->
<section class="page dark">
  <div class="topbar">
    <div class="left"><span class="accent mono">05</span><strong>.lipi DSL — Invented Multi-Domain Integration Language</strong></div>
    <span class="badge badge-brass">INVENTED LANGUAGE · COPYRIGHT 2026</span>
  </div>
  <div class="grid-40-60" style="flex:1;">
    <div style="display:flex; flex-direction:column; gap:3.5mm;">
      <h2>One Minimal Grammar.<br/><span class="serif accent">Three Entire Engines.</span></h2>
      <p>
        Declared in Dhara's LICENSE as <em>“.lipi Data Integration Language (Domain Specific Language)”</em> (Sanskrit <em>lipi</em> = “script”; pronounced <strong>LiPi-DSL</strong>). Instead of bloated nested JSON, <span class="mono">.lipi</span> uses clean INI-style typed sections with preserved raw code blocks — cutting LLM token overhead by ~80% while remaining human-auditable.
      </p>
      <div class="card">
        <div class="mono accent" style="font-size:6.5pt;">1 · DHARA / DHARAA (GEOSPATIAL COMPILER)</div>
        <p style="font-size:7.3pt; margin-top:1mm;">1,168-line AST compiler (<span class="mono">parser.ts</span>, <span class="mono">fetcher.ts</span>, <span class="mono">resolver.ts</span>) dispatching GEE scripts, REST, GraphQL, Overpass &amp; telemetry into CesiumJS layers. <strong>260 plugins + 201 mission files</strong>.</p>
      </div>
      <div class="card">
        <div class="mono cyan" style="font-size:6.5pt;">2 · CHAKRA (ZERO-KNOWLEDGE SWARM PROTOCOL)</div>
        <p style="font-size:7.3pt; margin-top:1mm;">Shared multi-agent blackboard (<span class="mono">[SECURITY_VAULT_STATE]</span>, <span class="mono">[PREDICTION_MATRIX]</span>, <span class="mono">[SHAP_ATTENTION_WEIGHTS]</span>) aliasing PII as <span class="mono">[ENT_XXXX]</span> outside the LLM.</p>
      </div>
      <div class="card">
        <div class="mono green" style="font-size:6.5pt;">3 · OMNISIM (PHYSICS SIMULATION SPEC)</div>
        <p style="font-size:7.3pt; margin-top:1mm;">Parses SI units (<span class="mono">4m</span>, <span class="mono">20s</span>, <span class="mono">120Pa</span>) across <span class="mono">[simulation]</span>, <span class="mono">[domain]</span>, and <span class="mono">[flow]</span> blocks driving LBM, compressible Euler, and PINN solvers.</p>
      </div>
    </div>
    <div style="display:flex; flex-direction:column; gap:3.5mm;">
      <pre class="code" style="font-size:7.1pt; line-height:1.5; padding:4.5mm;"># ─── DHARA .lipi v2 — Planetary Fusion Plugin ────────────────
[META]
id      = "patna_agri_flood_risk"
domain  = HYDROLOGY | H3_RES = 8

[SOURCE]
provider = GEE_SCRIPT
layers   = ESA_WorldCover_v200, Sentinel2_SR, USGS_SRTM_30m,
           HydroSHEDS_15ACCUM, JRC_GSW_v1_4, OpenLandMap, CHIRPS

[PHYSICS]
index    = AFRI_COMPOSITE  # 10-layer weighted susceptibility
high     = AFRI >= 0.40    # → ~893 km² (45% of Patna cropland)

[RENDER]
primitive = REGION | shader = HOLO_SCANNER | palette = AMBER_RED

# ─── CHAKRA .lipi — Zero-Knowledge Multi-Agent Blackboard ────
[SECURITY_VAULT_STATE]
entity_alias = [ENT_0419]  # Raw PII isolated inside local vault
[PREDICTION_MATRIX]
catboost_v10_prob = 0.9814 | auroc = 0.9985 | auprc = 0.9588

# ─── OMNISIM .lipi — Continuum Physics Specification ─────────
[domain]    size_x = 4m | size_y = 2m | dt = 0.002s
[flow]      mach = 15.0 | solver = RUSANOV_EULER | temp_ref = 4991K</pre>
      <div class="frame" style="height:62mm;"><img src="{img_uri('dhara_hud.jpg')}" /></div>
      <div class="caption">Visual design exploration: holographic telemetry HUD concept render (labeled explicitly as Concept, alongside real CesiumJS app screenshots on page 10).</div>
    </div>
  </div>
  <div class="footer"><span>.lipi DSL (LiPi-DSL) · PROPRIETARY LANGUAGE SPEC</span><span>PAGE 09 / 18</span></div>
</section>

<!-- PAGE 10: DHARA / DHARAA INTELLIGENCE MISSIONS -->
<section class="page light">
  <div class="topbar">
    <div class="left"><span class="accent mono">05</span><strong>Dhara / Dharaa — Planetary Geospatial Intelligence Platform</strong></div>
    <span class="badge badge-brass">NEXT.JS 16 · CESIUMJS · GEE · 482 COMMITS</span>
  </div>
  <div class="grid-2" style="margin-bottom:4mm;">
    <div>
      <div class="frame" style="height:78mm;"><img src="{img_uri('dhara_phantom.jpg')}" /></div>
      <div class="caption">REAL APP: Operation Phantom Canopy — multi-sensor fusion auditing $12M blue-carbon mangrove claims (Sentinel-2 NDVI 0.82 vs ALOS-2 L-band HV low woody biomass).</div>
    </div>
    <div>
      <div class="frame" style="height:78mm;"><img src="{img_uri('dhara_wildfire.jpg')}" /></div>
      <div class="caption">REAL APP: Autonomous .lipi agent ingesting live NASA EONET wildfire vectors onto the CesiumJS orbital globe with pickable GeoJSON perimeters.</div>
    </div>
  </div>
  <div class="grid-4" style="margin-bottom:3.5mm;">
    <div class="card">
      <div class="mono accent" style="font-size:6.2pt;">PATNA, BIHAR</div>
      <h3>10-Layer AFRI Flood Risk</h3>
      <p style="font-size:7pt;">~1,985 km² cropland (62%). <strong>~893 km² (45%)</strong> at high-to-extreme risk (AFRI ≥ 0.40). 235 Sentinel-1 SAR scenes.</p>
    </div>
    <div class="card">
      <div class="mono cyan" style="font-size:6.2pt;">LUZON STRAIT</div>
      <h3>Subsea AI DC Risk Audit</h3>
      <p style="font-size:7pt;">$1.2B / 1-GW audit via ETOPO1, NOAA OISST v2.1 (2005–24: +0.496°C/dec), HYCOM → <strong>38.2/100 NO-GO</strong>.</p>
    </div>
    <div class="card">
      <div class="mono green" style="font-size:6.2pt;">STRAIT OF MALACCA</div>
      <h3>Dark Fleet SAR Fusion</h3>
      <p style="font-size:7pt;">Sentinel-1 C-band CFAR + S2 MSI + AIS + SRTM mask flagging 4 dark/spoofed tankers (&gt;100k DWT).</p>
    </div>
    <div class="card">
      <div class="mono accent" style="font-size:6.2pt;">NEPAL &amp; KATINGAN</div>
      <h3>GLOF &amp; Peatland Risk</h3>
      <p style="font-size:7pt;">Trishuli-Bhotekoshi hydro-kinetic surge modeling &amp; Katingan Peatland carbon-insurance reversal engine.</p>
    </div>
  </div>
  <div class="card" style="display:flex; justify-content:space-between; gap:6mm; align-items:center;">
    <div style="flex:1;">
      <h3>Architecture Stack (Local-Edge “Ultimate Simplicity”)</h3>
      <p style="font-size:7.3pt;">Next.js 16.2.1 · React 19.2.4 · CesiumJS 1.141 + Deck.gl 9.3 + MapLibre 5.24 · <span class="mono">h3-js</span> 4.4 · SSE autonomous ReAct agent (9 tools incl. sandboxed JS math &amp; GEE verifier) · Proxy-sandboxed Earth Engine bridge · Local mission memory graph (zero cloud DB required; 69 intelligence reports).</p>
    </div>
    <div style="max-width:85mm; font-size:6.8pt; padding-left:4mm; border-left:0.6mm solid #0B7A8C;">
      <strong>Honest Report Note:</strong> IEEE report explicitly states the earlier <span class="mono">pinn_gnn.ts</span> module is a <em>physics-informed systems architecture</em> (hand-authored coupling matrix), not a trained PyTorch PINN/GNN. Disclaims earthquake prediction.
    </div>
  </div>
  <div class="footer"><span>DHARA / DHARAA · github.com/Pratyaksh3142/dharaa</span><span>PAGE 10 / 18</span></div>
</section>

<!-- PAGE 11: DHUN & ACOUSTIC / SENSING LAB -->
<section class="page dark">
  <div class="topbar">
    <div class="left"><span class="accent mono">06</span><strong>Dhun (SonicLink) &amp; Acoustic / Computational Sensing Lab</strong></div>
    <span class="badge badge-green">4/4 PROFILES PASS · ZERO HARDWARE</span>
  </div>
  <div class="grid-60-40" style="flex:1;">
    <div style="display:flex; flex-direction:column; gap:3.5mm;">
      <h2>Zero-Hardware Near-Ultrasonic Acoustic Modem</h2>
      <p class="muted">
        Transmits UTF-8 text &amp; URLs through open air between Mac &amp; phone speakers/mics using <strong>Dual-Tone 16-MFSK</strong>, 256-sample sliding <strong>Goertzel filter bank</strong>, Hann windowing, and <strong>CRC-16-CCITT</strong> (<span class="mono">0x1021</span>). Live playable Web Audio synthesizer embedded on the portfolio website!
      </p>
      <div class="card">
        <div class="mono accent" style="font-size:6.5pt; margin-bottom:1.5mm;">ENGINEERING PIVOT: ARDUINO HC-SR04 → PURE WEB AUDIO DSP</div>
        <p style="font-size:7.3pt;">Initial Arduino Uno + HC-SR04 rangefinder prototype failed due to onboard 8-cycle burst lock-in, blocking 16 ms <span class="mono">pulseIn</span> self-deafening, and lack of iOS Web Serial. Moving the entire PHY into Web Audio API gave exact analog waveform control, cross-platform Safari/Chrome HTTPS support, and zero extra hardware.</p>
      </div>
      <!-- Clean inline SVG frame diagram -->
      <svg viewBox="0 0 760 88" style="width:100%; background:#0B0E14; border:0.3mm solid rgba(216,168,92,0.35); border-radius:2mm;">
        <g font-family="SF Mono, Menlo, monospace" font-size="10.5" text-anchor="middle">
          <rect x="12" y="22" width="76" height="44" rx="4" fill="#141923" stroke="#525866"/><text x="50" y="42" fill="#9AA0AD">40 ms</text><text x="50" y="56" fill="#9AA0AD">SILENCE</text>
          <rect x="96" y="22" width="66" height="44" rx="4" fill="#1D2636" stroke="#4DD4E8"/><text x="129" y="42" fill="#4DD4E8">SYNC 1</text><text x="129" y="56" fill="#CBD1DC">16.8 kHz</text>
          <rect x="170" y="22" width="66" height="44" rx="4" fill="#1D2636" stroke="#4DD4E8"/><text x="203" y="42" fill="#4DD4E8">SYNC 2</text><text x="203" y="56" fill="#CBD1DC">19.35 kHz</text>
          <rect x="244" y="22" width="58" height="44" rx="4" fill="#2A2215" stroke="#D8A85C"/><text x="273" y="42" fill="#D8A85C">SOF</text><text x="273" y="56" fill="#CBD1DC">16.95 k</text>
          <rect x="310" y="22" width="102" height="44" rx="4" fill="#182722" stroke="#38C985"/><text x="361" y="42" fill="#38C985">HEADER 4 B</text><text x="361" y="56" fill="#CBD1DC">0x53 · 0x11 · Len</text>
          <rect x="420" y="22" width="152" height="44" rx="4" fill="#1C2230" stroke="#F4F1EA"/><text x="496" y="42" fill="#F4F1EA">PAYLOAD (N Bytes)</text><text x="496" y="56" fill="#D8A85C">Dual-Tone Band A+B</text>
          <rect x="580" y="22" width="90" height="44" rx="4" fill="#2A2215" stroke="#D8A85C"/><text x="625" y="42" fill="#D8A85C">CRC-16</text><text x="625" y="56" fill="#CBD1DC">2 B · 0x1021</text>
          <rect x="678" y="22" width="70" height="44" rx="4" fill="#1D2636" stroke="#4DD4E8"/><text x="713" y="42" fill="#4DD4E8">EOF</text><text x="713" y="56" fill="#CBD1DC">19.45 k</text>
        </g>
      </svg>
      <table>
        <thead><tr><th>Profile (MAKER_PORTFOLIO.md Log)</th><th>44.1 kHz</th><th>48 kHz</th><th>Band (Hz)</th><th>Status</th></tr></thead>
        <tbody>
          <tr><td><span class="mono">high_speed</span> (Standard)</td><td>29.3 B/s (1.50s)</td><td>29.3 B/s (1.50s)</td><td>17,400–19,700</td><td><span class="badge badge-green">PASS · 0x7F86</span></td></tr>
          <tr><td><span class="mono">turbo</span></td><td>36.2 B/s (1.22s)</td><td>36.2 B/s (1.22s)</td><td>17,350–19,775</td><td><span class="badge badge-green">PASS · 0x7F86</span></td></tr>
          <tr><td><span class="mono">robust</span></td><td>17.3 B/s (2.55s)</td><td>17.3 B/s (2.54s)</td><td>17,450–19,625</td><td><span class="badge badge-green">PASS · 0x7F86</span></td></tr>
          <tr><td><span class="mono">audible</span> (Demo)</td><td>21.6 B/s (2.04s)</td><td>21.6 B/s (2.04s)</td><td>1,800–3,450</td><td><span class="badge badge-green">PASS · 0x7F86</span></td></tr>
        </tbody>
      </table>
      <p style="font-size:6.8pt;" class="muted">Live <span class="mono">modem-config.js</span> on disk streamlines to 2 profiles: Ultrasonic (16.8–19.45 kHz, 28 ms, 285 bps, 65 Hz step) &amp; Audible Demo (1.4–3.8 kHz, 35 ms, 230 bps).</p>
    </div>
    <div style="display:flex; flex-direction:column; gap:3mm;">
      <div class="card"><h3 class="cyan">AtmosDuo</h3><p style="font-size:7.2pt;">Dual-Mac synchronized 3D Dolby Atmos soundstage via mDNS (<span class="mono">_atmosduo._tcp</span>) + 4-timestamp NTP clock sync, Haas 20ms, Linkwitz-Riley 250Hz crossover, 360° orbit.</p></div>
      <div class="card"><h3 class="accent">Predictive ANC</h3><p style="font-size:7.2pt;">Python real-time active noise cancellation for BT earbuds: AR/LPC predictor + NLMS + quadrature PLL + &lt;3 ms transient gate + chirp latency calibrator.</p></div>
      <div class="card"><h3 class="green">8-App Browser Sensor Suite</h3><p style="font-size:7.1pt;">AcousticLiDAR 3D Pro (FMCW 18.5–20.5 kHz sonar, PLY/OBJ) · AcousticVision · SnoopStrike · AudioCloak · AeroPulse · ChronoMotion EVM · PulseBio rPPG · AetherCom 2.0.</p></div>
      <div class="card"><h3 class="cyan">AstroStation</h3><p style="font-size:7.2pt;">Rust <span class="mono">eframe</span> GUI + Python OpenCV 2× Drizzle multi-lens Android capture (6 optical modes). 4,199 stars aligned → 50.33 MP master stack.</p></div>
      <div class="card"><h3 class="muted">NoSpeaker <span style="font-weight:400;">(Attributed Fork)</span></h3><p style="font-size:7pt;">Fork of upstream <strong>a90.com / Cody Collier</strong> Force Touch trackpad synthesis (private MultitouchSupport up to 4 kHz), with local Swift arrangements (<em>interstellar</em>, <em>oppenheimer</em>, <em>zarazara</em>).</p></div>
    </div>
  </div>
  <div class="footer"><span>DHUN · ~/Documents/Dhun/MAKER_PORTFOLIO.md · LIVE WEB AUDIO DEMO ON WEBSITE</span><span>PAGE 11 / 18</span></div>
</section>

<!-- PAGE 12: APEXHORIZON (SWIFT 6 + METAL 3) (I) -->
<section class="page light">
  <div class="topbar">
    <div class="left"><span class="accent mono">07</span><strong>ApexHorizon — Custom Swift 6 &amp; Metal 3 Ray-Traced Engine</strong></div>
    <span class="badge badge-brass">7,726 AUTH LOC · ZERO REALITYKIT</span>
  </div>
  <div class="frame" style="height:112mm; margin-bottom:4mm;"><img src="{img_uri('apex_pathtraced.jpg')}" /></div>
  <div class="grid-60-40" style="align-items:start;">
    <div>
      <h2>Ferrari 458 Spider · 16 spp Metal 3 Path Tracer</h2>
      <p>Built from scratch with zero SceneKit or RealityKit dependencies (<span class="mono">AppKit</span>, <span class="mono">Metal</span>, <span class="mono">MetalKit</span>, <span class="mono">MetalFX</span>, <span class="mono">AVFAudio</span>, <span class="mono">GameController</span>). Links directly to Pratyaksh's own C++20 <strong>Pratyaksh Framework</strong> ODE library (<span class="mono">pratyaksh.hpp</span>) via <span class="mono">CBridge</span> for rock-solid vehicle dynamics.</p>
    </div>
    <div class="kpi-row" style="grid-template-columns:1fr 1fr; margin:0;">
      <div class="kpi"><div class="v">4,312 L</div><div class="k">Swift 6 Engine Code</div></div>
      <div class="kpi"><div class="v">2,399 L</div><div class="k">Metal 3 Shaders (.metal)</div></div>
      <div class="kpi"><div class="v">1,015 L</div><div class="k">C/C++20 Physics Bridge</div></div>
      <div class="kpi"><div class="v">10-State</div><div class="k">Pacejka + Pratyaksh ODE</div></div>
    </div>
  </div>
  <div class="footer"><span>APEXHORIZON · MACOS 15+ · COMPILED Build/ApexHorizon.app</span><span>PAGE 12 / 18</span></div>
</section>

<!-- PAGE 13: APEXHORIZON (II) -->
<section class="page dark">
  <div class="topbar">
    <div class="left"><span class="accent mono">07</span><strong>ApexHorizon — Pipeline Architecture &amp; Live Engine Studio</strong></div>
    <span class="badge badge-cyan">NANITE + LUMEN RT + TAA + METALFX</span>
  </div>
  <div class="grid-2" style="margin-bottom:4mm;">
    <div>
      <div class="frame" style="height:82mm;"><img src="{img_uri('apex_studio_gt.jpg')}" /></div>
      <div class="caption">Concept GT with live PHOTOREAL ENGINE STUDIO [G] overlay — switch Hybrid RT/Lumen, Path Trace, Raster, MetalFX, HDRI, paint &amp; volumetric clouds.</div>
    </div>
    <div>
      <div class="frame" style="height:82mm;"><img src="{img_uri('apex_chase_rt.jpg')}" /></div>
      <div class="caption">41 FPS hybrid Metal RT + Lumen 1-bounce GI + 142 Nanite clusters + Pratyaksh-B (RK4) integration on wet alpine curve.</div>
    </div>
  </div>
  <!-- SVG Rendering Pipeline -->
  <svg viewBox="0 0 1000 104" style="width:100%; background:#0B0E14; border:0.3mm solid rgba(255,255,255,0.14); border-radius:2mm; margin-bottom:4mm;">
    <g font-family="SF Mono, Menlo, monospace" font-size="11.5" text-anchor="middle">
      <rect x="16" y="20" width="142" height="62" rx="5" fill="#171C26" stroke="#D8A85C"/><text x="87" y="45" fill="#D8A85C" font-weight="700">1. GBuffer.metal</text><text x="87" y="65" fill="#CBD1DC">nanite_cull_and_lod</text>
      <text x="171" y="56" fill="#D8A85C" font-size="16">→</text>
      <rect x="184" y="20" width="142" height="62" rx="5" fill="#171C26" stroke="#4DD4E8"/><text x="255" y="45" fill="#4DD4E8" font-weight="700">2. IBLAndClouds</text><text x="255" y="65" fill="#CBD1DC">4K HDRI + 3D Noise</text>
      <text x="339" y="56" fill="#4DD4E8" font-size="16">→</text>
      <rect x="352" y="20" width="160" height="62" rx="5" fill="#171C26" stroke="#38C985"/><text x="432" y="45" fill="#38C985" font-weight="700">3. LightingAndRT</text><text x="432" y="65" fill="#CBD1DC">TLAS/BLAS + Lumen GI</text>
      <text x="525" y="56" fill="#38C985" font-size="16">→</text>
      <rect x="538" y="20" width="142" height="62" rx="5" fill="#171C26" stroke="#D8A85C"/><text x="609" y="45" fill="#D8A85C" font-weight="700">4. PathTracer</text><text x="609" y="65" fill="#CBD1DC">16 spp Photo Mode</text>
      <text x="693" y="56" fill="#D8A85C" font-size="16">→</text>
      <rect x="706" y="20" width="142" height="62" rx="5" fill="#171C26" stroke="#4DD4E8"/><text x="777" y="45" fill="#4DD4E8" font-weight="700">5. PostProcess</text><text x="777" y="65" fill="#CBD1DC">YCoCg TAA + Bloom</text>
      <text x="861" y="56" fill="#4DD4E8" font-size="16">→</text>
      <rect x="874" y="20" width="110" height="62" rx="5" fill="#1E261F" stroke="#38C985"/><text x="929" y="45" fill="#38C985" font-weight="700">MetalFX</text><text x="929" y="65" fill="#CBD1DC">+ AVFAudio</text>
    </g>
  </svg>
  <div class="grid-3">
    <div class="card"><h3 class="accent">Pratyaksh Vehicle ODE</h3><p style="font-size:7.2pt;">10-state dynamics (x, z, vFwd, vLat, yaw, r, pitch, pitchV, roll, rollV), Pacejka-like <span class="mono">tanh</span> tire saturation, aero drag, coupled suspension springs — zero NaN explosions.</p></div>
    <div class="card"><h3 class="cyan">Procedural Audio</h3><p style="font-size:7.2pt;"><span class="mono">EngineAudio.swift</span> synthesizes live V8/V12 combustion harmonics, turbo/intake whistle, and tire drift squeal inside AVFAudio.</p></div>
    <div class="card"><h3 class="green">Companion Driving Labs</h3><p style="font-size:7.2pt;"><strong>Wild Horizon</strong> (64 km² 7-biome 120Hz Three.js prototype), <strong>Forza Web</strong> &amp; <strong>Aurora Drive</strong> (WebGPU/TSL), and interactive <strong>pratyaksh_game_engine.html</strong> ragdoll stability demo.</p></div>
  </div>
  <div class="footer"><span>APEXHORIZON · 12.4 MB Ferrari GLB · 11.2 MB Concept GT · 2× 4K HDRIs</span><span>PAGE 13 / 18</span></div>
</section>

<!-- PAGE 14: OMNISIM, 3D WORLDS & ROCKET RESEARCH -->
<section class="page light">
  <div class="topbar">
    <div class="left"><span class="accent mono">07</span><strong>OmniSim, Procedural 3D Worlds, Rockets &amp; Origami</strong></div>
    <span class="badge badge-brass">LBM · EULER · PINN · WEBGPU</span>
  </div>
  <div class="grid-2" style="margin-bottom:4mm;">
    <div>
      <div class="frame frame-contain" style="height:68mm;"><img src="{img_uri('omnisim_pinn3d.png')}" /></div>
      <div class="caption">OmniSim 3D Ethier-Steinman helical Navier-Stokes PINN (~1.4% L2 error). Also ships D2Q9/D3Q19 LBM aerodynamics, Mach 15 Starship bow shock (4,991 K), and 5 rendered MP4 simulations.</div>
    </div>
    <div>
      <div class="frame" style="height:68mm;"><img src="{img_uri('fjord_golden.jpg')}" /></div>
      <div class="caption">Fjord at Golden Hour — standalone WebGPU + TSL engine: 1024² terrain, 250k-droplet hydraulic erosion, 1024² HalfFloat planar water reflection, 200k instanced grass/spruce trees.</div>
    </div>
  </div>
  <div class="grid-3" style="flex:1;">
    <div class="card">
      <div class="frame frame-contain" style="height:46mm; margin-bottom:2.5mm;"><img src="{img_uri('rocket_shapes.png')}" /></div>
      <h3>Rocket Geometry Research</h3>
      <p style="font-size:7.1pt;">Parametric Python + Plotly study comparing 4 equal-volume (~50.3 m³) airframes: Circular+VK (104.7 m²), Biconvex eq-area (124.2 m²), Biconvex stretched (209.3 m²), <strong>Sears-Haack (100.6 m²)</strong>.</p>
    </div>
    <div class="card">
      <div class="frame frame-contain" style="height:46mm; margin-bottom:2.5mm;"><img src="{img_uri('omnisim_airfoil.png')}" /></div>
      <h3>OmniSim LBM &amp; Shocks</h3>
      <p style="font-size:7.1pt;">Driven by <span class="mono">.lipi</span> SI-unit configs: NACA 0012 (2D &amp; 3D continuum wing), Mach 2.8 bullet, automotive ground aero (240 km/h), synthetic Schlieren &amp; Planck blackbody visuals.</p>
    </div>
    <div class="card" style="display:flex; flex-direction:column; justify-content:space-between;">
      <div>
        <h3>MAAYAA · Rainforest &amp; Origami</h3>
        <p style="font-size:7.2pt; margin-bottom:2.5mm;"><strong>Amazon Rainforest (MAAYAA):</strong> 6,836 LOC Three.js WebGL2 photogrammetry world with foveated front-zone culling, custom GLSL blackwater, dynamic floor impacts &amp; ripples, tiger/macaw/caiman glTFs.</p>
        <p style="font-size:7.2pt; margin-bottom:2.5mm;"><strong>3D Forests:</strong> Two standalone procedural engines (Vite+Three.js 0.186 &amp; zero-dep build) with 1,200 stars &amp; WebAudio ambience.</p>
        <p style="font-size:7.2pt;"><strong>Fold-and-Cut Studio:</strong> Computational origami using straight skeletons &amp; Rodrigues 3D hinge rotations, exporting printable 1:1 A4 PDF/SVG crease patterns.</p>
      </div>
      <div class="mono accent" style="font-size:6.4pt;">4× .OBJ ROCKETS · 5× OMNISIM MP4s · 3× STANDALONE HTML WORLDS</div>
    </div>
  </div>
  <div class="footer"><span>PHYSICS, PROCEDURAL TERRAINS &amp; COMPUTATIONAL GEOMETRY</span><span>PAGE 14 / 18</span></div>
</section>

<!-- PAGE 15: CODE-GENERATED CINEMA (I) -->
<section class="page dark">
  <div class="topbar">
    <div class="left"><span class="accent mono">08</span><strong>Code-Generated Cinema — WebGPU &amp; Blender Cycles Films</strong></div>
    <span class="badge badge-cyan">1080p60 WEBGPU · 1080p24 CYCLES</span>
  </div>
  <div class="grid-2" style="margin-bottom:4mm;">
    <div>
      <div class="frame" style="height:82mm;"><img src="{img_uri('let_there_thumb.jpg')}" /></div>
      <h3 style="margin-top:2.5mm;" class="cyan">LET THERE <span class="muted" style="font-weight:400;">(sonnet-creates · 60.0 s · 1080p60)</span></h3>
      <p style="font-size:7.4pt;">Zero-dependency <strong>WebGPU + WGSL</strong> film (18,758 total LOC; 9,232 src JS/WGSL). 32 Halton subframes/frame, 3-cascade 256² JONSWAP FFT ocean, <strong>1M Toomre N-body particles</strong>, physical Roche-limit moon breakup (18,365 km), Rayleigh/Mie/Ozone aurora/nebula, live <span class="mono">new Function</span> code execution, procedural 48 kHz score (−14.0 LUFS).</p>
    </div>
    <div>
      <div class="frame" style="height:82mm;"><img src="{img_uri('bihar_astrolabe.jpg')}" /></div>
      <h3 style="margin-top:2.5mm;" class="accent">Bihar Chronicles <span class="muted" style="font-weight:400;">(90.0 s · 1080p24 Cycles Metal/T4)</span></h3>
      <p style="font-size:7.4pt;">Feature-grade architectural title sequence inspired by dark prestige cinema — <strong>16 monuments</strong> (Astrolabe, Nalanda, Sasaram, Kumhrar, Bodh Gaya, Barabar, Vikramashila, Golghar…) assembling course-by-course in v5 Director's Cut (249 MB <span class="mono">.blend</span>). Ships interactive <strong>web-bihar</strong> Three.js site with Draco GLB &amp; soundtrack.</p>
    </div>
  </div>
  <div class="grid-3">
    <div><div class="frame" style="height:50mm;"><img src="{img_uri('bihar_nalanda.jpg')}" /></div><div class="caption">Nalanda Ratnasagara — Rembrandt candlelit Cycles render</div></div>
    <div><div class="frame" style="height:50mm;"><img src="{img_uri('bihar_sasaram.jpg')}" /></div><div class="caption">Sasaram Tomb in the Lake — v5 Director's Cut proof</div></div>
    <div><div class="frame" style="height:50mm;"><img src="{img_uri('bihar_kumhrar.jpg')}" /></div><div class="caption">Kumhrar Hall of Empires — Mauryan column oculus</div></div>
  </div>
  <div class="footer"><span>LET THERE (333 MB MASTER / 38 MB X) · BIHAR CHRONICLES (190 MB / 61 MB WEB)</span><span>PAGE 15 / 18</span></div>
</section>

<!-- PAGE 16: CODE-GENERATED CINEMA (II) -->
<section class="page light">
  <div class="topbar">
    <div class="left"><span class="accent mono">08</span><strong>Pure-Code Ink Cinema, Remotion Studio &amp; Pāṭaliputra</strong></div>
    <span class="badge badge-green">25,432 TS/TSX LOC · 11 MP4 FILMS</span>
  </div>
  <div class="grid-2" style="margin-bottom:4mm;">
    <div>
      <div class="frame" style="height:78mm;"><img src="{img_uri('samurai_iaido.jpg')}" /></div>
      <h3 style="margin-top:2.5mm;">鞘の刃 (The Sheathed Blade)</h3>
      <p style="font-size:7.4pt;">Zero-dependency HTML5 Canvas 2D + Web Audio API 48 s bilingual short film (<strong>4,420 LOC</strong>). Multi-pass Sumi-e ink brush, procedural washi paper texture, synthesized shakuhachi/taiko/blade clashes, interactive timeline scrubber.</p>
    </div>
    <div>
      <div class="frame" style="height:78mm;"><img src="{img_uri('nature_sumie_shark.jpg')}" /></div>
      <h3 style="margin-top:2.5mm;">The Iron Thread — Zero-Asset Sumi-e</h3>
      <p style="font-size:7.4pt;">Specimen from <strong>Nature Explorer Remotion Studio</strong> (Remotion 4 + React 19 + R3F + Anime.js, <strong>25,432 authored TS/TSX LOC</strong>). <strong>11 rendered 1080p MP4s</strong> (up to 144 s) across 3D FPV, Kurzgesagt explainers, anime forest, Ligne Claire &amp; Risograph.</p>
    </div>
  </div>
  <div class="grid-3">
    <div><div class="frame" style="height:50mm;"><img src="{img_uri('nature_risograph.jpg')}" /></div><div class="caption">Risograph torn-paper halftone subsea cable cutaway (pure code)</div></div>
    <div><div class="frame" style="height:50mm;"><img src="{img_uri('pataliputra_airavata.jpg')}" /></div><div class="caption">Pāṭaliputra · Airavata (Blender Cycles, 26-bone rig check)</div></div>
    <div><div class="frame" style="height:50mm;"><img src="{img_uri('pataliputra_dolphin.jpg')}" /></div><div class="caption">Gangetic river dolphin (Cycles → Draco GLB → Three.js)</div></div>
  </div>
  <div class="footer"><span>NATURE EXPLORER · SAMURAI SUMI-E · PĀṬALIPUTRA · CLAUDE MOVIE (let there = seed)</span><span>PAGE 16 / 18</span></div>
</section>

<!-- PAGE 17: APPLIED AI, AGENTS & HACKATHONS -->
<section class="page dark">
  <div class="topbar">
    <div class="left"><span class="accent mono">09</span><strong>Applied AI Systems, Agents &amp; National Hackathons</strong></div>
    <span class="badge badge-brass">RUST · TYPESCRIPT · CATBOOST · TIGERGRAPH</span>
  </div>
  <div class="grid-2" style="margin-bottom:4mm;">
    <div class="card">
      <div class="mono accent" style="font-size:6.3pt;">PSB CYBERSECURITY, FRAUD &amp; AI HACKATHON · BOI × IIT HYDERABAD</div>
      <h3 style="font-size:12pt; margin:1.2mm 0;">CHAKRA — Mule Detection &amp; ZK Swarm</h3>
      <div style="display:grid; grid-template-columns:1fr 38mm; gap:3mm; align-items:center;">
        <p style="font-size:7.3pt;">CatBoost V10 ordered boosting across 651 engineered features (81/9,082 mules = 0.89%). Claimed <strong>AUROC 0.9985 / AUPRC 0.9588</strong>, TreeSHAP forensic attribution, <strong>.lipi Zero-Knowledge blackboard</strong>, plus 5-layer Edolus-style WebGL scrollytelling site. <em>(Pratyaksh Raj &amp; Sanskar Raj)</em></p>
        <div class="frame frame-contain" style="height:30mm;"><img src="{img_uri('chakra_roc.png')}" /></div>
      </div>
    </div>
    <div class="card">
      <div class="mono green" style="font-size:6.3pt;">HACKATHON 7.0 · OFFLINE-FIRST EDGE BIOMETRICS</div>
      <h3 style="font-size:12pt; margin:1.2mm 0;">Abhigyan — On-Device Face &amp; Liveness</h3>
      <div style="display:grid; grid-template-columns:1fr 24mm; gap:3mm; align-items:center;">
        <p style="font-size:7.3pt;">React Native / Expo mobile edge AI using TF.js <span class="mono">TinyFaceDetector</span> (~4 MB), 3D yaw/smile liveness detection, <strong>&lt;0.1 s RAM-only embeddings</strong>, and offline SQLite sync. Includes built APKs, technical report PDF, and 15 app screenshots. <em>(Pratyaksh &amp; Sanskar)</em></p>
        <div class="frame frame-contain" style="height:34mm;"><img src="{img_uri('abhigyan_app.jpg')}" /></div>
      </div>
    </div>
  </div>
  <div class="grid-3" style="flex:1;">
    <div class="card">
      <span class="badge badge-cyan" style="margin-bottom:2mm;">RUST 2024 · APPKIT</span>
      <h3>PAARTH Awakens</h3>
      <p style="font-size:7.2pt;">Pure Rust (<span class="mono">tao</span>/<span class="mono">wry</span>/<span class="mono">tokio</span>/<span class="mono">objc2</span> macOS notch capsule) + Three.js overlay (<strong>5,747 LOC</strong>). Sandboxed procedural 2D/3D Math &amp; Vector Space (<span class="mono">P.revolve</span>, <span class="mono">P.extrude</span>, <span class="mono">P.field</span>, <span class="mono">P.cutaway</span>) streaming live blueprints via <span class="mono">⌥Space</span>. Companion <span class="mono">paarth-core</span> OS actor.</p>
    </div>
    <div class="card">
      <span class="badge badge-brass" style="margin-bottom:2mm;">HACKER HOUSE GOA 2026</span>
      <h3>MayDay — Fraud Cockpit</h3>
      <p style="font-size:7.2pt;">Autonomous 5-stage investigation cockpit powered by <strong>TigerGraph Savanna + GSQL + MCP</strong>, Gemini thinking tokens, <strong>Lekh DSL v1</strong>, IEEE-CIS 590k transactions, FinCEN SAR drafting, and 15 complete case JSON dossiers.</p>
    </div>
    <div class="card">
      <span class="badge badge-green" style="margin-bottom:2mm;">PROTOCOL + SDK</span>
      <h3>AI Agent Passport</h3>
      <p style="font-size:7.2pt;">DID-based (<span class="mono">did:agent:eth:...</span> Ed25519) identity, reputation, PoTE smart escrow, Next.js voxel bazaar simulator, <span class="mono">@agent-passport/sdk</span>, and CLI (<span class="mono">init</span>, <span class="mono">inspect</span>, <span class="mono">publish-skill</span>, <span class="mono">verify</span>).</p>
    </div>
    <div class="card">
      <span class="badge badge-cyan" style="margin-bottom:2mm;">MCP + PLAYWRIGHT</span>
      <h3>AI Browser &amp; GenUI</h3>
      <p style="font-size:7.2pt;">Agent-native Chromium/Electron browser + MCP Server converting DOM/accessibility trees to compact semantic JSON with stealth navigation. Companion <strong>GenUI Real</strong> Next.js 16 RSC <span class="mono">streamUI</span> shell.</p>
    </div>
    <div class="card">
      <span class="badge badge-brass" style="margin-bottom:2mm;">PYTORCH MPS</span>
      <h3>Reno Zoom Enhancer</h3>
      <p style="font-size:7.2pt;">Tiled 4× Real-ESRGAN / RRDBNet super-resolution pipeline (64 MB weights) running on Apple MPS / CUDA / CPU with pre-downscale LANCZOS anti-ringing pass.</p>
    </div>
    <div class="card">
      <span class="badge badge-muted" style="margin-bottom:2mm;">POC VISUALIZER</span>
      <h3>dLLM-CFD &amp; Inventory</h3>
      <p style="font-size:7.2pt;">React 19 + R3F STL viewer prototype (<em>honest note:</em> <span class="mono">MercurySolver.js</span> is explicitly a simulated denoising PoC, not a live diffusion LLM). Plus full-stack inventory/commerce builds.</p>
    </div>
  </div>
  <div class="footer"><span>SYSTEMS, AGENT RUNTIME &amp; COMPETITIONS</span><span>PAGE 17 / 18</span></div>
</section>

<!-- PAGE 18: TIMELINE, REPOS & CLOSING -->
<section class="page light">
  <div class="topbar">
    <div class="left"><span class="accent mono">10</span><strong>Engineering Timeline, Repository Index &amp; Verification Ledger</strong></div>
    <span class="badge badge-brass">SEP 2025 → DEC 2026</span>
  </div>
  <h2 style="margin-bottom:3mm;">15 Months of Compounding Builds</h2>
  <table style="margin-bottom:4.5mm;">
    <thead><tr><th style="width:24mm;">Window</th><th style="width:46mm;">Milestone</th><th>Significance / Artifacts</th></tr></thead>
    <tbody>
      <tr><td class="mono">Sep 2025</td><td><strong>INVESTO / Web Foundations</strong></td><td>First public web repositories (<span class="mono">github.com/Pratyaksh3142</span>)</td></tr>
      <tr><td class="mono">Jan–Mar 2026</td><td><strong>Agent Browser, SIA, GenUI, Paarth</strong></td><td>Agent-native browser runtime, WebSocket orchestration, AI OS explorations</td></tr>
      <tr><td class="mono">Apr–Jun 2026</td><td><strong>Dhara, .lipi DSL, Abhigyan</strong></td><td>Invented <em>LiPi-DSL</em>, 482-commit CesiumJS/GEE platform, offline face/liveness app</td></tr>
      <tr><td class="mono">Jul–Aug 2026</td><td><strong>CHAKRA, Predictive ANC, MayDay</strong></td><td>BOI × IIT Hyderabad fraud swarm (AUROC 0.9985), AR/LPC ANC, TigerGraph cockpit</td></tr>
      <tr><td class="mono">Sep 2026</td><td><strong>Dhun, OmniSim, Sensors, Fjord, Pratyaksh v1</strong></td><td>4/4 acoustic modem, 8-app sensor lab, AstroStation, LBM/PINN, Zenodo DOI 23012055</td></tr>
      <tr><td class="mono">Oct 2026</td><td><strong>Pratyaksh-II, Lean 4, Buddha v2, Sumi-e</strong></td><td>Lean 4.34.1 proofs, 137 Lie algebras, BdG Pairformer, 48s Canvas ink-wash short</td></tr>
      <tr><td class="mono">Nov 2026</td><td><strong>ApexHorizon, Buddha v19.5, AtmosDuo</strong></td><td>Swift 6 + Metal 3 ray-traced engine, n=480 witness, M2 Metal nozzle OBJ, Wild Horizon</td></tr>
      <tr><td class="mono">Dec 2026</td><td><strong>LET THERE, Bihar, PRADYUT 3×3 &amp; SoC</strong></td><td>WebGPU 1080p60 film, Cycles 90s film, 4K UHD 0-err optical link, 121/121 RTL ASIC</td></tr>
    </tbody>
  </table>
  <div class="grid-2" style="flex:1; align-items:stretch;">
    <div class="card">
      <h3>Key Public &amp; Portfolio Repositories</h3>
      <p style="font-size:7.6pt; line-height:1.75;" class="mono">
        Portfolio · github.com/Pratyaksh3142/Projects-Pratyaksh-<br/>
        Pratyaksh  · github.com/Pratyaksh3142/The-Pratyaksh-Framework<br/>
        Buddha     · github.com/Pratyaksh3142/The-Project-Buddha<br/>
        Abhigyan   · github.com/Pratyaksh3142/Abhigyan<br/>
        Aplace     · github.com/Pratyaksh3142/Aplace<br/>
        DOI Paper  · doi.org/10.5281/zenodo.23012055<br/>
        <span class="muted">Private source repos: Pradyut · dharaa · Buddha · paarth-ai</span>
      </p>
    </div>
    <div class="card" style="background:#0E1117; color:#F4F1EA; border-color:#D8A85C; display:flex; flex-direction:column; justify-content:space-between;">
      <div>
        <div class="mono accent" style="font-size:6.8pt; letter-spacing:0.16em;">NEXT HORIZONS · 2027</div>
        <h3 style="font-size:13pt; color:#F4F1EA; margin-top:2mm;">Closing the Loop from Theory to Physical Tape-Out</h3>
        <p style="font-size:7.5pt; color:#CBD1DC; margin-top:2mm;">
          1. Complete BPW34 ×3 + LM324N ×15 physical analog matrix assembly on PRADYUT 3×3.<br/>
          2. Sign off <span class="mono">tt_um_pradyut_tiny</span> through SKY130 OpenLane / TritonRoute GDSII.<br/>
          3. Publish formal analytic bounds &amp; cluster OpenFOAM Stage 2 turbulence closure tests.
        </p>
      </div>
      <div style="padding-top:3mm; border-top:0.25mm solid rgba(216,168,92,0.4); display:flex; justify-content:space-between; align-items:end;">
        <div>
          <div class="display" style="font-size:24pt; color:#F4F1EA;">PRATYAKSH RAJ</div>
          <div class="mono accent" style="font-size:6.8pt;">Independent Builder &amp; Researcher · India</div>
        </div>
        <div class="mono muted" style="font-size:6.5pt; text-align:right;">Compiled Dec 28, 2026<br/>All stats locally verified</div>
      </div>
    </div>
  </div>
  <div class="footer"><span>END OF DOSSIER · PRATYAKSH RAJ MAKER PORTFOLIO 2026</span><span>PAGE 18 / 18</span></div>
</section>

</body>
</html>
"""


def main():
    html = build_html()
    OUT_HTML.write_text(html, encoding="utf-8")
    print(f"Wrote {OUT_HTML} ({len(html)//1024} KB)")
    OUT_PDF.parent.mkdir(parents=True, exist_ok=True)
    DOCS_PDF.parent.mkdir(parents=True, exist_ok=True)
    cmd = [
        CHROME,
        "--headless=new",
        "--disable-gpu",
        "--no-sandbox",
        "--no-pdf-header-footer",
        "--print-to-pdf-no-header",
        f"--print-to-pdf={OUT_PDF}",
        "--allow-file-access-from-files",
        OUT_HTML.as_uri(),
    ]
    subprocess.run(cmd, check=True)
    shutil.copy2(OUT_PDF, DOCS_PDF)
    print(f"PDF rendered: {OUT_PDF} ({OUT_PDF.stat().st_size/(1024*1024):.2f} MB)")


if __name__ == "__main__":
    main()
