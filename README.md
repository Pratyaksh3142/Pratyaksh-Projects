# Pratyaksh Raj — Maker Portfolio 2026

> **Live Site:** https://pratyaksh-raj.web.app · Interactive 3D web archive, 1080p showcase reel, and 12-page A4-landscape engineering monograph compiling **28 locally audited builds** (`5 Main` · `2 Secondary` · `21 Other`) across photonics, synthesizable SystemVerilog silicon, curvature-damped ODE solvers, leak-audited fraud AI, an invented multi-domain DSL (`.lipi`), acoustic DSP, Swift 6 / Metal 3 ray tracing, and code-generated cinema.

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
- **Scroll & 3D Choreography** — Lenis smooth scrolling synchronized with GSAP ScrollTrigger, white-signal-red hardware palette (`Chivo` + `Chivo Mono`), orbital point-cloud particle geometry & telemetry tethers, sinusoidal dot-matrix signal band, and pinned horizontal Cinema gallery.
- **100 s Showcase Reel (`public/media/maker_reel.mp4`)** — 1920×1080 @ 30fps, original 48 kHz stereo score + embedded audible Dhun 16-MFSK packet burst (`"PRATYAKSH 2026"`).
- **12-Page Print Dossier (`public/media/Pratyaksh_Raj_Maker_Portfolio.pdf`)** — Vector HTML/SVG → headless Chrome A4 landscape monograph, visually verified 12/12 spreads.

## Tier Structure (`projects/`)

1. **Main Projects (`projects/main/`)**: **PRADYUT 3×3**, **PRADYUT-SoC ASIC**, **The Pratyaksh Framework**, **CHAKRA**, and **Dhun / SonicLink**.
2. **Secondary Highlights (`projects/secondary/`)**: **Dhara & `.lipi` DSL** *(overview only, no Dhara repo linked — includes standalone `.lipi` examples)* and **Samvaad** *(`v1.0.16`, private repo)*.
3. **Other Projects (`projects/other/`)**: All remaining **21 builds** (Project Buddha, ApexHorizon, cinema films, OmniSim, sensing apps, agents, etc.), neatly separated from the main showcase.

- **Standalone `.lipi` examples:**
  - [`wildfire_vectors.lipi`](./projects/secondary/01-dhara-and-lipi-dsl/examples/wildfire_vectors.lipi)
  - [`pratyaksh_showcase.lipi`](./projects/secondary/01-dhara-and-lipi-dsl/examples/pratyaksh_showcase.lipi)
  - [`rocket_reentry.lipi`](./projects/other/omnisim/examples/rocket_reentry.lipi)

See [`projects/README.md`](./projects/README.md) for the full indexed table.

## Run Locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs static bundle to dist/
npm run preview  # previews production build
```

## Honesty, Privacy & Attribution Policy

Every claim, metric, caveat, failed benchmark (`CYC=4` turbo sweep), conceptual render (`PRADYUT-SoC` floorplan, `dhara_hud.jpg`), source-derived schematic (explicitly labeled when no capture exists), upstream fork (`NoSpeaker`), earlier-vs-final audit note (`CHAKRA` v3 plot vs v10 metrics), and pending hardware roadmap item (`BPW34` photodiodes, cloud SKY130 GDSII) is labeled explicitly. **Dhara** and **Samvaad** source repositories remain strictly private — zero private code, repo links, credentials, or personal IDs are published.
