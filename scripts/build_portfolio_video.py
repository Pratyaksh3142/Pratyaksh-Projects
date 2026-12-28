#!/usr/bin/env python3
"""
Pratyaksh Raj — Maker Portfolio 2026 Cinema Reel Generator
Outputs:
  1. docs/Pratyaksh_Raj_Maker_Portfolio_Master.mp4  (1920x1080 @ 30fps, high bitrate)
  2. public/media/maker_reel.mp4                    (1920x1080 @ 30fps, web/GitHub optimized <30 MB)

Design system: Obsidian Atelier (#07080B void, #D8A85C photonic brass, #4DD4E8 telemetry cyan)
Audio: Original 48kHz stereo procedural score + authentic Dhun 16-MFSK audible packet chime!
"""
import math
import os
import shutil
import subprocess
import sys
import wave
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path("/Users/pi3.142/.gemini/antigravity/scratch/pratyaksh-maker-portfolio")
ASSETS = ROOT / "public" / "assets"
TMP = Path("/Users/pi3.142/.gemini/antigravity/brain/88c876e4-82c6-4287-83c4-e495c8567cf8/scratch/video_build")
TMP.mkdir(parents=True, exist_ok=True)
(ROOT / "docs").mkdir(parents=True, exist_ok=True)
(ROOT / "public" / "media").mkdir(parents=True, exist_ok=True)

W, H, FPS = 1920, 1080, 30

# Palette
BG = (7, 8, 11)
SURFACE = (14, 17, 23)
BRASS = (216, 168, 92)
BRASS_DIM = (128, 98, 52)
CYAN = (77, 212, 232)
GREEN = (56, 201, 133)
INK = (244, 241, 234)
MUTED = (148, 154, 168)
LINE = (42, 46, 56)

# Real source video clips
CLIP_PRADYUT = Path("/Users/pi3.142/.gemini/antigravity/scratch/photonic_chip/pradyut_v3/renders/pradyut_v3_launch_45s.mp4")
CLIP_RTL = Path("/Users/pi3.142/.gemini/antigravity/scratch/pradyut_silicon/reports/rtl_game_demo/pradyut_rtl_game_demo.mp4")
CLIP_LET_THERE = Path("/Users/pi3.142/.gemini/antigravity/scratch/sonnet-creates/sonnet_creates_x.mp4")
CLIP_BIHAR = Path("/Users/pi3.142/.gemini/antigravity/scratch/bihar-chronicles/web-bihar/public/bihar_cycles_1080p.mp4")
CLIP_NATURE = Path("/Users/pi3.142/.gemini/antigravity/scratch/nature-explorer/out/nature_explorer_3d.mp4")
CLIP_OMNI_WING = Path("/Users/pi3.142/.gemini/antigravity/scratch/omnisim/omnisim_output/naca_wing_3d_real_continuum.mp4")
CLIP_OMNI_CAR = Path("/Users/pi3.142/.gemini/antigravity/scratch/omnisim/omnisim_output/Automotive_Ground_Aerodynamics_(240_km/h)/automotive_ground_aerodynamics_(240_km/h).mp4")


def load_font(candidates, size):
    for path, idx in candidates:
        if os.path.exists(path):
            try:
                return ImageFont.truetype(path, size, index=idx)
            except Exception:
                try:
                    return ImageFont.truetype(path, size)
                except Exception:
                    pass
    return ImageFont.load_default()


F_DISPLAY = lambda s: load_font([("/System/Library/Fonts/Supplemental/DIN Condensed Bold.ttf", 0), ("/System/Library/Fonts/Avenir Next.ttc", 2)], s)
F_HEAD = lambda s: load_font([("/System/Library/Fonts/Avenir Next.ttc", 2), ("/System/Library/Fonts/HelveticaNeue.ttc", 1)], s)
F_BODY = lambda s: load_font([("/System/Library/Fonts/Avenir Next.ttc", 0), ("/System/Library/Fonts/HelveticaNeue.ttc", 0)], s)
F_SERIF = lambda s: load_font([("/System/Library/Fonts/NewYorkItalic.ttf", 0), ("/System/Library/Fonts/Supplemental/Georgia Italic.ttf", 0)], s)
F_MONO = lambda s: load_font([("/System/Library/Fonts/SFNSMono.ttf", 0), ("/System/Library/Fonts/Menlo.ttc", 0)], s)


def ease_out_cubic(x):
    x = max(0.0, min(1.0, x))
    return 1.0 - (1.0 - x) ** 3


def ease_in_out(x):
    x = max(0.0, min(1.0, x))
    return 3 * x * x - 2 * x * x * x


def cover_crop(img: Image.Image, tw: int, th: int, zoom: float = 1.0, pan_x: float = 0.0, pan_y: float = 0.0) -> Image.Image:
    iw, ih = img.size
    scale = max(tw / iw, th / ih) * zoom
    nw, nh = int(iw * scale), int(ih * scale)
    resized = img.resize((nw, nh), Image.Resampling.LANCZOS)
    cx = (nw - tw) * (0.5 + pan_x)
    cy = (nh - th) * (0.5 + pan_y)
    cx = max(0, min(nw - tw, cx))
    cy = max(0, min(nh - th, cy))
    return resized.crop((int(cx), int(cy), int(cx) + tw, int(cy) + th))


