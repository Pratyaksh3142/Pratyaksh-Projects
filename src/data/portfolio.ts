export type BuildCategory =
  | 'All'
  | 'Math & AI'
  | 'Silicon & Optics'
  | 'Geospatial & DSL'
  | 'Audio & Sensing'
  | 'Communication'
  | '3D & Engines'
  | 'Cinema'
  | 'Systems & Agents';

export type EvidenceTier =
  | 'HW VERIFIED'
  | 'RTL VERIFIED'
  | 'FORMALLY PROVEN'
  | 'PUBLISHED DOI'
  | 'LIVE ENGINE'
  | 'SIMULATED'
  | 'PROTOTYPE'
  | 'ATTRIB. FORK';

export type TierGroup = 'main' | 'secondary' | 'other';

export interface ProjectItem {
  id: string;
  name: string;
  tagline: string;
  category: Exclude<BuildCategory, 'All'>;
  tier: EvidenceTier;
  tierGroup: TierGroup;
  date: string;
  headlineMetric: string;
  headlineLabel: string;
  summary: string;
  architecture: string[];
  metrics: { label: string; value: string }[];
  images: string[];
  codeSnippet?: { title: string; lang: string; body: string };
  caveat?: string;
  repoUrl?: string;
  videoTimestamp?: number;
}

export const VIDEO_CHAPTERS = [
  { label: 'Title', time: 0.0, code: '00' },
  { label: 'Pratyaksh Framework', time: 5.5, code: '01' },
  { label: 'Project Buddha', time: 16.0, code: '02' },
  { label: 'PRADYUT 3×3', time: 22.5, code: '03' },
  { label: 'PRADYUT-SoC RTL', time: 34.0, code: '04' },
  { label: 'Dhara / .lipi DSL', time: 41.5, code: '05' },
  { label: 'Dhun Modem', time: 48.0, code: '06' },
  { label: 'ApexHorizon', time: 58.5, code: '07' },
  { label: 'Cinema', time: 67.8, code: '08' },
  { label: 'Systems', time: 91.5, code: '09' },
];

