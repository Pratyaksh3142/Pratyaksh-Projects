import React, { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Plate {
  id: string;
  title: string;
  subtitle: string;
  tech: string;
  metric: string;
  image: string;
  videoAt?: number;
}

const CINEMA_PLATES: Plate[] = [
  {
    id: 'let-there',
    title: 'LET THERE',
    subtitle: 'Zero-dependency WebGPU + WGSL film with live code execution & Roche-limit breakup.',
    tech: 'WebGPU · WGSL · 1080p60',
    metric: '1M N-body particles · −14 LUFS',
    image: './assets/let_there_thumb.jpg',
    videoAt: 67.8,
  },
  {
    id: 'bihar-astrolabe',
    title: 'Bihar Chronicles',
    subtitle: '16 monuments assembling course-by-course in dark prestige Blender Cycles lighting.',
    tech: 'Blender Cycles Metal/T4 · 1080p24',
    metric: '90.0 s master · 249 MB .blend',
    image: './assets/bihar_astrolabe.jpg',
    videoAt: 73.3,
  },
  {
    id: 'nalanda',
    title: 'Nalanda Ratnasagara',
    subtitle: 'Candlelit Rembrandt architectural sequence rendered with OIDN & AgX grading.',
    tech: 'Blender Cycles · Volumetric Light',
    metric: 'v4/v5 Director’s Cut plate',
    image: './assets/bihar_nalanda.jpg',
    videoAt: 78.8,
  },
  {
    id: 'sasaram',
    title: 'Tomb in the Lake',
    subtitle: 'Sasaram sandstone dome courses rising above lantern-lit reflections.',
    tech: 'Blender Cycles · Course Assembly',
    metric: 'v5 Proof · Frame 2821',
    image: './assets/bihar_sasaram.jpg',
    videoAt: 78.8,
  },
  {
    id: 'samurai',
    title: 'Saya no Ha',
    subtitle: 'Bilingual 4-act samurai short drawn with procedural brush strokes & Web Audio.',
    tech: 'HTML5 Canvas 2D · Zero Assets',
    metric: '4,420 LOC · 48 s runtime',
    image: './assets/samurai_iaido.jpg',
    videoAt: 87.5,
  },
  {
    id: 'iron-thread',
    title: 'The Iron Thread',
    subtitle: 'Sumi-e subsea cable specimen from the 11-film Nature Explorer Remotion Studio.',
    tech: 'Remotion 4 · React 19 · R3F',
    metric: '25,432 LOC · 11 MP4 films',
    image: './assets/nature_sumie_shark.jpg',
    videoAt: 83.3,
  },
];

export const CinemaShowcase: React.FC<{ onJumpVideo: (t: number) => void }> = ({ onJumpVideo }) => {
  const outerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [idxLabel, setIdxLabel] = useState('01 / 06');

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(min-width: 960px)', () => {
        const outer = outerRef.current;
        const track = trackRef.current;
        if (!outer || !track) return;

        const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 112);

        const hTween = gsap.to(track, {
          x: () => -getDistance(),
          ease: 'none', // Required by official GSAP containerAnimation contract
          scrollTrigger: {
            trigger: outer,
            start: 'top top',
            end: () => `+=${getDistance()}`,
            pin: true,
            anticipatePin: 1,
            scrub: 0.9,
            invalidateOnRefresh: true,
            refreshPriority: 10,
            onUpdate: (self) => {
              if (barRef.current) {
                gsap.set(barRef.current, { scaleX: self.progress });
              }
              const step = Math.min(
                CINEMA_PLATES.length,
                Math.max(1, Math.round(self.progress * (CINEMA_PLATES.length - 1)) + 1)
              );
              setIdxLabel(`0${step} / 0${CINEMA_PLATES.length}`);
            },
          },
        });

        // 3D depth parallax + subtle tilt focus driven by containerAnimation
        track.querySelectorAll('.cinema-plate-card').forEach((card) => {
          gsap.fromTo(
            card,
            { rotationY: -5.5, scale: 0.94, transformPerspective: 1100 },
            {
              keyframes: [
                { rotationY: -5.5, scale: 0.94, duration: 0.5, ease: 'none' },
                { rotationY: 0, scale: 1.0, duration: 0.5, ease: 'none' },
                { rotationY: 5.5, scale: 0.94, duration: 0.5, ease: 'none' },
              ],
              ease: 'none',
              scrollTrigger: {
                containerAnimation: hTween,
                trigger: card,
                start: 'left right',
                end: 'right left',
                scrub: true,
              },
            }
          );
        });

        // Inner image counter-parallax driven by containerAnimation
        track.querySelectorAll('.cinema-plate-img').forEach((img) => {
          gsap.fromTo(
            img,
            { xPercent: -6, scale: 1.1 },
            {
              xPercent: 6,
              scale: 1.04,
              ease: 'none',
              scrollTrigger: {
                containerAnimation: hTween,
                trigger: img.parentElement!,
                start: 'left right',
                end: 'right left',
                scrub: true,
              },
            }
          );
        });
      });
    }, outerRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section id="cinema" className="void-bg relative z-10 border-t border-white/[0.08]">
      {/* Desktop pinned horizontal gallery wrapper */}
      <div ref={outerRef} className="overflow-hidden py-16 md:flex md:min-h-screen md:flex-col md:justify-center md:py-0">
        <div className="mx-auto flex w-full max-w-[1400px] flex-wrap items-end justify-between gap-4 px-5 pb-8 md:px-12 md:pb-10">
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#91c4ff]">
              Other projects · code-generated cinema &amp; procedural film studio
            </p>
            <h2 className="mt-2 text-3xl font-normal tracking-[-0.035em] text-[#f5f4f0] md:text-5xl">
              Shaders, Cycles, and <span className="font-serif-accent text-ice-soft">brush ink</span>
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden font-mono-tech text-xs tabular-nums text-white/45 md:inline">
              {idxLabel}
            </span>
            <button
              onClick={() => onJumpVideo(67.8)}
              className="pill-ghost inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono-tech text-[11px]"
            >
              <Play className="h-3 w-3 fill-current" /> Watch montage
            </button>
          </div>
        </div>

        {/* Horizontal track on desktop; crisp responsive grid on mobile */}
        <div
          ref={trackRef}
          className="grid gap-6 px-5 md:flex md:w-max md:flex-nowrap md:gap-8 md:px-12"
        >
          {CINEMA_PLATES.map((plate, i) => (
            <article
              key={plate.id}
              className="cinema-plate-card group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.1] bg-[#090a0e] shadow-[0_28px_80px_-28px_rgba(0,0,0,0.85)] md:h-[58vh] md:min-h-[420px] md:max-h-[540px] md:w-[66vw] md:max-w-[780px] md:shrink-0"
            >
              <div className="relative flex-1 overflow-hidden bg-[#040507]">
                <img
                  src={plate.image}
                  alt={plate.title}
                  loading="lazy"
                  className="cinema-plate-img h-64 w-full object-cover md:h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090a0e] via-transparent to-black/20" />
                <span className="absolute left-5 top-4 rounded-full border border-white/[0.16] bg-[#06070b]/90 px-3 py-1 font-mono-tech text-[10px] tabular-nums text-[#f5f4f0]">
                  0{i + 1}
                </span>
                {plate.videoAt !== undefined && (
                  <button
                    onClick={() => onJumpVideo(plate.videoAt!)}
                    className="absolute right-5 top-4 flex items-center gap-1.5 rounded-full border border-white/[0.16] bg-[#06070b]/90 px-3 py-1 font-mono-tech text-[10px] text-[#f5f4f0] transition hover:border-[#f5f4f0] hover:bg-[#f5f4f0] hover:text-[#060607]"
                  >
                    <Play className="h-2.5 w-2.5 fill-current" /> Jump
                  </button>
                )}
              </div>
              <div className="flex flex-wrap items-end justify-between gap-4 border-t border-white/[0.08] px-6 py-5">
                <div className="max-w-lg">
                  <div className="font-mono-tech text-[10px] text-[#91c4ff]">{plate.tech}</div>
                  <h3 className="mt-1 text-2xl font-normal tracking-tight text-[#f5f4f0]">
                    {plate.title}
                  </h3>
                  <p className="mt-1 text-xs font-light leading-relaxed text-[#a1a1a1]">{plate.subtitle}</p>
                </div>
                <span className="font-mono-tech text-[11px] tabular-nums text-[#e8b996]">
                  {plate.metric}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Desktop scrub rail */}
        <div className="mx-auto mt-8 hidden w-full max-w-[1400px] px-12 md:block">
          <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/[0.1]">
            <div
              ref={barRef}
              className="h-full w-full origin-left scale-x-0"
              style={{ background: 'linear-gradient(90deg, #3884ff, #91c4ff, #e8b996)' }}
            />
          </div>
          <div className="mt-2.5 flex justify-between font-mono-tech text-[10px] text-white/40">
            <span>Scroll vertically to scrub horizontally</span>
            <span>All stills rendered directly by code or Blender Cycles</span>
          </div>
        </div>
      </div>
    </section>
  );
};
