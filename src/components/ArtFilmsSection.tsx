import React, { useState } from 'react';
import { Film, Play } from 'lucide-react';
import { DepthCard3D } from './DepthCard3D';

interface ArtFilmsSectionProps {
  onJumpVideo: (time: number) => void;
}

const HERO_FILMS = [
  {
    id: 'bihar-chronicles',
    num: '01',
    title: 'Bihar Chronicles',
    subtitle: 'Architectural short assembling 16 heritage monuments course-by-course in Blender Cycles.',
    tech: 'Blender Cycles Metal/T4 · 1080p24 · 90.0 s',
    metric: '16 monuments · 249 MB .blend',
    videoAt: 73.3,
    frames: [
      { label: 'Astrolabe', src: './assets/bihar_astrolabe.jpg' },
      { label: 'Nalanda', src: './assets/bihar_nalanda.jpg' },
      { label: 'Sasaram', src: './assets/bihar_sasaram.jpg' },
      { label: 'Kumhrar', src: './assets/bihar_kumhrar.jpg' },
    ],
  },
  {
    id: 'let-there',
    num: '02',
    title: 'LET THERE',
    subtitle: 'Zero-dependency WebGPU + WGSL sci-fi film driven by live code execution at 60 fps.',
    tech: 'WebGPU · WGSL · 1080p60 · 60.0 s',
    metric: '1M N-body particles · −14 LUFS',
    videoAt: 67.8,
    frames: [
      { label: 'Orbital Ring', src: './assets/let_there_thumb.jpg' },
      { label: 'Contact Sheet', src: './assets/let_there_sheet.jpg' },
    ],
  },
];

const COMPANION_SHORTS = [
  {
    title: 'Saya no Ha',
    tech: 'Canvas 2D · Zero Assets',
    metric: '4,420 LOC · 48 s',
    src: './assets/samurai_iaido.jpg',
    videoAt: 87.5,
  },
  {
    title: 'The Iron Thread',
    tech: 'Remotion 4 · R3F',
    metric: '11 MP4 films',
    src: './assets/nature_sumie_shark.jpg',
    videoAt: 83.3,
  },
  {
    title: 'Pāṭaliputra',
    tech: 'Cycles → Draco GLB',
    metric: '26-bone Airavata',
    src: './assets/pataliputra_airavata.jpg',
    videoAt: undefined,
  },
  {
    title: 'Risograph Study',
    tech: 'Nature Explorer Studio',
    metric: '25,432 TS/TSX LOC',
    src: './assets/nature_risograph.jpg',
    videoAt: 83.3,
  },
];

