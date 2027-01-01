#!/usr/bin/env python3
"""
Pratyaksh Raj — Maker Portfolio 2026 PDF Dossier Builder (12 Focused A4-Landscape Spreads)
Hierarchy:
  - MAIN: PRADYUT 3×3, PRADYUT-SoC, The Pratyaksh Framework, CHAKRA, Dhun
  - SECONDARY: Dhara (overview only, NO repo link, .lipi examples) & Samvaad (v1.0.16)
  - OTHER PROJECTS: All remaining 21 builds compactly archived at back
"""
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
  @page {{ size: 297mm 210mm; margin: 0; }}
  * {{ box-sizing: border-box; margin: 0; padding: 0; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }}
  body {{ font-family: "Avenir Next", "Helvetica Neue", Helvetica, Arial, sans-serif; background: #050608; color: #F0ECE3; }}
  .mono {{ font-family: "SF Mono", "Menlo", monospace; letter-spacing: 0.02em; font-variant-numeric: tabular-nums; }}
  .serif {{ font-family: "New York", "Georgia", serif; font-style: italic; }}
  .display {{ font-family: "DIN Condensed", "Avenir Next Condensed", sans-serif; font-weight: 700; letter-spacing: 0.02em; line-height: 0.92; }}
  .page {{ width: 297mm; height: 210mm; position: relative; overflow: hidden; page-break-after: always; break-after: page; padding: 13mm 15mm 12mm; display: flex; flex-direction: column; }}
  .page:last-child {{ page-break-after: auto; break-after: auto; }}
  .dark {{ background: #050608; color: #F0ECE3; background-image: linear-gradient(rgba(255,255,255,0.022) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.022) 1px, transparent 1px); background-size: 16mm 16mm; }}
  .light {{ background: #F0ECE3; color: #111318; background-image: linear-gradient(rgba(17,19,24,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(17,19,24,0.03) 1px, transparent 1px); background-size: 16mm 16mm; }}
  .topbar {{ display: flex; justify-content: space-between; align-items: center; padding-bottom: 3.5mm; margin-bottom: 5mm; border-bottom: 0.35mm solid rgba(255,255,255,0.14); font-size: 7.2pt; text-transform: uppercase; letter-spacing: 0.14em; }}
  .light .topbar {{ border-bottom-color: rgba(17,19,24,0.18); }}
  .topbar .left {{ display: flex; gap: 5mm; align-items: center; }}
  .accent {{ color: #D8A85C; }} .light .accent {{ color: #8A5E14; }}
  .cyan {{ color: #56CEE0; }} .light .cyan {{ color: #0B6A7A; }}
  .green {{ color: #38C985; }} .light .green {{ color: #136B42; }}
  .muted {{ color: #9AA0AD; }} .light .muted {{ color: #525866; }}
  .badge {{ display: inline-block; padding: 1.1mm 2.8mm; border-radius: 1.2mm; font-family: "SF Mono", "Menlo", monospace; font-size: 6.4pt; letter-spacing: 0.08em; font-weight: 600; border: 0.35mm solid currentColor; }}
  .badge-green {{ color: #38C985; background: rgba(56,201,133,0.08); }} .light .badge-green {{ color: #136B42; background: rgba(19,107,66,0.07); }}
  .badge-brass {{ color: #D8A85C; background: rgba(216,168,92,0.09); }} .light .badge-brass {{ color: #8A5E14; background: rgba(138,94,20,0.07); }}
  .badge-cyan {{ color: #56CEE0; background: rgba(86,206,224,0.08); }} .light .badge-cyan {{ color: #0B6A7A; background: rgba(11,106,122,0.07); }}
  .badge-muted {{ color: #9AA0AD; background: rgba(154,160,173,0.08); }} .light .badge-muted {{ color: #4B5260; background: rgba(75,82,96,0.08); }}
  .footer {{ margin-top: auto; padding-top: 2.5mm; border-top: 0.25mm solid rgba(255,255,255,0.1); display: flex; justify-content: space-between; font-size: 6.5pt; letter-spacing: 0.08em; color: #848A96; }}
  .light .footer {{ border-top-color: rgba(17,19,24,0.15); color: #5C6370; }}
  .grid-2 {{ display: grid; grid-template-columns: 1fr 1fr; gap: 6mm; }}
  .grid-3 {{ display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 4.5mm; }}
  .grid-4 {{ display: grid; grid-template-columns: repeat(4, 1fr); gap: 3.5mm; }}
  .grid-60-40 {{ display: grid; grid-template-columns: 1.45fr 1fr; gap: 6mm; }}
  .grid-40-60 {{ display: grid; grid-template-columns: 1fr 1.45fr; gap: 6mm; }}
  .card {{ background: rgba(255,255,255,0.035); border: 0.3mm solid rgba(255,255,255,0.11); border-radius: 2mm; padding: 4mm; }}
  .light .card {{ background: rgba(255,255,255,0.78); border: 0.3mm solid rgba(17,19,24,0.14); }}
  .frame {{ border-radius: 2mm; overflow: hidden; border: 0.3mm solid rgba(255,255,255,0.14); background: #0B0E14; }}
  .light .frame {{ border-color: rgba(17,19,24,0.16); background: #FFFFFF; }}
  .frame img {{ width: 100%; height: 100%; display: block; object-fit: cover; }}
  .frame-contain {{ display: flex; align-items: center; justify-content: center; padding: 2mm; background: #FFFFFF; }}
  .frame-contain img {{ object-fit: contain; }}
  .frame-contain-dark {{ display: flex; align-items: center; justify-content: center; padding: 2mm; background: #0D111A; }}
  .frame-contain-dark img {{ object-fit: contain; }}
  h2 {{ font-size: 20pt; line-height: 1.08; font-weight: 700; letter-spacing: -0.015em; margin-bottom: 2.5mm; }}
  h3 {{ font-size: 9.8pt; font-weight: 700; margin-bottom: 1.2mm; }}
  p {{ font-size: 8.4pt; line-height: 1.48; }}
  .caption {{ font-size: 6.6pt; color: #9AA0AD; margin-top: 1.4mm; line-height: 1.35; font-family: "SF Mono","Menlo",monospace; }}
  .light .caption {{ color: #545B68; }}
  .kpi-row {{ display: grid; grid-template-columns: repeat(4, 1fr); gap: 3.5mm; margin: 3mm 0; }}
  .kpi {{ border-left: 0.9mm solid #D8A85C; padding-left: 3mm; }}
  .light .kpi {{ border-left-color: #8A5E14; }}
  .kpi .v {{ font-family: "SF Mono","Menlo",monospace; font-size: 13.5pt; font-weight: 700; line-height: 1.1; }}
  .kpi .k {{ font-size: 6.1pt; text-transform: uppercase; letter-spacing: 0.08em; color: #9AA0AD; margin-top: 0.7mm; }}
  .light .kpi .k {{ color: #525866; }}
  pre.code {{ background: #0B0E14; color: #DCE2EE; border: 0.3mm solid rgba(216,168,92,0.35); border-radius: 1.8mm; padding: 3.2mm 3.8mm; font-family: "SF Mono","Menlo",monospace; font-size: 6.7pt; line-height: 1.46; white-space: pre-wrap; }}
  table {{ width: 100%; border-collapse: collapse; font-size: 7.2pt; }}
  th {{ text-align: left; font-family: "SF Mono","Menlo",monospace; font-size: 6pt; text-transform: uppercase; letter-spacing: 0.09em; padding: 1.8mm 2mm; border-bottom: 0.4mm solid rgba(255,255,255,0.22); color: #D8A85C; }}
  .light th {{ border-bottom-color: rgba(17,19,24,0.28); color: #8A5E14; }}
  td {{ padding: 1.6mm 2mm; border-bottom: 0.2mm solid rgba(255,255,255,0.08); vertical-align: top; line-height: 1.32; }}
  .light td {{ border-bottom-color: rgba(17,19,24,0.1); }}
  .note {{ margin-top: 2.5mm; padding: 2.3mm 3.2mm; border-left: 0.8mm solid #56CEE0; background: rgba(86,206,224,0.06); font-size: 7pt; line-height: 1.38; }}
  .light .note {{ border-left-color: #0B6A7A; background: rgba(11,106,122,0.06); }}
</style>
</head>
<body>

<!-- PAGE 1: COVER -->
<section class="page dark" style="padding:0;">
  <img src="{img_uri('pradyut_hero.jpg')}" style="position:absolute; right:0; top:0; width:64%; height:100%; object-fit:cover; opacity:0.62;" />
  <div style="position:absolute; inset:0; background:linear-gradient(90deg, #050608 35%, rgba(5,6,8,0.88) 54%, rgba(5,6,8,0.18) 100%);"></div>
  <div style="position:relative; z-index:2; height:100%; padding:16mm 18mm; display:flex; flex-direction:column; justify-content:space-between;">
    <div style="display:flex; justify-content:space-between; align-items:center; font-size:7.5pt; letter-spacing:0.18em;" class="mono">
      <span class="accent">MAKER PORTFOLIO  //  2026 EDITION</span>
      <span>PRATYAKSH3142</span>
    </div>
    <div style="max-width:152mm;">
      <div style="width:24mm; height:0.9mm; background:#D8A85C; margin-bottom:7mm;"></div>
      <div class="mono accent" style="font-size:8pt; letter-spacing:0.2em; margin-bottom:4mm;">MAIN: PRADYUT · PRATYAKSH · CHAKRA · DHUN</div>
      <div class="display" style="font-size:78pt; color:#F0ECE3;">PRATYAKSH RAJ</div>
      <div class="serif accent" style="font-size:32pt; margin-top:2mm;">Maker Portfolio Dossier</div>
      <p style="margin-top:6mm; font-size:10pt; color:#CBD1DC; line-height:1.58; max-width:130mm;">
        Focused engineering monograph spotlighting <strong>Pradyut</strong> (photonic hardware &amp; SystemVerilog ASIC),
        <strong>The Pratyaksh Framework</strong> (DOI &amp; Lean 4 proofs), <strong>CHAKRA</strong> (leak-audited fraud AI &amp; <span class="mono">.lipi</span> ZK swarm),
        and <strong>Dhun</strong> (near-ultrasonic DSP modem) — with secondary notes on <strong>Dhara</strong> &amp; <strong>Samvaad</strong>, plus 21 archived other builds.
      </p>
      <div style="display:flex; flex-wrap:wrap; gap:2.2mm; margin-top:6.5mm;">
        <span class="badge badge-green">9,771,632 0-ERR OPTICAL BITS</span>
        <span class="badge badge-cyan">121/121 RTL PASS</span>
        <span class="badge badge-brass">DOI: 10.5281/zenodo.23012055</span>
        <span class="badge badge-green">0.9982 OOF AUROC</span>
      </div>
    </div>
    <div style="display:flex; justify-content:space-between; font-size:7pt; color:#9AA0AD;" class="mono">
      <span>github.com/Pratyaksh3142/Projects-Pratyaksh-</span>
      <span>12 FOCUSED SPREADS · ALL METRICS LOCALLY AUDITED</span>
    </div>
  </div>
</section>

<!-- PAGE 2: 3-TIER INDEX -->
<section class="page light">
  <div class="topbar">
    <div class="left"><span class="accent mono">00</span><strong>Portfolio Hierarchy &amp; Contents</strong></div>
    <span class="badge badge-brass">MAIN · SECONDARY · OTHER</span>
  </div>
  <div class="grid-40-60" style="flex:1;">
    <div style="display:flex; flex-direction:column; justify-content:space-between;">
      <div>
        <h2>Build from first principles.<br/><span class="serif accent">Verify with real physics.</span></h2>
        <p style="margin-top:3mm; font-size:8.9pt; line-height:1.56;">
          This dossier prioritizes five core engineering works across photonics, silicon RTL, numerical math,
          leak-audited ML/ZK swarms, and acoustic DSP. <strong>Dhara</strong> (overview only — no repo link) and
          <strong>Samvaad</strong> appear as secondary highlights; all remaining 21 builds live compactly under <em>Other Projects</em>.
        </p>
        <div class="kpi-row" style="grid-template-columns:1fr 1fr; margin-top:6mm;">
          <div class="kpi"><div class="v">5</div><div class="k">Main Portfolio Builds</div></div>
          <div class="kpi"><div class="v">2</div><div class="k">Secondary (Dhara · Samvaad)</div></div>
          <div class="kpi"><div class="v">21</div><div class="k">Other Archived Projects</div></div>
          <div class="kpi"><div class="v">100%</div><div class="k">Failures Logged Honestly</div></div>
        </div>
      </div>
      <div class="card">
        <h3>Folder Structure in GitHub Repo</h3>
        <p class="mono" style="font-size:7pt; line-height:1.65; color:#2F3542;">
          projects/main/       → PRADYUT, Pratyaksh, CHAKRA, Dhun<br/>
          projects/secondary/  → Dhara (.lipi examples) &amp; Samvaad<br/>
          projects/other/      → 21 additional builds &amp; cinema
        </p>
      </div>
    </div>
    <div class="card" style="padding:5mm;">
      <div class="mono accent" style="font-size:6.8pt; letter-spacing:0.16em; margin-bottom:3mm;">CONTENTS (12 SPREADS)</div>
      <table>
        <thead><tr><th style="width:14mm;">Pages</th><th style="width:22mm;">Tier</th><th style="width:46mm;">Section</th><th>Highlights</th></tr></thead>
        <tbody>
          <tr><td class="mono">03–04</td><td><span class="badge badge-brass">MAIN</span></td><td><strong>PRADYUT 3×3 Photonics</strong></td><td>V3 Cycles CAD, ATmega328P, <strong>4K UHD 0-err optical link</strong></td></tr>
          <tr><td class="mono">05</td><td><span class="badge badge-brass">MAIN</span></td><td><strong>PRADYUT-SoC ASIC</strong></td><td>12 SystemVerilog modules, 121/121 PASS, live RTL 3D game</td></tr>
          <tr><td class="mono">06–07</td><td><span class="badge badge-brass">MAIN</span></td><td><strong>The Pratyaksh Framework</strong></td><td>DOI 23012055, Lean 4.34.1, Dahlquist &amp; 131.5× 3D PDE</td></tr>
          <tr><td class="mono">08</td><td><span class="badge badge-brass">MAIN</span></td><td><strong>CHAKRA</strong></td><td>103-col leak purge, 0.9982 OOF AUROC, 2 FP, .lipi ZK swarm</td></tr>
          <tr><td class="mono">09</td><td><span class="badge badge-brass">MAIN</span></td><td><strong>Dhun / SonicLink</strong></td><td>HC-SR04 pivot, 16-MFSK Goertzel DSP, 4/4 PASS</td></tr>
          <tr><td class="mono">10</td><td><span class="badge badge-cyan">SECOND</span></td><td><strong>Dhara &amp; Samvaad</strong></td><td>Dhara overview + .lipi examples (no repo link) · Samvaad v1.0.16</td></tr>
          <tr><td class="mono">11–12</td><td><span class="badge badge-muted">OTHER</span></td><td><strong>Other Projects (21)</strong></td><td>Buddha, ApexHorizon, OmniSim, Cinema, Sensing, Agents</td></tr>
        </tbody>
      </table>
    </div>
  </div>
  <div class="footer"><span>PRATYAKSH RAJ — MAKER PORTFOLIO 2026</span><span>PAGE 02 / 12</span></div>
</section>

<!-- PAGE 3: MAIN 01 — PRADYUT 3x3 CAD -->
<section class="page dark">
  <div class="topbar">
    <div class="left"><span class="accent mono">MAIN 01</span><strong>PRADYUT 3×3 — Physical Photonic Matrix Processor</strong></div>
    <span class="badge badge-brass">44 STLs · 38 SVGs · 13h 56m FDM</span>
  </div>
  <div class="grid-60-40" style="flex:1;">
    <div style="display:flex; flex-direction:column; gap:3.5mm;">
      <div class="frame" style="height:106mm;"><img src="{img_uri('pradyut_hero.jpg')}" /></div>
      <div class="grid-2" style="gap:3.5mm;">
        <div class="frame" style="height:44mm;"><img src="{img_uri('pradyut_topdown.jpg')}" /></div>
        <div class="frame" style="height:44mm;"><img src="{img_uri('pradyut_glow.jpg')}" /></div>
      </div>
    </div>
    <div style="display:flex; flex-direction:column; gap:3.5mm;">
      <h2>Computing with Light in a 180 mm Monolith</h2>
      <p class="muted">Physical 3×3 binary optical matrix-vector multiplier combining custom V3 industrial CAD (180×180×54 mm superellipse, n=8.5, brass seam ring, 2 mm acrylic lid), swappable 75×25×1.2 mm microscope-slide masks, 9× PMMA fiber cores, and bare-metal ATmega328P firmware.</p>
      <div class="kpi-row" style="grid-template-columns:1fr 1fr;">
        <div class="kpi"><div class="v">1 Mbps</div><div class="k">Bare-Metal UART (0.0% Err)</div></div>
        <div class="kpi"><div class="v">62.5 ns</div><div class="k">Single-Cycle PORTD Flip</div></div>
        <div class="kpi"><div class="v">4,402 B</div><div class="k">Flash (int main() · No SDK)</div></div>
        <div class="kpi"><div class="v">435.6 g</div><div class="k">4 CuraEngine PLA Plates</div></div>
      </div>
      <div class="frame frame-contain" style="height:56mm;"><img src="{img_uri('pradyut_blueprint.png')}" /></div>
      <div class="caption">V3 mechanical blueprint (Ø4.4 mm apertures, 12 mm Y / 6.6 mm Z pitch). Interactive assembled/exploded GLB in website hero.</div>
      <div class="card"><p style="font-size:7.3pt;">33 <span class="mono">.ino</span> sketches (4,240 LOC) · 44 STLs · 38 CNC/laser SVGs · 11 GLBs · 6 Blends · 45 s Cycles launch film.</p></div>
    </div>
  </div>
  <div class="footer"><span>MAIN 01 · PRADYUT 3×3 PHOTONIC PROCESSOR</span><span>PAGE 03 / 12</span></div>
</section>

<!-- PAGE 4: MAIN 01 — PRADYUT 3x3 4K HARDWARE PROOF -->
<section class="page light">
  <div class="topbar">
    <div class="left"><span class="accent mono">MAIN 01</span><strong>PRADYUT 3×3 — Verified Real-Hardware Optical Link</strong></div>
    <span class="badge badge-green">HW VERIFIED · SHA-256 MATCH</span>
  </div>
  <div class="grid-60-40" style="flex:1;">
    <div style="display:flex; flex-direction:column; gap:3.5mm;">
      <div class="frame frame-contain-dark" style="height:112mm;"><img src="{img_uri('pradyut_4k_optical.jpg')}" /></div>
      <div class="caption">REAL HARDWARE: 3840×2160 NASA Blue Marble JPEG (1,221,454 B) transferred over bare Red LED + 100 kΩ + 1.1 V ACBG at <strong>393.20 kbps optical</strong>. SHA-256 identical: <span class="mono">ffb0c3d2...ed4ef</span>.</div>
      <table>
        <thead><tr><th>Hardware Experiment</th><th>Status</th><th>Measured Result</th></tr></thead>
        <tbody>
          <tr><td>4K UHD Optical Transfer (PAD=4)</td><td><span class="badge badge-green">PASS</span></td><td><strong>9,771,632 / 9,771,632 bits (0 err) · 393.20 kbps</strong></td></tr>
          <tr><td>48×48 Optical Image Burst</td><td><span class="badge badge-green">PASS</span></td><td>2,304 / 2,304 bits (100.0%) · 123.7 bps</td></tr>
          <tr><td>100 kΩ PRBS Sweep (~28.5 kbps)</td><td><span class="badge badge-green">PASS</span></td><td>~96% mean acc · 100% best burst</td></tr>
          <tr><td>4K Turbo CYC=4 (864.6 kbps)</td><td><span class="badge badge-muted">FAIL</span></td><td>49.63% OK · 4,921,906 err (logged honestly)</td></tr>
        </tbody>
      </table>
    </div>
    <div style="display:flex; flex-direction:column; gap:3.5mm;">
      <div class="frame frame-contain" style="height:78mm;"><img src="{img_uri('pradyut_lm324n.png')}" /></div>
      <div class="caption">Active Col-0 front-end: LM324N ×15 amplifier seated on breadboard (retired noisy rev-bias float stage).</div>
      <div class="frame frame-contain" style="height:56mm;"><img src="{img_uri('pradyut_48x48.png')}" /></div>
      <div class="note"><strong>Bench Status (Dec 28, 2026):</strong> Optical link verified at 0 errors over 4K UHD. LM324N ×15 seated awaiting Col 0 wiring; <strong>BPW34 photodiodes are roadmap.</strong></div>
    </div>
  </div>
  <div class="footer"><span>MAIN 01 · REAL HARDWARE TELEMETRY · ZERO MOCKS</span><span>PAGE 04 / 12</span></div>
</section>

<!-- PAGE 5: MAIN 02 — PRADYUT-SoC ASIC -->
<section class="page dark">
  <div class="topbar">
    <div class="left"><span class="accent mono">MAIN 02</span><strong>PRADYUT-SoC — Optical Matrix Accelerator ASIC</strong></div>
    <span class="badge badge-cyan">RTL VERIFIED · YOSYS 0.72 · VERILATOR 5.054</span>
  </div>
  <div class="grid-2" style="flex:1;">
    <div style="display:flex; flex-direction:column; gap:3.5mm;">
      <div class="frame" style="height:74mm;"><img src="{img_uri('soc_die_hero.jpg')}" /></div>
      <div class="caption">Yosys-proportional conceptual floorplan — Full (17,474 cells) vs Tiny (13,957 cells). <strong>Explicitly NOT signed-off GDSII</strong>; SKY130 TinyTapeout CI workflow configured (25 MHz, 48% density).</div>
      <div class="frame" style="height:70mm;"><img src="{img_uri('soc_rtl_game.jpg')}" /></div>
      <div class="caption">PHOTON RUN: live 3D game running SO(3) rotation cycle-by-cycle on Verilator-compiled <span class="mono">pradyut_core.sv</span> (52,419 cyc = 1.05 ms @ 50 MHz, 49.6% ABFP pruned).</div>
    </div>
    <div style="display:flex; flex-direction:column; gap:3.5mm;">
      <h2>12 Synthesizable SystemVerilog Modules</h2>
      <p class="muted">Zero latches, zero vendor primitives (2,862 RTL LOC). Signed int32 dual-rail bit-sliced 3×3 matmul, 40-bit accumulators, 12-state FSM, Correlated Double Sampling, <strong>ABFP zero-bit-plane pruning</strong>, Wishbone B4 / AXI4-Lite RISC-V wrapper + Linux UIO driver.</p>
      <div class="frame frame-contain-dark" style="height:56mm;"><img src="{img_uri('soc_synth_abfp.png')}" /></div>
      <table>
        <thead><tr><th>Verification Suite</th><th>Result</th><th>Highlight</th></tr></thead>
        <tbody>
          <tr><td>Verilator 5.054 <span class="mono">tb_pradyut_core</span></td><td><span class="badge badge-green">121/121</span></td><td>0.004 s · ABFP <strong>4.00×</strong> speedup</td></tr>
          <tr><td>Icarus Verilog <span class="mono">tb_pradyut_top</span></td><td><span class="badge badge-green">20/20</span></td><td>SPI Mode-0 + 1 Mbps UART v2.0 + ADC</td></tr>
          <tr><td>RTL vs <span class="mono">opu_host.py</span> bit-exact</td><td><span class="badge badge-green">12/12</span></td><td>14 / 16 / 29-bit exact match</td></tr>
          <tr><td>C Driver Mock-MMIO Q8 Cube</td><td><span class="badge badge-green">33/33</span></td><td><strong>87.5%</strong> slices pruned · err 0.0041</td></tr>
        </tbody>
      </table>
      <div class="note"><strong>CI Status:</strong> Zero local <span class="mono">.gds</span> files. <span class="mono">info_tiny.yaml</span> cites 112,433 µm² pre-resizer SKY130 cell area as CI config note.</div>
    </div>
  </div>
  <div class="footer"><span>MAIN 02 · PRADYUT-SoC · 2,862 SYSTEMVERILOG LOC</span><span>PAGE 05 / 12</span></div>
</section>

<!-- PAGE 6: MAIN 03 — PRATYAKSH FRAMEWORK (I) -->
<section class="page light">
  <div class="topbar">
    <div class="left"><span class="accent mono">MAIN 03</span><strong>The Pratyaksh Framework — Theory &amp; Lean 4 Proofs</strong></div>
    <span class="badge badge-green">DOI: 10.5281/zenodo.23012055</span>
  </div>
  <div class="grid-40-60" style="flex:1;">
    <div style="display:flex; flex-direction:column; gap:3.5mm;">
      <h2>Autonomous Curvature-Damped Explicit RK4</h2>
      <p>Matrix-free <span class="mono">O(N)</span> C++20 single header (<span class="mono">pratyaksh.hpp</span>, 221 LOC) eliminating dense Newton Jacobians and explicit stiffness blowups.</p>
      <div class="card">
        <div class="mono accent" style="font-size:6.4pt; margin-bottom:1.2mm;">V1 PUBLISHED · DOI: 10.5281/zenodo.23012055</div>
        <div class="mono" style="font-size:7.3pt; line-height:1.52;">D(C, K₁) = ‖C‖² / (‖K₁‖² + 10⁻¹⁴)<br/>yₙ₊₁ = yₙ + [(K₁+2K₂+2K₃+K₄)/6] / (1 + 0.5·D)</div>
      </div>
      <div class="card" style="background:#0B0E14; color:#DCE2EE;">
        <div class="mono cyan" style="font-size:6.4pt; margin-bottom:1.2mm;">V2 PRATYAKSH-II (α=0.1, β=2.0)</div>
        <pre class="code" style="border:none; padding:0; background:transparent; font-size:6.6pt;">C     = k4 - k3 - k2 + k1
scale = ||y|| + ||k1|| + 1e-12
C_hat = ||C|| / scale
D     = (0.1 * C_hat) ** 2.0
y_new = y + (k1 + 2*k2 + 2*k3 + k4) / (6.0 + D)</pre>
      </div>
      <div class="card">
        <h3 class="green">5 Lean 4.34.1 Machine-Checked Theorems</h3>
        <p class="mono" style="font-size:6.9pt; line-height:1.45;">1. curvature_equivariance (orthogonal Q)<br/>2. curvature_norm_invariance (O(3)/SO(3))<br/>3. denominator_strictly_positive (den ≥ 6)<br/>4. scale_invariance (||Qy||+||Qk₁||+ε)<br/>5. contractive_never_symplectic (det &lt; 1)</p>
      </div>
    </div>
    <div style="display:flex; flex-direction:column; gap:3.5mm;">
      <div class="frame frame-contain" style="height:104mm;"><img src="{img_uri('pratyaksh_dahlquist.png')}" /></div>
      <div class="caption">Dahlquist stiff axis Re(z) ∈ [−100, 0]. At Re(z) = −1000: RK4 = 4.15×10¹⁰, DOPRI5 = 8.29×10¹², Pratyaksh-II = 1.0000 (bounded, zero Jacobian).</div>
      <div class="kpi-row">
        <div class="kpi"><div class="v">3.9934</div><div class="k">Empirical Order</div></div>
        <div class="kpi"><div class="v">9.99e-16</div><div class="k">tanh(20t) Error</div></div>
        <div class="kpi"><div class="v">0 TV</div><div class="k">Burgers Violations</div></div>
        <div class="kpi"><div class="v">2,000</div><div class="k">VdP μ=500 Steps</div></div>
      </div>
      <div class="note"><strong>Audit Note:</strong> Hairer 1979 RAT &amp; Peirce &amp; Prevost 1986 full PDFs were not read during v1 drafting. Pratyaksh-II asymptotes to |R(z)|→1.0 (not L-stable decay to 0).</div>
    </div>
  </div>
  <div class="footer"><span>MAIN 03 · github.com/Pratyaksh3142/The-Pratyaksh-Framework</span><span>PAGE 06 / 12</span></div>
</section>

<!-- PAGE 7: MAIN 03 — PRATYAKSH FRAMEWORK (II) -->
<section class="page dark">
  <div class="topbar">
    <div class="left"><span class="accent mono">MAIN 03</span><strong>The Pratyaksh Framework — Multi-Dim Scaling &amp; Crucibles</strong></div>
    <span class="badge badge-brass">C++20 · WEBGL2 · SYMPY CAS</span>
  </div>
  <div class="grid-60-40" style="flex:1;">
    <div style="display:flex; flex-direction:column; gap:3.5mm;">
      <div class="frame frame-contain" style="height:82mm;"><img src="{img_uri('pratyaksh_scaling.png')}" /></div>
      <table>
        <thead><tr><th>Benchmark</th><th>Baseline</th><th>Pratyaksh</th><th>Outcome</th></tr></thead>
        <tbody>
          <tr><td>3D Reaction-Diffusion (N=15,625)</td><td>280.421 ms</td><td><strong>2.132 ms</strong></td><td>131.5× faster · 9.1× less RAM</td></tr>
          <tr><td>Solid-State Battery (49,152 ODEs)</td><td>RK4 NaN · BDF 410.8 ms</td><td><strong>8.57 ms</strong></td><td>48× faster (25× explicit CFL)</td></tr>
          <tr><td>CFD Burgers Shock (N=200)</td><td>Newton 527.83 ms</td><td><strong>0.05 ms</strong></td><td>10,265.6× faster · strict TVD</td></tr>
          <tr><td>2,000-D Brusselator (2.88× CFL)</td><td>RK4 NaN @ Step 9</td><td><strong>0.44% err</strong></td><td>Formula A survived stably</td></tr>
          <tr><td>Neural ODE (dt=0.02)</td><td>BDF 6.4 ms</td><td><strong>2.7 ms</strong></td><td>2.3× faster</td></tr>
        </tbody>
      </table>
    </div>
    <div style="display:flex; flex-direction:column; gap:3.5mm;">
      <div class="frame frame-contain" style="height:82mm;"><img src="{img_uri('pratyaksh_3d_state.png')}" /></div>
      <div class="frame frame-contain" style="height:64mm;"><img src="{img_uri('pratyaksh_dendrite.png')}" /></div>
      <div class="caption">49,152-ODE solid-state lithium dendrite morphology &amp; 3D reaction-diffusion state.</div>
    </div>
  </div>
  <div class="footer"><span>MAIN 03 · VERIFIED BENCHMARKS</span><span>PAGE 07 / 12</span></div>
</section>

<!-- PAGE 8: MAIN 04 — CHAKRA -->
<section class="page light">
  <div class="topbar">
    <div class="left"><span class="accent mono">MAIN 04</span><strong>CHAKRA — Leak-Audited Mule Detection &amp; .lipi ZK Swarm</strong></div>
    <span class="badge badge-green">PSB HACKATHON · BOI × IIT HYDERABAD</span>
  </div>
  <div class="grid-60-40" style="flex:1;">
    <div style="display:flex; flex-direction:column; gap:3.5mm;">
      <h2>Neural-Symbolic Fraud Engine &amp; Zero-Knowledge Blackboard</h2>
      <p>Co-built with <strong>Sanskar Raj</strong>. Targets extreme class imbalance (<strong>81 mules / 9,082 accounts = 0.89%</strong>) via dual-mode CatBoost v10 after a verified <strong>103-column leakage purge</strong> (29 hardcoded post-alert <span class="mono">F3895–F3923</span> columns + 3 semantic + 71 statistical leaks → <strong>651 clean features</strong>).</p>
      <div class="kpi-row">
        <div class="kpi"><div class="v">0.9982</div><div class="k">10-Fold OOF AUROC</div></div>
        <div class="kpi"><div class="v">0.9481</div><div class="k">OOF AUPRC</div></div>
        <div class="kpi"><div class="v">2 FP</div><div class="k">Efficiency (97.22% Prec)</div></div>
        <div class="kpi"><div class="v">81 / 81</div><div class="k">Max-Mule Recall (100%)</div></div>
      </div>
      <div class="frame frame-contain" style="height:68mm;"><img src="{img_uri('chakra_roc.png')}" /></div>
      <div class="caption">Plot shows earlier v3 Red-Team ROC (Diffusion AUC 0.998 / DAE AUC 1.000 vs old 0.961). Table above reports final real-dataset v10 audit (10-Fold 5×2 CV, top signal <span class="mono">F3811</span> AUROC 0.8273).</div>
    </div>
    <div style="display:flex; flex-direction:column; gap:3.5mm;">
      <div class="card" style="background:#0B0E14; color:#DCE2EE;">
        <div class="mono accent" style="font-size:6.5pt; margin-bottom:2mm;">7-AGENT ZERO-KNOWLEDGE .LIPI BLACKBOARD (~80% FEWER TOKENS)</div>
        <pre class="code" style="border:none; padding:0; background:transparent; font-size:6.6pt;">[SECURITY_VAULT_STATE]
entity_alias  = [ENT_0419]  # Raw PII isolated
account_alias = [ACC_109]
pii_exposed   = false

[PREDICTION_MATRIX]
model         = CatBoost_v10_DualMode
oof_auroc     = 0.9982 | fp_eff = 2

[SHAP_ATTENTION_WEIGHTS]
++F3811_TOT_TXNAMT_L7D  = 0.35
++F3805_TOT_TXNAMT_L14D = 0.24</pre>
      </div>
      <div class="card">
        <h3>Operating Modes (v10 Audit)</h3>
        <table>
          <thead><tr><th>Mode</th><th>Thr</th><th>Caught</th><th>FP</th><th>F1</th></tr></thead>
          <tbody>
            <tr><td>Efficiency</td><td class="mono">0.3900</td><td class="mono">70 / 81</td><td class="mono"><strong>2</strong></td><td class="mono">0.9150</td></tr>
            <tr><td>Max-Mule</td><td class="mono">0.0040</td><td class="mono"><strong>81 / 81</strong></td><td class="mono">806</td><td class="mono">0.1674</td></tr>
          </tbody>
        </table>
      </div>
      <div class="note"><strong>Honest Audit Note:</strong> Earlier v3 submission tested TabDDPM synthesis (AUROC 0.9906 → 0.9957). Final metrics above are taken verbatim from local <span class="mono">v10_complete_model_and_feature_audit.md</span> on the real 9,082-row dataset.</div>
    </div>
  </div>
  <div class="footer"><span>MAIN 04 · CHAKRA · PRATYAKSH RAJ &amp; SANSKAR RAJ</span><span>PAGE 08 / 12</span></div>
</section>

<!-- PAGE 9: MAIN 05 — DHUN -->
<section class="page dark">
  <div class="topbar">
    <div class="left"><span class="accent mono">MAIN 05</span><strong>Dhun / SonicLink — Zero-Hardware Acoustic Modem</strong></div>
    <span class="badge badge-green">4/4 PROFILES PASS · 44.1 &amp; 48 kHz</span>
  </div>
  <div style="display:flex; flex-direction:column; gap:4mm; flex:1;">
    <div class="grid-60-40">
      <div>
        <h2>Data Over Thin Air with Goertzel DSP</h2>
        <p class="muted">Transmits UTF-8 text &amp; URLs between Mac and Phone speakers/mics using <strong>Dual-Tone 16-MFSK</strong>, raised-cosine Hann windowing, 256-sample sliding <strong>Goertzel filter banks</strong>, and <strong>CRC-16-CCITT</strong> (<span class="mono">0x1021</span>). Playable live Web Audio demo built right into the portfolio website.</p>
      </div>
      <div class="card">
        <div class="mono accent" style="font-size:6.4pt; margin-bottom:1mm;">PIVOT: HC-SR04 → PURE WEB AUDIO DSP</div>
        <p style="font-size:7.2pt;">Arduino HC-SR04 rangefinders locked bursts to 8 cycles and blocked <span class="mono">pulseIn()</span> for 16 ms. Moving the PHY to Web Audio unlocked cross-platform Safari/Chrome HTTPS transfer with zero extra hardware.</p>
      </div>
    </div>
    <svg viewBox="0 0 760 92" style="width:100%; background:#0B0E14; border:0.3mm solid rgba(216,168,92,0.35); border-radius:2mm;">
      <g font-family="SF Mono, Menlo, monospace" font-size="10.5" text-anchor="middle">
        <rect x="12" y="24" width="76" height="44" rx="4" fill="#141923" stroke="#525866"/><text x="50" y="44" fill="#9AA0AD">40 ms</text><text x="50" y="58" fill="#9AA0AD">SILENCE</text>
        <rect x="96" y="24" width="66" height="44" rx="4" fill="#1D2636" stroke="#56CEE0"/><text x="129" y="44" fill="#56CEE0">SYNC 1</text><text x="129" y="58" fill="#CBD1DC">16.8 kHz</text>
        <rect x="170" y="24" width="66" height="44" rx="4" fill="#1D2636" stroke="#56CEE0"/><text x="203" y="44" fill="#56CEE0">SYNC 2</text><text x="203" y="58" fill="#CBD1DC">19.35 kHz</text>
        <rect x="244" y="24" width="58" height="44" rx="4" fill="#2A2215" stroke="#D8A85C"/><text x="273" y="44" fill="#D8A85C">SOF</text><text x="273" y="58" fill="#CBD1DC">16.95 k</text>
        <rect x="310" y="24" width="102" height="44" rx="4" fill="#182722" stroke="#38C985"/><text x="361" y="44" fill="#38C985">HEADER 4 B</text><text x="361" y="58" fill="#CBD1DC">0x53 · 0x11 · Len</text>
        <rect x="420" y="24" width="152" height="44" rx="4" fill="#1C2230" stroke="#F0ECE3"/><text x="496" y="44" fill="#F0ECE3">PAYLOAD (N Bytes)</text><text x="496" y="58" fill="#D8A85C">Dual-Tone Band A+B</text>
        <rect x="580" y="24" width="90" height="44" rx="4" fill="#2A2215" stroke="#D8A85C"/><text x="625" y="44" fill="#D8A85C">CRC-16</text><text x="625" y="58" fill="#CBD1DC">2 B · 0x1021</text>
        <rect x="678" y="24" width="70" height="44" rx="4" fill="#1D2636" stroke="#56CEE0"/><text x="713" y="44" fill="#56CEE0">EOF</text><text x="713" y="58" fill="#CBD1DC">19.45 k</text>
      </g>
    </svg>
    <div class="frame frame-contain-dark" style="height:56mm;"><img src="{img_uri('dhun_spectrogram.png')}" /></div>
    <div class="grid-2" style="flex:1;">
      <div class="card">
        <h3>Verified Multi-Rate Benchmark (<span class="mono">MAKER_PORTFOLIO.md</span>)</h3>
        <table>
          <thead><tr><th>Profile</th><th>44.1 kHz</th><th>48 kHz</th><th>Band (Hz)</th><th>Status</th></tr></thead>
          <tbody>
            <tr><td class="mono">high_speed</td><td>29.3 B/s</td><td>29.3 B/s</td><td>17,400–19,700</td><td><span class="badge badge-green">PASS</span></td></tr>
            <tr><td class="mono">turbo</td><td>36.2 B/s</td><td>36.2 B/s</td><td>17,350–19,775</td><td><span class="badge badge-green">PASS</span></td></tr>
            <tr><td class="mono">robust</td><td>17.3 B/s</td><td>17.3 B/s</td><td>17,450–19,625</td><td><span class="badge badge-green">PASS</span></td></tr>
            <tr><td class="mono">audible</td><td>21.6 B/s</td><td>21.6 B/s</td><td>1,800–3,450</td><td><span class="badge badge-green">PASS</span></td></tr>
          </tbody>
        </table>
      </div>
      <div class="card">
        <div class="mono cyan" style="font-size:6.4pt; margin-bottom:1.5mm;">CLI + LIVE SOUNDTRACK SIGNATURE</div>
        <pre class="code" style="font-size:6.7pt;">node cli.js encode "MAKER PORTFOLIO 2026" --profile high_speed
[RESULT] Decoded From WAV:
  - CRC-16 Status : PASS (0x4E3F)
  - Decoded Text  : "MAKER PORTFOLIO 2026"</pre>
        <p class="muted" style="font-size:7pt; margin-top:2mm;">Live <span class="mono">modem-config.js</span> streamlines to Ultrasonic (16.8–19.45 kHz, 285 bps) &amp; Audible Demo (1.4–3.8 kHz, 230 bps). Authentic packet chime is mixed into the portfolio video.</p>
      </div>
    </div>
  </div>
  <div class="footer"><span>MAIN 05 · DHUN / SONICLINK · LIVE WEB AUDIO SYNTHESIZER ON WEBSITE</span><span>PAGE 09 / 12</span></div>
</section>

<!-- PAGE 10: SECONDARY HIGHLIGHTS — DHARA & SAMVAAD -->
<section class="page light">
  <div class="topbar">
    <div class="left"><span class="accent mono">SECONDARY</span><strong>Dhara (Overview + .lipi Examples) &amp; Samvaad</strong></div>
    <span class="badge badge-cyan">PRIVATE REPOS · CONCISE SUMMARIES</span>
  </div>
  <div class="grid-2" style="flex:1; align-items:stretch;">
    <div class="card" style="display:flex; flex-direction:column; gap:3mm;">
      <div class="frame" style="height:64mm;"><img src="{img_uri('dhara_wildfire.jpg')}" /></div>
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <h3>Dhara &amp; .lipi DSL</h3>
        <span class="badge badge-brass">PRIVATE REPO</span>
      </div>
      <p style="font-size:7.6pt;">Planetary geospatial intelligence interface built around <strong>.lipi</strong> (LiPi-DSL, Sanskrit <em>lipi</em> = "script") — describing satellite layers, live REST feeds, and 3D overlays concisely without nested JSON. Only a high-level summary is shared publicly; <strong>Dhara's source repository is intentionally omitted.</strong></p>
      <pre class="code" style="font-size:6.3pt;"># projects/secondary/01-dhara-and-lipi-dsl/examples/wildfire_vectors.lipi
[META]   ID=wildfire_vectors | DOMAIN=Environment | VERSION=2
[SOURCE] PROVIDER=REST | API=https://eonet.gsfc.nasa.gov/api/v3/events
[RENDER] TYPE=POLYLINE | COLOR=#ff4500 | OPACITY=0.7 | PICKABLE=true</pre>
      <p class="mono muted" style="font-size:6.5pt;">Also includes standalone pratyaksh_showcase.lipi example.</p>
    </div>
    <div class="card" style="display:flex; flex-direction:column; gap:3mm;">
      <div class="frame" style="height:64mm;"><img src="{img_uri('samvad_brandkit.jpg')}" /></div>
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <h3>Samvaad</h3>
        <span class="badge badge-cyan">v1.0.16 · ANDROID / WEB</span>
      </div>
      <p style="font-size:7.6pt;">Minimalist real-time messaging platform (<em>"Clarity in every conversation"</em>) engineered with <strong>React, TypeScript, Tailwind v4, Firebase</strong>, and <strong>Capacitor 6 Android</strong>. Optimized for low-end <strong>2 GB RAM</strong> phones with typing indicators, read receipts, polls, voice/file/location messages, communities, and QR pairing.</p>
      <table>
        <tbody>
          <tr><td class="muted">OTA Releases</td><td class="mono">13+ bundles (v1.0.3 → v1.0.16)</td></tr>
          <tr><td class="muted">Delivery Proxy</td><td class="mono">Cloudflare Worker (permanent APK)</td></tr>
          <tr><td class="muted">Source Repo</td><td class="mono">Private (overview only)</td></tr>
        </tbody>
      </table>
    </div>
  </div>
  <div class="footer"><span>SECONDARY HIGHLIGHTS · DHARA (NO REPO LINK) &amp; SAMVAAD</span><span>PAGE 10 / 12</span></div>
</section>

<!-- PAGE 11: OTHER PROJECTS (I) -->
<section class="page dark">
  <div class="topbar">
    <div class="left"><span class="muted mono">OTHER PROJECTS</span><strong>Extended Archive — Discovery, Engines &amp; Physics</strong></div>
    <span class="badge badge-muted">STORED IN projects/other/</span>
  </div>
  <div class="grid-3" style="flex:1;">
    <div class="card"><div class="frame frame-contain" style="height:50mm; margin-bottom:2.5mm;"><img src="{img_uri('buddha_arenas.png')}" /></div><h3>Project Buddha</h3><p class="muted" style="font-size:7pt;">137 Lie algebras (||J||₁=0), BdG Pairformer, Rust→C++17 Omni-Compiler, n=480 N3IL witness, 8.56× lossless compression, M2 Metal nozzle OBJ.</p></div>
    <div class="card"><div class="frame" style="height:50mm; margin-bottom:2.5mm;"><img src="{img_uri('apex_pathtraced.jpg')}" /></div><h3>ApexHorizon (Swift 6 / Metal 3)</h3><p class="muted" style="font-size:7pt;">7,726 LOC ray-traced driving engine linked to Pratyaksh C++20 ODEs; 16 spp path tracer, Nanite culling, Lumen-style GI, AVFAudio V8/V12.</p></div>
    <div class="card"><div class="frame frame-contain" style="height:50mm; margin-bottom:2.5mm;"><img src="{img_uri('omnisim_pinn3d.png')}" /></div><h3>OmniSim</h3><p class="muted" style="font-size:7pt;">.lipi-driven D2Q9/D3Q19 LBM, Mach 15 Rusanov bow shock (4,991 K), 3D Ethier-Steinman PINN (~1.4% L2). Includes rocket_reentry.lipi.</p></div>
    <div class="card"><div class="frame" style="height:46mm; margin-bottom:2.5mm;"><img src="{img_uri('fjord_golden.jpg')}" /></div><h3>Fjord Golden Hour (WebGPU)</h3><p class="muted" style="font-size:7pt;">WebGPU TSL 250k-droplet erosion &amp; planar water. Archived alongside Wild Horizon (64 km²) &amp; MAAYAA rainforest (6,836 LOC).</p></div>
    <div class="card"><div class="frame frame-contain" style="height:46mm; margin-bottom:2.5mm;"><img src="{img_uri('rocket_shapes.png')}" /></div><h3>Rocket Geometry Research</h3><p class="muted" style="font-size:7pt;">Parametric equal-volume (~50.3 m³) airframe comparison — Sears-Haack achieves lowest wetted area (100.6 m²).</p></div>
    <div class="card"><div class="frame frame-contain" style="height:46mm; margin-bottom:2.5mm;"><img src="{img_uri('wave_onn.png')}" /></div><h3>Wave-State AI (ONN)</h3><p class="muted" style="font-size:7pt;">Kuramoto Oscillatory Neural Network Ising solver. Archived alongside Fold-and-Cut Studio (Rodrigues rigid origami).</p></div>
  </div>
  <div class="footer"><span>OTHER PROJECTS (PART 1 / 2) · NOT IN MAIN SHOWCASE</span><span>PAGE 11 / 12</span></div>
</section>

<!-- PAGE 12: OTHER PROJECTS (II) & CLOSING -->
<section class="page light">
  <div class="topbar">
    <div class="left"><span class="muted mono">OTHER PROJECTS</span><strong>Cinema, Sensing Lab, Agents &amp; Closing Ledger</strong></div>
    <span class="badge badge-muted">21 TOTAL IN projects/other/</span>
  </div>
  <div class="grid-3" style="margin-bottom:4mm;">
    <div class="frame" style="height:46mm;"><img src="{img_uri('let_there_thumb.jpg')}" /></div>
    <div class="frame" style="height:46mm;"><img src="{img_uri('bihar_astrolabe.jpg')}" /></div>
    <div class="frame" style="height:46mm;"><img src="{img_uri('samurai_iaido.jpg')}" /></div>
  </div>
  <table style="margin-bottom:4.5mm;">
    <thead><tr><th style="width:52mm;">Group</th><th>Included Projects (all archived inside <span class="mono">projects/other/</span>)</th></tr></thead>
    <tbody>
      <tr><td><strong>Code-Generated Cinema</strong></td><td><strong>LET THERE</strong> (WebGPU 1080p60) · <strong>Bihar Chronicles</strong> (90s Cycles, 16 monuments) · <strong>Nature Explorer</strong> (11 Remotion MP4s) · <strong>Saya no Ha</strong> (48s Canvas Sumi-e) · <strong>Pāṭaliputra</strong> (Cycles → GLB)</td></tr>
      <tr><td><strong>Audio, Sensing &amp; Astro</strong></td><td><strong>AtmosDuo</strong> (dual-Mac NTP Atmos) · <strong>Predictive ANC</strong> (AR/LPC + NLMS) · <strong>8-App Sensor Suite</strong> (AcousticLiDAR 3D Pro, rPPG, EVM…) · <strong>AstroStation</strong> (Rust + 2× Drizzle) · <strong>NoSpeaker</strong> <em>(fork of a90.com)</em></td></tr>
      <tr><td><strong>Agents &amp; Hackathons</strong></td><td><strong>PAARTH Awakens</strong> (Rust 2024 notch + Three.js) · <strong>MayDay</strong> (TigerGraph + Lekh DSL) · <strong>Abhigyan</strong> (offline face/liveness) · <strong>AI Browser + MCP</strong> · <strong>AI Agent Passport</strong> · <strong>Reno Zoom</strong> · <strong>dLLM-CFD</strong> <em>(PoC)</em></td></tr>
    </tbody>
  </table>
  <div class="grid-2" style="flex:1;">
    <div class="card">
      <h3>Public Repositories &amp; Citations</h3>
      <p class="mono" style="font-size:7.3pt; line-height:1.75;">
        Portfolio · github.com/Pratyaksh3142/Projects-Pratyaksh-<br/>
        Pratyaksh · github.com/Pratyaksh3142/The-Pratyaksh-Framework<br/>
        Buddha    · github.com/Pratyaksh3142/The-Project-Buddha<br/>
        Abhigyan  · github.com/Pratyaksh3142/Abhigyan<br/>
        DOI Paper · doi.org/10.5281/zenodo.23012055<br/>
        <span class="muted">Dhara, Samvaad &amp; select builds kept private.</span>
      </p>
    </div>
    <div class="card" style="background:#0B0E14; color:#F0ECE3; border-color:#D8A85C; display:flex; flex-direction:column; justify-content:space-between;">
      <div>
        <div class="mono accent" style="font-size:6.6pt; letter-spacing:0.16em;">2027 NEXT HORIZONS</div>
        <h3 style="font-size:12pt; color:#F0ECE3; margin-top:1.5mm;">From Verified Prototypes to Tape-Out</h3>
        <p style="font-size:7.3pt; color:#CBD1DC; margin-top:1.5mm;">Complete BPW34 ×3 + LM324N ×15 matrix on PRADYUT 3×3 · Sign off <span class="mono">tt_um_pradyut_tiny</span> SKY130 GDSII · Expand formal Pratyaksh &amp; CHAKRA evaluations.</p>
      </div>
      <div style="display:flex; justify-content:space-between; align-items:end; border-top:0.25mm solid rgba(216,168,92,0.4); padding-top:2.5mm;">
        <div class="display" style="font-size:22pt;">PRATYAKSH RAJ</div>
        <div class="mono muted" style="font-size:6.4pt; text-align:right;">Dec 2026 · Audited Edition</div>
      </div>
    </div>
  </div>
  <div class="footer"><span>END OF DOSSIER · PRATYAKSH RAJ MAKER PORTFOLIO 2026</span><span>PAGE 12 / 12</span></div>
</section>

</body>
</html>
"""


def main():
    html = build_html()
    OUT_HTML.write_text(html, encoding="utf-8")
    OUT_PDF.parent.mkdir(parents=True, exist_ok=True)
    DOCS_PDF.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run([
        CHROME, "--headless=new", "--disable-gpu", "--no-sandbox",
        "--no-pdf-header-footer", "--print-to-pdf-no-header",
        f"--print-to-pdf={OUT_PDF}", "--allow-file-access-from-files",
        OUT_HTML.as_uri(),
    ], check=True)
    shutil.copy2(OUT_PDF, DOCS_PDF)
    print(f"PDF rebuilt: {OUT_PDF} ({OUT_PDF.stat().st_size/(1024*1024):.2f} MB)")


if __name__ == "__main__":
    main()
