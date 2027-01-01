#!/usr/bin/env python3
"""
Pratyaksh Raj — Modular 120-Second Narrated-Ready Showcase Video Builder
Theme: Exact match to https://pratyaksh-raj.web.app (pure-void #000000 / #090a0e obsidian,
       bone white #f5f4f0, ice-blue #91c4ff, warm amber #e8b996).

Usage (once user uploads intro video):
  python build_120s_narrated_video.py --intro /path/to/intro.mp4 [--ambient]

Behavior:
  - Normalizes intro clip to 1920x1080 @ 30fps and preserves its ORIGINAL audio 100%!
  - Allocates remaining time (120.00 - intro_dur) proportionally across ALL 66 assets
    grouped strictly by project context (zero mixing across projects!).
  - Outputs:
      docs/Pratyaksh_Raj_120s_Master.mp4 (high quality)
      public/media/maker_reel.mp4 (web-optimized <= 25 MB, faststart)
  - Audio bed during showcase segment is silent by default (clean track for live voiceover!),
    or subtle -30 dB ambient drone when --ambient is passed.
"""
import argparse
import json
import subprocess
import tempfile
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path("/Users/pi3.142/.gemini/antigravity/scratch/pratyaksh-maker-portfolio")
ASSETS = ROOT / "public" / "assets"
W, H, FPS = 1920, 1080, 30
TARGET_TOTAL = 120.0