export const ArtFilmsSection: React.FC<ArtFilmsSectionProps> = ({ onJumpVideo }) => {
  const [frameIdx, setFrameIdx] = useState<Record<string, number>>({
    'bihar-chronicles': 0,
    'let-there': 0,
  });

  return (
    <section id="art-films" className="void-deep relative z-10 border-t border-white/[0.08] py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-12">
        <div className="section-reveal mb-12 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#e8b996]">
              <Film className="h-3.5 w-3.5" /> Code-generated cinema
            </div>
            <h2 className="mt-3 text-4xl font-normal tracking-[-0.035em] text-[#f5f4f0] md:text-5xl">
              Art <span className="font-serif-accent text-ice-soft">films.</span>
            </h2>
            <p className="mt-3 text-[15px] font-light text-[#a1a1a1]">
              Two centerpiece films rendered directly from Blender Python pipelines and real-time WGSL shaders — <strong className="font-medium text-[#f5f4f0]">Bihar Chronicles</strong> and <strong className="font-medium text-[#f5f4f0]">LET THERE</strong>.
            </p>
          </div>
          <button
            onClick={() => onJumpVideo(67.8)}
            className="pill-ghost inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-mono-tech text-[11px]"
          >
            <Play className="h-3 w-3 fill-current text-[#91c4ff]" /> Watch film montage
          </button>
        </div>

        {/* Two Hero Films Side by Side */}
        <div className="depth-perspective grid gap-8 lg:grid-cols-2">
          {HERO_FILMS.map((film) => {
            const active = frameIdx[film.id] ?? 0;
            const current = film.frames[active % film.frames.length];
            return (
              <DepthCard3D
                key={film.id}
                as="article"
                maxTilt={2.6}
                glareOpacity={0.07}
                glareColor="rgba(145,196,255,0.24)"
                className="flex flex-col rounded-2xl border border-white/[0.11] bg-[#090a0e] shadow-[0_26px_70px_-32px_rgba(56,132,255,0.2)]"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/[0.08] bg-[#040507]">
                  <img
                    src={current.src}
                    alt={`${film.title} — ${current.label}`}
                    className="h-full w-full object-cover transition duration-500"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090a0e]/80 via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full border border-white/[0.16] bg-[#06070b]/90 px-3 py-1 font-mono-tech text-[10px] tabular-nums text-[#f5f4f0]">
                    Film {film.num}
                  </span>
                  <button
                    onClick={() => onJumpVideo(film.videoAt)}
                    className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/[0.2] bg-[#06070b]/90 px-3.5 py-1.5 font-mono-tech text-[10.5px] text-[#f5f4f0] transition hover:border-[#f5f4f0] hover:bg-[#f5f4f0] hover:text-[#060607]"
                  >
                    <Play className="h-3 w-3 fill-current" /> Watch chapter
                  </button>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[10.5px]">
                    <span className="text-[#91c4ff]">{film.tech}</span>
                    <span className="text-[#e8b996]">{film.metric}</span>
                  </div>
                  <h3 className="mt-2.5 text-2xl font-normal tracking-[-0.025em] text-[#f5f4f0] sm:text-3xl">
                    {film.title}
                  </h3>
                  <p className="mt-2 text-[14px] font-light leading-relaxed text-[#a1a1a1]">
                    {film.subtitle}
                  </p>

                  {/* Interactive frame selector strip */}
                  <div className="mt-auto flex flex-wrap gap-2 border-t border-white/[0.08] pt-5">
                    {film.frames.map((fr, i) => (
                      <button
                        key={fr.label}
                        type="button"
                        onClick={() => setFrameIdx((prev) => ({ ...prev, [film.id]: i }))}
                        className={`rounded-full border px-3 py-1 font-mono-tech text-[10px] transition ${
                          i === active
                            ? 'border-[#f5f4f0] bg-[#f5f4f0] font-medium text-[#060607]'
                            : 'border-white/[0.12] bg-[#06070b] text-[#a1a1a1] hover:border-[#91c4ff]/45 hover:text-[#f5f4f0]'
                        }`}
                      >
                        {fr.label}
                      </button>
                    ))}
                  </div>
                </div>
              </DepthCard3D>
            );
          })}
        </div>

        {/* Clean 4-card strip of companion procedural shorts */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {COMPANION_SHORTS.map((s) => (
            <div
              key={s.title}
              className="group overflow-hidden rounded-xl border border-white/[0.09] bg-[#090a0e] transition hover:border-[#91c4ff]/45"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#040507]">
                <img
                  src={s.src}
                  alt={s.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                />
                {s.videoAt !== undefined && (
                  <button
                    onClick={() => onJumpVideo(s.videoAt!)}
                    aria-label={`Watch ${s.title}`}
                    className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-[#06070b]/90 text-[#f5f4f0] transition hover:border-[#f5f4f0] hover:bg-[#f5f4f0] hover:text-[#060607]"
                  >
                    <Play className="h-3 w-3 fill-current" />
                  </button>
                )}
              </div>
              <div className="p-4">
                <div className="font-mono-tech text-[10px] text-[#91c4ff]">{s.tech}</div>
                <div className="mt-1 text-sm font-medium text-[#f5f4f0]">{s.title}</div>
                <div className="mt-0.5 font-mono-tech text-[10px] text-white/45">{s.metric}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
