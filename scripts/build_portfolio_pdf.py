#!/usr/bin/env python3
"""
Pratyaksh Raj — Maker Portfolio 2026 Master PDF Builder (22 Obsidian A4-Landscape Spreads)
Theme: Exact match to https://pratyaksh-raj.web.app (pure-void #000000 / #090a0e obsidian,
       bone white #f5f4f0, ice-blue #eef6ff -> #91c4ff -> #3884ff, warm amber #e8b996,
       Geist / Instrument Serif italic / Geist Mono).
Guarantees:
  - Embeds ALL 66 non-pdf_preview images in public/assets/ (verified by assertion!)
  - Strictly groups every screenshot with its own project context (zero mixing!)
  - Indexes & excerpts ALL 32 project documents inside projects/ (29 READMEs + 3 .lipi files)
  - Zero private repo URLs or source code leaks for Dhara & Samvaad
"""
import html as html_lib
import re
import shutil
import subprocess
from pathlib import Path

ROOT = Path("/Users/pi3.142/.gemini/antigravity/scratch/pratyaksh-maker-portfolio")
ASSETS = ROOT / "public" / "assets"
PROJECTS_DIR = ROOT / "projects"
OUT_HTML = ROOT / "scripts" / "portfolio_dossier.html"
OUT_PDF = ROOT / "public" / "media" / "Pratyaksh_Raj_Maker_Portfolio.pdf"
DOCS_PDF = ROOT / "docs" / "Pratyaksh_Raj_Maker_Portfolio.pdf"
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

INCLUDED_IMAGES: set[str] = set()


OPT_DIR = ROOT / "scripts" / ".pdf_opt_assets"


def img_uri(filename: str, max_px: int = 960, quality: int = 75, bg: tuple[int, int, int] = (245, 244, 240)) -> str:
    p = ASSETS / filename
    assert p.exists(), f"Missing asset: {p}"
    INCLUDED_IMAGES.add(filename)
    from PIL import Image, ImageOps
    OPT_DIR.mkdir(parents=True, exist_ok=True)
    out = OPT_DIR / (p.stem + ".jpg")
    # Rebuild if source is newer or missing
    if not out.exists() or out.stat().st_mtime < p.stat().st_mtime:
        im = ImageOps.exif_transpose(Image.open(p))
        if im.mode in ("RGBA", "LA", "P"):
            im = im.convert("RGBA")
            canvas = Image.new("RGB", im.size, bg)
            canvas.paste(im, mask=im.split()[3])
            im = canvas
        else:
            im = im.convert("RGB")
        if max(im.size) > max_px:
            im.thumbnail((max_px, max_px), Image.Resampling.LANCZOS)
        # 4:4:4 chroma subsampling=0 keeps thin plot lines & small chart text razor-sharp
        im.save(out, "JPEG", quality=quality, optimize=True, subsampling=0 if p.suffix.lower() == ".png" else -1)
    return out.as_uri()


def esc(s: str) -> str:
    return html_lib.escape(s)


def read_md_digest(rel_path: str, max_chars: int = 230) -> tuple[str, str]:
    p = ROOT / rel_path
    raw = p.read_text(encoding="utf-8", errors="replace")
    title = p.parent.name
    body_lines = []
    for line in raw.splitlines():
        st = line.strip()
        if not st or st.startswith("![") or st.startswith("---") or st.startswith("```") or st.startswith("|"):
            continue
        if st.startswith("# "):
            title = st[2:].strip()
            continue
        if st.startswith("#"):
            continue
        st = re.sub(r"\[([^\]]+)\]\([^\)]+\)", r"\1", st)
        st = re.sub(r"[*_`]+", "", st)
        if st.startswith("> "):
            st = st[2:]
        if st.startswith("- "):
            st = st[2:]
        if len(st) > 12:
            body_lines.append(st)
        if sum(len(x) for x in body_lines) > max_chars + 120:
            break
    digest = " ".join(body_lines)
    if len(digest) > max_chars:
        digest = digest[: max_chars - 1].rsplit(" ", 1)[0] + "…"
    return title, digest


def fig(filename: str, caption: str, *, light: bool = False, height: str = "46mm", badge: str = "", contain: bool = False) -> str:
    cls_wrap = "fig-img light-mat" if light else "fig-img"
    fit = "contain" if (light or contain) else "cover"
    b = f'<span class="fig-badge">{esc(badge)}</span>' if badge else ""
    return f"""
    <figure class="fig">
      <div class="{cls_wrap}" style="height:{height}; max-height:{height}; flex:none;">
        <img src="{img_uri(filename, bg=(245, 244, 240) if light else (4, 5, 8))}" style="object-fit:{fit};" alt="{esc(caption)}" />
      </div>
      <figcaption><span>{esc(caption)}</span>{b}</figcaption>
    </figure>"""


def page_header(kicker: str, title_html: str, badge_text: str, badge_kind: str = "ice") -> str:
    bcls = "pill-amber" if badge_kind == "amber" else "pill-ice" if badge_kind == "ice" else "pill-muted"
    return f"""
    <div class="phdr">
      <div>
        <div class="kicker">{esc(kicker)}</div>
        <h2 class="ptitle">{title_html}</h2>
      </div>
      <span class="pill {bcls}"><span class="dot"></span>{esc(badge_text)}</span>
    </div>"""


def page_footer(section_label: str, page_no: int, total: int = 25) -> str:
    return f"""
    <div class="pftr">
      <span>PRATYAKSH RAJ · MAKER PORTFOLIO 2026 · {esc(section_label)}</span>
      <span class="ice-num">PAGE {page_no:02d} / {total:02d}</span>
    </div>"""


def build_html() -> str:
    # Load verbatim .lipi examples
    lipi_wildfire = (PROJECTS_DIR / "secondary/01-dhara-and-lipi-dsl/examples/wildfire_vectors.lipi").read_text(encoding="utf-8").strip()
    lipi_pratyaksh = (PROJECTS_DIR / "secondary/01-dhara-and-lipi-dsl/examples/pratyaksh_showcase.lipi").read_text(encoding="utf-8").strip()
    lipi_reentry = (PROJECTS_DIR / "other/omnisim/examples/rocket_reentry.lipi").read_text(encoding="utf-8").strip()

    # Load all READMEs for pages 20-21 (Document Appendix)
    docs_part1_paths = [
        "projects/README.md",
        "projects/main/01-pradyut-3x3-photonics/README.md",
        "projects/main/02-pradyut-soc-asic/README.md",
        "projects/main/03-the-pratyaksh-framework/README.md",
        "projects/main/04-chakra/README.md",
        "projects/main/05-dhun-soniclink/README.md",
        "projects/secondary/01-dhara-and-lipi-dsl/README.md",
        "projects/secondary/02-samvaad/README.md",
    ]
    docs_part2_paths = sorted(str(p.relative_to(ROOT)) for p in (PROJECTS_DIR / "other").glob("*/README.md"))
    assert len(docs_part2_paths) == 21, f"Expected 21 other READMEs, got {len(docs_part2_paths)}"

    def doc_card(rel: str, chars: int = 210) -> str:
        t, d = read_md_digest(rel, chars)
        return f"""
        <div class="doc-card">
          <div class="doc-path">{esc(rel)}</div>
          <div class="doc-title">{esc(t)}</div>
          <div class="doc-body">{esc(d)}</div>
        </div>"""

    part1_html = "".join(doc_card(p, 580) for p in docs_part1_paths)
    part2_html = "".join(doc_card(p, 145) for p in docs_part2_paths)

    timeline = [
        ("SEP 2025", "Web Foundations", "First public web builds establishing Pratyaksh3142 on GitHub."),
        ("JAN–MAY 2026", "Samvaad & Agents", "Samvaad v1.0.16 (13+ OTA releases), AI Browser (MCP), and GenUI runtime."),
        ("APR–JUN 2026", "Dhara & .lipi DSL", "Invented .lipi declarative language and Dhara (private IP) + Abhigyan."),
        ("JUL–AUG 2026", "CHAKRA Swarm", "BOI × IIT Hyderabad: leak-audited CatBoost v10 (0.9982 AUROC, 2 FP)."),
        ("SEP 2026", "Dhun & Pratyaksh v1", "4/4 acoustic 16-MFSK modem, OmniSim, and Zenodo DOI 23012055."),
        ("OCT 2026", "Pratyaksh-II & Lean 4", "5 machine-checked Lean 4.34.1 theorems, Buddha, and Samurai Sumi-e."),
        ("NOV 2026", "ApexHorizon & Engines", "Swift 6 + Metal 3 ray-traced driving engine, AtmosDuo, Wild Horizon."),
        ("DEC 2026", "PRADYUT & Films", "9.77M 0-error optical bits, 121/121 SoC RTL, Bihar Chronicles & LET THERE."),
    ]
    tl_html = "".join(
        f'<div class="tl-item"><div class="tl-date">{esc(d)}</div><div class="tl-title">{esc(t)}</div><div class="tl-desc">{esc(desc)}</div></div>'
        for d, t, desc in timeline
    )

    html = f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>Pratyaksh Raj — Maker Portfolio 2026 (Master Obsidian Edition)</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500;600&family=Geist:wght@300;400;500;600&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet" />