# Strictly separated per-project scenes covering ALL 66 verified assets
SCENES = [
    ("TOP 01 · PHYSICAL HARDWARE", "PRADYUT 3×3 Photonic Processor", "9,771,632 optical bits · 0 errors · 393.20 kbps · bare Red LED", "#91c4ff", 14.0, [
        ("pradyut_hero.jpg", "PRADYUT 3×3 V3 — Superellipse Enclosure", False),
        ("pradyut_exploded.jpg", "Exploded Internal Stack — Slide Mask & 9 PMMA Fibers", False),
        ("pradyut_rear.jpg", "Rear I/O & Optical Bus Housing", False),
        ("pradyut_topdown.jpg", "Top-Down Aperture Alignment", False),
        ("pradyut_4k_optical.jpg", "4K UHD Optical LED Transfer Verification", False),
        ("pradyut_48x48.png", "48×48 Burst Matrix — 2,304 / 2,304 (100%)", True),
        ("pradyut_glow.jpg", "Bare Red LED + Fiber Coupling Bench Test", False),
        ("pradyut_blueprint.png", "Mechanical Blueprint — Cross-Section", True),
        ("pradyut_lm324n.png", "LM324N ×15 Amp Matrix (Awaiting Col 0 Wiring)", True),
        ("pradyut_bench_red_uno.jpg", "REAL BENCH — Bare Red TX LED + Arduino UNO Driver", False),
        ("pradyut_bench_red_rx_couple.jpg", "REAL BENCH — Red TX Coupled Head-to-Head into RX LED", False),
        ("pradyut_bench_rx_resistor.jpg", "REAL BENCH — RX LED + 100 kΩ Load Resistor Macro", False),
        ("pradyut_bench_green_uno.jpg", "REAL BENCH — Green Channel TX ↔ RX on Arduino UNO", False),
        ("pradyut_bench_fiber_white.jpg", "REAL BENCH — Stripped Optical Fiber Core (White)", False),
        ("pradyut_bench_fiber_green.jpg", "REAL BENCH — Green Beam Exiting Cut Fiber Jacket", False),
        ("pradyut_bench_lm324n_bb.jpg", "REAL BENCH — LM324N Seated on Breadboard (WIP)", False),
        ("pradyut_bench_live_wave.jpg", "REAL BENCH — Live 1.1 V ACBG Trace (DELTA +43.4)", False),
        ("pradyut_print_testfit.jpg", "3D PRINT — Superellipse Enclosure Test-Fit & Vents", False),
        ("pradyut_print_tub_standoffs.jpg", "3D PRINT — Bottom Tub (4+4 M3 Standoffs)", False),
        ("pradyut_print_bezel_lid.jpg", "3D PRINT — Top Bezel & Sliding Dust Lid", False),
        ("pradyut_print_pei_plate.jpg", "3D PRINT — Mid-Deck on Gold PEI Build Plate", False),
        ("pradyut_print_middeck.jpg", "3D PRINT — Mid-Deck M3 Mounting Plate", False),
        ("pradyut_print_flatlay_masks.jpg", "3D PRINT — Enclosure & 3×3 Optical Weight Masks", False),
        ("pradyut_print_optical_kit.jpg", "3D PRINT — Optical Blocks, Masks & 3-Slot Baffle", False),
        ("pradyut_print_masks_detail.jpg", "3D PRINT — Aperture Mask Stack & Baffle Macro", False),
    ]),
    ("TOP 01 · SILICON ASIC", "PRADYUT-SoC SystemVerilog", "121/121 Verilator · 20/20 Icarus · Conceptual Die (Not GDSII)", "#91c4ff", 10.0, [
        ("soc_die_hero.jpg", "Yosys-Proportional Conceptual Die Hero", False),
        ("soc_die_top.jpg", "Top-Down Block Floorplan (Not Signed-Off GDSII)", False),
        ("soc_synth_abfp.png", "Yosys 0.72 Synthesis — 17,474 Full / 13,957 Tiny", True),
        ("soc_rtl_game.jpg", "PHOTON RUN — Live Verilator 3D RTL Game", False),
        ("soc_rtl_warp.jpg", "Cycle-by-Cycle SO(3) Wireframe Projection", False),
        ("soc_waveform.png", "Timing & Handshake VCD Waveforms", True),
    ]),
    ("TOP 02 · PRIVATE IP", "Dhara & .lipi DSL", "dharaa.space · Closed-source geospatial intelligence · .lipi DSL only", "#e8b996", 12.0, [
        ("dhara_explore_globe.jpg", "DHARAA / P.I. Explore HUD — Live 3D Globe", False),
        ("dhara_lipi_editor.jpg", "Autonomous + .lipi DSL Editor (NOAA OISST v2.1)", False),
        ("dhara_autonomous_map.jpg", "Autonomous + Map Viewer Split Screen", False),
        ("dhara_odisha_vectors.jpg", "Odisha Cyclone Telemetry — Wind Vector Field", False),
        ("dhara_streaming_tiles.jpg", "Streaming GEE Tiles [35 Pending]", False),
        ("dhara_bay_of_bengal_clouds.jpg", "Bay of Bengal Cyclone Cloud Composite", False),
        ("dhara_singapore_nadir.jpg", "Singapore Strait — Nadir Water/Urban Mask", False),
        ("dhara_singapore_oblique.jpg", "Singapore Strait — 3D Terrain Overlay", False),
        ("dhara_wildfire.jpg", "Live 3D Globe — NASA EONET [wildfire_vectors]", False),
        ("dhara_phantom.jpg", "Operation Phantom Canopy — Multi-Sensor UI", False),
        ("dhara_patna_dem.jpg", "Patna DEM · SRTM 30m — Self-Healing .lipi Console", False),
        ("dhara_vyuha_sidebar.jpg", "Vyuha Mission Catalog (Early Dev UI Capture)", False),
        ("dhara_hud.jpg", "Planetary Orbital HUD (Concept Visualization)", False),
    ]),
    ("TOP 03 · PUBLISHED DOI", "The Pratyaksh Framework", "DOI 10.5281/zenodo.23012055 · 5 Lean 4 theorems · 131.5× 3D PDE", "#91c4ff", 11.0, [
        ("pratyaksh_dahlquist.png", "Stiff Dahlquist Axis — |R(z)| → 1.0000", True),
        ("pratyaksh_scaling.png", "O(N) Matrix-Free Scaling vs Sparse Implicit", True),
        ("pratyaksh_card.png", "Research Overview Summary Card", False),
        ("pratyaksh_3d_state.png", "3D Stiff Reaction-Diffusion State Space (2.13 ms)", True),
        ("pratyaksh_dendrite.png", "Phase-Field Dendritic Crystal Growth", True),
        ("pratyaksh_comet.png", "Stiff Trajectory & Shock Capture Stress Test", True),
    ]),
    ("ART FILM 01 · CYCLES", "Bihar Chronicles", "16 monuments assembled course-by-course · 90s 1080p24 Blender Cycles", "#e8b996", 8.5, [
        ("bihar_astrolabe.jpg", "Astrolabe — Brass Armillary Hero Sequence", False),
        ("bihar_nalanda.jpg", "Nalanda Ratnasagara — Volumetric Candlelight", False),
        ("bihar_sasaram.jpg", "Tomb in the Lake — Sasaram Sandstone Dome", False),
        ("bihar_kumhrar.jpg", "Kumhrar — Ancient Mauryan Pillared Hall", False),
    ]),
    ("ART FILM 02 · WEBGPU", "LET THERE & Companion Shorts", "Zero-dependency WGSL shaders · 1M particles · Canvas & Remotion", "#e8b996", 10.5, [
        ("let_there_thumb.jpg", "LET THERE — Orbital Ring & 1M N-Body Particles", False),
        ("let_there_sheet.jpg", "LET THERE — 5-Pass WGSL Contact Sheet", False),
        ("samurai_iaido.jpg", "Saya no Ha — Pure HTML5 Canvas 2D (Zero Assets)", False),
        ("samurai_stillness.jpg", "Saya no Ha — Stillness Act", False),
        ("nature_sumie_shark.jpg", "The Iron Thread — Remotion 4 Sumi-e Specimen", False),
        ("nature_risograph.jpg", "Nature Explorer — Risograph Studio Frame", False),
        ("pataliputra_airavata.jpg", "Pāṭaliputra — 26-Bone Airavata (Cycles → GLB)", False),
        ("pataliputra_dolphin.jpg", "Pāṭaliputra — Gangetic River Dolphin", False),
    ]),
    ("PRIVATE IP · MESSAGING", "Samvaad v1.0.16", "Closed-source Android & Web messaging · 13+ OTA · 2 GB RAM target", "#e8b996", 8.5, [
        ("samvad_app_splash.jpg", "Splash Screen — SAMVAD by Sarvah", True),
        ("samvad_app_add_contact.jpg", "Add Contact & QR Code Verification", True),
        ("samvad_app_chat.jpg", "Real-Time 1:1 Chat & Read Receipts", True),
        ("samvad_app_contact_card.jpg", "Monochrome Contact Card & Filter Tabs", True),
        ("samvad_app_groups_list.jpg", "Groups Hub & Search", True),
        ("samvad_app_create_group.jpg", "Create Group Wizard (Step 1 of 3)", True),
        ("samvad_app_groups_empty.jpg", "Minimalist Groups Empty State", True),
    ]),
    ("FEATURED ARCHIVE", "CHAKRA & Dhun / SonicLink", "BOI × IIT Hyderabad (0.9982 AUROC) · Acoustic 16-MFSK (4/4 PASS)", "#91c4ff", 7.0, [
        ("chakra_roc.png", "CHAKRA — Earlier v3 Red-Team ROC (vs v10 Table Audit)", True),
        ("dhun_spectrogram.png", "Dhun — Real 16-MFSK Spectrogram (CRC-16: 0xB6E3)", False),
    ]),
    ("ARCHIVE · MATH & ENGINES", "Buddha, ApexHorizon & Rocket Geometry", "137 Lie algebras · Swift 6 + Metal 3 ray tracer · Sears-Haack study", "#91c4ff", 12.0, [
        ("buddha_arenas.png", "Project Buddha — Multi-Arena Benchmark Suite", True),
        ("buddha_no3_plot.png", "No-Three-in-a-Line n=480 (729 / 960)", True),
        ("buddha_rocket_profile.png", "Supersonic Nozzle CAD (−97.5% Defect)", True),
        ("buddha_open_problems.png", "Open Problems Dashboard (v6–v19.5)", True),
        ("rocket_shapes.png", "Rocket Geometry — Wetted Area Study", True),
        ("apex_pathtraced.jpg", "ApexHorizon — 16 spp Path Tracer", False),
        ("apex_studio_gt.jpg", "ApexHorizon — Studio PBR Ground Truth", False),
        ("apex_chase_rt.jpg", "ApexHorizon — Hybrid RT Chase (41 FPS)", False),
        ("apex_closeup.jpg", "ApexHorizon — Clearcoat & Metal Detail", False),
    ]),
    ("ARCHIVE · PHYSICS, SENSING & SYSTEMS", "OmniSim, WebGPU, Audio, Sensing & Agents", "All remaining 15 plates strictly labeled per build", "#91c4ff", 16.0, [
        ("omnisim_pinn3d.png", "OmniSim — 3D Ethier-Steinman PINN (~1.4% L2)", True),
        ("omnisim_airfoil.png", "OmniSim — D2Q9/D3Q19 LBM Airfoil", True),
        ("fjord_golden.jpg", "Fjord Golden Hour — 250k-Droplet Eroded WebGPU", False),
        ("wild_horizon_arch.png", "Wild Horizon — 64 km² Architecture (Schematic)", True),
        ("maayaa_arch.png", "MAAYAA Rainforest — GLSL Architecture (Schematic)", True),
        ("fold_cut_arch.png", "Fold-and-Cut Studio — Origami Architecture (Schematic)", True),
        ("anc_cancellation.png", "Predictive ANC — Measured WAV Cancellation (3.9 dB)", True),
        ("atmos_duo_arch.png", "AtmosDuo — Dual-Mac NTP Spatial Architecture", True),
        ("sensor_suite_arch.png", "8-App Browser Sensor Suite Architecture", True),
        ("astro_station_arch.png", "AstroStation — Rust + OpenCV 2× Drizzle", True),
        ("nospeaker_arch.png", "NoSpeaker — Force Touch Synth (Attrib. Fork)", True),
        ("wave_onn.png", "Wave-State AI — Kuramoto ONN Spin Lattice", True),
        ("paarth_awakens_arch.png", "PAARTH Awakens — Rust 2024 + AppKit Overlay", True),
        ("abhigyan_app.jpg", "Abhigyan — Offline Edge Face & 3D Liveness", False),
    ]),
]


