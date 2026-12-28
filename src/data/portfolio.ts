export type BuildCategory =
  | 'All'
  | 'Math & AI'
  | 'Silicon & Optics'
  | 'Geospatial & DSL'
  | 'Audio & Sensing'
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

export interface ProjectItem {
  id: string;
  name: string;
  tagline: string;
  category: Exclude<BuildCategory, 'All'>;
  tier: EvidenceTier;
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
  featured?: boolean;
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
  {
    id: 'pratyaksh-framework',
    name: 'The Pratyaksh Framework',
    tagline: 'Matrix-free O(N) autonomous curvature-damped explicit ODE solver',
    category: 'Math & AI',
    tier: 'PUBLISHED DOI',
    date: 'Sep – Oct 2026',
    headlineMetric: '131.5×',
    headlineLabel: 'Faster 3D PDE vs Sparse Implicit',
    summary:
      'Single-header C++20 library (pratyaksh.hpp, 221 LOC) backed by SymPy CAS derivations, Zenodo preprint (10.5281/zenodo.23012055), and 5 machine-checked Lean 4.34.1 formal theorems. Eliminates dense Newton Jacobians and explicit stiffness explosions in CFD shocks, Neural ODEs, battery thermal runaway, and real-time game physics.',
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
    featured: true,
  },
  {
    id: 'pradyut-photonic',
    name: 'PRADYUT 3×3 Photonic Processor',
    tagline: 'Physical optical matrix-vector multiplier & 4K LED optical link',
    category: 'Silicon & Optics',
    tier: 'HW VERIFIED',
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
    featured: true,
  },
  {
    id: 'pradyut-soc',
    name: 'PRADYUT-SoC Optical ASIC',
    tagline: 'Synthesizable SystemVerilog 3×3 bit-sliced optical matrix accelerator',
    category: 'Silicon & Optics',
    tier: 'RTL VERIFIED',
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
    repoUrl: 'https://github.com/Pratyaksh3142/Pradyut',
    videoTimestamp: 34.0,
    featured: true,
  },
  {
    id: 'dhara-lipi',
    name: 'Dhara & .lipi DSL',
    tagline: 'Planetary geospatial intelligence powered by an invented declarative language',
    category: 'Geospatial & DSL',
    tier: 'LIVE ENGINE',
    date: 'Apr – Jun 2026',
    headlineMetric: '.lipi DSL',
    headlineLabel: 'Shared Across 3 Independent Systems',
    summary:
      'Dhara is a geospatial multi-sensor intelligence platform built around .lipi (LiPi-DSL, Sanskrit lipi = "script") — an invented INI-style declarative language that unifies satellite data layers, vector overlays, and simulation specs in one human-auditable format. Reused across Dhara, CHAKRA (zero-knowledge blackboard), and OmniSim (SI-unit physics configs). Source repository is kept private; standalone .lipi examples live in projects/05-dhara-and-lipi-dsl/examples/.',
    architecture: [
      'Declarative .lipi sections ([META], [SOURCE], [MAPPING], [RENDER]) keep data pipelines readable and compact',
      'Fuses satellite imagery, radar, elevation, and live REST event feeds onto an interactive 3D globe',
      'Same .lipi grammar extends cleanly to CHAKRA multi-agent blackboards and OmniSim physics simulations',
      'Example files included in this repo: wildfire_vectors.lipi and pratyaksh_showcase.lipi (no Dhara source code)',
    ],
    metrics: [
      { label: 'Core Language', value: '.lipi (LiPi-DSL)' },
      { label: 'Systems Powered', value: 'Dhara · CHAKRA · OmniSim' },
      { label: 'Patna Flood Study', value: 'AFRI Multi-Layer Index' },
      { label: 'Live Example', value: 'wildfire_vectors.lipi' },
      { label: 'CHAKRA Token Savings', value: '~80% vs Nested JSON' },
      { label: 'Source Repo', value: 'Private (overview only)' },
    ],
    images: [
      './assets/dhara_phantom.jpg',
      './assets/dhara_wildfire.jpg',
      './assets/dhara_hud.jpg',
    ],
    codeSnippet: {
      title: 'Example — projects/05-dhara-and-lipi-dsl/examples/wildfire_vectors.lipi',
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
    featured: true,
  },
  {
    id: 'dhun-modem',
    name: 'Dhun / SonicLink',
    tagline: 'Zero-hardware near-ultrasonic Dual-Tone 16-MFSK acoustic modem',
    category: 'Audio & Sensing',
    tier: 'HW VERIFIED',
    date: 'Sep – Dec 2026',
    headlineMetric: '4 / 4 PASS',
    headlineLabel: 'Profiles at 44.1 & 48 kHz (CRC-16)',
    summary:
      'Air-gapped acoustic data modem transmitting UTF-8 text & URLs between Mac and Phone speakers/microphones using Dual-Tone 16-MFSK, Hann-windowed synthesis, 256-sample sliding Goertzel filter banks, and CRC-16-CCITT (0x1021). Pivoted cleanly from Arduino HC-SR04 hardware lock-in to pure Web Audio API DSP.',
    architecture: [
      'Frame: [40ms] → [Sync1] → [Sync2] → [SOF] → [Header 4B: 0x53, ver/type, len] → [Payload] → [CRC-16 2B] → [EOF]',
      'Dual-port HTTPS server (8443 SonicTX / 8444 SonicRX) with QR pairing + Node.js CLI (stream, encode, decode, bench)',
      'Captures raw audio with echoCancellation, noiseSuppression & autoGainControl all disabled for flat passband response',
      'Live playable Web Audio synthesizer built directly into this portfolio website!',
    ],
    metrics: [
      { label: 'high_speed Bench', value: '29.3 B/s (PASS)' },
      { label: 'turbo Bench', value: '36.2 B/s (PASS)' },
      { label: 'robust Bench', value: '17.3 B/s (PASS)' },
      { label: 'audible Bench', value: '21.6 B/s (PASS)' },
      { label: 'Ultrasonic Passband', value: '16.8 – 19.45 kHz' },
      { label: 'Error Check', value: 'CRC-16-CCITT 0x1021' },
    ],
    images: ['./assets/pradyut_48x48.png'],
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
    featured: true,
  },
  {
    id: 'apex-horizon',
    name: 'ApexHorizon',
    tagline: 'Custom Swift 6 + Metal 3 ray-traced driving engine linked to Pratyaksh ODEs',
    category: '3D & Engines',
    tier: 'LIVE ENGINE',
    date: 'Nov 25 – 27, 2026',
    headlineMetric: '7,726 LOC',
    headlineLabel: 'Pure Swift 6 / Metal 3 · Zero SceneKit',
    summary:
      'Built from scratch for macOS 15+ using AppKit, Metal 3, MetalFX, AVFAudio, and GameController — zero RealityKit/SceneKit. Implements GPU nanite_cull_and_lod meshlets, TLAS/BLAS ray-traced soft shadows & Lumen-style 1-bounce GI, a 16 spp photo-mode Path Tracer, YCoCg Catmull-Rom TAA, procedural V8/V12 engine audio, and a C++20 bridge directly into Pratyaksh Framework ODE physics.',
    architecture: [
      '4,312 LOC Swift 6 · 2,399 LOC Metal 3 shaders (6 .metal files) · 1,015 LOC C/C++20 physics bridge',
      'GBuffer.metal (nanite_cull_and_lod) → IBLAndClouds → LightingAndRT (raymarch sky + 1-bounce GI) → PathTracer (16 spp) → PostProcess (YCoCg TAA + Bloom)',
      '10-state Pacejka tanh tire vehicle dynamics integrated with Pratyaksh Formula A / B denominator throttling',
      'Loads 12.4 MB Ferrari 458 Spider GLB, 11.2 MB Concept GT GLB, 2× 4K HDRIs, and 42 PBR textures',
    ],
    metrics: [
      { label: 'Hybrid RT Frame Rate', value: '41 FPS (142 clusters)' },
      { label: 'Photo Mode', value: '16 spp Path Tracer' },
      { label: 'Authored Code', value: '7,726 LOC' },
      { label: 'Vehicle Physics', value: '10-State Pratyaksh-B' },
      { label: 'Audio Engine', value: 'AVFAudio V8 / V12' },
      { label: 'Upscaling', value: 'Apple MetalFX + TAA' },
    ],
    images: [
      './assets/apex_pathtraced.jpg',
      './assets/apex_studio_gt.jpg',
      './assets/apex_chase_rt.jpg',
      './assets/apex_closeup.jpg',
    ],
    videoTimestamp: 58.5,
    featured: true,
  },
  {
    id: 'project-buddha',
    name: 'Project Buddha',
    tagline: 'Non-autoregressive AI discovery engine for math, physics & combinatorics',
    category: 'Math & AI',
    tier: 'LIVE ENGINE',
    date: 'Oct 1 – Nov 22, 2026',
    headlineMetric: '137',
    headlineLabel: 'Lie Algebras Discovered (||J||₁ = 0)',
    summary:
      'Multi-generation scientific discovery architecture spanning a Rust→C++17 Omni-Compiler (93–240 µs), Phase 0 Lean 4.35 skeleton, Phase 1 MCTS bootstrap (137 non-isomorphic Lie algebras in 5 hrs on Apple M2), v2.0 bilevel Pairformer + BdG autograd engine (6/6 physics benchmarks PASS), and v6–v19.5 MERA + Geodesic Flow + RAG Vault (1.205B params) tackling No-Three-in-a-Line, Erdős #36, lossless compression, Rubik\'s Cube, and supersonic nozzle CAD.',
    architecture: [
      'Tier 1: Discrete MCTS + Pairformer · Tier 2: Differentiable PyTorch BdG solver (<15 ms) · Tier 3: SymPy / PSLQ distiller',
      'Omni-Compiler AST transpiler injects Pratyaksh-II into native C++17 (-O3): Harmonic 118µs, VdP μ=100 210µs, Robertson 240µs',
      'Apple M2 Metal GPU legalizes cbrt & avoids 5-D dot_general; exports smooth-normal rocket_nozzle_buddha_cad.obj (interactive in hero!)',
      'Also exported 7 Floor-557 structural bridge evolution OBJs (incl. Michell truss & pure continuum shells)',
    ],
    metrics: [
      { label: 'No-Three-in-a-Line n=480', value: '729 / 960 (1.5188n)' },
      { label: 'Lossless Compression', value: '32,768 → 3,828 B (8.56×)' },
      { label: 'Rubik\'s Cube IDA*', value: '3.52× fewer nodes' },
      { label: 'Nozzle Defect (M2 Metal)', value: '4.056 → 0.103 (−97.5%)' },
      { label: '3D Navier-Stokes E*', value: '−98.76% (162.7 s)' },
      { label: 'v2.0 Benchmarks', value: '6 / 6 PASS' },
    ],
    images: [
      './assets/buddha_arenas.png',
      './assets/buddha_no3_plot.png',
      './assets/buddha_rocket_profile.png',
      './assets/buddha_open_problems.png',
    ],
    caveat:
      'No-Three-in-a-Line sets are verified empirical witnesses (not an analytic infinite-family proof). v15.1 X-ray self-audit honestly flagged 3 inference-layer bugs (flow step overshoot, RAG head cosine collapse 0.996, HoloRMS saturation).',
    repoUrl: 'https://github.com/Pratyaksh3142/The-Project-Buddha',
    videoTimestamp: 16.0,
  },
  {
    id: 'let-there',
    name: 'LET THERE (sonnet-creates)',
    tagline: 'Zero-dependency WebGPU + WGSL 60-second sci-fi film at 1080p60',
    category: 'Cinema',
    tier: 'LIVE ENGINE',
    date: 'Dec 5 – 8, 2026',
    headlineMetric: '1M Particles',
    headlineLabel: '1080p60 WebGPU + 32 Halton Subframes',
    summary:
      '18,758 total LOC (9,232 src JS/WGSL) rendering a real-time 60-second film driven by live code execution (let there = light → sea.wind = 40 → moon.distance = 18000 → collapse()). Features 3-cascade 256² JONSWAP FFT ocean, 1M Toomre N-body / Zel\'dovich particles, physical Roche-limit moon breakup (18,365 km), Rayleigh/Mie/Ozone aurora/supernova nebula, and procedural 48 kHz −14.0 LUFS score.',
    architecture: [
      '5-pass WGSL pipeline: ocean_fft → world_raster → volumetric_raymarch → particles → post_and_text (AgX + 6-mip bloom)',
      'Double-precision CPU floating origin supporting 10²⁶ m cosmic zoom transitions',
      'Procedural 48 kHz audio engine with 2.8 s FFT convolution reverb and true digital silence beat',
      '16/16 automated contract verification checks passed',
    ],
    metrics: [
      { label: 'Master Output', value: '1920×1080 @ 60 fps' },
      { label: 'Motion Blur', value: '32 Halton subframes' },
      { label: 'Loudness Target', value: '−14.0 LUFS / −1.78 dBTP' },
      { label: 'Bundle', value: '380 KB self-contained' },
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
    date: 'Dec 17 – 27, 2026',
    headlineMetric: '16 Monuments',
    headlineLabel: 'Blender Cycles v1 → v5 Director\'s Cut',
    summary:
      'Prestige-cinema-inspired architectural chronicle assembling ancient and medieval Bihar monuments (Astrolabe, Nalanda Ratnasagara, Sasaram, Kumhrar, Bodh Gaya, Barabar, Vikramashila, Golghar, Kesaria…) course-by-course in Blender Cycles (Metal GPU / Colab Tesla T4) with OIDN + AgX grading, shipped with an interactive web-bihar Three.js film site.',
    architecture: [
      'Finished 90.0 s 1080p24 Dark GoT master (190 MB) + 61 MB web cut + 78.8 s v4 VO preview',
      'v5 Director\'s Cut .blend (248.94 MB) with 28/48 1080p chunks rendered up to frame 2,520/4,320',
      'Interactive web-bihar Three.js viewer with 52 MB Draco GLB, HDRI & soundtrack',
    ],
    metrics: [
      { label: 'Master Film', value: '90.0 s · 1080p24' },
      { label: 'Monuments Built', value: '16 Procedural Sites' },
      { label: 'v5 Master Blend', value: '248.94 MB' },
      { label: 'Files / Renders', value: '746 Local Artifacts' },
    ],
    images: [
      './assets/bihar_astrolabe.jpg',
      './assets/bihar_nalanda.jpg',
      './assets/bihar_sasaram.jpg',
      './assets/bihar_kumhrar.jpg',
    ],
    videoTimestamp: 73.3,
  },
  {
    id: 'nature-explorer',
    name: 'Nature Explorer Remotion Studio',
    tagline: 'Multi-style programmatic film factory (Remotion 4 + R3F + Anime.js)',
    category: 'Cinema',
    tier: 'LIVE ENGINE',
    date: 'Nov 24 – Dec 5, 2026',
    headlineMetric: '11 MP4 Films',
    headlineLabel: '25,432 Authored TS/TSX LOC',
    summary:
      'Code-driven animation studio producing 11 finished 1080p films (up to 144 s long) across 3D FPV nature, Kurzgesagt-style explainers ("How Sand Becomes an AI Brain", "Subsea Internet"), anime forest short, Ligne Claire, and pure-code Sumi-e / Risograph specimens.',
    architecture: [
      'Remotion 4.0.547 + React 19.3 + Three.js 0.187 + @react-three/fiber 9.8 + Anime.js 5',
      'Zero-asset pure-code ink-wash shark biting subsea cable & Risograph torn-paper halftone cross-section',
    ],
    metrics: [
      { label: 'Rendered Films', value: '11 × 1080p MP4' },
      { label: 'Longest Film', value: '144.0 s' },
      { label: 'Authored Code', value: '25,432 TS/TSX LOC' },
    ],
    images: ['./assets/nature_sumie_shark.jpg', './assets/nature_risograph.jpg'],
    videoTimestamp: 83.3,
  },
  {
    id: 'samurai-sumie',
    name: '鞘の刃 · The Sheathed Blade',
    tagline: 'Pure HTML5 Canvas 2D + Web Audio 48s Sumi-e ink-wash short',
    category: 'Cinema',
    tier: 'LIVE ENGINE',
    date: 'Oct 23, 2026',
    headlineMetric: '4,420 LOC',
    headlineLabel: 'Zero Deps · Pure Canvas + Web Audio',
    summary:
      'Bilingual 4-act animated samurai short with multi-pass procedural Sumi-e brush strokes, offscreen washi paper texture, synthesized shakuhachi/taiko/blade-clash audio, interactive playback scrubber, and subtitles.',
    architecture: ['cinematics.js (2,216L), sumie.js (684L), audio.js (544L), zero image assets'],
    metrics: [
      { label: 'Runtime', value: '~48 s · 4 Acts' },
      { label: 'External Assets', value: '0 (100% Code)' },
      { label: 'Audio', value: 'Synthesized Web Audio' },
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
    date: 'Dec 18, 2026',
    headlineMetric: '280×280 m',
    headlineLabel: 'Cycles Baked GLB + 26-Bone Airavata',
    summary:
      'Interactive Vite + Three.js 0.187 world featuring Rajghat ghats, Ashokan pillars, 28 courtyard houses, Gangetic river dolphin, winged white elephant Airavata (26-bone armature), custom water shader, sunrise HDRI, and 5 cinematic camera presets.',
    architecture: ['3,666L Blender Python sculpt/bake scripts + 1,844L Three.js/GLSL/WebAudio frontend'],
    metrics: [
      { label: 'City Mesh', value: '6.3 MB Draco GLB' },
      { label: 'Airavata Rig', value: '26-Bone Armature' },
      { label: 'Dolphin Model', value: '804 KB Sculpt GLB' },
    ],
    images: ['./assets/pataliputra_airavata.jpg', './assets/pataliputra_dolphin.jpg'],
  },
  {
    id: 'omnisim',
    name: 'OmniSim Physics Simulator',
    tagline: '.lipi-driven LBM aerodynamics, Mach 15 shocks & 3D Navier-Stokes PINNs',
    category: '3D & Engines',
    tier: 'SIMULATED',
    date: 'Sep 2 – 25, 2026',
    headlineMetric: '~1.4% L2',
    headlineLabel: '3D Ethier-Steinman PINN Flow Error',
    summary:
      'Universal first-principles physics engine driven by .lipi SI-unit configs: 2D D2Q9 & 3D D3Q19 Lattice-Boltzmann aerodynamics (NACA 0012, 240 km/h car), 2D compressible Euler/Rusanov hypersonic bow shock (Mach 15 Starship, 4,991 K), relativistic Störmer-Verlet fields, and PyTorch PINNs with synthetic Schlieren video exports.',
    architecture: ['D2Q9/D3Q19 BGK LBM · Rusanov finite-volume Euler · PyTorch 3D PINN · .lipi unit parser'],
    metrics: [
      { label: '3D PINN Error', value: '~1.4% L2 (Helical)' },
      { label: 'Starship Bow Shock', value: 'Mach 15 · 4,991 K' },
      { label: 'Outputs', value: '5 MP4s + 27 Runs' },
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
    date: 'Sep 19 – 20, 2026',
    headlineMetric: '250,000',
    headlineLabel: 'Hydraulic Erosion Droplets + TSL',
    summary:
      'Standalone Three.js WebGPURenderer + TSL landscapes featuring 1024² heightfields, 250k-droplet hydraulic erosion, 4-pass thermal talus, HalfFloat planar water reflection, 200k instanced trees/grass, Rayleigh/Mie sky, and early driving prototypes culminating in ApexHorizon.',
    architecture: ['fjord-golden-hour (5,092L), forza-web (6,926L), aurora_drive (4,187L), forza-horizon (1,391L)'],
    metrics: [
      { label: 'Terrain Grid', value: '1024² (4×4 km)' },
      { label: 'Water Reflection', value: '1024² HalfFloat Planar' },
      { label: 'Vegetation', value: '200k Instanced Blades' },
    ],
    images: ['./assets/fjord_golden.jpg'],
  },
  {
    id: 'wild-horizon',
    name: 'Wild Horizon',
    tagline: '64 km² 7-biome Three.js open-world driving prototype (120 Hz worker)',
    category: '3D & Engines',
    tier: 'PROTOTYPE',
    date: 'Nov 19, 2026',
    headlineMetric: '10,335 LOC',
    headlineLabel: '8×8 km · 120 Hz Physics Worker',
    summary:
      'Browser open-world driving sandbox with 7 procedural biomes, 9 surface friction coefficients, Pacejka tires, hydrodynamic water fording, skill chains, fast-travel topographic map, and UNO-1996 vehicle controller.',
    architecture: ['HeightmapGenerator, BiomeManager, CollisionPaging, WaterFording, PacejkaTire, PhysicsWorker'],
    metrics: [
      { label: 'World Area', value: '64 km² (8×8 km)' },
      { label: 'Physics Tick', value: '120 Hz Web Worker' },
      { label: 'Authored Code', value: '10,335 LOC' },
    ],
    images: ['./assets/apex_chase_rt.jpg'],
    caveat: 'Visuals remain early low-poly prototype stage compared to ApexHorizon (Swift/Metal).',
  },
  {
    id: 'maayaa-rainforest',
    name: 'MAAYAA & Procedural 3D Forests',
    tagline: 'Playable WebGL2 photogrammetry Amazon rainforest with custom GLSL',
    category: '3D & Engines',
    tier: 'LIVE ENGINE',
    date: 'Oct 17 – Nov 11, 2026',
    headlineMetric: '6,836 LOC',
    headlineLabel: 'Foveated Culling + GLSL Blackwater',
    summary:
      'Photogrammetry rainforest featuring Poly Haven glTF wildlife (Bengal tiger, scarlet macaw, black caiman, kapok tree, dugout canoe), foveated front-zone culling, dynamic floor impacts & water ripples, HDRI atmosphere, and two standalone procedural 3D forest engines.',
    architecture: ['atmosphere.js (2,160L), assets.js (1,466L), shaders.js (996L), terrain.js (897L)'],
    metrics: [
      { label: 'Ripple Slots', value: 'MAX_RIPPLES = 20' },
      { label: 'Floor Impacts', value: 'MAX_IMPACTS = 16' },
      { label: 'Companion Worlds', value: '3d-forest · forest-3d' },
    ],
    images: ['./assets/fjord_golden.jpg'],
  },
  {
    id: 'rocket-geometry',
    name: 'Rocket Geometry Research',
    tagline: 'Parametric equal-volume biconvex vs circular vs Sears-Haack airframes',
    category: 'Math & AI',
    tier: 'SIMULATED',
    date: 'Dec 6, 2026',
    headlineMetric: '100.6 m²',
    headlineLabel: 'Min Wetted Area (Sears-Haack, 50.2 m³)',
    summary:
      'Python + Plotly parametric geometry study evaluating 4 equal-volume (~50.3 m³) rocket airframe shapes — exporting 4 watertight OBJ meshes and an interactive 7.9 MB 3D Plotly viewer.',
    architecture: ['Circular+VK (104.7 m²), Biconvex eq-area (124.2 m²), Biconvex stretched (209.3 m²), Sears-Haack (100.6 m²)'],
    metrics: [
      { label: 'Volume Held Constant', value: '~50.3 m³' },
      { label: 'Sears-Haack Wetted', value: '100.6 m² (lowest)' },
      { label: 'Meshes Exported', value: '4 × 1.2 MB OBJs' },
    ],
    images: ['./assets/rocket_shapes.png'],
  },
  {
    id: 'atmos-duo',
    name: 'AtmosDuo',
    tagline: 'Dual-Mac mDNS + NTP clock-synced 3D Dolby Atmos soundstage',
    category: 'Audio & Sensing',
    tier: 'LIVE ENGINE',
    date: 'Nov 12, 2026',
    headlineMetric: '4-TS NTP',
    headlineLabel: 'Median-Filtered Clock Sync + IR Conv',
    summary:
      'Turns two Macs into a single synchronized 3D spatial soundstage using Bonjour/mDNS (_atmosduo._tcp), 4-timestamp NTP drift filtering, 5 DSP presets (Discrete Stereo, Quad Haas 20ms, 4th-order Linkwitz-Riley 250 Hz crossover, 360° orbit, ITD room coordinates), and unit tests.',
    architecture: ['Node.js + Express + ws + bonjour-service + Web Audio API + dsp/sync/youtube tests'],
    metrics: [
      { label: 'Crossover', value: '4th-order LR @ 250 Hz' },
      { label: 'Spatial Modes', value: '5 Live DSP Presets' },
      { label: 'Discovery', value: 'Zero-config mDNS' },
    ],
    images: ['./assets/pradyut_48x48.png'],
  },
  {
    id: 'predictive-anc',
    name: 'Predictive ANC',
    tagline: 'AR/LPC + NLMS + quadrature PLL predictive earbud noise cancellation',
    category: 'Audio & Sensing',
    tier: 'SIMULATED',
    date: 'Aug 28, 2026',
    headlineMetric: '< 3 ms',
    headlineLabel: 'Entropy/Energy Transient Gate',
    summary:
      'Python real-time predictive active noise cancellation pipeline targeting Bluetooth earbud latency: AR/LPC companion rollout predictor + NLMS, harmonic PLL tracker, Butterworth DC blocker, tanh limiter, chirp roundtrip calibrator, oscilloscope dashboards, and 3 WAV benchmarks.',
    architecture: ['AR/LPC predictor · NLMS adaptive filter · Quadrature PLL · Chirp latency calibrator'],
    metrics: [
      { label: 'Transient Gate', value: '< 3 ms trigger' },
      { label: 'Audio Proofs', value: '3 Exported WAVs' },
    ],
    images: ['./assets/wave_onn.png'],
  },
  {
    id: 'sensor-suite',
    name: '8-App Browser Sensor Suite',
    tagline: 'Zero-install smartphone sonar, rPPG, EVM, steganography & sound camera',
    category: 'Audio & Sensing',
    tier: 'LIVE ENGINE',
    date: 'Sep 6, 2026',
    headlineMetric: '8 Apps',
    headlineLabel: 'Single-File WebAudio / Three.js Labs',
    summary:
      'Exhibition suite of 8 zero-dependency smartphone sensing applications served over HTTPS: AcousticLiDAR 3D Pro (FMCW 18.5–20.5 kHz sonar with PLY/OBJ export), AcousticVision, SnoopStrike, AudioCloak, AeroPulse, ChronoMotion (EVM), PulseBio (rPPG heart rate), and AetherCom 2.0.',
    architecture: ['build_lidar_ultimate.py (67 KB) + HTTPS server.py hosting all 8 single-file apps'],
    metrics: [
      { label: 'AcousticLiDAR', value: '18.5–20.5 kHz FMCW' },
      { label: 'CAD Export', value: 'PLY & OBJ Meshes' },
      { label: 'Suite Size', value: '8 Standalone HTMLs' },
    ],
    images: ['./assets/pradyut_blueprint.png'],
  },
  {
    id: 'astro-station',
    name: 'AstroStation',
    tagline: 'Rust eframe + OpenCV 2× Drizzle multi-lens Android astrophotography',
    category: 'Audio & Sensing',
    tier: 'LIVE ENGINE',
    date: 'Sep 11, 2026',
    headlineMetric: '50.33 MP',
    headlineLabel: 'Drizzle Master · 4,199 Stars Aligned',
    summary:
      '3,387-line capture & stacking workstation pairing a Rust desktop GUI (eframe 0.29, 6 optical modes across Camera IDs 0/2/3) with a Python OpenCV pipeline (2× Drizzle, ORB + RANSAC homography, Lanczos4 warp, median stack) across 18 real night-sky sessions.',
    architecture: ['astro_groundstation (Rust 1,066L) + astro_stacker.py (228L) + Android USB burst helpers'],
    metrics: [
      { label: 'Optical Modes', value: '15 mm – 170 mm' },
      { label: 'Stars Aligned', value: '4,199 (6×180s stack)' },
      { label: 'Sessions Captured', value: '18 Real Runs' },
    ],
    images: ['./assets/pratyaksh_comet.png'],
  },
  {
    id: 'nospeaker',
    name: 'NoSpeaker (Attributed Fork)',
    tagline: 'Force Touch trackpad haptic voice synthesis + local Swift tracks',
    category: 'Audio & Sensing',
    tier: 'ATTRIB. FORK',
    date: 'Dec 5, 2026',
    headlineMetric: '4 kHz',
    headlineLabel: 'Trackpad Piezo Synthesis (Fork)',
    summary:
      'Explicitly attributed fork of upstream a90.com / Cody Collier\'s macOS Force Touch MultitouchSupport trackpad synthesizer, extended locally with custom Swift musical arrangements (interstellar.swift, oppenheimer.swift, zarazara.swift).',
    architecture: ['Upstream core: nospeaker.swift (1,609L) · Local tracks: interstellar / oppenheimer / zarazara'],
    metrics: [
      { label: 'Local Additions', value: '3 Swift Scores' },
      { label: 'Total Lines', value: '2,963 Swift LOC' },
    ],
    images: ['./assets/wave_onn.png'],
    caveat: 'Upstream core belongs to a90.com / Cody Collier; listed honestly as a fork with local Swift score additions.',
  },
  {
    id: 'fold-and-cut',
    name: 'Fold-and-Cut Studio',
    tagline: 'Computational origami with straight skeletons & Rodrigues 3D hinges',
    category: '3D & Engines',
    tier: 'LIVE ENGINE',
    date: 'Aug 28 – Sep 2, 2026',
    headlineMetric: '1:1 PDF/SVG',
    headlineLabel: 'Printable Rigid-Origami Crease Export',
    summary:
      'React 18 + TypeScript + Three.js + jsPDF app implementing straight-skeleton crease-pattern synthesis, watertight rigid-origami folding kinematics via Rodrigues 3D hinge rotations, animated fold arrows, and printable A4/Square/Letter exports.',
    architecture: ['straightSkeleton.ts, creasePattern.ts, foldingKinematics.ts, imageTracer.ts'],
    metrics: [
      { label: 'Formats', value: 'A4 / Square / Letter' },
      { label: 'Kinematics', value: 'Rodrigues 3D Hinges' },
    ],
    images: ['./assets/buddha_no3_plot.png'],
  },
  {
    id: 'wave-state-ai',
    name: 'Wave-State AI (ONN)',
    tagline: 'Kuramoto Oscillatory Neural Network solving Ising spin Hamiltonians',
    category: 'Math & AI',
    tier: 'SIMULATED',
    date: 'Sep 20, 2026',
    headlineMetric: '100 Trials',
    headlineLabel: 'Compared vs Brute-Force Global Minima',
    summary:
      'Python Kuramoto coupled-oscillator spin-lattice simulator demonstrating physics-native energy minimization without gradient backpropagation or training datasets.',
    architecture: ['rigorous_onn.py + onn_simulation.py (5-node Ising spin-lattice sync)'],
    metrics: [
      { label: 'Final Spin State', value: '[+1, +1, +1, −1, +1]' },
      { label: 'Convergence', value: 'Phase-Locked ODE' },
    ],
    images: ['./assets/wave_onn.png'],
  },
  {
    id: 'paarth-awakens',
    name: 'PAARTH Awakens',
    tagline: 'Pure Rust 2024 + macOS AppKit notch capsule & live 3D math overlay',
    category: 'Systems & Agents',
    tier: 'LIVE ENGINE',
    date: 'Oct – Dec 2026',
    headlineMetric: '5,747 LOC',
    headlineLabel: 'Rust (tao/wry/objc2) + Three.js',
    summary:
      'MIT-licensed native macOS desktop companion triggered via ⌥Space. Streams sandboxed procedural 2D/3D blueprints (P.revolve, P.extrude, P.field, P.curve, P.cutaway) onto a translucent vibrancy overlay with zero hardcoded demos and rolling state memory. Companion paarth-core OS actor uses JXA + WebSockets.',
    architecture: ['Rust Edition 2024 · tao 0.38 · wry 0.58 · tokio · objc2 AppKit · Three.js SSE canvas'],
    metrics: [
      { label: 'Hotkey', value: '⌥Space Notch Capsule' },
      { label: 'Authored Code', value: '5,747 LOC' },
      { label: 'Primitives', value: 'P.revolve / field / curve' },
    ],
    images: ['./assets/pradyut_blueprint.png'],
  },
  {
    id: 'chakra',
    name: 'CHAKRA — Fraud Swarm & ZK Protocol',
    tagline: 'PSB Hackathon (BOI × IIT Hyderabad) mule-detection & .lipi ZK swarm',
    category: 'Systems & Agents',
    tier: 'PROTOTYPE',
    date: 'Aug 2026',
    headlineMetric: '0.9985',
    headlineLabel: 'Claimed CatBoost V10 AUROC',
    summary:
      'Built with Sanskar Raj for the PSB Cybersecurity, Fraud & AI Hackathon (Bank of India × IIT Hyderabad). Pairs CatBoost V10 ordered boosting (651 engineered features) with TreeSHAP attribution, the .lipi Zero-Knowledge blackboard protocol (aliasing PII as [ENT_XXXX]), and a 5-layer Edolus-inspired WebGL scrollytelling site.',
    architecture: ['CatBoost V10 + TreeSHAP + .lipi ZK Blackboard + 140-frame canvas/WebGL scrollytelling'],
    metrics: [
      { label: 'Claimed AUROC', value: '0.9985' },
      { label: 'Claimed AUPRC', value: '0.9588' },
      { label: 'Engineered Features', value: '651 (from 3,924)' },
    ],
    images: ['./assets/chakra_roc.png'],
    caveat: 'Metrics cited from hackathon submission reports; co-built with Sanskar Raj.',
  },
  {
    id: 'mayday-abhigyan-agents',
    name: 'MayDay, Abhigyan, AI Browser & Passport',
    tagline: 'Graph fraud cockpit, offline biometrics, MCP browser & DID escrow',
    category: 'Systems & Agents',
    tier: 'PROTOTYPE',
    date: 'Jan – Oct 2026',
    headlineMetric: '590k Txns',
    headlineLabel: 'MayDay IEEE-CIS · <0.1s Abhigyan',
    summary:
      'Suite of applied agent & hackathon builds: MayDay (Hacker House Goa — TigerGraph Savanna + GSQL + Lekh DSL v1 + FinCEN SARs), Abhigyan (offline RN/Expo edge face & 3D yaw/smile liveness, ~4 MB), AI Browser (Playwright stealth + MCP DOM→JSON), AI Agent Passport (DID Ed25519 + escrow SDK/CLI), Reno Zoom Enhancer (Real-ESRGAN 4× MPS), and dLLM-CFD (PoC visualizer).',
    architecture: ['TigerGraph MCP · TF.js TinyFaceDetector · @modelcontextprotocol/sdk · Ed25519 DIDs · PyTorch RRDBNet'],
    metrics: [
      { label: 'MayDay Cases', value: '15 FinCEN SAR JSONs' },
      { label: 'Abhigyan Latency', value: '< 0.1 s RAM-only' },
      { label: 'Reno Zoom Weights', value: '64 MB RRDBNet 4×' },
    ],
    images: ['./assets/abhigyan_app.jpg'],
    caveat: 'dLLM-CFD MercurySolver.js is explicitly a simulated denoising PoC, not a live diffusion LLM.',
    repoUrl: 'https://github.com/Pratyaksh3142/Abhigyan',
  },
];

export const TIMELINE = [
  { date: 'Sep 2025', title: 'Web Foundations', desc: 'First public HTML/web builds (INVESTO, investofinal) establishing Pratyaksh3142 on GitHub.', accent: 'muted' },
  { date: 'Jan–Mar 2026', title: 'Agents, Browser & GenUI', desc: 'AI Browser (Playwright + MCP), agent-runtime, SIA, GenUI RSC streaming, and early AI OS architecture.', accent: 'cyan' },
  { date: 'Apr–Jun 2026', title: 'Dhara, .lipi DSL & Abhigyan', desc: 'Invented .lipi (LiPi-DSL), built 482-commit CesiumJS/GEE planetary fusion engine, and shipped Abhigyan edge biometrics.', accent: 'brass' },
  { date: 'Jul–Aug 2026', title: 'CHAKRA, MayDay & ANC', desc: 'BOI × IIT Hyderabad mule-detection swarm (.lipi ZK), Hacker House Goa TigerGraph cockpit, Predictive ANC, Fold-and-Cut.', accent: 'green' },
  { date: 'Sep 2026', title: 'Dhun, Sensors, OmniSim & Pratyaksh v1', desc: '4/4 acoustic modem, 8-app sensor lab, AstroStation (50.3 MP), Fjord WebGPU, LBM/PINN simulator, Zenodo DOI 23012055.', accent: 'brass' },
  { date: 'Oct 2026', title: 'Pratyaksh-II, Lean 4 & Project Buddha', desc: '5 Lean 4.34.1 proofs, 137 Lie algebras, BdG Pairformer, Rust→C++17 Omni-Compiler, Samurai Sumi-e 48s film.', accent: 'green' },
  { date: 'Nov 2026', title: 'ApexHorizon, Buddha v19.5 & AtmosDuo', desc: 'Custom Swift 6 + Metal 3 ray-traced driving engine linked to Pratyaksh C++20 ODEs, M2 Metal nozzle CAD, n=480 witness.', accent: 'cyan' },
  { date: 'Dec 2026', title: 'LET THERE, Bihar & PRADYUT 3×3 / SoC', desc: '1080p60 WebGPU film, 90s Blender Cycles chronicle, 4K UHD 0-error optical LED link, 121/121 Verilator SystemVerilog ASIC.', accent: 'brass' },
];
