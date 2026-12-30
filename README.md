# Pratyaksh Raj — Maker Portfolio 2026

> Interactive 3D web archive, 1080p showcase reel, and 18-page A4-landscape engineering monograph compiling **27 locally audited builds** across mathematics, photonic hardware, synthesizable SystemVerilog silicon, an invented multi-domain DSL (`.lipi`), acoustic DSP, Swift 6 / Metal 3 ray tracing, and code-generated cinema.

## Highlights

- **Interactive 3D Artifact Stage (React Three Fiber + Three.js)** — Orbit and inspect real engineered CAD/simulation meshes directly in the browser:
  - `PRADYUT 3×3 V3` (`pradyut_v3_assembled.glb` / `pradyut_v3_exploded.glb` live toggle)
  - `PRADYUT-SoC Die` (`pradyut_soc_floorplan.glb` — Yosys 0.72 proportional conceptual floorplan, *not* signed-off GDSII)
  - `Buddha Rocket Nozzle` (`buddha_rocket_nozzle.obj` — exported by `buddha_metal_discovery.py` on Apple M2 Metal)
  - `Floor-557 Bridge` (`buddha_bridge_shell.obj`)
- **Live Interactive Labs**:
  - **Pratyaksh-II vs Classical RK4** stiff Van der Pol ODE stability arena (`src/labs/PratyakshOdeLab.tsx`)
  - **Dhun / SonicLink** playable Web Audio API Dual-Tone 16-MFSK synthesizer using exact `modem-config.js` constants & CRC-16-CCITT (`src/labs/DhunModemLab.tsx`)
  - **`.lipi` DSL (LiPi-DSL)** live INI compiler & AST inspector across Dhara, CHAKRA, and OmniSim (`src/labs/LipiDslLab.tsx`)
- **Scroll Choreography** — Lenis smooth scrolling synchronized with GSAP ScrollTrigger (pinned horizontal Cinema gallery, scrubbed ethos statement, curtain plate reveals, parallax insets, top reading progress hairline, floating section rail).
- **100 s Showcase Reel (`public/media/maker_reel.mp4`)** — 1920×1080 @ 30fps, original 48 kHz stereo score + embedded audible Dhun 16-MFSK packet burst (`"PRATYAKSH 2026"`).
- **18-Page Print Dossier (`public/media/Pratyaksh_Raj_Maker_Portfolio.pdf`)** — Vector HTML/SVG → headless Chrome A4 landscape monograph, visually verified page-by-page.

## Flagship Builds Included

| Domain | Project | Verified Highlight |
| :--- | :--- | :--- |
| Math & AI | **The Pratyaksh Framework** | `DOI: 10.5281/zenodo.23012055`, 5 Lean 4.34.1 theorems, 131.5× faster 3D PDE |
| Math & AI | **Project Buddha** | 137 Lie algebras (`‖J‖₁ = 0`), 8.56× lossless compression, `n=480` N3IL witness |
| Optics | **PRADYUT 3×3** | **9,771,632 / 9,771,632 optical bits (0 errors)** over bare Red LED + 100 kΩ (393.20 kbps) |
| Silicon | **PRADYUT-SoC ASIC** | 12 SystemVerilog modules, `121/121` Verilator/Icarus PASS, `17,474` Full / `13,957` Tiny Yosys cells |
| Geospatial & DSL | **Dhara / `.lipi` DSL** | Overview only (source repo private); standalone `.lipi` examples in [`projects/05-dhara-and-lipi-dsl/examples/`](./projects/05-dhara-and-lipi-dsl/examples/) |
| Audio DSP | **Dhun / SonicLink** | Dual-Tone 16-MFSK near-ultrasonic modem (`4/4` profiles PASS at 44.1 & 48 kHz) |
| 3D Engine | **ApexHorizon** | Custom Swift 6 + Metal 3 ray-traced driving engine (`7,726` LOC) linked to Pratyaksh C++20 ODEs |
| Cinema | **LET THERE / Bihar Chronicles / Nature Explorer / Saya no Ha** | WebGPU 1080p60, Blender Cycles 90s, 11 Remotion MP4s, pure Canvas 2D Sumi-e |

## Tier Structure

1. **Main Projects (`projects/main/`)**: **PRADYUT 3×3**, **PRADYUT-SoC ASIC**, **The Pratyaksh Framework**, **CHAKRA**, and **Dhun / SonicLink**.
2. **Secondary Highlights (`projects/secondary/`)**: **Dhara & `.lipi` DSL** *(overview only, no Dhara repo linked — includes standalone `.lipi` examples)* and **Samvaad** *(`v1.0.16`, private repo)*.
3. **Other Projects (`projects/other/`)**: All remaining **21 builds** (Project Buddha, ApexHorizon, cinema films, OmniSim, sensing apps, agents, etc.), neatly separated from the main showcase.

- **Standalone `.lipi` examples:**
  - [`wildfire_vectors.lipi`](./projects/secondary/dhara-and-lipi-dsl/examples/wildfire_vectors.lipi)
  - [`pratyaksh_showcase.lipi`](./projects/secondary/dhara-and-lipi-dsl/examples/pratyaksh_showcase.lipi)
  - [`rocket_reentry.lipi`](./projects/other/omnisim/examples/rocket_reentry.lipi)

## Run Locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs static bundle to dist/
npm run preview  # previews production build
```

## Honesty & Attribution Policy

Every claim, metric, caveat, failed benchmark, conceptual render, upstream fork (`NoSpeaker`), and pending hardware roadmap item (`BPW34` photodiodes, cloud SKY130 GDSII) is labeled explicitly. No personal IDs, private emails, or secrets are included.