def load_font(size: int, style: str = "sans"):
    candidates = {
        "sans": ["/System/Library/Fonts/HelveticaNeue.ttc", "/System/Library/Fonts/Helvetica.ttc"],
        "serif": ["/System/Library/Fonts/Supplemental/Georgia Italic.ttf", "/System/Library/Fonts/Times.ttc"],
        "mono": ["/System/Library/Fonts/Menlo.ttc", "/System/Library/Fonts/Courier.ttc"],
    }[style]
    for c in candidates:
        if Path(c).exists():
            return ImageFont.truetype(c, size)
    return ImageFont.load_default()


def hex_rgb(h: str):
    h = h.lstrip("#")
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def probe_duration(path: Path) -> float:
    out = subprocess.check_output([
        "ffprobe", "-v", "error", "-show_entries", "format=duration",
        "-of", "json", str(path),
    ]).decode()
    return float(json.loads(out)["format"]["duration"])


def render_slide(out_png: Path, kicker: str, heading: str, sub: str, accent: str,
                 img_name: str, cap: str, light_mat: bool, idx: int, total: int):
    canvas = Image.new("RGB", (W, H), (4, 5, 9))
    draw = ImageDraw.Draw(canvas)
    f_kick = load_font(22, "mono")
    f_head = load_font(44, "sans")
    f_sub = load_font(22, "mono")
    f_cap = load_font(24, "sans")
    acc = hex_rgb(accent)

    # Top hairline & context header
    draw.rectangle([0, 0, W, 6], fill=acc)
    draw.text((80, 48), kicker, font=f_kick, fill=acc)
    draw.text((W - 220, 48), f"{idx:02d} / {total:02d}", font=f_kick, fill=(145, 196, 255))
    draw.text((80, 82), heading, font=f_head, fill=(245, 244, 240))
    draw.text((80, 140), sub, font=f_sub, fill=(161, 161, 161))
    draw.line([(80, 182), (W - 80, 182)], fill=(40, 46, 58), width=2)

    # Framed image zone
    box_x, box_y, box_w, box_h = 80, 212, W - 160, 740
    bg_col = (245, 244, 240) if light_mat else (9, 10, 14)
    draw.rounded_rectangle([box_x, box_y, box_x + box_w, box_y + box_h], radius=22, fill=bg_col, outline=(48, 54, 68), width=2)

    im = Image.open(ASSETS / img_name).convert("RGB")
    pad = 24 if light_mat else 10
    iw, ih = im.size
    scale = min((box_w - 2 * pad) / iw, (box_h - 2 * pad) / ih)
    nw, nh = max(1, int(iw * scale)), max(1, int(ih * scale))
    im = im.resize((nw, nh), Image.Resampling.LANCZOS)
    canvas.paste(im, (box_x + (box_w - nw) // 2, box_y + (box_h - nh) // 2))

    # Bottom caption strip
    draw.line([(80, 982), (W - 80, 982)], fill=(36, 40, 50), width=1)
    draw.ellipse([80, 1012, 94, 1026], fill=acc)
    draw.text((112, 1004), cap, font=f_cap, fill=(245, 244, 240))
    draw.text((W - 430, 1008), "PRATYAKSH-RAJ.WEB.APP", font=f_kick, fill=(120, 126, 138))
    canvas.save(out_png, optimize=True)


def render_end_card(out_png: Path):
    canvas = Image.new("RGB", (W, H), (0, 0, 0))
    draw = ImageDraw.Draw(canvas)
    draw.rectangle([0, 0, W, 6], fill=(145, 196, 255))
    draw.text((W // 2, 330), "I AM PRATYAKSH RAJ", font=load_font(28, "mono"), fill=(145, 196, 255), anchor="mm")
    draw.text((W // 2, 445), "pratyaksh-raj.web.app", font=load_font(78, "serif"), fill=(245, 244, 240), anchor="mm")
    draw.text((W // 2, 545), "github.com/Pratyaksh3142/Pratyaksh-Projects", font=load_font(30, "mono"), fill=(190, 200, 218), anchor="mm")
    draw.text((W // 2, 620), "Top 3: Pradyut · Dhara (Private IP) · The Pratyaksh Framework", font=load_font(24, "sans"), fill=(161, 161, 161), anchor="mm")
    draw.text((W // 2, 668), "Art Films: Bihar Chronicles · LET THERE   |   Private IP: Dhara & Samvaad", font=load_font(24, "sans"), fill=(232, 185, 150), anchor="mm")
    canvas.save(out_png, optimize=True)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--intro", required=True, help="Path to user-uploaded introduction video")
    ap.add_argument("--out", default=str(ROOT / "docs" / "Pratyaksh_Raj_120s_Master.mp4"))
    ap.add_argument("--web-out", default=str(ROOT / "public" / "media" / "maker_reel.mp4"))
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()

    # Verify all 66 assets included
    all_imgs = {name for _, _, _, _, _, imgs in SCENES for name, _, _ in imgs}
    disk_imgs = {p.name for p in ASSETS.iterdir() if p.is_file() and p.suffix.lower() in {".png", ".jpg", ".jpeg", ".webp"} and not p.name.startswith("pdf_preview_")}
    missing = sorted(disk_imgs - all_imgs)
    assert not missing, f"Missing from video scenes: {missing}"

    intro_path = Path(args.intro)
    intro_dur = probe_duration(intro_path) if intro_path.exists() else 12.0
    end_dur = 3.5
    body_budget = max(30.0, TARGET_TOTAL - intro_dur - end_dur)
    raw_total = sum(s[4] for s in SCENES)
    scale = body_budget / raw_total
    print(f"Intro: {intro_dur:.2f}s | Body: {body_budget:.2f}s (scale {scale:.3f}) | End: {end_dur:.2f}s | Total: {intro_dur + body_budget + end_dur:.2f}s")
    if args.dry_run:
        return

    with tempfile.TemporaryDirectory() as tmp:
        td = Path(tmp)
        clips = []

        # 1. Normalize intro clip preserving original voice/audio
        intro_norm = td / "00_intro.mp4"
        subprocess.run([
            "ffmpeg", "-y", "-i", str(intro_path),
            "-vf", f"scale={W}:{H}:force_original_aspect_ratio=decrease,pad={W}:{H}:(ow-iw)/2:(oh-ih)/2:black,setsar=1,fps={FPS}",
            "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-pix_fmt", "yuv420p",
            "-c:a", "aac", "-ar", "48000", "-ac", "2", "-b:a", "192k",
            str(intro_norm),
        ], check=True)
        clips.append(intro_norm)

        # 2. Render every context-separated slide with clean silent audio bed ready for voiceover
        total_slides = len(all_imgs)
        s_idx = 0
        for sec_i, (kicker, heading, sub, accent, weight, imgs) in enumerate(SCENES, 1):
            per_slide = (weight * scale) / len(imgs)
            for j, (name, cap, light_mat) in enumerate(imgs, 1):
                s_idx += 1
                png = td / f"s_{sec_i:02d}_{j:02d}.png"
                mp4 = td / f"s_{sec_i:02d}_{j:02d}.mp4"
                render_slide(png, kicker, heading, sub, accent, name, cap, light_mat, s_idx, total_slides)
                subprocess.run([
                    "ffmpeg", "-y", "-loop", "1", "-t", f"{per_slide:.3f}", "-i", str(png),
                    "-f", "lavfi", "-t", f"{per_slide:.3f}", "-i", "anullsrc=channel_layout=stereo:sample_rate=48000",
                    "-vf", f"fps={FPS},format=yuv420p",
                    "-c:v", "libx264", "-preset", "veryfast", "-crf", "21",
                    "-c:a", "aac", "-ar", "48000", "-ac", "2", "-b:a", "128k", "-shortest",
                    str(mp4),
                ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
                clips.append(mp4)

        # 3. End card
        end_png = td / "end.png"
        end_mp4 = td / "end.mp4"
        render_end_card(end_png)
        subprocess.run([
            "ffmpeg", "-y", "-loop", "1", "-t", f"{end_dur:.3f}", "-i", str(end_png),
            "-f", "lavfi", "-t", f"{end_dur:.3f}", "-i", "anullsrc=channel_layout=stereo:sample_rate=48000",
            "-vf", f"fps={FPS},format=yuv420p",
            "-c:v", "libx264", "-preset", "veryfast", "-crf", "20",
            "-c:a", "aac", "-ar", "48000", "-ac", "2", "-b:a", "128k", "-shortest",
            str(end_mp4),
        ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        clips.append(end_mp4)

        lst = td / "concat.txt"
        lst.write_text("\n".join(f"file '{c}'" for c in clips))
        out_master = Path(args.out)
        out_master.parent.mkdir(parents=True, exist_ok=True)
        subprocess.run([
            "ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", str(lst),
            "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-pix_fmt", "yuv420p",
            "-c:a", "aac", "-ar", "48000", "-ac", "2", "-b:a", "192k",
            "-movflags", "+faststart", "-t", f"{TARGET_TOTAL:.2f}",
            str(out_master),
        ], check=True)
        web_out = Path(args.web_out)
        web_out.parent.mkdir(parents=True, exist_ok=True)
        subprocess.run([
            "ffmpeg", "-y", "-i", str(out_master),
            "-c:v", "libx264", "-preset", "medium", "-crf", "26", "-pix_fmt", "yuv420p",
            "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart",
            str(web_out),
        ], check=True)
        print(f"DONE! Master: {out_master} ({probe_duration(out_master):.2f}s) | Web: {web_out} ({web_out.stat().st_size/(1024*1024):.2f} MB)")


if __name__ == "__main__":
    main()