export const PROJECTS: ProjectItem[] = [
  // ═══════════════════════════════════════════════════════════════
  // MAIN FLAGSHIPS — PRADYUT, Pratyaksh Framework, CHAKRA, Dhun
  // ═══════════════════════════════════════════════════════════════
  {
    id: 'pradyut-photonic',
    name: 'PRADYUT 3×3 Photonic Processor',
    tagline: 'Physical optical matrix-vector multiplier & 4K LED optical link',
    category: 'Silicon & Optics',
    tier: 'HW VERIFIED',
    tierGroup: 'main',
    date: 'Dec 8 – 28, 2026',
    headlineMetric: '9,771,632',
    headlineLabel: 'Bits Over Bare LED · 0 Errors',
    summary:
      'Complete physical, optical, mechanical, and embedded stack for a 180×180×54 mm superellipse 3×3 binary optical matrix processor. Bare-metal ATmega328P firmware (int main(), 4,402 B Flash) drives 1 Mbps UART and 62.5 ns PORTD flips. Real hardware verified native 4K UHD NASA Blue Marble JPEG transfer over bare Red LED + 100 kΩ + 1.1 V ACBG at 393.20 kbps with exact SHA-256 match.',
    architecture: [
      '44 watertight STLs, 38 laser/CNC SVGs, 11 GLBs, 6 Blender scenes, 4 CuraEngine 5.14.1 plates (13h 56m, 435.6 g PLA)',
      'Swappable 75×25×1.2 mm microscope-slide weight masks (Ø4.4 mm apertures) feeding 9× PMMA optical fibers into 3 RX bundles',
      '33 .ino firmware sketches (4,240 LOC) incl. 1,024 B SRAM burst engine (2,048 packed slices) & Timer1 62.5 ns/tick profiler',
      '10-page Master Dossier PDF + 45 s Blender Cycles launch film + offline 3D exhibition HTML',
    ],
    metrics: [
      { label: '4K Optical Transfer', value: '393.20 kbps · 0 err' },
      { label: '48×48 Optical Burst', value: '2,304/2,304 (100%)' },
      { label: 'Bare-Metal UART', value: '1 Mbps (0.0% err)' },
      { label: 'SHA-256 Check', value: 'ffb0c3d2...ed4ef' },
      { label: 'Flash Footprint', value: '4,402 B / 1,081 B RAM' },
      { label: 'FDM Manufacturing', value: '44 STLs · 435.6 g' },
    ],
    images: [
      './assets/pradyut_hero.jpg',
      './assets/pradyut_4k_optical.jpg',
      './assets/pradyut_topdown.jpg',
      './assets/pradyut_glow.jpg',
      './assets/pradyut_blueprint.png',
      './assets/pradyut_lm324n.png',
    ],
    caveat:
      'Honest bench log: High-speed turbo CYC=4 (864.6 kbps) failed at 49.63% OK (4.92M bit errors) and is logged alongside passing sweeps. Current analog matrix state: LM324N ×15 amp seated awaiting Col 0 wiring; BPW34 photodiodes are roadmap.',
    videoTimestamp: 22.5,
  },
  {
    id: 'pradyut-soc',
    name: 'PRADYUT-SoC Optical ASIC',
    tagline: 'Synthesizable SystemVerilog 3×3 bit-sliced optical matrix accelerator',
    category: 'Silicon & Optics',
    tier: 'RTL VERIFIED',
    tierGroup: 'main',
    date: 'Dec 24, 2026',
    headlineMetric: '121 / 121',
    headlineLabel: 'Verilator & Icarus RTL PASS',
    summary:
      '12 zero-latch, zero-vendor-primitive SystemVerilog modules (2,862 LOC) implementing signed int32 dual-rail bit-sliced 3×3 matmul, 40-bit shift-add accumulators, 12-state FSM, Correlated Double Sampling, ABFP zero-bit-plane pruning (up to 4.00× speedup), and Wishbone/AXI4-Lite RISC-V Linux UIO wrapper — verified live inside a Verilator-driven 3D wireframe game.',
    architecture: [
      'Full ASIC target (pradyut_top_asic): 17,474 Yosys 0.72 cells (1 Mbps UART v2.0 + SPI Mode-0 + MCP3008/3204 ADC master)',
      'Compact Tiny target (pradyut_top_tiny): 13,957 cells (−20.1%), SPI-only for TinyTapeout SKY130 8×2 tile budget',
      'ABFP skips mask==3\'b000 bit-planes in 1 cycle: 4.00× core testbench speedup, 87.5% skipped on Q8 3D cube rotation',
      'Live PHOTON RUN 3D game computes SO(3) rotation cycle-by-cycle in libpradyut_rtl.dylib',
    ],
    metrics: [
      { label: 'Verilator 5.054 Core', value: 'PASS 121 / FAIL 0' },
      { label: 'Icarus Top (SPI/UART)', value: 'PASS 20 / FAIL 0' },
      { label: 'opu_host.py Diff', value: '12 / 12 bit-exact' },
      { label: 'C Mock-MMIO Driver', value: 'PASS 33 / FAIL 0' },
      { label: 'Yosys 0.72 Cells', value: '17,474 Full / 13,957 Tiny' },
      { label: 'PHOTON RUN Latency', value: '52,419 cyc (1.05 ms)' },
    ],
    images: [
      './assets/soc_die_hero.jpg',
      './assets/soc_synth_abfp.png',
      './assets/soc_rtl_game.jpg',
      './assets/soc_die_top.jpg',
      './assets/soc_waveform.png',
    ],
    caveat:
      '3D die render is a Yosys-proportional conceptual floorplan — NOT signed-off GDSII. Zero local .gds files exist; cloud TinyTapeout SKY130 OpenLane CI (gds.yaml, 25 MHz, 48% density) is configured.',
    videoTimestamp: 34.0,
  },
  {
    id: 'pratyaksh-framework',
    name: 'The Pratyaksh Framework',
    tagline: 'Matrix-free O(N) autonomous curvature-damped explicit ODE solver',
    category: 'Math & AI',
    tier: 'PUBLISHED DOI',
    tierGroup: 'main',
    date: 'Sep – Oct 2026',
    headlineMetric: '131.5×',
    headlineLabel: 'Faster 3D PDE vs Sparse Implicit',
    summary:
      'Single-header C++20 library (pratyaksh.hpp, 221 LOC) backed by SymPy CAS derivations, Zenodo preprint (10.5281/zenodo.23012055), and 5 machine-checked Lean 4.34.1 formal theorems. Eliminates dense Newton Jacobians and explicit stiffness explosions in CFD shocks, Neural ODEs, battery thermal runaway, and real-time physics.',
    architecture: [
      'v1 Formula A (O(h²) TVD): C_A = K4 − 2K3 + K2 with global Euclidean norm D(C, K1) = ||C||² / (||K1||² + 10⁻¹⁴)',
      'v2 Pratyaksh-II: dynamic mixed scale S_n = ||y|| + ||k1|| + ε, α=0.1, β=2.0, yielding O(h⁷) decoupled update error',
      'Lean 4.34.1 formally proves O(3) equivariance, norm/scale invariance, strictly positive denominator (≥6), and non-symplectic contraction',
      'Linked directly into ApexHorizon Swift 6 / Metal 3 engine for 10-state Pacejka vehicle physics',
    ],
    metrics: [
      { label: '3D PDE (N=15,625)', value: '2.13 ms (131.5×)' },
      { label: '49,152-ODE Battery', value: '8.57 ms (48×)' },
      { label: 'Dahlquist Re(z)=-1000', value: '|R(z)| = 1.0000' },
      { label: 'CFD Burgers Shock', value: '0.05 ms (10,265×)' },
      { label: 'Empirical Order', value: '3.9934' },
      { label: 'Formal Proofs', value: '5 Lean 4 Thms' },
    ],
    images: [
      './assets/pratyaksh_dahlquist.png',
      './assets/pratyaksh_scaling.png',
      './assets/pratyaksh_3d_state.png',
      './assets/pratyaksh_dendrite.png',
      './assets/pratyaksh_comet.png',
    ],
    codeSnippet: {
      title: 'Pratyaksh-II (12-Line Drop-In)',
      lang: 'python',
      body: `C = k4 - k3 - k2 + k1
scale = np.linalg.norm(y) + np.linalg.norm(k1) + 1e-12
C_hat = np.linalg.norm(C) / scale
D = (0.1 * C_hat) ** 2.0
y_next = y + (k1 + 2.0*k2 + 2.0*k3 + k4) / (6.0 + D)`,
    },
    caveat:
      'Audit note (from local full_audit_report.md): Hairer 1979 RAT and Peirce & Prevost (1986) full PDFs were not read during v1 drafting. Pratyaksh-II is asymptotically bounded (|R(z)|→1.0), not L-stable decay to 0 like Radau IIA.',
    repoUrl: 'https://github.com/Pratyaksh3142/The-Pratyaksh-Framework',
    videoTimestamp: 5.5,
  },
  {
    id: 'chakra',
    name: 'CHAKRA',
    tagline: 'Leak-audited mule detection & zero-knowledge .lipi multi-agent swarm',
    category: 'Systems & Agents',
    tier: 'PROTOTYPE',
    tierGroup: 'main',
    date: 'Jul – Aug 2026',
    headlineMetric: '0.9982',
    headlineLabel: '10-Fold OOF AUROC · Only 2 FP',
    summary:
      'Built with Sanskar Raj for the PSB Cybersecurity, Fraud & AI Hackathon (Bank of India × IIT Hyderabad). Detects rare money mule accounts (81 / 9,082 = 0.89%) using a dual-mode CatBoost v10 engine after a rigorous 103-column leakage purge (29 post-alert F3895–F3923 columns + 71 statistical leaks → 651 clean features), paired with TreeSHAP explanations, a Generative UI dashboard, and the 7-agent Zero-Knowledge .lipi blackboard keeping PII isolated as [ENT_XXXX] aliases.',
    architecture: [
      '103-column leak purge verified against Description.xlsx (3,925 → 3,820 candidates → 651 CatBoost + 18 domain hints)',
      '10-Fold Repeated Stratified CV (5×2) with in-fold SMOTENC; top real-time signal F3811 TOT_TXNAMT_L7D (AUROC 0.8273)',
      '7-agent .lipi Zero-Knowledge blackboard ([SECURITY_VAULT_STATE] → [PREDICTION_MATRIX] → [SHAP_ATTENTION_WEIGHTS] → [REGULATORY_APPROVAL]), cutting JSON tokens ~80%',
      '5-layer Edolus-inspired WebGL scrollytelling site with dynamic SHAP-driven Generative UI analyst workspace',
    ],
    metrics: [
      { label: 'OOF AUROC (10-Fold CV)', value: '0.9982 ± 0.0022' },
      { label: 'OOF AUPRC', value: '0.9481 ± 0.0297' },
      { label: 'Efficiency Mode (0.39)', value: '97.22% prec · 2 FP' },
      { label: 'Max-Mule Mode (0.004)', value: '81 / 81 (100% recall)' },
      { label: 'Leak Purge / Selected', value: '103 purged → 651 kept' },
      { label: 'Dataset (Real Verified)', value: '9,082 rows · 81 mules' },
    ],
    images: ['./assets/chakra_roc.png'],
    codeSnippet: {
      title: 'CHAKRA .lipi Zero-Knowledge Blackboard Protocol',
      lang: 'ini',
      body: `[SECURITY_VAULT_STATE]
entity_alias = [ENT_0419]
account_alias = [ACC_109]
pii_exposed_to_llm = false

[PREDICTION_MATRIX]
model = CatBoost_v10_DualMode
oof_auroc = 0.9982
mode_efficiency_fp = 2

[SHAP_ATTENTION_WEIGHTS]
++F3811_TOT_TXNAMT_L7D = 0.35
++F3805_TOT_TXNAMT_L14D = 0.24`,
    },
    caveat:
      'Co-built with Sanskar Raj for the PSB Hackathon (BOI × IIT Hyderabad). Metrics table reflects local v10_complete_model_and_feature_audit.md on the real 9,082-row dataset (81 mules). Note: chakra_roc.png plots the earlier v3 Red-Team experiment (Diffusion AUC 0.998 / DAE AUC 1.000 vs old 0.961).',
    videoTimestamp: 91.5,
  },
  {
    id: 'dhun-modem',
    name: 'Dhun / SonicLink',
    tagline: 'Zero-hardware near-ultrasonic Dual-Tone 16-MFSK acoustic modem',
    category: 'Audio & Sensing',
    tier: 'HW VERIFIED',
    tierGroup: 'main',
    date: 'Sep – Dec 2026',
    headlineMetric: '4 / 4 PASS',
    headlineLabel: 'Profiles at 44.1 & 48 kHz (CRC-16)',
    summary:
      'Air-gapped acoustic data modem transmitting UTF-8 text & URLs between Mac and Phone speakers/microphones using Dual-Tone 16-MFSK, Hann-windowed synthesis, 256-sample sliding Goertzel filter banks, and CRC-16-CCITT (0x1021). Pivoted cleanly from Arduino HC-SR04 hardware lock-in to pure Web Audio API DSP.',
    architecture: [
      'Frame: [40ms] → [Sync1] → [Sync2] → [SOF] → [Header 4B: 0x53, ver/type, len] → [Payload] → [CRC-16 2B] → [EOF]',
      'Dual-port HTTPS server (8443 SonicTX / 8444 SonicRX) with QR pairing + Node.js CLI (stream, encode, decode, bench)',
      'Captures raw audio with echoCancellation, noiseSuppression & autoGainControl all disabled for flat passband response',
      'Playable live Web Audio synthesizer embedded directly in the workbench below',
    ],
    metrics: [
      { label: 'high_speed Bench', value: '29.3 B/s (PASS)' },
      { label: 'turbo Bench', value: '36.2 B/s (PASS)' },
      { label: 'robust Bench', value: '17.3 B/s (PASS)' },
      { label: 'audible Bench', value: '21.6 B/s (PASS)' },
      { label: 'Ultrasonic Passband', value: '16.8 – 19.45 kHz' },
      { label: 'Error Check', value: 'CRC-16-CCITT 0x1021' },
    ],
    images: ['./assets/dhun_spectrogram.png'],
    codeSnippet: {
      title: 'Frame Checksum — modem-config.js',
      lang: 'js',
      body: `crc16(bytes) {
  let crc = 0xFFFF;
  for (let i = 0; i < bytes.length; i++) {
    crc ^= bytes[i] << 8;
    for (let j = 0; j < 8; j++)
      crc = (crc & 0x8000) ? ((crc << 1) ^ 0x1021) & 0xFFFF : (crc << 1) & 0xFFFF;
  }
  return crc;
}`,
    },
    videoTimestamp: 48.0,
  },

  // ═══════════════════════════════════════════════════════════════
  // SECONDARY HIGHLIGHTS — Dhara (overview only) & Samvaad
  // ═══════════════════════════════════════════════════════════════
  {
    id: 'dhara-lipi',
    name: 'Dhara & .lipi DSL',
    tagline: 'Planetary geospatial intelligence powered by an invented declarative language',
    category: 'Geospatial & DSL',
    tier: 'LIVE ENGINE',
    tierGroup: 'secondary',
    date: 'Apr – Jun 2026',
    headlineMetric: '.lipi DSL',
    headlineLabel: 'Shared Across Dhara · CHAKRA · OmniSim',
    summary:
      'Dhara is a geospatial multi-sensor intelligence platform built around .lipi (LiPi-DSL, Sanskrit lipi = "script") — an invented INI-style declarative language that unifies satellite data layers, vector overlays, and simulation specs in one human-auditable format. Source repository is intentionally kept private; standalone .lipi examples live in projects/secondary/01-dhara-and-lipi-dsl/examples/.',
    architecture: [
      'Declarative .lipi sections ([META], [SOURCE], [MAPPING], [RENDER]) keep data pipelines readable and compact',
      'Fuses satellite imagery, radar, elevation, and live REST event feeds onto an interactive 3D globe',
      'Same .lipi grammar extends cleanly to CHAKRA multi-agent blackboards and OmniSim physics simulations',
    ],
    metrics: [
      { label: 'Core Language', value: '.lipi (LiPi-DSL)' },
      { label: 'Systems Powered', value: 'Dhara · CHAKRA · OmniSim' },
      { label: 'Example Files', value: 'wildfire_vectors · pratyaksh_showcase' },
      { label: 'Source Repo', value: 'Private (overview only)' },
    ],
    images: ['./assets/dhara_phantom.jpg', './assets/dhara_wildfire.jpg', './assets/dhara_hud.jpg'],
    codeSnippet: {
      title: 'Example — projects/secondary/01-dhara-and-lipi-dsl/examples/wildfire_vectors.lipi',
      lang: 'ini',
      body: `[META]
ID=wildfire_vectors
NAME=Active Wildfires (EONET)
DOMAIN=Environment
VERSION=2

[SOURCE]
PROVIDER=REST
API=https://eonet.gsfc.nasa.gov/api/v3/events?status=open
METHOD=GET

[RENDER]
TYPE=POLYLINE
COLOR=#ff4500
OPACITY=0.7
PICKABLE=true`,
    },
    caveat:
      'High-level overview only — Dhara\'s actual repository and internals are intentionally kept private. dhara_hud.jpg is a visual HUD concept render.',
    videoTimestamp: 41.5,
  },
  {
    id: 'samvaad',
    name: 'Samvaad',
    tagline: 'Minimalist real-time mobile & web messaging platform built for clarity',
    category: 'Communication',
    tier: 'LIVE ENGINE',
    tierGroup: 'secondary',
    date: 'Jan – May 2026',
    headlineMetric: 'v1.0.16',
    headlineLabel: '13+ OTA Releases · Android & Web',
    summary:
      'Full-stack messaging application (“Clarity in every conversation”) engineered with React, TypeScript, Tailwind CSS v4, Firebase (Auth, Firestore, Push), and Capacitor Android. Designed to run smoothly on low-end 2 GB RAM devices with real-time chats, typing indicators, read receipts, polls, voice/file/location messages, communities, QR pairing, and live OTA updates via a Cloudflare Worker proxy.',
    architecture: [
      'React + TypeScript + Tailwind v4 + Framer Motion wrapped in Capacitor 6 Android native layer',
      'Firebase Auth (Email + Google Sign-In), Firestore real-time listeners, push notifications & security rules',
      'Cloudflare Worker proxy handling permanent B2-backed APK downloads without expired auth tokens',
      '@capgo/capacitor-updater OTA pipeline shipping 13+ incremental bundles (v1.0.3 → v1.0.16)',
    ],
    metrics: [
      { label: 'App Version', value: 'v1.0.16 (Android/Web)' },
      { label: 'OTA Releases', value: '13+ live zip bundles' },
      { label: 'Target Hardware', value: 'Low-end 2 GB RAM' },
      { label: 'Source Repo', value: 'Private (overview only)' },
    ],
    images: ['./assets/samvad_app_splash.jpg', './assets/samvad_app_add_contact.jpg', './assets/samvad_app_chat.jpg'],
    caveat:
      'Source repository is kept private. Minimalist brand system and technical summary shown from local project metadata.',
  },

  // ═══════════════════════════════════════════════════════════════
  // OTHER PROJECTS — Everything else neatly archived outside Main
  // ═══════════════════════════════════════════════════════════════
  {
    id: 'project-buddha',
    name: 'Project Buddha',
    tagline: 'Non-autoregressive AI discovery engine for math, physics & combinatorics',
    category: 'Math & AI',
    tier: 'LIVE ENGINE',
    tierGroup: 'other',
    date: 'Oct 1 – Nov 22, 2026',
    headlineMetric: '137',
    headlineLabel: 'Lie Algebras Discovered (||J||₁ = 0)',
    summary:
      'Multi-generation scientific discovery architecture spanning a Rust→C++17 Omni-Compiler (93–240 µs), Phase 0 Lean 4.35 skeleton, Phase 1 MCTS bootstrap (137 non-isomorphic Lie algebras in 5 hrs on Apple M2), v2.0 bilevel Pairformer + BdG autograd engine (6/6 physics benchmarks PASS), and v6–v19.5 MERA + Geodesic Flow + RAG Vault (1.205B params) tackling No-Three-in-a-Line, Erdős #36, lossless compression, Rubik\'s Cube, and supersonic nozzle CAD.',
    architecture: [
      'Tier 1: Discrete MCTS + Pairformer · Tier 2: Differentiable PyTorch BdG solver (<15 ms) · Tier 3: SymPy / PSLQ distiller',
      'Omni-Compiler AST transpiler injects Pratyaksh-II into native C++17 (-O3): Harmonic 118µs, VdP μ=100 210µs, Robertson 240µs',
      'Apple M2 Metal GPU exports smooth-normal rocket_nozzle_buddha_cad.obj plus 7 Floor-557 bridge evolution OBJs',
    ],
    metrics: [
      { label: 'No-Three-in-a-Line n=480', value: '729 / 960 (1.5188n)' },
      { label: 'Lossless Compression', value: '32,768 → 3,828 B (8.56×)' },
      { label: 'Rubik\'s Cube IDA*', value: '3.52× fewer nodes' },
      { label: 'Nozzle Defect (M2 Metal)', value: '4.056 → 0.103 (−97.5%)' },
      { label: '3D Navier-Stokes E*', value: '−98.76% (162.7 s)' },
      { label: 'v2.0 Benchmarks', value: '6 / 6 PASS' },
    ],
    images: ['./assets/buddha_arenas.png', './assets/buddha_no3_plot.png', './assets/buddha_rocket_profile.png', './assets/buddha_open_problems.png'],
    caveat: 'No-Three-in-a-Line sets are verified empirical witnesses (not an analytic proof). v15.1 X-ray self-audit flagged 3 inference-layer bugs.',
    repoUrl: 'https://github.com/Pratyaksh3142/The-Project-Buddha',
    videoTimestamp: 16.0,
  },
  {
    id: 'apex-horizon',
    name: 'ApexHorizon',
    tagline: 'Custom Swift 6 + Metal 3 ray-traced driving engine linked to Pratyaksh ODEs',
    category: '3D & Engines',
    tier: 'LIVE ENGINE',
    tierGroup: 'other',
    date: 'Nov 25 – 27, 2026',
    headlineMetric: '7,726 LOC',
    headlineLabel: 'Pure Swift 6 / Metal 3 · Zero SceneKit',
    summary:
      'Built from scratch for macOS 15+ using AppKit, Metal 3, MetalFX, AVFAudio, and GameController — zero RealityKit/SceneKit. Implements GPU nanite_cull_and_lod meshlets, TLAS/BLAS ray-traced soft shadows & Lumen-style 1-bounce GI, a 16 spp photo-mode Path Tracer, YCoCg Catmull-Rom TAA, procedural V8/V12 engine audio, and a C++20 bridge directly into Pratyaksh Framework ODE physics.',
    architecture: [
      '4,312 LOC Swift 6 · 2,399 LOC Metal 3 shaders (6 .metal files) · 1,015 LOC C/C++20 physics bridge',
      'GBuffer.metal → IBLAndClouds → LightingAndRT → PathTracer (16 spp) → PostProcess (YCoCg TAA + Bloom)',
      '10-state Pacejka tanh tire vehicle dynamics integrated with Pratyaksh Formula A / B denominator throttling',
    ],
    metrics: [
      { label: 'Hybrid RT Frame Rate', value: '41 FPS (142 clusters)' },
      { label: 'Photo Mode', value: '16 spp Path Tracer' },
      { label: 'Authored Code', value: '7,726 LOC' },
      { label: 'Vehicle Physics', value: '10-State Pratyaksh-B' },
    ],
    images: ['./assets/apex_pathtraced.jpg', './assets/apex_studio_gt.jpg', './assets/apex_chase_rt.jpg', './assets/apex_closeup.jpg'],
    videoTimestamp: 58.5,
  },
  {
    id: 'let-there',
    name: 'LET THERE (sonnet-creates)',
    tagline: 'Zero-dependency WebGPU + WGSL 60-second sci-fi film at 1080p60',
    category: 'Cinema',
    tier: 'LIVE ENGINE',
    tierGroup: 'other',
    date: 'Dec 5 – 8, 2026',
    headlineMetric: '1M Particles',
    headlineLabel: '1080p60 WebGPU + 32 Halton Subframes',
    summary:
      '18,758 total LOC rendering a real-time 60-second film driven by live code execution. Features 3-cascade 256² JONSWAP FFT ocean, 1M Toomre N-body particles, Roche-limit moon breakup, Rayleigh/Mie/Ozone aurora/nebula, and procedural 48 kHz −14.0 LUFS score.',
    architecture: ['5-pass WGSL pipeline (ocean_fft → world_raster → volumetric_raymarch → particles → post_and_text)'],
    metrics: [
      { label: 'Master Output', value: '1920×1080 @ 60 fps' },
      { label: 'Motion Blur', value: '32 Halton subframes' },
      { label: 'Loudness Target', value: '−14.0 LUFS' },
    ],
    images: ['./assets/let_there_thumb.jpg', './assets/let_there_sheet.jpg'],
    videoTimestamp: 67.8,
  },
  {
    id: 'bihar-chronicles',
    name: 'Bihar Chronicles',
    tagline: '90s Blender Cycles Metal/T4 architectural film of 16 monuments',
    category: 'Cinema',
    tier: 'LIVE ENGINE',
    tierGroup: 'other',
    date: 'Dec 17 – 27, 2026',
    headlineMetric: '16 Monuments',
    headlineLabel: 'Blender Cycles v1 → v5 Director\'s Cut',
    summary:
      'Architectural chronicle assembling 16 Bihar monuments (Astrolabe, Nalanda, Sasaram, Kumhrar, Bodh Gaya, Barabar, Vikramashila, Golghar…) course-by-course in Blender Cycles with interactive web-bihar Three.js viewer.',
    architecture: ['90.0 s 1080p24 Dark GoT master + 248.94 MB v5 .blend + 52 MB Draco GLB web viewer'],
    metrics: [
      { label: 'Master Film', value: '90.0 s · 1080p24' },
      { label: 'Monuments Built', value: '16 Procedural Sites' },
    ],
    images: ['./assets/bihar_astrolabe.jpg', './assets/bihar_nalanda.jpg', './assets/bihar_sasaram.jpg', './assets/bihar_kumhrar.jpg'],
    videoTimestamp: 73.3,
  },
  {
    id: 'nature-explorer',
    name: 'Nature Explorer Remotion Studio',
    tagline: 'Multi-style programmatic film factory (Remotion 4 + R3F + Anime.js)',
    category: 'Cinema',
    tier: 'LIVE ENGINE',
    tierGroup: 'other',
    date: 'Nov 24 – Dec 5, 2026',
    headlineMetric: '11 MP4 Films',
    headlineLabel: '25,432 Authored TS/TSX LOC',
    summary: 'Code-driven animation studio producing 11 finished 1080p films across 3D FPV nature, Kurzgesagt-style explainers, anime forest short, Ligne Claire, and pure-code Sumi-e / Risograph specimens.',
    architecture: ['Remotion 4.0.547 + React 19.3 + Three.js 0.187 + @react-three/fiber 9.8 + Anime.js 5'],
    metrics: [
      { label: 'Rendered Films', value: '11 × 1080p MP4' },
      { label: 'Authored Code', value: '25,432 TS/TSX LOC' },
    ],
    images: ['./assets/nature_sumie_shark.jpg', './assets/nature_risograph.jpg'],
    videoTimestamp: 83.3,
  },
  {
    id: 'samurai-sumie',
    name: 'Saya no Ha · The Sheathed Blade',
    tagline: 'Pure HTML5 Canvas 2D + Web Audio 48s Sumi-e ink-wash short',
    category: 'Cinema',
    tier: 'LIVE ENGINE',
    tierGroup: 'other',
    date: 'Oct 23, 2026',
    headlineMetric: '4,420 LOC',
    headlineLabel: 'Zero Deps · Pure Canvas + Web Audio',
    summary: 'Bilingual 4-act animated samurai short with multi-pass procedural Sumi-e brush strokes, offscreen washi paper texture, and synthesized shakuhachi/taiko/blade-clash audio.',
    architecture: ['cinematics.js (2,216L), sumie.js (684L), audio.js (544L), zero image assets'],
    metrics: [
      { label: 'Runtime', value: '~48 s · 4 Acts' },
      { label: 'External Assets', value: '0 (100% Code)' },
    ],
    images: ['./assets/samurai_iaido.jpg', './assets/samurai_stillness.jpg'],
    videoTimestamp: 87.5,
  },
  {
    id: 'pataliputra',
    name: 'Pāṭaliputra · Ganga Sky Leviathan',
    tagline: 'Ancient Mauryan riverfront sculpted in Cycles → Draco GLB → Three.js',
    category: 'Cinema',
    tier: 'LIVE ENGINE',
    tierGroup: 'other',
    date: 'Dec 18, 2026',
    headlineMetric: '280×280 m',
    headlineLabel: 'Cycles Baked GLB + 26-Bone Airavata',
    summary: 'Interactive Vite + Three.js 0.187 world featuring Rajghat ghats, Ashokan pillars, 28 courtyard houses, Gangetic river dolphin, and winged white elephant Airavata.',
    architecture: ['3,666L Blender Python sculpt/bake scripts + 1,844L Three.js/GLSL/WebAudio frontend'],
    metrics: [
      { label: 'City Mesh', value: '6.3 MB Draco GLB' },
      { label: 'Airavata Rig', value: '26-Bone Armature' },
    ],
    images: ['./assets/pataliputra_airavata.jpg', './assets/pataliputra_dolphin.jpg'],
  },
  {
    id: 'omnisim',
    name: 'OmniSim Physics Simulator',
    tagline: '.lipi-driven LBM aerodynamics, Mach 15 shocks & 3D Navier-Stokes PINNs',
    category: '3D & Engines',
    tier: 'SIMULATED',
    tierGroup: 'other',
    date: 'Sep 2 – 25, 2026',
    headlineMetric: '~1.4% L2',
    headlineLabel: '3D Ethier-Steinman PINN Flow Error',
    summary: 'Universal first-principles physics engine driven by .lipi SI-unit configs: D2Q9/D3Q19 LBM aerodynamics, Mach 15 Euler/Rusanov bow shock (4,991 K), relativistic fields, and PyTorch PINNs.',
    architecture: ['D2Q9/D3Q19 BGK LBM · Rusanov finite-volume Euler · PyTorch 3D PINN · .lipi unit parser'],
    metrics: [
      { label: '3D PINN Error', value: '~1.4% L2 (Helical)' },
      { label: 'Starship Shock', value: 'Mach 15 · 4,991 K' },
    ],
    images: ['./assets/omnisim_pinn3d.png', './assets/omnisim_airfoil.png'],
    videoTimestamp: 65.0,
  },
  {
    id: 'fjord-forza',
    name: 'Fjord Golden Hour & Driving WebGPU',
    tagline: '250k-droplet eroded WebGPU/TSL terrains, Aurora Drive & Forza Web',
    category: '3D & Engines',
    tier: 'LIVE ENGINE',
    tierGroup: 'other',
    date: 'Sep 19 – 20, 2026',
    headlineMetric: '250,000',
    headlineLabel: 'Hydraulic Erosion Droplets + TSL',
    summary: 'Standalone Three.js WebGPURenderer + TSL landscapes with 1024² heightfields, 250k-droplet hydraulic erosion, HalfFloat planar water reflection, and 200k instanced blades.',
    architecture: ['fjord-golden-hour (5,092L), forza-web (6,926L), aurora_drive (4,187L)'],
    metrics: [
      { label: 'Terrain Grid', value: '1024² (4×4 km)' },
      { label: 'Water Reflection', value: '1024² HalfFloat Planar' },
    ],
    images: ['./assets/fjord_golden.jpg'],
  },
  {
    id: 'wild-horizon',
    name: 'Wild Horizon',
    tagline: '64 km² 7-biome Three.js open-world driving prototype (120 Hz worker)',
    category: '3D & Engines',
    tier: 'PROTOTYPE',
    tierGroup: 'other',
    date: 'Nov 19, 2026',
    headlineMetric: '10,335 LOC',
    headlineLabel: '8×8 km · 120 Hz Physics Worker',
    summary: 'Browser open-world driving sandbox with 7 procedural biomes, 9 surface friction coefficients, Pacejka tires, hydrodynamic water fording, and fast-travel topo map.',
    architecture: ['HeightmapGenerator, BiomeManager, CollisionPaging, WaterFording, PhysicsWorker'],
    metrics: [
      { label: 'World Area', value: '64 km² (8×8 km)' },
      { label: 'Physics Tick', value: '120 Hz Web Worker' },
    ],
    images: ['./assets/wild_horizon_arch.png'],
    caveat: 'Early low-poly prototype compared to ApexHorizon (Swift/Metal).',
  },
  {
    id: 'maayaa-rainforest',
    name: 'MAAYAA & Procedural 3D Forests',
    tagline: 'Playable WebGL2 photogrammetry Amazon rainforest with custom GLSL',
    category: '3D & Engines',
    tier: 'LIVE ENGINE',
    tierGroup: 'other',
    date: 'Oct 17 – Nov 11, 2026',
    headlineMetric: '6,836 LOC',
    headlineLabel: 'Foveated Culling + GLSL Blackwater',
    summary: 'Photogrammetry rainforest featuring Poly Haven glTF wildlife, foveated front-zone culling, dynamic floor impacts & water ripples, plus two standalone 3D forest engines.',
    architecture: ['atmosphere.js (2,160L), assets.js (1,466L), shaders.js (996L), terrain.js (897L)'],
    metrics: [{ label: 'Ripple / Impact Slots', value: '20 / 16 dynamic' }],
    images: ['./assets/maayaa_arch.png'],
  },
  {
    id: 'rocket-geometry',
    name: 'Rocket Geometry Research',
    tagline: 'Parametric equal-volume biconvex vs circular vs Sears-Haack airframes',
    category: 'Math & AI',
    tier: 'SIMULATED',
    tierGroup: 'other',
    date: 'Dec 6, 2026',
    headlineMetric: '100.6 m²',
    headlineLabel: 'Min Wetted Area (Sears-Haack, 50.2 m³)',
    summary: 'Python + Plotly parametric geometry study evaluating 4 equal-volume (~50.3 m³) rocket airframe shapes, exporting 4 watertight OBJ meshes.',
    architecture: ['Circular+VK, Biconvex eq-area, Biconvex stretched, Sears-Haack'],
    metrics: [
      { label: 'Volume', value: '~50.3 m³ constant' },
      { label: 'Sears-Haack Wetted', value: '100.6 m² (lowest)' },
    ],
    images: ['./assets/rocket_shapes.png'],
  },
  {
    id: 'atmos-duo',
    name: 'AtmosDuo',
    tagline: 'Dual-Mac mDNS + NTP clock-synced 3D Dolby Atmos soundstage',
    category: 'Audio & Sensing',
    tier: 'LIVE ENGINE',
    tierGroup: 'other',
    date: 'Nov 12, 2026',
    headlineMetric: '4-TS NTP',
    headlineLabel: 'Median-Filtered Clock Sync + IR Conv',
    summary: 'Turns two Macs into a synchronized 3D spatial soundstage via Bonjour/mDNS, 4-timestamp NTP drift filtering, Haas 20ms, and 4th-order Linkwitz-Riley 250 Hz crossover.',
    architecture: ['Node.js + Express + ws + bonjour-service + Web Audio API'],
    metrics: [{ label: 'Crossover', value: '4th-order LR @ 250 Hz' }],
    images: ['./assets/atmos_duo_arch.png'],
  },
  {
    id: 'predictive-anc',
    name: 'Predictive ANC',
    tagline: 'AR/LPC + NLMS + quadrature PLL predictive earbud noise cancellation',
    category: 'Audio & Sensing',
    tier: 'SIMULATED',
    tierGroup: 'other',
    date: 'Aug 28, 2026',
    headlineMetric: '< 3 ms',
    headlineLabel: 'Entropy/Energy Transient Gate',
    summary: 'Python real-time predictive active noise cancellation targeting Bluetooth earbud latency: AR/LPC predictor, NLMS, harmonic PLL, and chirp calibrator.',
    architecture: ['AR/LPC predictor · NLMS adaptive filter · Quadrature PLL'],
    metrics: [{ label: 'Transient Gate', value: '< 3 ms trigger' }],
    images: ['./assets/anc_cancellation.png'],
  },
  {
    id: 'sensor-suite',
    name: '8-App Browser Sensor Suite',
    tagline: 'Zero-install smartphone sonar, rPPG, EVM, steganography & sound camera',
    category: 'Audio & Sensing',
    tier: 'LIVE ENGINE',
    tierGroup: 'other',
    date: 'Sep 6, 2026',
    headlineMetric: '8 Apps',
    headlineLabel: 'Single-File WebAudio / Three.js Labs',
    summary: 'AcousticLiDAR 3D Pro (FMCW 18.5–20.5 kHz sonar, PLY/OBJ), AcousticVision, SnoopStrike, AudioCloak, AeroPulse, ChronoMotion (EVM), PulseBio (rPPG), and AetherCom 2.0.',
    architecture: ['build_lidar_ultimate.py (67 KB) + HTTPS server hosting 8 standalone apps'],
    metrics: [{ label: 'AcousticLiDAR', value: '18.5–20.5 kHz FMCW' }],
    images: ['./assets/sensor_suite_arch.png'],
  },
  {
    id: 'astro-station',
    name: 'AstroStation',
    tagline: 'Rust eframe + OpenCV 2× Drizzle multi-lens Android astrophotography',
    category: 'Audio & Sensing',
    tier: 'LIVE ENGINE',
    tierGroup: 'other',
    date: 'Sep 11, 2026',
    headlineMetric: '50.33 MP',
    headlineLabel: 'Drizzle Master · 4,199 Stars Aligned',
    summary: '3,387-line capture & stacking workstation pairing a Rust desktop GUI with Python OpenCV 2× Drizzle across 18 real night-sky sessions.',
    architecture: ['astro_groundstation (Rust 1,066L) + astro_stacker.py (228L)'],
    metrics: [{ label: 'Stars Aligned', value: '4,199 (6×180s stack)' }],
    images: ['./assets/astro_station_arch.png'],
  },
  {
    id: 'nospeaker',
    name: 'NoSpeaker (Attributed Fork)',
    tagline: 'Force Touch trackpad haptic voice synthesis + local Swift tracks',
    category: 'Audio & Sensing',
    tier: 'ATTRIB. FORK',
    tierGroup: 'other',
    date: 'Dec 5, 2026',
    headlineMetric: '4 kHz',
    headlineLabel: 'Trackpad Piezo Synthesis (Fork)',
    summary: 'Attributed fork of upstream a90.com / Cody Collier\'s macOS Force Touch synthesizer extended locally with Swift arrangements (interstellar, oppenheimer, zarazara).',
    architecture: ['Upstream nospeaker.swift + 3 local Swift scores'],
    metrics: [{ label: 'Local Additions', value: '3 Swift Scores' }],
    images: ['./assets/nospeaker_arch.png'],
    caveat: 'Upstream core belongs to a90.com / Cody Collier.',
  },
  {
    id: 'fold-and-cut',
    name: 'Fold-and-Cut Studio',
    tagline: 'Computational origami with straight skeletons & Rodrigues 3D hinges',
    category: '3D & Engines',
    tier: 'LIVE ENGINE',
    tierGroup: 'other',
    date: 'Aug 28 – Sep 2, 2026',
    headlineMetric: '1:1 PDF/SVG',
    headlineLabel: 'Printable Rigid-Origami Crease Export',
    summary: 'React 18 + Three.js + jsPDF app implementing straight-skeleton crease synthesis and Rodrigues 3D hinge rotations with printable A4/Square/Letter exports.',
    architecture: ['straightSkeleton.ts, creasePattern.ts, foldingKinematics.ts'],
    metrics: [{ label: 'Kinematics', value: 'Rodrigues 3D Hinges' }],
    images: ['./assets/fold_cut_arch.png'],
  },
  {
    id: 'wave-state-ai',
    name: 'Wave-State AI (ONN)',
    tagline: 'Kuramoto Oscillatory Neural Network solving Ising spin Hamiltonians',
    category: 'Math & AI',
    tier: 'SIMULATED',
    tierGroup: 'other',
    date: 'Sep 20, 2026',
    headlineMetric: '100 Trials',
    headlineLabel: 'Compared vs Brute-Force Global Minima',
    summary: 'Python Kuramoto coupled-oscillator spin-lattice simulator demonstrating physics-native energy minimization without gradient backpropagation.',
    architecture: ['rigorous_onn.py + onn_simulation.py'],
    metrics: [{ label: 'Final Spin State', value: '[+1, +1, +1, −1, +1]' }],
    images: ['./assets/wave_onn.png'],
  },
  {
    id: 'paarth-awakens',
    name: 'PAARTH Awakens',
    tagline: 'Pure Rust 2024 + macOS AppKit notch capsule & live 3D math overlay',
    category: 'Systems & Agents',
    tier: 'LIVE ENGINE',
    tierGroup: 'other',
    date: 'Oct – Dec 2026',
    headlineMetric: '5,747 LOC',
    headlineLabel: 'Rust (tao/wry/objc2) + Three.js',
    summary: 'MIT-licensed native macOS companion (⌥Space) streaming sandboxed procedural 2D/3D blueprints onto a vibrancy overlay with rolling state memory.',
    architecture: ['Rust Edition 2024 · tao · wry · tokio · objc2 AppKit · Three.js'],
    metrics: [{ label: 'Authored Code', value: '5,747 LOC' }],
    images: ['./assets/paarth_awakens_arch.png'],
  },
  {
    id: 'mayday-abhigyan-agents',
    name: 'MayDay, Abhigyan, AI Browser & Passport',
    tagline: 'Graph fraud cockpit, offline biometrics, MCP browser & DID escrow',
    category: 'Systems & Agents',
    tier: 'PROTOTYPE',
    tierGroup: 'other',
    date: 'Jan – Oct 2026',
    headlineMetric: '590k Txns',
    headlineLabel: 'MayDay IEEE-CIS · <0.1s Abhigyan',
    summary: 'Applied agent & hackathon suite: MayDay (Hacker House Goa — TigerGraph + Lekh DSL), Abhigyan (offline RN/Expo edge face & 3D liveness), AI Browser (Playwright + MCP), AI Agent Passport (DID Ed25519), Reno Zoom (4× Real-ESRGAN), and dLLM-CFD (PoC).',
    architecture: ['TigerGraph MCP · TF.js TinyFaceDetector · @modelcontextprotocol/sdk · Ed25519 DIDs'],
    metrics: [
      { label: 'MayDay Cases', value: '15 FinCEN SAR JSONs' },
      { label: 'Abhigyan Latency', value: '< 0.1 s RAM-only' },
    ],
    images: ['./assets/abhigyan_app.jpg'],
    caveat: 'dLLM-CFD MercurySolver.js is explicitly a simulated denoising PoC, not a live diffusion LLM.',
    repoUrl: 'https://github.com/Pratyaksh3142/Abhigyan',
  },
];