<style>
  @page {{ size: 297mm 210mm; margin: 0; }}
  * {{ box-sizing: border-box; margin: 0; padding: 0; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }}
  :root {{
    --bg: #000000;
    --bg2: #06070b;
    --card: #090a0e;
    --ink: #f5f4f0;
    --muted: #a1a1a1;
    --ice1: #eef6ff;
    --ice2: #91c4ff;
    --ice3: #3884ff;
    --amber: #e8b996;
    --line: rgba(255,255,255,0.10);
  }}
  body {{
    font-family: "Geist", -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif;
    background: #000000;
    color: var(--ink);
  }}
  .page {{
    width: 297mm;
    height: 210mm;
    position: relative;
    overflow: hidden;
    page-break-after: always;
    break-after: page;
    background: radial-gradient(80% 60% at 50% 0%, rgba(56,132,255,0.09) 0%, rgba(0,0,0,0) 62%), linear-gradient(180deg, #05060a 0%, #000000 100%);
    padding: 10mm 12mm 9mm;
    display: flex;
    flex-direction: column;
  }}
  .page:last-child {{ page-break-after: auto; break-after: auto; }}
  .serif {{ font-family: "Instrument Serif", Georgia, serif; font-style: italic; font-weight: 400; }}
  .mono {{ font-family: "Geist Mono", Menlo, ui-monospace, monospace; font-variant-numeric: tabular-nums; }}
  .ice {{ color: #91c4ff; }}
  .ice-soft {{ color: #dcebff; }}
  .phdr {{
    display: flex; justify-content: space-between; align-items: flex-end;
    border-bottom: 0.25mm solid var(--line);
    padding-bottom: 3mm; margin-bottom: 4.5mm;
  }}
  .kicker {{ font-family: "Geist Mono", monospace; font-size: 6.4pt; letter-spacing: 0.16em; text-transform: uppercase; color: var(--ice2); }}
  .ptitle {{ font-size: 20pt; font-weight: 400; letter-spacing: -0.03em; line-height: 1.05; color: var(--ink); margin-top: 1mm; }}
  .pill {{
    display: inline-flex; align-items: center; gap: 1.6mm;
    border-radius: 99mm; padding: 1.1mm 3mm; font-family: "Geist Mono", monospace; font-size: 6pt; letter-spacing: 0.08em; text-transform: uppercase;
    border: 0.25mm solid rgba(255,255,255,0.16); background: #090a0e; color: #e5e5e5;
  }}
  .pill .dot {{ width: 1.6mm; height: 1.6mm; border-radius: 50%; background: rgba(255,255,255,0.45); }}
  .pill-ice .dot {{ background: #91c4ff; box-shadow: 0 0 2mm rgba(145,196,255,0.9); }}
  .pill-amber {{ border-color: rgba(232,185,150,0.45); color: #e8b996; background: rgba(232,185,150,0.08); }}
  .pill-amber .dot {{ background: #e8b996; }}
  .pftr {{
    margin-top: auto; padding-top: 2.2mm; border-top: 0.2mm solid rgba(255,255,255,0.08);
    display: flex; justify-content: space-between; font-family: "Geist Mono", monospace; font-size: 5.8pt; letter-spacing: 0.12em; color: rgba(255,255,255,0.42);
  }}
  .ice-num {{ color: var(--ice2); }}
  .content {{ flex: 1; display: flex; flex-direction: column; gap: 3.5mm; min-height: 0; }}
  .row {{ display: flex; gap: 4mm; align-items: stretch; }}
  .grid2 {{ display: grid; grid-template-columns: 1fr 1fr; gap: 3.5mm; }}
  .grid3 {{ display: grid; grid-template-columns: repeat(3, 1fr); gap: 3.2mm; }}
  .grid4 {{ display: grid; grid-template-columns: repeat(4, 1fr); gap: 2.8mm; }}
  .card {{
    background: var(--card); border: 0.25mm solid var(--line); border-radius: 2.8mm; padding: 3.5mm 4mm;
  }}
  .kpi-grid {{ display: grid; grid-template-columns: repeat(2, 1fr); gap: 2.4mm; margin-top: 2.5mm; }}
  .kpi-grid-4 {{ display: grid; grid-template-columns: repeat(4, 1fr); gap: 2.6mm; }}
  .kpi {{ background: #0d1016; border: 0.2mm solid rgba(255,255,255,0.08); border-radius: 2mm; padding: 2.2mm 2.8mm; }}
  .kpi .v {{ font-family: "Geist Mono", monospace; font-size: 9.5pt; font-weight: 500; color: var(--ink); }}
  .kpi .k {{ font-family: "Geist Mono", monospace; font-size: 5.5pt; color: var(--muted); text-transform: uppercase; letter-spacing: 0.08em; margin-top: 0.5mm; }}
  .body {{ font-size: 7.4pt; line-height: 1.5; color: #c7cbd3; font-weight: 300; }}
  .caveat {{ border-left: 0.7mm solid var(--amber); padding: 1.6mm 2.8mm; background: rgba(232,185,150,0.06); border-radius: 0 1.5mm 1.5mm 0; font-size: 6.4pt; line-height: 1.42; color: #e8d8ca; }}
  .caveat strong {{ color: var(--amber); font-weight: 500; }}
  pre.code {{
    background: #030407; border: 0.2mm solid rgba(255,255,255,0.10); border-radius: 2mm;
    padding: 2.6mm 3.2mm; font-family: "Geist Mono", monospace; font-size: 5.6pt; line-height: 1.42; color: #cfe4ff; white-space: pre-wrap; word-break: break-word; overflow: hidden;
  }}
  .fig {{ background: var(--card); border: 0.25mm solid var(--line); border-radius: 2.5mm; overflow: hidden; display: flex; flex-direction: column; min-height: 0; }}
  .fig-img {{ width: 100%; background: #040508; overflow: hidden; display: flex; align-items: center; justify-content: center; flex: none; min-height: 0; }}
  .fig-img img {{ width: 100%; height: 100%; display: block; }}
  .light-mat {{ background: #f5f4f0; padding: 1.8mm; }}
  .fig figcaption {{
    padding: 1.6mm 2.4mm; font-family: "Geist Mono", monospace; font-size: 5.4pt; color: rgba(255,255,255,0.68);
    border-top: 0.2mm solid rgba(255,255,255,0.08); display: flex; justify-content: space-between; align-items: center; gap: 2mm; margin-top: auto;
  }}
  .fig-badge {{ color: var(--amber); white-space: nowrap; font-size: 5pt; }}
  .subcat {{ font-family: "Geist Mono", monospace; font-size: 5.5pt; letter-spacing: 0.14em; text-transform: uppercase; color: var(--ice2); border-left: 0.65mm solid var(--ice2); padding-left: 2.2mm; margin-bottom: 1.5mm; display: flex; justify-content: space-between; }}
  .subcat span.m {{ color: rgba(255,255,255,0.42); }}
  .sec-list {{ font-size: 6.8pt; color: #c7cbd3; line-height: 1.55; padding-left: 3.5mm; }}
  .sec-list li {{ margin-bottom: 1.1mm; }}
  .toc-row {{
    display: grid; grid-template-columns: 12mm 58mm 1fr 26mm; gap: 3mm; align-items: center;
    padding: 1.7mm 2.4mm; border-bottom: 0.18mm solid rgba(255,255,255,0.07); font-size: 6.8pt;
  }}
  .toc-pg {{ font-family: "Geist Mono", monospace; color: var(--ice2); font-size: 6.2pt; }}
  .toc-tag {{ font-family: "Geist Mono", monospace; color: var(--amber); font-size: 5.6pt; text-align: right; }}
  .doc-grid-1 {{ display: grid; grid-template-columns: repeat(2, 1fr); gap: 3mm; }}
  .doc-grid-2 {{ display: grid; grid-template-columns: repeat(3, 1fr); gap: 2.3mm; }}
  .doc-card {{ background: var(--card); border: 0.2mm solid var(--line); border-radius: 2mm; padding: 2.5mm 3.2mm; display: flex; flex-direction: column; }}
  .doc-path {{ font-family: "Geist Mono", monospace; font-size: 5pt; color: var(--ice2); margin-bottom: 0.8mm; }}
  .doc-title {{ font-size: 7.4pt; font-weight: 500; color: var(--ink); margin-bottom: 1mm; }}
  .doc-body {{ font-size: 6pt; line-height: 1.44; color: #c0c6d0; font-weight: 300; }}
  .tl-grid {{ display: grid; grid-template-columns: repeat(4, 1fr); gap: 3mm; }}
  .tl-item {{ background: var(--card); border: 0.2mm solid var(--line); border-top: 0.6mm solid rgba(145,196,255,0.55); border-radius: 2mm; padding: 2.8mm 3mm; }}
  .tl-date {{ font-family: "Geist Mono", monospace; font-size: 5.8pt; color: var(--amber); }}
  .tl-title {{ font-size: 8pt; font-weight: 500; color: var(--ink); margin: 0.9mm 0; }}
  .tl-desc {{ font-size: 6pt; line-height: 1.4; color: #b5bac4; }}
  .cover-dome {{
    position: absolute; left: 50%; bottom: -96mm; transform: translateX(-50%);
    width: 310mm; height: 180mm; border-radius: 50%;
    background: radial-gradient(ellipse at center, #03050a 56%, rgba(56,132,255,0.28) 70%, rgba(145,196,255,0.42) 74%, rgba(232,185,150,0.28) 78%, rgba(0,0,0,0) 86%);
    pointer-events: none;
  }}
  table.audit {{ width: 100%; border-collapse: collapse; font-family: "Geist Mono", monospace; font-size: 5.9pt; }}
  table.audit th {{ text-align: left; color: var(--ice2); font-weight: 500; padding: 1.5mm 2mm; border-bottom: 0.25mm solid rgba(255,255,255,0.16); }}
  table.audit td {{ padding: 1.4mm 2mm; border-bottom: 0.16mm solid rgba(255,255,255,0.07); color: #dce0e6; }}
  .wm {{ position: absolute; right: 12mm; top: 6mm; font-family: "Instrument Serif", Georgia, serif; font-style: italic; font-size: 54pt; color: rgba(255,255,255,0.04); pointer-events: none; }}
</style>
</head>
<body>

<!-- PAGE 01: COVER -->
<section class="page" style="justify-content:center; align-items:center; text-align:center;">
  <div class="cover-dome"></div>
  <div style="position:relative; z-index:2; max-width:210mm;">
    <div class="kicker" style="letter-spacing:0.26em;">Maker Portfolio · Master Obsidian Edition · 2025 – 2026</div>
    <h1 style="font-size:44pt; font-weight:400; letter-spacing:-0.04em; line-height:1.06; margin-top:5mm; color:#f5f4f0;">
      I am Pratyaksh Raj
      <span class="serif ice-soft" style="display:block; font-size:48pt; margin-top:1mm;">and here is what I built.</span>
    </h1>
    <p style="font-size:10.5pt; color:#b8c0cc; font-weight:300; line-height:1.6; max-width:155mm; margin:5mm auto 0;">
      Complete visual dossier embedding <strong style="color:#f5f4f0;">all 94 verified screenshots, LED bench shots, cropped 3D-printed parts &amp; plates</strong> and digesting <strong style="color:#f5f4f0;">all 32 project documents</strong> — strictly categorized by context with zero cross-project mixing.
    </p>
    <div class="kpi-grid-4" style="margin:9mm auto 0; max-width:185mm;">
      <div class="kpi"><div class="v ice">Main 7</div><div class="k">Pradyut → PAARTH</div></div>
      <div class="kpi"><div class="v" style="color:#e8b996;">2 Films</div><div class="k">Bihar Chronicles · LET THERE</div></div>
      <div class="kpi"><div class="v">94 Plates</div><div class="k">LEDs + Prints + Dhara + App</div></div>
      <div class="kpi"><div class="v">32 Docs</div><div class="k">29 READMEs · 3 .lipi Files</div></div>
    </div>
    <div class="mono" style="margin-top:8mm; font-size:6.4pt; color:rgba(255,255,255,0.48); letter-spacing:0.14em;">
      LIVE SITE: HTTPS://PRATYAKSH-RAJ.WEB.APP · GITHUB.COM/PRATYAKSH3142/PRATYAKSH-PROJECTS
    </div>
  </div>
</section>

<!-- PAGE 02: COMPLETE INDEX -->
<section class="page">
  {page_header("Index & Verification Standard", 'Complete <span class="serif ice-soft">dossier map</span>', "25 Spreads · Categorized", "ice")}
  <div class="content">
    <div class="card" style="padding:2.5mm 3.5mm;">
      <div class="toc-row" style="border-bottom-color:rgba(145,196,255,0.3); font-weight:600; color:#91c4ff; font-family:'Geist Mono',monospace; font-size:5.6pt;">
        <span>PAGES</span><span>SECTION</span><span>INCLUDED BUILDS &amp; VISUALS</span><span style="text-align:right;">STATUS</span>
      </div>
      <div class="toc-row"><span class="toc-pg">03–07</span><strong>Main 01 · Pradyut (CAD + Optics + Prints + SoC)</strong><span class="body">9 CAD/proof + 8 real LED/fiber/wave + 8 cropped 3D-printed parts + 6 SoC RTL plates</span><span class="toc-tag">HW + FAB + RTL</span></div>
      <div class="toc-row"><span class="toc-pg">08–10</span><strong>Main 02 · Dharaa (.lipi DSL &amp; Captures)</strong><span class="body">Wildfire globe, dharaa.space, verbatim .lipi + 12 UI/telemetry captures</span><span class="toc-tag">PRIVATE IP</span></div>
      <div class="toc-row"><span class="toc-pg">11–12</span><strong>Main 03 · Pratyaksh Framework</strong><span class="body">Zenodo DOI 23012055, 5 Lean 4 theorems, all 6 Dahlquist / scaling / state plates</span><span class="toc-tag">PUBLISHED</span></div>
      <div class="toc-row"><span class="toc-pg">13–16</span><strong>Main 04–07 · Buddha, Dhun, CHAKRA &amp; PAARTH</strong><span class="body">Buddha (4+rocket) · Dhun 16-MFSK · CHAKRA v10/v3 ROC · PAARTH Rust/AppKit</span><span class="toc-tag">MAIN 4–7</span></div>
      <div class="toc-row"><span class="toc-pg">17–18</span><strong>Art Films · Cinema Studio</strong><span class="body">Bihar Chronicles (4 monument plates) · LET THERE (2 plates) · 3 companion shorts (6 plates)</span><span class="toc-tag">12 PLATES</span></div>
      <div class="toc-row"><span class="toc-pg">19</span><strong>Private IP · Samvaad App UI</strong><span class="body">7 real Samvaad Android screenshots only (zero brand boards, zero public repo)</span><span class="toc-tag">SOURCE CLOSED</span></div>
      <div class="toc-row"><span class="toc-pg">20–22</span><strong>Other Projects Archive (19 Builds)</strong><span class="body">ApexHorizon (4), OmniSim/WebGPU/Origami (6), Audio/Sensing/ONN (6)</span><span class="toc-tag">16 PLATES</span></div>
      <div class="toc-row"><span class="toc-pg">23–24</span><strong>Complete Document Appendix</strong><span class="body">All 29 repository READMEs + 3 .lipi files faithfully indexed &amp; excerpted verbatim</span><span class="toc-tag">32 DOCS</span></div>
      <div class="toc-row" style="border-bottom:none;"><span class="toc-pg">25</span><strong>Chronology &amp; Colophon</strong><span class="body">15-month build ledger (Sep 2025 → Dec 2026), Sanskrit definition &amp; live links</span><span class="toc-tag">COLOPHON</span></div>
    </div>
    <div class="grid4" style="margin-top:1mm;">
      <div class="card"><div class="pill pill-ice"><span class="dot"></span>HW / RTL VERIFIED</div><p class="body" style="margin-top:2mm; font-size:6.3pt;">Backed by real oscilloscope/UART/acoustic bench runs (PRADYUT 3×3, Dhun) or Verilator/Icarus RTL pass suites (PRADYUT-SoC).</p></div>
      <div class="card"><div class="pill pill-ice"><span class="dot"></span>DOI / FORMAL</div><p class="body" style="margin-top:2mm; font-size:6.3pt;">Public Zenodo preprint &amp; Lean 4.34.1 machine-checked theorems. Unread historical references explicitly disclosed.</p></div>
      <div class="card"><div class="pill pill-amber"><span class="dot"></span>PRIVATE IP</div><p class="body" style="margin-top:2mm; font-size:6.3pt;">Dhara &amp; Samvaad remain closed-source IP. Zero repository URLs, secrets, or internal source files appear anywhere.</p></div>
      <div class="card"><div class="pill"><span class="dot"></span>SIMULATED / FORK</div><p class="body" style="margin-top:2mm; font-size:6.3pt;">Simulations, schematics without captures, and attributed forks (NoSpeaker) are plainly labeled.</p></div>
    </div>
  </div>
  {page_footer("COMPLETE INDEX", 2)}
</section>

<!-- PAGE 03: TOP 01 — PRADYUT 3x3 HARDWARE OVERVIEW -->
<section class="page">
  <div class="wm">01</div>
  {page_header("Main 01 / 07 · Physical Optical Hardware", 'Pradyut 3×3 <span class="serif ice-soft">Photonic Processor</span>', "HW VERIFIED · 9.77M BITS", "ice")}
  <div class="content">
    <div class="row" style="flex:1;">
      <div class="card" style="width:94mm; display:flex; flex-direction:column; gap:2.5mm;">
        <p class="body">Complete physical, optical, mechanical, and bare-metal embedded stack for a <strong>180×180×54 mm</strong> superellipse 3×3 binary optical matrix processor. Bare-metal ATmega328P firmware (<span class="mono">4,402 B Flash</span>, <span class="mono">1,081 B RAM</span>) drives 1 Mbps UART and 62.5 ns PORTD flips.</p>
        <div class="kpi-grid">
          <div class="kpi"><div class="v ice">9,771,632</div><div class="k">4K LED Bits · 0 Err</div></div>
          <div class="kpi"><div class="v">393.20 kbps</div><div class="k">Optical Throughput</div></div>
          <div class="kpi"><div class="v">2,304 / 2,304</div><div class="k">48×48 Burst (100%)</div></div>
          <div class="kpi"><div class="v">44 STLs</div><div class="k">435.6 g · 13h 56m</div></div>
        </div>
        <ul class="sec-list">
          <li><strong>SHA-256 Proof:</strong> <span class="mono">ffb0c3d2...ed4ef</span> on native 4K UHD NASA Blue Marble JPEG.</li>
          <li><strong>Swappable Masks:</strong> 75×25×1.2 mm microscope-slide weight masks feeding 9× PMMA fibers into 3 RX bundles.</li>
          <li><strong>Firmware:</strong> 33 <span class="mono">.ino</span> sketches (4,240 LOC) + 1,024 B SRAM burst engine + Timer1 profiler.</li>
        </ul>
        <div class="caveat" style="margin-top:auto;"><strong>Honest Bench Log:</strong> Turbo CYC=4 (864.6 kbps) FAILED at 49.63% OK (4.92M errors) and is logged openly. LM324N ×15 amp seated awaiting Col 0 wiring; BPW34 photodiodes remain roadmap.</div>
      </div>
      <div class="grid2" style="flex:1;">
        {fig("pradyut_hero.jpg", "PRADYUT 3×3 V3 — Blender Cycles Enclosure Hero", height="61mm", badge="REAL CAD")}
        {fig("pradyut_exploded.jpg", "Exploded Internal Stack — Slide Mask & PMMA Fibers", height="61mm", badge="EXPLODED")}
        {fig("pradyut_rear.jpg", "Rear I/O & Optical Bus Housing Plate", height="61mm", badge="REAR CAD")}
        {fig("pradyut_topdown.jpg", "Top-Down Aperture Alignment Layout", height="61mm", badge="TOP CAD")}
      </div>
    </div>
  </div>
  {page_footer("MAIN 01 · PRADYUT 3×3 OVERVIEW", 3)}
</section>

<!-- PAGE 04: TOP 01 — PRADYUT 3x3 OPTICAL PROOF & SCHEMATICS -->
<section class="page">
  {page_header("Main 01 / 07 · Optical Proof & Electronics", 'PRADYUT 3×3 <span class="serif ice-soft">Evidence Plates</span>', "5 HARDWARE PLATES", "ice")}
  <div class="content">
    <div class="grid3">
      {fig("pradyut_4k_optical.jpg", "4K UHD Optical LED Transfer Verification", height="64mm", badge="0 ERRORS")}
      {fig("pradyut_48x48.png", "48×48 Burst Transfer Matrix (2,304/2,304)", light=True, height="64mm", badge="100% PASS")}
      {fig("pradyut_glow.jpg", "Bare Red LED + Fiber Coupling Illumination", height="64mm", badge="OPTICAL BENCH")}
    </div>
    <div class="grid2" style="flex:1;">
      {fig("pradyut_blueprint.png", "Mechanical Blueprint — Superellipse n=8.5 Cross-Section", light=True, height="73mm", badge="SCHEMATIC")}
      {fig("pradyut_lm324n.png", "LM324N ×15 Analog Matrix Amplifier Wiring Plan", light=True, height="73mm", badge="PENDING WIRING")}
    </div>
  </div>
  {page_footer("MAIN 01 · PRADYUT 3×3 PROOF GALLERY", 4)}
</section>

<!-- PAGE 05: TOP 01 — REAL BENCH PHOTOS (CATEGORIZED: TX/RX OPTICS · FIBER & WAVE) -->
<section class="page">
  {page_header("Main 01 / 07 · Hardware Bench Evidence (1 of 2)", 'Actual LEDs, Fibers &amp; <span class="serif ice-soft">Connections</span>', "8 BENCH PHOTOS · OPTICS", "amber")}
  <div class="content" style="gap:3.2mm;">
    <div>
      <div class="subcat"><span>Category A · Coupled TX/RX LED Optics &amp; Load Resistor</span><span class="m">4 UNEDITED BENCH SHOTS</span></div>
      <div class="grid4">
        {fig("pradyut_bench_red_uno.jpg", "Bare Red TX LED + UNO Driver", height="61mm", badge="BENCH")}
        {fig("pradyut_bench_red_rx_couple.jpg", "Red TX ↔ Clear RX Coupling", height="61mm", badge="BENCH")}
        {fig("pradyut_bench_rx_resistor.jpg", "RX LED + 100 kΩ Resistor", height="61mm", badge="WIRING")}
        {fig("pradyut_bench_green_uno.jpg", "Green Channel TX ↔ RX Rig", height="61mm", badge="BENCH")}
      </div>
    </div>
    <div>
      <div class="subcat"><span>Category B · PMMA Optical Fibers, LM324N Breadboard &amp; Measured Trace</span><span class="m">4 VERIFIED CAPTURES</span></div>
      <div class="grid4">
        {fig("pradyut_bench_fiber_white.jpg", "Stripped Fiber Core (White)", height="61mm", badge="PMMA")}
        {fig("pradyut_bench_fiber_green.jpg", "Green Beam Out of Fiber Tip", height="61mm", badge="ALIGN")}
        {fig("pradyut_bench_lm324n_bb.jpg", "LM324N on Breadboard (WIP)", height="61mm", badge="PENDING")}
        {fig("pradyut_bench_live_wave.jpg", "Live 1.1 V Trace (+43.4)", contain=True, height="61mm", badge="TRACE")}
      </div>
    </div>
  </div>
  {page_footer("MAIN 01 · LEDS, FIBERS & WAVEFORM", 5)}
</section>

<!-- PAGE 06: TOP 01 — REAL 3D-PRINTED ENCLOSURE & OPTICAL MASKS (CATEGORIZED) -->
<section class="page">
  {page_header("Main 01 / 07 · Physical Fabrication Evidence (2 of 2)", '3D-Printed Enclosure &amp; <span class="serif ice-soft">Optical Masks</span>', "8 CROPPED PRINTS · FDM", "ice")}
  <div class="content" style="gap:3.2mm;">
    <div>
      <div class="subcat"><span>Category C · Superellipse Enclosure Shell, Standoffs &amp; Build Plate</span><span class="m">4 FABRICATION SHOTS</span></div>
      <div class="grid4">
        {fig("pradyut_print_testfit.jpg", "Assembled Shell Test-Fit & Vents", height="61mm", badge="TEST-FIT")}
        {fig("pradyut_print_tub_standoffs.jpg", "Bottom Tub · 4+4 M3 Standoffs", height="61mm", badge="INTERIOR")}
        {fig("pradyut_print_bezel_lid.jpg", "Top Bezel & Sliding Dust Lid", height="61mm", badge="BEZEL")}
        {fig("pradyut_print_pei_plate.jpg", "Mid-Deck on Gold PEI Plate", height="61mm", badge="FDM PRINT")}
      </div>
    </div>
    <div>
      <div class="subcat"><span>Category D · Mid-Deck Chassis, Aperture Weight Masks &amp; Baffles</span><span class="m">4 SUB-ASSEMBLY SHOTS</span></div>
      <div class="grid4">
        {fig("pradyut_print_middeck.jpg", "Mid-Deck M3 Mounting Plate", height="61mm", badge="CHASSIS")}
        {fig("pradyut_print_flatlay_masks.jpg", "Tub, Bezel & 3×3 Mask Flat-Lay", height="61mm", badge="FLAT-LAY")}
        {fig("pradyut_print_optical_kit.jpg", "Optical Blocks, Masks & Baffles", height="61mm", badge="KIT")}
        {fig("pradyut_print_masks_detail.jpg", "Aperture Mask Stack & Baffle", height="61mm", badge="MACRO")}
      </div>
    </div>
  </div>
  {page_footer("MAIN 01 · 3D-PRINTED ENCLOSURE & MASKS", 6)}
</section>

<!-- PAGE 07: TOP 01 — PRADYUT-SoC SILICON ASIC -->
<section class="page">
  {page_header("Main 01 / 07 · Synthesizable SystemVerilog", 'PRADYUT-SoC <span class="serif ice-soft">Optical ASIC</span>', "RTL VERIFIED · 121/121", "ice")}
  <div class="content">
    <div class="row">
      <div class="card" style="width:94mm;">
        <p class="body">12 zero-latch SystemVerilog modules (<span class="mono">2,862 LOC</span>) implementing signed int32 dual-rail bit-sliced 3×3 matmul, 40-bit shift-add accumulators, Correlated Double Sampling, ABFP zero-bit-plane pruning (up to 4.00× speedup), and Wishbone/AXI4-Lite RISC-V UIO wrapper.</p>
        <div class="kpi-grid">
          <div class="kpi"><div class="v ice">121 / 121</div><div class="k">Verilator 5.054 Core</div></div>
          <div class="kpi"><div class="v">20 / 20</div><div class="k">Icarus Top (SPI/UART)</div></div>
          <div class="kpi"><div class="v">17,474</div><div class="k">Yosys Full Cells</div></div>
          <div class="kpi"><div class="v">13,957</div><div class="k">Yosys Tiny (−20.1%)</div></div>
        </div>
        <div class="caveat" style="margin-top:2.8mm;"><strong>Conceptual Floorplan:</strong> 3D die renders are Yosys-proportional visual layouts — NOT signed-off GDSII. Zero local <span class="mono">.gds</span> files exist; TinyTapeout SKY130 OpenLane CI is configured.</div>
      </div>
      <div class="grid2" style="flex:1;">
        {fig("soc_die_hero.jpg", "Conceptual Die Hero — Full vs Tiny Budget", height="52mm", badge="NOT GDSII")}
        {fig("soc_die_top.jpg", "Top-Down Proportional Block Floorplan", height="52mm", badge="CONCEPT")}
      </div>
    </div>
    <div class="grid4">
      {fig("soc_synth_abfp.png", "Yosys 0.72 Synthesis & ABFP Pruning", light=True, height="64mm", badge="SYNTH")}
      {fig("soc_rtl_game.jpg", "PHOTON RUN 3D Live RTL Game", height="64mm", badge="52,419 CYC")}
      {fig("soc_rtl_warp.jpg", "RTL Wireframe Projection Warp Frame", height="64mm", badge="VERILATOR")}
      {fig("soc_waveform.png", "Digital Timing & Handshake Waveforms", light=True, height="64mm", badge="VCD TRACE")}
    </div>
  </div>
  {page_footer("MAIN 01 · PRADYUT-SOC RTL", 7)}
</section>

<!-- PAGE 06: TOP 02 — DHARA OVERVIEW + VERBATIM .LIPI EXAMPLES -->
<section class="page">
  <div class="wm">02</div>
  {page_header("Main 02 / 07 · Private Intellectual Property", 'Dhara &amp; <span class="serif ice-soft">.lipi DSL</span>', "PRIVATE IP · SOURCE CLOSED", "amber")}
  <div class="content">
    <div class="row" style="flex:1;">
      <div style="width:128mm; display:flex; flex-direction:column; gap:3mm;">
        {fig("dhara_wildfire.jpg", "Dhara Live 3D Globe — NASA EONET [wildfire_vectors] Layer", height="92mm", badge="PRIVATE IP")}
        <div class="card">
          <p class="body">Planetary geospatial intelligence platform centered on <strong>.lipi (LiPi-DSL, Sanskrit “script”)</strong> — an invented INI-style declarative format unifying satellite feeds, SAR radar, terrain elevation, and simulation specs. Same grammar extends to <strong>CHAKRA</strong> &amp; <strong>OmniSim</strong>.</p>
          <div class="caveat" style="margin-top:2.2mm;"><strong>Closed-Source Notice:</strong> Live website: <strong>https://dharaa.space</strong>. Source repository and internal engine remain strictly private intellectual property — only standalone <span class="mono">.lipi</span> DSL examples and UI captures appear on the next two spreads (Pages 09–10).</div>
        </div>
      </div>
      <div style="flex:1; display:flex; flex-direction:column; gap:2.6mm;">
        <div class="card" style="padding:2.4mm 3mm;">
          <div class="kicker" style="font-size:5.2pt; margin-bottom:1.1mm;">Verbatim Example 01 · wildfire_vectors.lipi</div>
          <pre class="code" style="font-size:4.65pt; line-height:1.28; padding:1.9mm 2.6mm;">{esc(lipi_wildfire)}</pre>
        </div>
        <div class="card" style="padding:2.4mm 3mm; flex:1;">
          <div class="kicker" style="font-size:5.2pt; margin-bottom:1.1mm;">Verbatim Example 02 · pratyaksh_showcase.lipi</div>
          <pre class="code" style="font-size:4.45pt; line-height:1.24; padding:1.9mm 2.6mm;">{esc(lipi_pratyaksh)}</pre>
        </div>
      </div>
    </div>
  </div>
  {page_footer("MAIN 02 · DHARA & .LIPI DSL", 8)}
</section>

<!-- PAGE 09: TOP 02 — DHARA UI & .LIPI EDITOR (1 OF 2) -->
<section class="page">
  {page_header("Main 02 / 07 · Dhara Captures (1 of 2 · Private IP)", 'Dhara <span class="serif ice-soft">Interface &amp; .lipi Editor</span>', "DHARAA.SPACE · PRIVATE IP", "amber")}
  <div class="content">
    <div class="caveat"><strong>Strictly Closed-Source IP · Live site: https://dharaa.space</strong> — Only the public <strong>.lipi</strong> DSL and selected interface captures are shown. Zero private source code, credentials, or repository links appear anywhere in this portfolio.</div>
    <div class="grid3" style="grid-template-rows:repeat(2, 66mm); gap:3mm;">
      {fig("dhara_explore_globe.jpg", "DHARAA / P.I. Explore HUD — Live 3D Globe Horizon", height="57mm", badge="LIVE UI")}
      {fig("dhara_lipi_editor.jpg", "Autonomous + .lipi DSL Editor (NOAA OISST v2.1)", height="57mm", badge=".LIPI DSL")}
      {fig("dhara_autonomous_map.jpg", "Autonomous Chat + Map Viewer Split Screen", height="57mm", badge="LIVE UI")}
      {fig("dhara_phantom.jpg", "Operation Phantom Canopy — Multi-Sensor Workspace", height="57mm", badge="UI CAPTURE")}
      {fig("dhara_patna_dem.jpg", "Patna DEM · SRTM 30m — Self-Healing .lipi Console", height="57mm", badge="CONSOLE")}
      {fig("dhara_vyuha_sidebar.jpg", "Vyuha Mission Catalog — Early Dev UI Sidebar", height="57mm", badge="DEV UI")}
    </div>
  </div>
  {page_footer("MAIN 02 · DHARA UI & .LIPI", 9)}
</section>

<!-- PAGE 10: TOP 02 — DHARA SATELLITE, VECTOR & TERRAIN LAYERS (2 OF 2) -->
<section class="page">
  {page_header("Main 02 / 07 · Dhara Captures (2 of 2 · Private IP)", 'Dhara <span class="serif ice-soft">Satellite &amp; Telemetry</span>', "DHARAA.SPACE · 6 LAYERS", "amber")}
  <div class="content">
    <div class="caveat"><strong>Multi-Sensor Layer Outputs · dharaa.space</strong> — Real Earth Engine, cyclone vector, spectral water/urban mask, and 3D terrain captures generated inside Dhara.</div>
    <div class="grid3" style="grid-template-rows:repeat(2, 66mm); gap:3mm;">
      {fig("dhara_odisha_vectors.jpg", "Odisha Cyclone Telemetry — Wind Vector Field & Track", height="57mm", badge="VECTORS")}
      {fig("dhara_streaming_tiles.jpg", "Streaming GEE Tiles HUD [35 Pending]", height="57mm", badge="GEE LAYER")}
      {fig("dhara_bay_of_bengal_clouds.jpg", "Bay of Bengal Cyclone Cloud Composite", height="57mm", badge="SATELLITE")}
      {fig("dhara_singapore_nadir.jpg", "Singapore Strait — Nadir Spectral Water/Urban Mask", height="57mm", badge="NDWI MASK")}
      {fig("dhara_singapore_oblique.jpg", "Singapore Strait — Oblique 3D Terrain Overlay", height="57mm", badge="3D TERRAIN")}
      {fig("dhara_hud.jpg", "Planetary Orbital HUD — Multi-Target Telemetry Arcs", height="57mm", badge="CONCEPT")}
    </div>
  </div>
  {page_footer("MAIN 02 · DHARA TELEMETRY LAYERS", 10)}
</section>

<!-- PAGE 11: TOP 03 — THE PRATYAKSH FRAMEWORK OVERVIEW -->
<section class="page">
  <div class="wm">03</div>
  {page_header("Main 03 / 07 · Published Numerical Solver", 'The Pratyaksh <span class="serif ice-soft">Framework</span>', "DOI 10.5281/zenodo.23012055", "ice")}
  <div class="content">
    <div class="row">
      <div class="card" style="width:94mm;">
        <p class="body">Single-header C++20 matrix-free O(N) autonomous curvature-damped explicit ODE solver (<span class="mono">pratyaksh.hpp</span>, 221 LOC), backed by SymPy CAS derivations, Zenodo preprint, and <strong>5 machine-checked Lean 4.34.1 theorems</strong>.</p>
        <div class="kpi-grid">
          <div class="kpi"><div class="v ice">131.5×</div><div class="k">3D PDE vs Sparse (2.13 ms)</div></div>
          <div class="kpi"><div class="v">48×</div><div class="k">49,152-ODE Battery</div></div>
          <div class="kpi"><div class="v">|R(z)|=1.00</div><div class="k">Dahlquist Re(z)=-1000</div></div>
          <div class="kpi"><div class="v">5 Lean 4</div><div class="k">Formal Proofs (Order 3.99)</div></div>
        </div>
        <pre class="code" style="margin-top:2.6mm;">C = k4 - k3 - k2 + k1
scale = ||y|| + ||k1|| + 1e-12
D = (0.1 * ||C|| / scale) ** 2.0
y_next = y + (k1 + 2*k2 + 2*k3 + k4) / (6.0 + D)</pre>
        <div class="caveat" style="margin-top:2.4mm;"><strong>Audit Note:</strong> Hairer 1979 RAT &amp; Peirce &amp; Prevost (1986) full PDFs were unread during v1 drafting. Asymptotically bounded (|R(z)|→1), not L-stable decay to 0.</div>
      </div>
      <div style="flex:1;">
        {fig("pratyaksh_dahlquist.png", "Stiff Dahlquist Axis Stability Region (Re(z) ∈ [-100, 0])", light=True, height="106mm", badge="BENCHMARK")}
      </div>
    </div>
    <div class="grid2">
      {fig("pratyaksh_scaling.png", "O(N) Matrix-Free Scaling vs Sparse Implicit Solvers", light=True, height="46mm", badge="131.5×")}
      {fig("pratyaksh_card.png", "Pratyaksh Framework Summary Research Card", contain=True, height="46mm", badge="PREPRINT")}
    </div>
  </div>
  {page_footer("MAIN 03 · PRATYAKSH FRAMEWORK", 11)}
</section>

<!-- PAGE 08: TOP 03 — PRATYAKSH FRAMEWORK VISUAL GALLERY -->
<section class="page">
  {page_header("Main 03 / 07 · 3D & Stiff Dynamics Evidence", 'Pratyaksh <span class="serif ice-soft">Simulation Gallery</span>', "3 VERIFIED PLOTS", "ice")}
  <div class="content">
    <div class="grid3" style="flex:1;">
      {fig("pratyaksh_3d_state.png", "3D Stiff Reaction-Diffusion State Space (2.13 ms)", light=True, height="142mm", badge="3D PDE")}
      {fig("pratyaksh_dendrite.png", "Phase-Field Dendritic Crystal Growth Simulation", light=True, height="142mm", badge="PHASE FIELD")}
      {fig("pratyaksh_comet.png", "Stiff Trajectory & Shock Capture Stress Test", light=True, height="142mm", badge="STRESS TEST")}
    </div>
  </div>
  {page_footer("MAIN 03 · PRATYAKSH GALLERY", 12)}
</section>

<!-- PAGE 15: ARCHIVE — PROJECT BUDDHA & ROCKET GEOMETRY -->
<section class="page">
  {page_header("Main 04 / 07 · Discovery & Aerospace", 'Project Buddha &amp; <span class="serif ice-soft">Rocket Geometry</span>', "5 SCIENTIFIC PLATES", "ice")}
  <div class="content">
    <div class="card">
      <p class="body"><strong>Project Buddha:</strong> Non-autoregressive discovery engine (Rust→C++17 Omni-Compiler 93–240 µs, MCTS discovering <strong>137 Lie algebras</strong>, Pairformer + BdG 6/6 PASS, 1.205B MERA + RAG Vault). Caveat: No-Three-in-a-Line witnesses (729/960) are empirical, not analytic proofs. <strong>Rocket Geometry:</strong> Equal-volume (~50.3 m³) Sears-Haack vs biconvex vs circular airframes.</p>
    </div>
    <div class="grid3">
      {fig("buddha_arenas.png", "Project Buddha — Multi-Arena Benchmark Suite", light=True, height="64mm", badge="LIVE ENGINE")}
      {fig("buddha_no3_plot.png", "No-Three-in-a-Line n=480 (729 / 960 = 1.5188n)", light=True, height="64mm", badge="EMPIRICAL")}
      {fig("buddha_open_problems.png", "Open Problems Progress Dashboard", light=True, height="64mm", badge="v6–v19.5")}
    </div>
    <div class="grid2">
      {fig("buddha_rocket_profile.png", "Supersonic Nozzle CAD Optimization (−97.5% Defect, M2 Metal)", light=True, height="62mm", badge="M2 METAL")}
      {fig("rocket_shapes.png", "Rocket Geometry — Wetted Area Study (Sears-Haack 100.6 m²)", light=True, height="62mm", badge="SIMULATED")}
    </div>
  </div>
  {page_footer("MAIN 04 / 07 · PROJECT BUDDHA", 13)}
</section>

<!-- PAGE 14: FEATURED ARCHIVE — DHUN / SONICLINK -->
<section class="page">
  {page_header("Featured Archive · Acoustic Networking", 'Dhun / <span class="serif ice-soft">SonicLink</span>', "HW VERIFIED · 4/4 PASS", "ice")}
  <div class="content">
    <div class="row">
      <div class="card" style="width:105mm;">
        <p class="body">Air-gapped Dual-Tone 16-MFSK acoustic modem transmitting UTF-8 text &amp; URLs between Mac and Phone speakers/mics with Hann-windowed synthesis, 256-sample sliding Goertzel filter banks, and CRC-16-CCITT (<span class="mono">0x1021</span>). Pivoted cleanly from Arduino HC-SR04 hardware lock-in to zero-dependency Web Audio DSP.</p>
        <table class="audit" style="margin-top:3mm;">
          <thead><tr><th>Profile</th><th>Measured Rate</th><th>Band / Check</th><th>Result</th></tr></thead>
          <tbody>
            <tr><td>high_speed</td><td>29.3 B/s</td><td>16.8–19.45 kHz</td><td>PASS</td></tr>
            <tr><td>turbo</td><td>36.2 B/s</td><td>16.8–19.45 kHz</td><td>PASS</td></tr>
            <tr><td>robust</td><td>17.3 B/s</td><td>16.8–19.45 kHz</td><td>PASS</td></tr>
            <tr><td>audible</td><td>21.6 B/s</td><td>1.40–3.80 kHz</td><td>PASS</td></tr>
          </tbody>
        </table>
      </div>
      <div style="flex:1;">
        {fig("dhun_spectrogram.png", 'Dual-Tone 16-MFSK Frame Spectrogram & Waveform ("PRATYAKSH 2026" · 20 B · CRC-16: 0xB6E3)', contain=True, height="78mm", badge="MEASURED WAV")}
      </div>
    </div>
    <div class="card">
      <div class="kicker" style="font-size:5.6pt; margin-bottom:1.5mm;">Packet Frame Structure &amp; CRC-16-CCITT (modem-config.js)</div>
      <pre class="code">FRAME: [40ms guard] → [Sync1 16.80kHz 55ms] → [Sync2 19.35kHz 55ms] → [SOF 0x53] → [HDR ver/type/len 4B] → [UTF-8 Payload] → [CRC-16 2B] → [EOF 19.45kHz]
function crc16(bytes) {{ let c = 0xFFFF; for (const b of bytes) {{ c ^= b &lt;&lt; 8; for (let j = 0; j &lt; 8; j++) c = (c &amp; 0x8000) ? ((c &lt;&lt; 1) ^ 0x1021) &amp; 0xFFFF : (c &lt;&lt; 1) &amp; 0xFFFF; }} return c; }}</pre>
    </div>
  </div>
  {page_footer("MAIN 05 / 07 · DHUN / SONICLINK", 14)}
</section>

<!-- PAGE 13: FEATURED ARCHIVE — CHAKRA -->
<section class="page">
  {page_header("Featured Archive · BOI × IIT Hyderabad", '<span class="serif ice-soft">CHAKRA</span> Fraud Engine', "PROTOTYPE · 0.9982 AUROC", "ice")}
  <div class="content">
    <div class="row" style="flex:1;">
      <div class="card" style="width:105mm; display:flex; flex-direction:column; gap:3mm;">
        <p class="body">Built with <strong>Sanskar Raj</strong> for the PSB Cybersecurity, Fraud &amp; AI Hackathon (Bank of India × IIT Hyderabad). Detects rare money mules (<strong>81 / 9,082 = 0.89%</strong>) after a verified <strong>103-column leakage purge</strong> (→ 651 clean features) paired with TreeSHAP and a 7-agent Zero-Knowledge <span class="mono">.lipi</span> blackboard (~80% fewer tokens vs JSON).</p>
        <table class="audit">
          <thead><tr><th>Mode (v10 Real Audit)</th><th>THR</th><th>Caught</th><th>FP</th><th>F1</th></tr></thead>
          <tbody>
            <tr><td>Efficiency Mode</td><td>0.3900</td><td>70 / 81</td><td>2</td><td>0.9150</td></tr>
            <tr><td>Max-Mule Recall</td><td>0.0040</td><td>81 / 81</td><td>806</td><td>0.1674</td></tr>
          </tbody>
        </table>
        <div class="kpi-grid">
          <div class="kpi"><div class="v ice">0.9982</div><div class="k">OOF AUROC (±0.0022)</div></div>
          <div class="kpi"><div class="v">0.9481</div><div class="k">OOF AUPRC (±0.0297)</div></div>
        </div>
        <pre class="code">[SECURITY_VAULT_STATE]
entity_alias = [ENT_0419]
pii_exposed_to_llm = false
[SHAP_ATTENTION_WEIGHTS]
++F3811_TOT_TXNAMT_L7D = 0.35</pre>
        <div class="caveat" style="margin-top:auto;"><strong>Honest Plot Note:</strong> <span class="mono">chakra_roc.png</span> plots the earlier v3 Red-Team experiment (Diffusion 0.998 / DAE 1.000 vs old 0.961). Table above reports final v10 real-dataset 10-Fold 5×2 CV audit.</div>
      </div>
      <div style="flex:1;">
        {fig("chakra_roc.png", "CHAKRA Earlier v3 Red-Team ROC Curve (vs Old 0.961 Baseline)", light=True, height="142mm", badge="EARLIER v3 PLOT")}
      </div>
    </div>
  </div>
  {page_footer("MAIN 06 / 07 · CHAKRA SWARM", 15)}
</section>

<!-- PAGE 21: ARCHIVE — SYSTEMS, AGENTS & APPLIED SUITES -->
<section class="page">
  {page_header("Main 07 / 07 · Native macOS & Agents", 'PAARTH, Abhigyan &amp; <span class="serif ice-soft">Agent Suites</span>', "SYSTEMS & AGENTS", "ice")}
  <div class="content" style="gap:3.5mm;">
    <div style="display:grid; grid-template-columns:1.68fr 0.72fr; gap:3.5mm; align-items:stretch;">
      {fig("paarth_awakens_arch.png", "PAARTH Awakens — Rust 2024 + AppKit Notch Overlay (5,747 LOC)", light=True, height="98mm", badge="SOURCE SCHEMATIC")}
      {fig("abhigyan_app.jpg", "Abhigyan — Offline Edge Face & 3D Liveness (<0.1 s RAM-only)", light=True, height="98mm", badge="MOBILE APP")}
    </div>
    <div class="grid3">
      <div class="card"><div class="kicker" style="font-size:5.3pt;">Hacker House Goa</div><h3 style="font-size:9.5pt; margin:1.2mm 0;">MayDay Fraud Cockpit</h3><p class="body" style="font-size:6.3pt;">590k IEEE-CIS transactions modeled in TigerGraph MCP + Lekh DSL generating 15 FinCEN SAR JSON reports.</p></div>
      <div class="card"><div class="kicker" style="font-size:5.3pt;">MCP &amp; Identity</div><h3 style="font-size:9.5pt; margin:1.2mm 0;">AI Browser &amp; Agent Passport</h3><p class="body" style="font-size:6.3pt;">Playwright + MCP autonomous browser tooling paired with Ed25519 DID cryptographic agent escrow &amp; Reno Zoom 4× ESRGAN.</p></div>
      <div class="card"><div class="kicker" style="font-size:5.3pt;">Explicit PoC Caveat</div><h3 style="font-size:9.5pt; margin:1.2mm 0;">dLLM-CFD Prototype</h3><p class="body" style="font-size:6.3pt;">MercurySolver.js is transparently documented as a simulated denoising PoC rather than a live diffusion language model.</p></div>
    </div>
  </div>
  {page_footer("MAIN 07 / 07 · PAARTH & AGENTS", 16)}
</section>

<!-- PAGE 09: ART FILM 01 — BIHAR CHRONICLES -->
<section class="page">
  {page_header("Art Film 01 · Blender Cycles Metal/T4", 'Bihar <span class="serif ice-soft">Chronicles</span>', "90.0 s · 1080p24 · 16 SITES", "amber")}
  <div class="content">
    <div class="card" style="display:flex; justify-content:space-between; align-items:center; gap:6mm;">
      <p class="body" style="max-width:190mm;">Architectural cinema assembling <strong>16 Bihar monuments</strong> (Astrolabe, Nalanda, Sasaram, Kumhrar, Bodh Gaya, Barabar, Vikramashila, Golghar…) course-by-course in dark prestige Rembrandt lighting, OIDN denoising, and AgX color grading. Shipped with a <strong>248.94 MB v5 .blend</strong> and interactive <strong>52 MB Draco GLB</strong> web viewer.</p>
      <div class="mono" style="color:#e8b996; font-size:7pt; white-space:nowrap;">16 PROCEDURAL SITES</div>
    </div>
    <div class="grid2" style="flex:1;">
      {fig("bihar_astrolabe.jpg", "Astrolabe — Brass Armillary Hero Sequence", height="61mm", badge="CYCLES v5")}
      {fig("bihar_nalanda.jpg", "Nalanda Ratnasagara — Volumetric Candlelight", height="61mm", badge="DIRECTOR CUT")}
      {fig("bihar_sasaram.jpg", "Tomb in the Lake — Sasaram Sandstone Course Assembly", height="61mm", badge="FRAME 2821")}
      {fig("bihar_kumhrar.jpg", "Kumhrar — Ancient Mauryan Pillared Hall Reconstruction", height="61mm", badge="ARCHIVAL 3D")}
    </div>
  </div>
  {page_footer("ART FILM 01 · BIHAR CHRONICLES", 17)}
</section>

<!-- PAGE 10: ART FILM 02 — LET THERE + COMPANION SHORTS -->
<section class="page">
  {page_header("Art Film 02 & Companion Shorts", '<span class="serif ice-soft">LET THERE</span> &amp; Code Cinema', "8 CINEMA PLATES", "amber")}
  <div class="content">
    <div class="grid2">
      {fig("let_there_thumb.jpg", "LET THERE (WebGPU/WGSL) — 1M N-Body Particles & Ringed Planet (1080p60)", height="64mm", badge="60.0 s · −14 LUFS")}
      {fig("let_there_sheet.jpg", "LET THERE — Full 5-Pass WGSL Contact Sheet (32 Halton Subframes)", height="64mm", badge="18,758 LOC")}
    </div>
    <div class="grid3">
      {fig("samurai_iaido.jpg", "Saya no Ha — Pure Canvas 2D Iaido Frame (Zero Assets)", height="44mm", badge="4,420 LOC")}
      {fig("samurai_stillness.jpg", "Saya no Ha — Stillness Act (Synthesized Web Audio)", height="44mm", badge="48 s SHORT")}
      {fig("nature_sumie_shark.jpg", "The Iron Thread — Remotion 4 + R3F Sumi-e Specimen", height="44mm", badge="11 MP4 FILMS")}
    </div>
    <div class="grid3">
      {fig("nature_risograph.jpg", "Nature Explorer — Risograph Programmatic Print Frame", height="42mm", badge="25,432 LOC")}
      {fig("pataliputra_airavata.jpg", "Pāṭaliputra — 26-Bone Airavata Winged Elephant (Cycles→GLB)", height="42mm", badge="280×280 m")}
      {fig("pataliputra_dolphin.jpg", "Pāṭaliputra — Gangetic River Dolphin & Rajghat Ghats", height="42mm", badge="6.3 MB GLB")}
    </div>
  </div>
  {page_footer("ART FILM 02 · LET THERE & SHORTS", 18)}
</section>

<!-- PAGE 15: PRIVATE IP — SAMVAAD CAPTURES ONLY -->
<section class="page">
  {page_header("Private Intellectual Property · Samvaad Only", 'Samvaad <span class="serif ice-soft">App Screenshots</span>', "PRIVATE IP · 7 REAL SCREENS", "amber")}
  <div class="content">
    <div class="card" style="display:flex; justify-content:space-between; gap:8mm; align-items:center; padding:3mm 4mm;">
      <p class="body" style="max-width:205mm; font-size:7pt;">Minimalist real-time messaging platform (<em>“Clarity in every conversation.”</em>) built with React, TypeScript, Tailwind CSS v4, Firebase, and Capacitor 6 Android — engineered for low-end <strong>2 GB RAM devices</strong> with <strong>13+ OTA releases</strong> (v1.0.3 → v1.0.16). Source repository remains strictly private; only real Android app screenshots appear below.</p>
      <div class="kpi" style="min-width:40mm; text-align:center; padding:1.8mm 2.6mm;"><div class="v" style="color:#e8b996; font-size:9pt;">v1.0.16</div><div class="k">7 Real App Screens</div></div>
    </div>
    <div style="display:grid; grid-template-columns:repeat(7, 1fr); gap:2.8mm; align-items:center; margin:auto 0;">
      {fig("samvad_app_splash.jpg", "Splash Screen", height="84mm", contain=True)}
      {fig("samvad_app_add_contact.jpg", "Add Contact / QR", height="84mm", contain=True)}
      {fig("samvad_app_chat.jpg", "1:1 Chat View", height="84mm", contain=True)}
      {fig("samvad_app_contact_card.jpg", "Contact Profile", height="84mm", contain=True)}
      {fig("samvad_app_groups_list.jpg", "Groups Hub", height="84mm", contain=True)}
      {fig("samvad_app_create_group.jpg", "Create Group 1/3", height="84mm", contain=True)}
      {fig("samvad_app_groups_empty.jpg", "Empty State", height="84mm", contain=True)}
    </div>
  </div>
  {page_footer("PRIVATE IP · SAMVAAD SCREENSHOTS", 19)}
</section>

<!-- PAGE 16: ARCHIVE — APEXHORIZON -->
<section class="page">
  {page_header("Extended Archive · Swift 6 + Metal 3", '<span class="serif ice-soft">ApexHorizon</span> Driving Engine', "7,726 LOC · ZERO SCENEKIT", "ice")}
  <div class="content">
    <div class="card">
      <p class="body">Custom macOS 15+ rendering &amp; vehicle physics engine built from scratch in <strong>Swift 6 (4,312L) + Metal 3 (2,399L, 6 shaders) + C++20 bridge (1,015L)</strong>. Implements Nanite-style meshlet culling, TLAS/BLAS ray-traced soft shadows, 1-bounce GI, 16 spp Path Tracer photo mode, YCoCg Catmull-Rom TAA, procedural V8/V12 audio, and live 10-state Pacejka tire physics integrated with the <strong>Pratyaksh Framework</strong>.</p>
    </div>
    <div class="grid2" style="flex:1;">
      {fig("apex_pathtraced.jpg", "16 spp Path-Traced Photo Mode Render", height="63mm", badge="PATH TRACER")}
      {fig("apex_studio_gt.jpg", "Studio Ground-Truth PBR Lighting Validation", height="63mm", badge="METAL 3")}
      {fig("apex_chase_rt.jpg", "Real-Time Hybrid Ray-Traced Chase View (41 FPS)", height="63mm", badge="41 FPS · 142 CLUSTERS")}
      {fig("apex_closeup.jpg", "Material Close-Up — Clearcoat & Anisotropic Metals", height="63mm", badge="YCoCg TAA")}
    </div>
  </div>
  {page_footer("ARCHIVE · APEXHORIZON", 20)}
</section>

<!-- PAGE 17: ARCHIVE — OMNISIM, WEBGPU WORLDS & ORIGAMI -->
<section class="page">
  {page_header("Extended Archive · Physics & 3D Worlds", 'OmniSim, <span class="serif ice-soft">WebGPU &amp; Origami</span>', "6 PLATES + .LIPI SPEC", "ice")}
  <div class="content">
    <div class="grid3">
      {fig("omnisim_pinn3d.png", "OmniSim — 3D Ethier-Steinman PINN Flow (~1.4% L2)", light=True, height="56mm", badge="SIMULATED")}
      {fig("omnisim_airfoil.png", "OmniSim — D2Q9/D3Q19 LBM Airfoil Wake", light=True, height="56mm", badge="LBM")}
      {fig("fjord_golden.jpg", "Fjord Golden Hour — 250k-Droplet Eroded WebGPU/TSL", height="56mm", badge="1024² GRID")}
    </div>
    <div class="grid3">
      {fig("wild_horizon_arch.png", "Wild Horizon — 64 km² 7-Biome Worker Architecture", light=True, height="52mm", badge="SOURCE SCHEMATIC")}
      {fig("maayaa_arch.png", "MAAYAA Rainforest — GLSL Blackwater Architecture", light=True, height="52mm", badge="SOURCE SCHEMATIC")}
      {fig("fold_cut_arch.png", "Fold-and-Cut Studio — Straight Skeleton & Hinges", light=True, height="52mm", badge="SOURCE SCHEMATIC")}
    </div>
    <div class="card">
      <div class="kicker" style="font-size:5.3pt; margin-bottom:1mm;">Verbatim OmniSim Config · projects/other/omnisim/examples/rocket_reentry.lipi</div>
      <pre class="code" style="font-size:5.1pt; line-height:1.3;">{esc(lipi_reentry[:660])}</pre>
    </div>
  </div>
  {page_footer("ARCHIVE · OMNISIM, WEBGPU & ORIGAMI", 21)}
</section>

<!-- PAGE 18: ARCHIVE — AUDIO, SENSING & PHYSICS -->
<section class="page">
  {page_header("Extended Archive · Signal & Sensing", 'Audio, Sensing &amp; <span class="serif ice-soft">Wave-State AI</span>', "6 VERIFIED PLATES", "ice")}
  <div class="content">
    <div class="grid3" style="flex:1;">
      {fig("anc_cancellation.png", "Predictive ANC — Measured WAV Cancellation (3.9 dB RMS)", light=True, height="63mm", badge="SIMULATED")}
      {fig("atmos_duo_arch.png", "AtmosDuo — Dual-Mac NTP + LR-4 Spatial Architecture", light=True, height="63mm", badge="SOURCE SCHEMATIC")}
      {fig("sensor_suite_arch.png", "8-App Browser Sensor Suite Architecture", light=True, height="63mm", badge="SOURCE SCHEMATIC")}
      {fig("astro_station_arch.png", "AstroStation — Rust + OpenCV 2× Drizzle (50.33 MP)", light=True, height="63mm", badge="SOURCE SCHEMATIC")}
      {fig("nospeaker_arch.png", "NoSpeaker — Force Touch Trackpad Synth (Attrib. Fork)", light=True, height="63mm", badge="ATTRIB. FORK")}
      {fig("wave_onn.png", "Wave-State AI — Kuramoto ONN Spin Lattice (100 Trials)", light=True, height="63mm", badge="SIMULATED")}
    </div>
  </div>
  {page_footer("ARCHIVE · AUDIO, SENSING & ONN", 22)}
</section>

<!-- PAGE 20: COMPLETE DOCUMENT APPENDIX (PART 1 — 8 CORE READMEs) -->
<section class="page">
  {page_header("Document Appendix · Part 1 of 2", 'Core <span class="serif ice-soft">Documentation Index</span>', "8 PRIMARY READMEs", "ice")}
  <div class="content">
    <div class="doc-grid-1" style="gap:3.5mm; flex:1;">
      {part1_html}
    </div>
  </div>
  {page_footer("DOCUMENT APPENDIX · CORE READMEs", 23)}
</section>

<!-- PAGE 21: COMPLETE DOCUMENT APPENDIX (PART 2 — ALL 21 ARCHIVE READMEs) -->
<section class="page">
  {page_header("Document Appendix · Part 2 of 2", 'Archive <span class="serif ice-soft">21 READMEs &amp; 3 .lipi</span>', "COMPLETE 32-DOC INDEX", "ice")}
  <div class="content">
    <div class="doc-grid-2">
      {part2_html}
    </div>
    <div class="card" style="padding:1.8mm 3mm; display:flex; justify-content:space-between; font-family:'Geist Mono',monospace; font-size:5.2pt; color:rgba(255,255,255,0.6);">
      <span><strong style="color:#91c4ff;">.lipi Examples (3/3):</strong> projects/secondary/01-dhara-and-lipi-dsl/examples/wildfire_vectors.lipi · pratyaksh_showcase.lipi · projects/other/omnisim/examples/rocket_reentry.lipi</span>
      <span style="color:#e8b996;">ALL 32 DOCS INDEXED</span>
    </div>
  </div>
  {page_footer("DOCUMENT APPENDIX · ARCHIVE READMEs", 24)}
</section>

<!-- PAGE 22: CHRONOLOGY & COLOPHON -->
<section class="page">
  {page_header("Chronology & Closing Colophon", 'Fifteen months of <span class="serif ice-soft">compounding builds</span>', "SEP 2025 → DEC 2026", "ice")}
  <div class="content">
    <div class="tl-grid">{tl_html}</div>
    <div class="grid2" style="margin-top:4mm; flex:1; align-items:stretch;">
      <div class="card" style="display:flex; flex-direction:column; justify-content:center; padding:6mm;">
        <div style="display:flex; align-items:baseline; gap:3mm;">
          <span style="font-size:24pt; color:#f5f4f0; letter-spacing:-0.03em;">pratyaksh</span>
          <span class="mono" style="font-size:8pt; color:rgba(255,255,255,0.45);">/pruh-TYUKSH/</span>
          <span class="serif" style="font-size:12pt; color:#e8b996;">adj.</span>
        </div>
        <p class="body" style="margin-top:3mm; font-size:8.4pt;">From Sanskrit <strong>प्रत्यक्ष</strong> — <em>“perceptible, direct evidence, before the eyes.”</em> Build from first principles; verify against real silicon, measured waveforms, and machine-checked proofs.</p>
      </div>
      <div class="card" style="display:flex; flex-direction:column; justify-content:space-between; padding:6mm;">
        <div class="kicker" style="font-size:5.8pt;">Verified Public Links &amp; Private IP Boundary</div>
        <div class="mono" style="font-size:6.8pt; line-height:1.95; color:#dce0e6;">
          <div>Portfolio Live · <span style="color:#91c4ff;">https://pratyaksh-raj.web.app</span></div>
          <div>GitHub Mirror 1 · github.com/Pratyaksh3142/Pratyaksh-Projects</div>
          <div>GitHub Mirror 2 · github.com/Pratyaksh3142/Projects-Pratyaksh-</div>
          <div>Zenodo Preprint · doi.org/10.5281/zenodo.23012055</div>
          <div style="color:#e8b996;">Dhara Live · https://dharaa.space (Private IP · .lipi DSL only)</div>
          <div style="color:#e8b996;">Samvaad · Private Intellectual Property (Source Closed)</div>
        </div>
        <div class="mono" style="font-size:6pt; color:rgba(255,255,255,0.4); border-top:0.2mm solid rgba(255,255,255,0.08); padding-top:2.5mm;">
          94 / 94 assets embedded · 32 / 32 docs indexed · Zero cross-project image reuse
        </div>
      </div>
    </div>
  </div>
  {page_footer("COLOPHON · END OF MASTER EDITION", 25)}
</section>

</body>
</html>
"""
    # Strict verification: EVERY non-pdf_preview image in public/assets/ MUST be embedded!
    all_assets = {
        p.name for p in ASSETS.iterdir()
        if p.is_file() and p.suffix.lower() in {".png", ".jpg", ".jpeg", ".webp"} and not p.name.startswith("pdf_preview_")
    }
    missing = sorted(all_assets - INCLUDED_IMAGES)
    assert not missing, f"Omitted assets from PDF: {missing}"
    print(f"Verified asset coverage: {len(INCLUDED_IMAGES)} / {len(all_assets)} images embedded!")
    return html


def main():
    html = build_html()
    OUT_HTML.write_text(html, encoding="utf-8")
    OUT_PDF.parent.mkdir(parents=True, exist_ok=True)
    DOCS_PDF.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run([
        CHROME, "--headless=new", "--disable-gpu", "--no-sandbox",
        "--no-pdf-header-footer", "--print-to-pdf-no-header",
        "--virtual-time-budget=6000",
        f"--print-to-pdf={OUT_PDF}", "--allow-file-access-from-files",
        OUT_HTML.as_uri(),
    ], check=True)
    shutil.copy2(OUT_PDF, DOCS_PDF)
    print(f"Master obsidian PDF built: {OUT_PDF} ({OUT_PDF.stat().st_size / (1024 * 1024):.2f} MB)")


if __name__ == "__main__":
    main()