def contain_fit(img: Image.Image, tw: int, th: int, bg=(12, 15, 20), pad=22) -> Image.Image:
    canvas = Image.new("RGB", (tw, th), bg)
    iw, ih = img.size
    scale = min((tw - 2 * pad) / iw, (th - 2 * pad) / ih)
    nw, nh = int(iw * scale), int(ih * scale)
    resized = img.resize((nw, nh), Image.Resampling.LANCZOS)
    canvas.paste(resized, ((tw - nw) // 2, (th - nh) // 2))
    return canvas


def draw_grid_bg(img: Image.Image):
    d = ImageDraw.Draw(img)
    for x in range(0, W, 120):
        d.line([(x, 0), (x, H)], fill=(18, 21, 28), width=1)
    for y in range(0, H, 120):
        d.line([(0, y), (W, y)], fill=(18, 21, 28), width=1)
    # Subtle brass vignette corners
    d.line([(48, 48), (112, 48)], fill=BRASS_DIM, width=2)
    d.line([(48, 48), (48, 112)], fill=BRASS_DIM, width=2)
    d.line([(W - 48, 48), (W - 112, 48)], fill=BRASS_DIM, width=2)
    d.line([(W - 48, 48), (W - 48, 112)], fill=BRASS_DIM, width=2)
    d.line([(48, H - 48), (112, H - 48)], fill=BRASS_DIM, width=2)
    d.line([(48, H - 48), (48, H - 112)], fill=BRASS_DIM, width=2)
    d.line([(W - 48, H - 48), (W - 112, H - 48)], fill=BRASS_DIM, width=2)
    d.line([(W - 48, H - 48), (W - 48, H - 112)], fill=BRASS_DIM, width=2)


def draw_chrome(draw: ImageDraw.ImageDraw, chapter_code: str, chapter_title: str, badge: str, t_global: float, total_dur: float, badge_color=BRASS):
    fm = F_MONO(19)
    # Top bar
    draw.text((76, 56), f"PRATYAKSH RAJ  //  MAKER PORTFOLIO 2026", font=fm, fill=MUTED)
    if chapter_code:
        draw.text((76, 86), f"{chapter_code}  ·  {chapter_title.upper()}", font=F_MONO(21), fill=BRASS)
    if badge:
        bbox = draw.textbbox((0, 0), badge, font=F_MONO(17))
        bw = bbox[2] - bbox[0] + 30
        bx = W - 76 - bw
        draw.rounded_rectangle([bx, 58, bx + bw, 94], radius=4, outline=badge_color, width=2, fill=(14, 17, 23))
        draw.text((bx + 15, 66), badge, font=F_MONO(17), fill=badge_color)

    # Bottom hairline timeline
    draw.line([(76, H - 62), (W - 76, H - 62)], fill=LINE, width=2)
    prog = max(0.0, min(1.0, t_global / total_dur))
    pw = int((W - 152) * prog)
    draw.line([(76, H - 62), (76 + pw, H - 62)], fill=BRASS, width=3)
    mins = int(t_global) // 60
    secs = int(t_global) % 60
    tmins = int(total_dur) // 60
    tsecs = int(total_dur) % 60
    draw.text((W - 220, H - 92), f"{mins:02d}:{secs:02d} / {tmins:02d}:{tsecs:02d}", font=F_MONO(17), fill=MUTED)


def write_segment_from_frames(out_path: Path, n_frames: int, frame_fn):
    cmd = [
        "ffmpeg", "-y", "-loglevel", "error",
        "-f", "rawvideo", "-pix_fmt", "rgb24",
        "-s", f"{W}x{H}", "-r", str(FPS),
        "-i", "-",
        "-c:v", "libx264", "-preset", "veryfast", "-crf", "19",
        "-pix_fmt", "yuv420p", str(out_path)
    ]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    for i in range(n_frames):
        frame = frame_fn(i, n_frames)
        proc.stdin.write(frame.tobytes())
    proc.stdin.close()
    rc = proc.wait()
    if rc != 0:
        raise RuntimeError(f"ffmpeg failed on {out_path}")
    print(f"  [seg] {out_path.name} ({n_frames/FPS:.1f}s)")


def make_framed_clip_segment(src_video: Path, start_s: float, dur_s: float, out_path: Path,
                             code: str, title: str, subtitle: str, badge: str,
                             t_offset: float, total_dur: float, badge_color=BRASS, stats=None):
    """Overlay crisp editorial frame & typography onto a REAL video clip."""
    # Pre-render static transparent RGBA overlay
    ov = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(ov)
    # Dark bottom gradient scrim so subtitles pop over bright footage
    for y in range(H - 320, H):
        alpha = int(242 * ((y - (H - 320)) / 320) ** 1.15)
        d.line([(0, y), (W, y)], fill=(7, 8, 11, alpha))
    # Subtle top scrim
    for y in range(0, 150):
        alpha = int(190 * (1.0 - y / 150) ** 1.3)
        d.line([(0, y), (W, y)], fill=(7, 8, 11, alpha))

    # Corner marks
    for (x1, y1, x2, y2) in [(48,48,108,48),(48,48,48,108),(W-48,48,W-108,48),(W-48,48,W-48,108)]:
        d.line([(x1, y1), (x2, y2)], fill=BRASS_DIM + (220,), width=2)

    d.text((76, 56), "PRATYAKSH RAJ  //  MAKER PORTFOLIO 2026", font=F_MONO(19), fill=MUTED + (240,))
    d.text((76, 86), f"{code}  ·  {title.upper()}", font=F_MONO(21), fill=BRASS + (255,))
    bbox = d.textbbox((0, 0), badge, font=F_MONO(17))
    bw = bbox[2] - bbox[0] + 30
    bx = W - 76 - bw
    d.rounded_rectangle([bx, 58, bx + bw, 94], radius=4, outline=badge_color + (255,), width=2, fill=(10, 12, 18, 220))
    d.text((bx + 15, 66), badge, font=F_MONO(17), fill=badge_color + (255,))

    d.text((76, H - 180), title, font=F_HEAD(44), fill=INK + (255,))
    d.text((76, H - 122), subtitle, font=F_BODY(25), fill=(210, 214, 222, 240))

    if stats:
        sx = W - 76
        for label, val in reversed(stats):
            vw = d.textbbox((0, 0), val, font=F_MONO(28))[2]
            lw = d.textbbox((0, 0), label, font=F_MONO(15))[2]
            cw = max(vw, lw) + 28
            sx -= cw
            d.text((sx + 10, H - 165), val, font=F_MONO(28), fill=BRASS + (255,))
            d.text((sx + 10, H - 126), label, font=F_MONO(15), fill=MUTED + (235,))
            sx -= 18

    d.line([(76, H - 62), (W - 76, H - 62)], fill=LINE + (230,), width=2)
    ov_path = TMP / f"ov_{out_path.stem}.png"
    ov.save(ov_path)

    # Progress bar drawn via ffmpeg drawbox? Easier: keep overlay static + animated progress inside final mux OR simple drawbox
    p0 = max(0, int((W - 152) * (t_offset / total_dur)))
    pw = max(2, int((W - 152) * (dur_s / total_dur)))
    cmd = [
        "ffmpeg", "-y", "-loglevel", "error",
        "-ss", f"{start_s:.2f}", "-t", f"{dur_s:.2f}", "-i", str(src_video),
        "-i", str(ov_path),
        "-filter_complex",
        f"[0:v]fps={FPS},scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},eq=contrast=1.04:saturation=1.03,format=rgba[bg];"
        f"[bg][1:v]overlay=0:0[v1];"
        f"[v1]drawbox=x=76:y={H-63}:w='min({W-152},{p0}+{pw}*t/{dur_s:.2f})':h=3:color=#D8A85C:t=fill,format=yuv420p[out]",
        "-map", "[out]", "-an",
        "-c:v", "libx264", "-preset", "veryfast", "-crf", "19",
        "-pix_fmt", "yuv420p", "-t", f"{dur_s:.2f}", str(out_path)
    ]
    subprocess.run(cmd, check=True)
    print(f"  [clip] {out_path.name} ({dur_s:.1f}s from {src_video.name})")


def render_dhun_audio_burst(sr=48000, text="PRATYAKSH 2026"):
    """Exact modem-config.js audible Dual-Tone 16-MFSK encoder for the portfolio soundtrack!"""
    def crc16(data: bytes) -> int:
        crc = 0xFFFF
        for b in data:
            crc ^= (b << 8)
            for _ in range(8):
                crc = ((crc << 1) ^ 0x1021) & 0xFFFF if (crc & 0x8000) else ((crc << 1) & 0xFFFF)
        return crc

    payload = text.encode("utf-8")
    body = bytes([0x11, (len(payload) >> 8) & 0xFF, len(payload) & 0xFF]) + payload
    c = crc16(body)
    frame = bytes([0x53]) + body + bytes([(c >> 8) & 0xFF, c & 0xFF])

    def tone(freq, ms, amp=0.5):
        n = int(sr * ms / 1000.0)
        t = np.arange(n) / sr
        env = np.hanning(n)
        return amp * env * np.sin(2 * np.pi * freq * t)

    def dual_tone(fb, fa, ms, amp=0.35):
        n = int(sr * ms / 1000.0)
        t = np.arange(n) / sr
        env = np.hanning(n)
        return amp * env * (np.sin(2 * np.pi * fa * t) + np.sin(2 * np.pi * fb * t))

    parts = [tone(1400, 60), tone(3600, 60), tone(1600, 35)]
    for b in frame:
        fa = 1800 + (b & 0x0F) * 50
        fb = 2700 + ((b >> 4) & 0x0F) * 50
        parts.append(dual_tone(fb, fa, 35))
    parts.append(tone(3800, 50))
    return np.concatenate(parts)


def synthesize_soundtrack(total_dur: float, chapter_times, dhun_start: float, out_wav: Path):
    sr = 48000
    n = int(sr * total_dur)
    t = np.arange(n, dtype=np.float64) / sr

    # Evolving warm harmonic pad (Dm9 -> Bbmaj7 -> C6 -> Am7)
    chords = [
        [146.83, 220.00, 261.63, 329.63, 440.00],  # Dm9
        [116.54, 174.61, 220.00, 293.66, 349.23],  # Bbmaj7
        [130.81, 196.00, 261.63, 329.63, 392.00],  # C
        [110.00, 164.81, 220.00, 261.63, 329.63],  # Am7
    ]
    left = np.zeros(n, dtype=np.float64)
    right = np.zeros(n, dtype=np.float64)
    chord_len = 8.0
    for idx in range(int(total_dur / chord_len) + 1):
        cs = int(idx * chord_len * sr)
        ce = min(n, int((idx + 1.25) * chord_len * sr))
        if cs >= n:
            break
        lt = np.arange(ce - cs) / sr
        env = np.sin(np.pi * np.clip(lt / ((ce - cs) / sr), 0, 1)) ** 1.6
        freqs = chords[idx % len(chords)]
        for k, f in enumerate(freqs):
            detune = 0.25 * (k - 2)
            # Soft organ-like synth (fundamental + quiet 2nd harmonic)
            sig_l = 0.045 * (np.sin(2 * np.pi * (f - detune) * lt + k * 0.7) + 0.18 * np.sin(4 * np.pi * f * lt))
            sig_r = 0.045 * (np.sin(2 * np.pi * (f + detune) * lt + k * 1.1) + 0.18 * np.sin(4 * np.pi * (f + 0.1) * lt))
            pan = 0.5 + 0.35 * math.sin(k * 1.7 + idx)
            left[cs:ce] += env * sig_l * (1.0 - pan * 0.4)
            right[cs:ce] += env * sig_r * (0.6 + pan * 0.4)

    # Subtle 100 BPM pulse (kicks in after cold open 4.0s, softens at end)
    beat = 0.60
    pulse_env_mask = np.clip((t - 4.0) / 3.0, 0, 1) * np.clip((total_dur - 4.0 - t) / 4.0, 0, 1)
    for b_idx in range(int(total_dur / beat)):
        bt = b_idx * beat
        if bt < 5.0 or bt > total_dur - 5.0:
            continue
        bs = int(bt * sr)
        bl = int(0.18 * sr)
        be = min(n, bs + bl)
        lt = np.arange(be - bs) / sr
        freq = 58.0 + 46.0 * np.exp(-lt * 28.0)
        kick = 0.12 * np.exp(-lt * 16.0) * np.sin(2 * np.pi * freq * lt)
        kick *= pulse_env_mask[bs:be]
        left[bs:be] += kick
        right[bs:be] += kick
        # Delicate high metallic tick on offbeats during builds
        if b_idx % 2 == 1:
            tl = min(n - bs, int(0.03 * sr))
            tt = np.arange(tl) / sr
            rng = np.random.default_rng(1000 + b_idx)
            tick = 0.012 * np.exp(-tt * 140.0) * rng.standard_normal(tl) * pulse_env_mask[bs:bs + tl]
            left[bs:bs + tl] += tick * 0.8
            right[bs:bs + tl] += tick * 1.0

    # Brass-like harmonic transition chimes at each chapter start
    for ct in chapter_times:
        cs = int(ct * sr)
        cl = int(1.6 * sr)
        ce = min(n, cs + cl)
        if cs >= n:
            continue
        lt = np.arange(ce - cs) / sr
        chime = 0.065 * np.exp(-lt * 3.1) * (
            np.sin(2 * np.pi * 587.33 * lt)
            + 0.45 * np.sin(2 * np.pi * 880.0 * lt)
            + 0.25 * np.sin(2 * np.pi * 1174.66 * lt)
        )
        left[cs:ce] += chime * 0.9
        right[cs:ce] += chime * 1.0

    # Authentic Dhun 16-MFSK audible packet chime inside Dhun chapter!
    burst = render_dhun_audio_burst(sr, "PRATYAKSH 2026")
    ds = int((dhun_start + 1.1) * sr)
    de = min(n, ds + len(burst))
    if ds < n:
        sig = burst[:de - ds] * 0.14
        left[ds:de] += sig
        right[ds:de] += sig

    # Master fade in/out
    fade_in = np.clip(t / 1.4, 0, 1)
    fade_out = np.clip((total_dur - t) / 2.8, 0, 1)
    left *= fade_in * fade_out
    right *= fade_in * fade_out

    stereo = np.stack([left, right], axis=1)
    peak = np.max(np.abs(stereo)) + 1e-9
    stereo = np.clip(stereo / max(peak, 0.95) * 0.88, -1.0, 1.0)
    pcm = (stereo * 32767.0).astype(np.int16)
    with wave.open(str(out_wav), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(pcm.tobytes())
    print(f"  [audio] {out_wav.name} ({total_dur:.1f}s stereo 48kHz + Dhun 16-MFSK burst)")


def main():
    print("Building Pratyaksh Raj Maker Portfolio Video (1920x1080 @ 30fps)...")
    # Timeline specification (sum = 98.0 seconds — crisp, zero filler!)
    plan = [
        ("01_title", 5.5),
        ("02_pratyaksh_intro", 5.0),
        ("03_pratyaksh_proof", 5.5),
        ("04_buddha", 6.5),
        ("05_pradyut_launch_clip", 6.0),
        ("06_pradyut_4k_proof", 5.5),
        ("07_soc_die", 4.5),
        ("08_soc_rtl_clip", 3.0),
        ("09_dhara_lipi", 6.5),
        ("10_dhun_modem", 6.0),
        ("11_sensing_astro", 4.5),
        ("12_apex_cars", 6.5),
        ("13_omnisim_wing_clip", 2.8),
        ("14_let_there_clip", 5.5),
        ("15_bihar_clip", 5.5),
        ("16_bihar_stills", 4.5),
        ("17_nature_clip", 4.2),
        ("18_samurai", 4.0),
        ("19_systems_grid", 5.0),
        ("20_outro", 5.0),
    ]
    total_dur = sum(d for _, d in plan)
    offsets = {}
    cur = 0.0
    for name, d in plan:
        offsets[name] = cur
        cur += d
    print(f"Total duration: {total_dur:.1f}s across {len(plan)} curated scenes")

    # Pre-load images once
    def img(name):
        return Image.open(ASSETS / name).convert("RGB")

    seg_files = []

    # 01 — Cold Open / Title
    f = TMP / "01_title.mp4"
    seg_files.append(f)
    hero_bg = img("pradyut_hero.jpg")
    def fn_01(i, n):
        p = i / max(1, n - 1)
        e = ease_out_cubic(p / 0.35)
        canvas = cover_crop(hero_bg, W, H, zoom=1.06 + 0.06 * p, pan_x=0.04 * (p - 0.5))
        canvas = canvas.filter(ImageFilter.GaussianBlur(radius=4))
        dark = Image.new("RGB", (W, H), BG)
        canvas = Image.blend(dark, canvas, 0.24)
        draw_grid_bg(canvas)
        d = ImageDraw.Draw(canvas)
        # Animated brass rule
        rw = int(140 * ease_out_cubic(p / 0.28))
        d.line([(W // 2 - rw, 355), (W // 2 + rw, 355)], fill=BRASS, width=3)
        d.text((W // 2, 315), "SELECTED ENGINEERING WORKS  ·  2025 – 2026", font=F_MONO(21), fill=BRASS, anchor="mm")
        d.text((W // 2, 468), "PRATYAKSH RAJ", font=F_DISPLAY(168), fill=INK, anchor="mm")
        d.text((W // 2, 578), "Maker Portfolio", font=F_SERIF(68), fill=BRASS, anchor="mm")
        d.text((W // 2, 668), "Differential equations  ·  Photonic & silicon chips  ·  .lipi DSL  ·  Acoustic modems  ·  Metal 3 ray tracing  ·  Cinema",
               font=F_BODY(24), fill=MUTED, anchor="mm")
        # Fade in from black
        alpha = min(1.0, i / 18.0) * min(1.0, (n - 1 - i) / 10.0)
        return np.array(Image.blend(dark, canvas, alpha), dtype=np.uint8)
    write_segment_from_frames(f, int(5.5 * FPS), fn_01)

    # 02 — The Pratyaksh Framework Intro + Dahlquist
    f = TMP / "02_pratyaksh_intro.mp4"
    seg_files.append(f)
    dahl = img("pratyaksh_dahlquist.png")
    def fn_02(i, n):
        p = i / max(1, n - 1)
        canvas = Image.new("RGB", (W, H), BG)
        draw_grid_bg(canvas)
        d = ImageDraw.Draw(canvas)
        draw_chrome(d, "01", "The Pratyaksh Framework", "DOI: 10.5281/zenodo.23012055", offsets["02_pratyaksh_intro"] + p * 5.0, total_dur, GREEN)
        # Left thesis column
        d.text((76, 175), "Autonomous\nCurvature-Damped\nExplicit Solvers", font=F_HEAD(60), fill=INK)
        d.text((76, 420), "Matrix-free O(N) C++20 single header  ·  Zero Jacobians", font=F_BODY(24), fill=MUTED)
        # Equation card
        d.rounded_rectangle([76, 485, 760, 615], radius=10, fill=SURFACE, outline=BRASS_DIM, width=2)
        d.text((104, 512), "C  =  k4 − k3 − k2 + k1", font=F_MONO(26), fill=BRASS)
        d.text((104, 558), "y' =  y + (k1+2k2+2k3+k4) / (6 + (α·Ĉ)^β)", font=F_MONO(22), fill=INK)
        # Metrics
        metrics = [("131.5×", "FASTER 3D PDE (N=15,625)"), ("48×", "FASTER 49K-ODE BATTERY"), ("1.0000", "|R(z)| AS Re(z) → −∞"), ("5 THMS", "LEAN 4.34.1 VERIFIED")]
        for k, (val, lbl) in enumerate(metrics):
            mx = 76 + (k % 2) * 345
            my = 670 + (k // 2) * 118
            d.line([(mx, my), (mx, my + 82)], fill=BRASS if k % 2 == 0 else CYAN, width=3)
            d.text((mx + 20, my), val, font=F_MONO(42), fill=INK)
            d.text((mx + 20, my + 52), lbl, font=F_MONO(15), fill=MUTED)
        # Right chart panel
        panel = contain_fit(dahl, 1020, 620, bg=(250, 250, 252), pad=18)
        canvas.paste(panel, (824, 215))
        d.rectangle([824, 215, 824 + 1020, 215 + 620], outline=LINE, width=2)
        d.text((824, 855), "Dahlquist stiff axis: RK4 explodes to 10⁶  ·  DOPRI5 to 10⁸  ·  Pratyaksh-II asymptotes cleanly to 1.0000", font=F_MONO(16), fill=MUTED)
        alpha = min(1.0, i / 12.0) * min(1.0, (n - 1 - i) / 10.0)
        return np.array(Image.blend(Image.new("RGB", (W, H), BG), canvas, alpha), dtype=np.uint8)
    write_segment_from_frames(f, int(5.0 * FPS), fn_02)

    # 03 — Pratyaksh Scaling + 3D State
    f = TMP / "03_pratyaksh_proof.mp4"
    seg_files.append(f)
    sc = img("pratyaksh_scaling.png")
    st3 = img("pratyaksh_3d_state.png")
    def fn_03(i, n):
        p = i / max(1, n - 1)
        canvas = Image.new("RGB", (W, H), BG)
        draw_grid_bg(canvas)
        d = ImageDraw.Draw(canvas)
        draw_chrome(d, "01", "The Pratyaksh Framework · Benchmarks", "FORMALLY PROVEN + C++20", offsets["03_pratyaksh_proof"] + p * 5.5, total_dur, GREEN)
        p1 = contain_fit(sc, 1040, 560, bg=(252, 252, 254), pad=16)
        p2 = contain_fit(st3, 700, 560, bg=(252, 252, 254), pad=16)
        canvas.paste(p1, (76, 195))
        canvas.paste(p2, (1144, 195))
        d.rectangle([76, 195, 76 + 1040, 195 + 560], outline=LINE, width=2)
        d.rectangle([1144, 195, 1144 + 700, 195 + 560], outline=LINE, width=2)
        d.text((76, 785), "1D / 2D / 3D PDE Scaling vs. Sparse Implicit (IDAKLU-style)  —  Up to 13.4× less RAM, zero matrix fill-in", font=F_BODY(24), fill=INK)
        d.text((76, 825), "CFD Burgers shock: 0.05 ms C++ (10,265× vs dense Newton)  ·  Neural ODE: 2.3× vs BDF  ·  Burgers TV violations: 0", font=F_MONO(18), fill=BRASS)
        d.text((76, 868), "Lean 4.34.1 proves O(3) equivariance, norm/scale invariance, strictly positive denominator & non-symplectic contraction.", font=F_MONO(16), fill=MUTED)
        alpha = min(1.0, i / 12.0) * min(1.0, (n - 1 - i) / 10.0)
        return np.array(Image.blend(Image.new("RGB", (W, H), BG), canvas, alpha), dtype=np.uint8)
    write_segment_from_frames(f, int(5.5 * FPS), fn_03)

    # 04 — Project Buddha
    f = TMP / "04_buddha.mp4"
    seg_files.append(f)
    b_ar = img("buddha_arenas.png")
    b_no3 = img("buddha_no3_plot.png")
    b_roc = img("buddha_rocket_profile.png")
    def fn_04(i, n):
        p = i / max(1, n - 1)
        canvas = Image.new("RGB", (W, H), BG)
        draw_grid_bg(canvas)
        d = ImageDraw.Draw(canvas)
        draw_chrome(d, "02", "Project Buddha · Autonomous Discovery", "M2 METAL + RUST/PY/LEAN", offsets["04_buddha"] + p * 6.5, total_dur, CYAN)
        d.text((76, 155), "“BUDDHA doesn't suppose. It searches, proves, and discovers.”", font=F_SERIF(44), fill=BRASS)
        d.text((76, 222), "137 non-isomorphic Lie algebras (||J||₁ = 0)  ·  3.52× fewer Rubik's Cube nodes  ·  8.56× lossless compression  ·  M2 Metal CAD nozzle",
               font=F_BODY(23), fill=INK)
        # Three crisp evidence panels
        c1 = contain_fit(b_ar, 760, 480, bg=(252, 252, 254), pad=10)
        c2 = contain_fit(b_no3, 500, 480, bg=(252, 252, 254), pad=10)
        c3 = contain_fit(b_roc, 460, 480, bg=(252, 252, 254), pad=10)
        canvas.paste(c1, (76, 290))
        canvas.paste(c2, (860, 290))
        canvas.paste(c3, (1384, 290))
        d.text((76, 788), "5 REAL-WORLD ARENAS (Ep 5.76M)", font=F_MONO(16), fill=BRASS)
        d.text((860, 788), "NO-THREE-IN-A-LINE WITNESS (n=480: 729/960)", font=F_MONO(16), fill=BRASS)
        d.text((1384, 788), "METAL ZERO-BIAS NOZZLE CAD (M=0.27→2.21)", font=F_MONO(16), fill=BRASS)
        d.text((76, 845), "Audit honesty: n=480 grid sets are verified empirical witnesses (not analytic proof); v19.5 X-ray isolated 3 inference-layer bugs.", font=F_MONO(16), fill=MUTED)
        alpha = min(1.0, i / 12.0) * min(1.0, (n - 1 - i) / 10.0)
        return np.array(Image.blend(Image.new("RGB", (W, H), BG), canvas, alpha), dtype=np.uint8)
    write_segment_from_frames(f, int(6.5 * FPS), fn_04)

    # 05 — REAL CLIP: PRADYUT V3 Blender Cycles Launch
    f = TMP / "05_pradyut_launch_clip.mp4"
    seg_files.append(f)
    make_framed_clip_segment(
        CLIP_PRADYUT, start_s=26.0, dur_s=6.0, out_path=f,
        code="03", title="PRADYUT 3×3 Photonic Processor",
        subtitle="180×180×54 mm V3 monolith · 44 STLs · 38 laser SVGs · ATmega328P bare-metal 1 Mbps UART",
        badge="BLENDER CYCLES CAD", t_offset=offsets["05_pradyut_launch_clip"], total_dur=total_dur,
        badge_color=BRASS, stats=[("FDM PRINT", "13h 56m"), ("ENCLOSURE", "435.6 g PLA")]
    )

    # 06 — PRADYUT Real Hardware Proof: 4K Blue Marble Optical Transfer
    f = TMP / "06_pradyut_4k_proof.mp4"
    seg_files.append(f)
    p4k = img("pradyut_4k_optical.jpg")
    plm = img("pradyut_lm324n.png")
    def fn_06(i, n):
        p = i / max(1, n - 1)
        canvas = Image.new("RGB", (W, H), BG)
        draw_grid_bg(canvas)
        d = ImageDraw.Draw(canvas)
        draw_chrome(d, "03", "PRADYUT 3×3 · Real Hardware Optical Link", "HW VERIFIED · 0 BIT ERRORS", offsets["06_pradyut_4k_proof"] + p * 5.5, total_dur, GREEN)
        main_p = contain_fit(p4k, 1140, 690, bg=(10, 12, 18), pad=8)
        canvas.paste(main_p, (76, 175))
        d.rectangle([76, 175, 76 + 1140, 175 + 690], outline=GREEN, width=2)
        # Right column: live stats + LM324N bench schematic
        d.text((1250, 185), "9,771,632", font=F_DISPLAY(96), fill=GREEN)
        d.text((1250, 282), "BITS TRANSFERRED  ·  ZERO ERRORS", font=F_MONO(18), fill=INK)
        d.text((1250, 322), "393.20 kbps optical  ·  Bare Red LED + 100 kΩ\n1.1 V ACBG  ·  SHA-256 EXACT MATCH\n1,221,454 B NASA Blue Marble 4K UHD",
               font=F_BODY(21), fill=MUTED)
        sch = contain_fit(plm, 594, 330, bg=(252, 252, 254), pad=8)
        canvas.paste(sch, (1250, 445))
        d.rectangle([1250, 445, 1250 + 594, 445 + 330], outline=LINE, width=2)
        d.text((1250, 792), "Active Bench: LM324N ×15 amp seated (BPW34 roadmap)", font=F_MONO(16), fill=BRASS)
        d.text((1250, 826), "Turbo 864.6 kbps failed (49.6% OK) — logged honestly.", font=F_MONO(15), fill=MUTED)
        alpha = min(1.0, i / 12.0) * min(1.0, (n - 1 - i) / 10.0)
        return np.array(Image.blend(Image.new("RGB", (W, H), BG), canvas, alpha), dtype=np.uint8)
    write_segment_from_frames(f, int(5.5 * FPS), fn_06)

    # 07 — PRADYUT-SoC ASIC Floorplan & Yosys
    f = TMP / "07_soc_die.mp4"
    seg_files.append(f)
    die = img("soc_die_hero.jpg")
    syn = img("soc_synth_abfp.png")
    def fn_07(i, n):
        p = i / max(1, n - 1)
        canvas = Image.new("RGB", (W, H), BG)
        draw_grid_bg(canvas)
        d = ImageDraw.Draw(canvas)
        draw_chrome(d, "04", "PRADYUT-SoC Optical Matrix ASIC", "RTL VERIFIED · 121/121 PASS", offsets["07_soc_die"] + p * 4.5, total_dur, GREEN)
        dc = cover_crop(die, 880, 560, zoom=1.02 + 0.05 * p)
        sc_p = contain_fit(syn, 856, 560, bg=(12, 16, 26), pad=10)
        canvas.paste(dc, (76, 195))
        canvas.paste(sc_p, (988, 195))
        d.rectangle([76, 195, 76 + 880, 195 + 560], outline=BRASS_DIM, width=2)
        d.rectangle([988, 195, 988 + 856, 195 + 560], outline=LINE, width=2)
        d.text((76, 780), "12 SystemVerilog modules (2,862 LOC) · Full: 17,474 cells · Tiny: 13,957 cells (−20.1%) · ABFP up to 4.00× speedup", font=F_BODY(24), fill=INK)
        d.text((76, 822), "Verilator 5.054 + Icarus: core 121/121 PASS, top 20/20 PASS, opu_host diff 12/12 PASS, C mock MMIO 33/33 PASS", font=F_MONO(18), fill=CYAN)
        d.text((76, 862), "Note: 3D die render is a Yosys-proportional conceptual floorplan (not GDSII). Cloud SKY130 TinyTapeout CI configured.", font=F_MONO(16), fill=MUTED)
        alpha = min(1.0, i / 12.0) * min(1.0, (n - 1 - i) / 10.0)
        return np.array(Image.blend(Image.new("RGB", (W, H), BG), canvas, alpha), dtype=np.uint8)
    write_segment_from_frames(f, int(4.5 * FPS), fn_07)

    # 08 — REAL CLIP: Verilator RTL Live 3D Game (PHOTON RUN)
    f = TMP / "08_soc_rtl_clip.mp4"
    seg_files.append(f)
    make_framed_clip_segment(
        CLIP_RTL, start_s=0.0, dur_s=3.0, out_path=f,
        code="04", title="PHOTON RUN · Live Verilator RTL",
        subtitle="3D wireframe SO(3) matrix rotation executed cycle-by-cycle by pradyut_core.sv (52,419 cyc, 49.6% ABFP pruned)",
        badge="LIVE RTL IN 3D GAME", t_offset=offsets["08_soc_rtl_clip"], total_dur=total_dur,
        badge_color=CYAN
    )

    # 09 — Dhara / Dharaa & .lipi DSL
    f = TMP / "09_dhara_lipi.mp4"
    seg_files.append(f)
    dp = img("dhara_phantom.jpg")
    dw = img("dhara_wildfire.jpg")
    def fn_09(i, n):
        p = i / max(1, n - 1)
        canvas = Image.new("RGB", (W, H), BG)
        draw_grid_bg(canvas)
        d = ImageDraw.Draw(canvas)
        draw_chrome(d, "05", "Dhara / Dharaa & .lipi DSL", "INVENTED LANGUAGE · 482 COMMITS", offsets["09_dhara_lipi"] + p * 6.5, total_dur, BRASS)
        # Left: real Dhara screenshots stacked
        p1 = cover_crop(dp, 980, 355, zoom=1.01 + 0.04 * p)
        p2 = cover_crop(dw, 980, 355, zoom=1.02 + 0.03 * p)
        canvas.paste(p1, (76, 165))
        canvas.paste(p2, (76, 540))
        d.rectangle([76, 165, 76 + 980, 165 + 355], outline=BRASS_DIM, width=2)
        d.rectangle([76, 540, 76 + 980, 540 + 355], outline=CYAN, width=2)
        # Right: .lipi DSL code showcase (typewriter effect)
        d.rounded_rectangle([1092, 165, W - 76, 700], radius=10, fill=(10, 13, 19), outline=BRASS_DIM, width=2)
        d.text((1124, 192), "PATNA_AGRI_FLOOD_RISK.LIPI   //   LiPi-DSL", font=F_MONO(18), fill=BRASS)
        lines = [
            "[META]",
            'name = "Patna Agricultural Flood Risk"',
            "domain = HYDROLOGY  //  H3-res-8",
            "",
            "[SOURCE]",
            "provider = GEE_SCRIPT",
            "datasets = S2_SR, SRTM_30M, CHIRPS,",
            "           JRC_GSW, HYDROSHEDS, ESA_WC",
            "",
            "[PHYSICS]",
            "metric = AFRI_COMPOSITE >= 0.40",
            "result = 893 km² high-to-extreme risk",
            "",
            "[RENDER]",
            "layer = REGION | PALETTE = AMBER_CRIMSON",
        ]
        shown = int(len(lines) * min(1.0, p / 0.55)) + 1
        for li, text in enumerate(lines[:shown]):
            col = BRASS if text.startswith("[") else (CYAN if "=" in text else MUTED)
            d.text((1124, 240 + li * 29), text, font=F_MONO(19), fill=col)
        # Cross-domain badge
        d.text((1092, 735), "ONE LANGUAGE, THREE SYSTEMS", font=F_MONO(18), fill=BRASS)
        d.text((1092, 768), "·  Dhara: 260 .lipi plugins + 201 mission scripts\n·  CHAKRA: Zero-Knowledge swarm blackboard (−80% tokens)\n·  OmniSim: SI-unit physics simulation specs",
               font=F_BODY(21), fill=INK)
        alpha = min(1.0, i / 12.0) * min(1.0, (n - 1 - i) / 10.0)
        return np.array(Image.blend(Image.new("RGB", (W, H), BG), canvas, alpha), dtype=np.uint8)
    write_segment_from_frames(f, int(6.5 * FPS), fn_09)

    # 10 — Dhun Acoustic Modem (animated live dual-tone 16-MFSK oscilloscope!)
    f = TMP / "10_dhun_modem.mp4"
    seg_files.append(f)
    def fn_10(i, n):
        p = i / max(1, n - 1)
        canvas = Image.new("RGB", (W, H), BG)
        draw_grid_bg(canvas)
        d = ImageDraw.Draw(canvas)
        draw_chrome(d, "06", "Dhun / SonicLink Acoustic Modem", "4/4 PROFILES PASS · 44.1/48 kHz", offsets["10_dhun_modem"] + p * 6.0, total_dur, GREEN)
        d.text((76, 175), "Data Over Thin Air.", font=F_DISPLAY(108), fill=INK)
        d.text((76, 286), "Zero-hardware Dual-Tone 16-MFSK  ·  Goertzel DSP  ·  CRC-16-CCITT", font=F_BODY(28), fill=BRASS)
        d.text((76, 338), "Pivoted away from HC-SR04 Arduino rangefinder lock-in to pure Web Audio API DSP\ninside Mac & Phone speakers/microphones — 16.8–19.45 kHz near-ultrasonic link.",
               font=F_BODY(22), fill=MUTED)
        # Live animated Dual-Tone waveform & Goertzel bin spectrum!
        wx, wy, ww, wh = 76, 445, 1120, 260
        d.rounded_rectangle([wx, wy, wx + ww, wy + wh], radius=10, fill=(10, 14, 20), outline=CYAN, width=2)
        phase = p * 28.0
        pts = []
        for x in range(0, ww, 4):
            u = x / ww
            env = math.sin(math.pi * u) ** 0.7
            y_val = 0.5 * (math.sin(2 * math.pi * (8 * u - phase)) + math.sin(2 * math.pi * (13 * u - phase * 1.15)))
            pts.append((wx + x, wy + wh // 2 + int(y_val * env * 92)))
        d.line(pts, fill=CYAN, width=3)
        # Animated 16-tone Goertzel bars
        active_a = int((p * 24) % 16)
        active_b = int((p * 17 + 7) % 16)
        bx0, by0 = 1235, 445
        d.rounded_rectangle([bx0, by0, W - 76, by0 + 260], radius=10, fill=(10, 14, 20), outline=BRASS_DIM, width=2)
        d.text((bx0 + 24, by0 + 18), "GOERTZEL 16-MFSK SPECTRUM", font=F_MONO(16), fill=BRASS)
        for k in range(16):
            h_a = 155 if k == active_a else 18 + int(22 * abs(math.sin(phase + k)))
            bar_x = bx0 + 28 + k * 17
            d.rectangle([bar_x, by0 + 230 - h_a, bar_x + 11, by0 + 230], fill=CYAN if k == active_a else (40, 70, 82))
        for k in range(16):
            h_b = 155 if k == active_b else 18 + int(22 * abs(math.cos(phase + k)))
            bar_x = bx0 + 320 + k * 17
            d.rectangle([bar_x, by0 + 230 - h_b, bar_x + 11, by0 + 230], fill=BRASS if k == active_b else (72, 60, 38))
        # Bottom verified trace
        d.text((76, 745), "[TX FRAME]  [Sync1] → [Sync2] → [SOF] → [0x53 'S'] → [Ver/Type 0x11] → [Payload] → [CRC-16 0x4E3F] → [EOF]",
               font=F_MONO(20), fill=GREEN)
        d.text((76, 795), 'BENCH:  high_speed 29.3 B/s PASS   ·   turbo 36.2 B/s PASS   ·   robust 17.3 B/s PASS   ·   audible 21.6 B/s PASS',
               font=F_MONO(19), fill=INK)
        d.text((76, 848), "♪ Listen: Authentic Dhun audible 16-MFSK burst encoding \"PRATYAKSH 2026\" embedded right now in this soundtrack.",
               font=F_SERIF(24), fill=BRASS)
        alpha = min(1.0, i / 12.0) * min(1.0, (n - 1 - i) / 10.0)
        return np.array(Image.blend(Image.new("RGB", (W, H), BG), canvas, alpha), dtype=np.uint8)
    write_segment_from_frames(f, int(6.0 * FPS), fn_10)

    # 11 — Sensing, AtmosDuo & AstroStation Suite
    f = TMP / "11_sensing_astro.mp4"
    seg_files.append(f)
    om_p = img("omnisim_pinn3d.png")
    rkt = img("rocket_shapes.png")
    def fn_11(i, n):
        p = i / max(1, n - 1)
        canvas = Image.new("RGB", (W, H), BG)
        draw_grid_bg(canvas)
        d = ImageDraw.Draw(canvas)
        draw_chrome(d, "06", "Acoustic Lab, AtmosDuo & AstroStation", "AUDIO · DSP · SENSING · ASTRO", offsets["11_sensing_astro"] + p * 4.5, total_dur, CYAN)
        cards = [
            ("AtmosDuo", "Dual-Mac mDNS + NTP clock-synced 3D Dolby Atmos\nHaas 20ms · Linkwitz-Riley 250Hz crossover"),
            ("Predictive ANC", "Real-time AR/LPC + NLMS + quadrature PLL\n<3 ms transient gate for Bluetooth earbuds"),
            ("8-App Sensor Suite", "AcousticLiDAR 3D Pro · AcousticVision · SnoopStrike\nAudioCloak · AeroPulse · EVM · rPPG · AetherCom"),
            ("AstroStation", "Rust eframe + OpenCV 2× Drizzle multi-lens capture\n4,199 stars aligned · 50.33 MP deep-space stack"),
        ]
        for idx, (ct, cd) in enumerate(cards):
            cx = 76 + (idx % 2) * 440
            cy = 185 + (idx // 2) * 200
            d.rounded_rectangle([cx, cy, cx + 416, cy + 176], radius=10, fill=SURFACE, outline=BRASS_DIM if idx % 2 == 0 else LINE, width=2)
            d.text((cx + 26, cy + 28), ct, font=F_HEAD(32), fill=BRASS if idx % 2 == 0 else CYAN)
            d.text((cx + 26, cy + 84), cd, font=F_BODY(19), fill=INK)
        # Right: OmniSim PINN + Rocket Geometry previews
        p1 = contain_fit(om_p, 870, 320, bg=(252, 252, 254), pad=10)
        p2 = contain_fit(rkt, 870, 320, bg=(252, 252, 254), pad=10)
        canvas.paste(p1, (974, 185))
        canvas.paste(p2, (974, 525))
        d.text((76, 610), "ALSO IN THE LAB:", font=F_MONO(18), fill=BRASS)
        d.text((76, 650), "·  Fold-and-Cut Studio (Rodrigues origami hinges)\n·  Wave-State AI (Kuramoto ONN Ising solver)\n·  NoSpeaker (fork of a90.com + Swift tracks)",
               font=F_BODY(22), fill=INK)
        d.text((76, 800), "Right: OmniSim 3D Ethier-Steinman PINN (~1.4% L2) & Parametric Rocket Geometry (Sears-Haack vs Biconvex)",
               font=F_MONO(16), fill=MUTED)
        alpha = min(1.0, i / 12.0) * min(1.0, (n - 1 - i) / 10.0)
        return np.array(Image.blend(Image.new("RGB", (W, H), BG), canvas, alpha), dtype=np.uint8)
    write_segment_from_frames(f, int(4.5 * FPS), fn_11)

    # 12 — ApexHorizon (Swift 6 + Metal 3)
    f = TMP / "12_apex_cars.mp4"
    seg_files.append(f)
    ap_pt = img("apex_pathtraced.jpg")
    ap_gt = img("apex_studio_gt.jpg")
    def fn_12(i, n):
        p = i / max(1, n - 1)
        canvas = Image.new("RGB", (W, H), BG)
        draw_grid_bg(canvas)
        d = ImageDraw.Draw(canvas)
        draw_chrome(d, "07", "ApexHorizon · Swift 6 + Metal 3 Engine", "7,726 AUTH LOC · ZERO SCENKIT", offsets["12_apex_cars"] + p * 6.5, total_dur, BRASS)
        # Crossfade between 16spp Ferrari 458 and Concept GT Studio!
        mix = ease_in_out((p - 0.42) / 0.16)
        im_a = cover_crop(ap_pt, W - 152, 650, zoom=1.01 + 0.05 * p)
        im_b = cover_crop(ap_gt, W - 152, 650, zoom=1.05 - 0.04 * p)
        comp = Image.blend(im_a, im_b, mix)
        canvas.paste(comp, (76, 148))
        d.rectangle([76, 148, W - 76, 148 + 650], outline=BRASS_DIM, width=2)
        caption = "Ferrari 458 Spider  ·  16 spp Metal 3 Path Tracer" if mix < 0.5 else "Concept GT  ·  Hybrid RT + Lumen 1-Bounce GI + Nanite Studio Panel"
        d.text((76, 822), caption, font=F_HEAD(32), fill=INK)
        d.text((76, 868), "Linked directly to Pratyaksh C++20 ODE solver (10-state Pacejka tire physics)  ·  YCoCg TAA  ·  MetalFX  ·  AVFAudio V8/V12", font=F_MONO(18), fill=BRASS)
        alpha = min(1.0, i / 12.0) * min(1.0, (n - 1 - i) / 10.0)
        return np.array(Image.blend(Image.new("RGB", (W, H), BG), canvas, alpha), dtype=np.uint8)
    write_segment_from_frames(f, int(6.5 * FPS), fn_12)

    # 13 — REAL CLIP: OmniSim 3D Continuum Wing
    f = TMP / "13_omnisim_wing_clip.mp4"
    seg_files.append(f)
    make_framed_clip_segment(
        CLIP_OMNI_WING, start_s=0.0, dur_s=2.8, out_path=f,
        code="07", title="OmniSim · 3D Continuum Aerodynamics",
        subtitle="D3Q19 Lattice-Boltzmann + .lipi physics specs + Mach 15 Rusanov bow-shock solver",
        badge="REAL PHYSICS SOLVER", t_offset=offsets["13_omnisim_wing_clip"], total_dur=total_dur,
        badge_color=CYAN
    )

    # 14 — REAL CLIP: LET THERE (WebGPU + WGSL 60s Film)
    f = TMP / "14_let_there_clip.mp4"
    seg_files.append(f)
    make_framed_clip_segment(
        CLIP_LET_THERE, start_s=24.0, dur_s=5.5, out_path=f,
        code="08", title="LET THERE · Pure WebGPU + WGSL Film",
        subtitle="1920×1080@60fps · 1M Toomre N-body particles · 3-cascade JONSWAP FFT ocean · Roche-limit breakup · −14 LUFS score",
        badge="ZERO-DEP WEBGPU CINEMA", t_offset=offsets["14_let_there_clip"], total_dur=total_dur,
        badge_color=CYAN
    )

    # 15 — REAL CLIP: Bihar Chronicles (Blender Cycles 90s Film)
    f = TMP / "15_bihar_clip.mp4"
    seg_files.append(f)
    make_framed_clip_segment(
        CLIP_BIHAR, start_s=10.0, dur_s=5.5, out_path=f,
        code="08", title="Bihar Chronicles · Blender Cycles Metal/T4",
        subtitle="90s GoT-style architectural chronicle of 16 monuments + interactive web-bihar Three.js film site",
        badge="BLENDER CYCLES FILM", t_offset=offsets["15_bihar_clip"], total_dur=total_dur,
        badge_color=BRASS
    )

    # 16 — Bihar Chronicles High-Res Triptych
    f = TMP / "16_bihar_stills.mp4"
    seg_files.append(f)
    ba = img("bihar_astrolabe.jpg")
    bn = img("bihar_nalanda.jpg")
    bs = img("bihar_sasaram.jpg")
    def fn_16(i, n):
        p = i / max(1, n - 1)
        canvas = Image.new("RGB", (W, H), BG)
        draw_grid_bg(canvas)
        d = ImageDraw.Draw(canvas)
        draw_chrome(d, "08", "Bihar Chronicles · Architectural Stills", "16 MONUMENTS · V1 → V5", offsets["16_bihar_stills"] + p * 4.5, total_dur, BRASS)
        for idx, (im, lbl) in enumerate([(ba, "ASTROLABE HERO"), (bn, "NALANDA RATNASAGARA"), (bs, "SASARAM TOMB · V5")]):
            cw = 568
            crop = cover_crop(im, cw, 620, zoom=1.02 + 0.04 * p)
            x0 = 76 + idx * (cw + 32)
            canvas.paste(crop, (x0, 175))
            d.rectangle([x0, 175, x0 + cw, 175 + 620], outline=BRASS_DIM, width=2)
            d.text((x0, 818), lbl, font=F_MONO(20), fill=BRASS)
        d.text((76, 862), "Also built: Pāṭaliputra · Ganga Sky Leviathan (Blender Cycles → Draco GLB → Three.js)", font=F_BODY(21), fill=MUTED)
        alpha = min(1.0, i / 12.0) * min(1.0, (n - 1 - i) / 10.0)
        return np.array(Image.blend(Image.new("RGB", (W, H), BG), canvas, alpha), dtype=np.uint8)
    write_segment_from_frames(f, int(4.5 * FPS), fn_16)

    # 17 — REAL CLIP: Nature Explorer Remotion Studio
    f = TMP / "17_nature_clip.mp4"
    seg_files.append(f)
    make_framed_clip_segment(
        CLIP_NATURE, start_s=6.0, dur_s=4.2, out_path=f,
        code="08", title="Nature Explorer · Remotion 4 Studio",
        subtitle="25,432 authored TS/TSX LOC · 11 rendered 1080p MP4 films · 3D FPV, Kurzgesagt, Sumi-e & Risograph",
        badge="11 RENDERED FILMS", t_offset=offsets["17_nature_clip"], total_dur=total_dur,
        badge_color=GREEN
    )

    # 18 — Samurai Sumi-e & Pure-Code Ink Shark
    f = TMP / "18_samurai.mp4"
    seg_files.append(f)
    sam = img("samurai_iaido.jpg")
    shk = img("nature_sumie_shark.jpg")
    def fn_18(i, n):
        p = i / max(1, n - 1)
        canvas = Image.new("RGB", (W, H), BG)
        draw_grid_bg(canvas)
        d = ImageDraw.Draw(canvas)
        draw_chrome(d, "08", "Pure-Code Ink Cinema · Zero Image Assets", "HTML5 CANVAS 2D + WEBAUDIO", offsets["18_samurai"] + p * 4.0, total_dur, BRASS)
        c1 = contain_fit(sam, 870, 560, bg=(242, 238, 229), pad=8)
        c2 = contain_fit(shk, 870, 560, bg=(242, 238, 229), pad=8)
        canvas.paste(c1, (76, 190))
        canvas.paste(c2, (974, 190))
        d.rectangle([76, 190, 76 + 870, 190 + 560], outline=LINE, width=2)
        d.rectangle([974, 190, 974 + 870, 190 + 560], outline=LINE, width=2)
        d.text((76, 800), "鞘の刃  The Sheathed Blade  ·  4,420 LOC Canvas 2D + Web Audio", font=F_BODY(24), fill=INK)
        d.text((974, 800), "The Iron Thread  ·  Pure-Code Sumi-e Subsea Cable Specimen", font=F_BODY(24), fill=INK)
        alpha = min(1.0, i / 12.0) * min(1.0, (n - 1 - i) / 10.0)
        return np.array(Image.blend(Image.new("RGB", (W, H), BG), canvas, alpha), dtype=np.uint8)
    write_segment_from_frames(f, int(4.0 * FPS), fn_18)

    # 19 — Systems, Hackathons & Applied AI Matrix
    f = TMP / "19_systems_grid.mp4"
    seg_files.append(f)
    ab_im = img("abhigyan_app.jpg")
    fj_im = img("fjord_golden.jpg")
    ch_im = img("chakra_roc.png")
    def fn_19(i, n):
        p = i / max(1, n - 1)
        canvas = Image.new("RGB", (W, H), BG)
        draw_grid_bg(canvas)
        d = ImageDraw.Draw(canvas)
        draw_chrome(d, "09", "Systems, Hackathons & Applied AI", "24+ TOTAL BUILDS ARCHIVED", offsets["19_systems_grid"] + p * 5.0, total_dur, BRASS)
        items = [
            ("PAARTH Awakens", "Rust + macOS AppKit notch\n5,747 LOC procedural 3D AI OS"),
            ("CHAKRA", "Bank of India × IIT Hyd\nAUROC 0.9985 · .lipi ZK swarm"),
            ("MayDay", "Hacker House Goa 2026\nTigerGraph + Lekh DSL cockpit"),
            ("Abhigyan", "Offline RN/Expo edge AI\n<0.1s RAM face + 3D liveness"),
            ("AI Agent Passport", "DID Ed25519 identity + escrow\n@agent-passport/sdk + CLI"),
            ("AI Browser + MCP", "Playwright stealth DOM→JSON\n@modelcontextprotocol/sdk"),
            ("MAAYAA & Fjord", "WebGPU TSL 250k erosion +\nPolyHaven photogrammetry"),
            ("Reno Zoom & dLLM", "Tiled 4× Real-ESRGAN + PoC\nflow-denoising STL viewer"),
        ]
        for idx, (t, desc) in enumerate(items):
            cx = 76 + (idx % 4) * 448
            cy = 180 + (idx // 4) * 200
            d.rounded_rectangle([cx, cy, cx + 422, cy + 174], radius=10, fill=SURFACE, outline=BRASS_DIM if idx < 4 else LINE, width=2)
            d.text((cx + 24, cy + 28), t, font=F_HEAD(29), fill=BRASS if idx < 4 else CYAN)
            d.text((cx + 24, cy + 84), desc, font=F_BODY(19), fill=INK)
        # Bottom 3 visual accents
        b1 = cover_crop(fj_im, 720, 265, zoom=1.02)
        b2 = contain_fit(ch_im, 500, 265, bg=(252, 252, 254), pad=8)
        b3 = contain_fit(ab_im, 480, 265, bg=(250, 250, 252), pad=6)
        canvas.paste(b1, (76, 600))
        canvas.paste(b2, (828, 600))
        canvas.paste(b3, (1360, 600))
        d.text((76, 878), "Fjord Golden Hour (WebGPU TSL)  ·  CHAKRA ROC Curve  ·  Abhigyan Edge Biometrics", font=F_MONO(16), fill=MUTED)
        alpha = min(1.0, i / 12.0) * min(1.0, (n - 1 - i) / 10.0)
        return np.array(Image.blend(Image.new("RGB", (W, H), BG), canvas, alpha), dtype=np.uint8)
    write_segment_from_frames(f, int(5.0 * FPS), fn_19)

    # 20 — Closing Card
    f = TMP / "20_outro.mp4"
    seg_files.append(f)
    def fn_20(i, n):
        p = i / max(1, n - 1)
        canvas = Image.new("RGB", (W, H), BG)
        draw_grid_bg(canvas)
        d = ImageDraw.Draw(canvas)
        rw = int(200 * ease_out_cubic(p / 0.35))
        d.line([(W // 2 - rw, 310), (W // 2 + rw, 310)], fill=BRASS, width=3)
        d.text((W // 2, 270), "EXPLORE THE 3D ARCHIVE, LIVE LABS & PDF DOSSIER", font=F_MONO(20), fill=BRASS, anchor="mm")
        d.text((W // 2, 420), "PRATYAKSH RAJ", font=F_DISPLAY(148), fill=INK, anchor="mm")
        d.text((W // 2, 525), "“Build from first principles. Verify with real physics.”", font=F_SERIF(44), fill=BRASS, anchor="mm")
        d.rounded_rectangle([W // 2 - 430, 600, W // 2 + 430, 676], radius=8, fill=SURFACE, outline=BRASS_DIM, width=2)
        d.text((W // 2, 638), "github.com/Pratyaksh3142/Projects-Pratyaksh-", font=F_MONO(25), fill=INK, anchor="mm")
        d.text((W // 2, 742), "24+ Builds  ·  139 Conversations  ·  DOI 10.5281/zenodo.23012055  ·  2026", font=F_MONO(18), fill=MUTED, anchor="mm")
        alpha = min(1.0, i / 16.0) * min(1.0, (n - 1 - i) / 28.0)
        return np.array(Image.blend(Image.new("RGB", (W, H), BG), canvas, alpha), dtype=np.uint8)
    write_segment_from_frames(f, int(5.0 * FPS), fn_20)

    # Concatenate all segments
    concat_txt = TMP / "concat.txt"
    with open(concat_txt, "w") as cf:
        for sf in seg_files:
            cf.write(f"file '{sf}'\n")
    silent_mp4 = TMP / "silent_concat.mp4"
    subprocess.run([
        "ffmpeg", "-y", "-loglevel", "error",
        "-f", "concat", "-safe", "0", "-i", str(concat_txt),
        "-c", "copy", str(silent_mp4)
    ], check=True)

    # Synthesize original stereo score + Dhun 16-MFSK chime
    chapter_times = [
        offsets["02_pratyaksh_intro"],
        offsets["04_buddha"],
        offsets["05_pradyut_launch_clip"],
        offsets["07_soc_die"],
        offsets["09_dhara_lipi"],
        offsets["10_dhun_modem"],
        offsets["12_apex_cars"],
        offsets["14_let_there_clip"],
        offsets["19_systems_grid"],
        offsets["20_outro"],
    ]
    wav_path = TMP / "soundtrack.wav"
    synthesize_soundtrack(total_dur, chapter_times, offsets["10_dhun_modem"], wav_path)

    # Mux Master (high quality) + Web/GitHub optimized (<30 MB)
    master = ROOT / "docs" / "Pratyaksh_Raj_Maker_Portfolio_Master.mp4"
    web = ROOT / "public" / "media" / "maker_reel.mp4"
    subprocess.run([
        "ffmpeg", "-y", "-loglevel", "error",
        "-i", str(silent_mp4), "-i", str(wav_path),
        "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-pix_fmt", "yuv420p",
        "-af", "loudnorm=I=-14.5:TP=-1.5:LRA=11",
        "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
        "-movflags", "+faststart", "-shortest", str(master)
    ], check=True)
    subprocess.run([
        "ffmpeg", "-y", "-loglevel", "error",
        "-i", str(master),
        "-c:v", "libx264", "-preset", "medium", "-crf", "26", "-maxrate", "2200k", "-bufsize", "4400k",
        "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "128k", "-ar", "48000",
        "-movflags", "+faststart", str(web)
    ], check=True)

    print(f"DONE! Master: {master.stat().st_size/(1024*1024):.1f} MB | Web: {web.stat().st_size/(1024*1024):.1f} MB")


if __name__ == "__main__":
    main()