export const MAIN_PROJECTS = PROJECTS.filter((p) => p.tierGroup === 'main');
export const SECONDARY_PROJECTS = PROJECTS.filter((p) => p.tierGroup === 'secondary');
export const OTHER_PROJECTS = PROJECTS.filter((p) => p.tierGroup === 'other');

export const TIMELINE = [
  { date: 'Sep 2025', title: 'Web Foundations', desc: 'First public HTML/web builds establishing Pratyaksh3142 on GitHub.', accent: 'muted' },
  { date: 'Jan–May 2026', title: 'Samvaad, Agents & GenUI', desc: 'Samvaad v1.0.16 messaging app (13+ OTA releases), AI Browser (MCP), and early agent runtime.', accent: 'cyan' },
  { date: 'Apr–Jun 2026', title: 'Dhara, .lipi DSL & Abhigyan', desc: 'Invented .lipi (LiPi-DSL) and built Dhara (overview only, repo private) alongside offline Abhigyan biometrics.', accent: 'brass' },
  { date: 'Jul–Aug 2026', title: 'CHAKRA & .lipi ZK Swarm', desc: 'PSB Hackathon (BOI × IIT Hyderabad): leak-audited CatBoost v10 (AUROC 0.9982) + 7-agent .lipi blackboard.', accent: 'green' },
  { date: 'Sep 2026', title: 'Dhun & Pratyaksh v1 (DOI)', desc: '4/4 acoustic 16-MFSK modem, sensor lab, OmniSim, and Zenodo preprint 10.5281/zenodo.23012055.', accent: 'brass' },
  { date: 'Oct 2026', title: 'Pratyaksh-II & Lean 4', desc: 'Dynamic mixed-scale equation, 5 Lean 4.34.1 theorems, plus Project Buddha & Samurai Sumi-e.', accent: 'green' },
  { date: 'Nov 2026', title: 'Other Engines & Research', desc: 'ApexHorizon (Swift 6 + Metal 3), Buddha v19.5, AtmosDuo, and Wild Horizon.', accent: 'cyan' },
  { date: 'Dec 2026', title: 'PRADYUT 3×3 & PRADYUT-SoC', desc: '4K UHD 0-error optical LED link (9.77M bits), 121/121 Verilator SystemVerilog ASIC, plus code cinema.', accent: 'brass' },
];
