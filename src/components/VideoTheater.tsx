import React, { useState } from 'react';
import { Download, Film, Play } from 'lucide-react';
import { VIDEO_CHAPTERS } from '../data/portfolio';

const SHORT_LABELS: Record<string, string> = {
  '00': 'Opening',
  '01': 'Pratyaksh',
  '02': 'Buddha',
  '03': 'PRADYUT',
  '04': 'SoC RTL',
  '05': '.lipi DSL',
  '06': 'Dhun',
  '07': 'ApexHorizon',
  '08': 'Cinema',
  '09': 'Systems',
};

interface Props {
  videoRef: React.RefObject<HTMLVideoElement | null>;
}

export const VideoTheater: React.FC<Props> = ({ videoRef }) => {
  const [activeTime, setActiveTime] = useState(0);

  const jumpTo = (time: number) => {
    setActiveTime(time);
    const v = videoRef.current;
    if (v) {
      v.currentTime = time;
      v.play().catch(() => {});
    }
  };

  return (
    <section id="reel" className="void-deep relative z-10 border-t border-white/[0.08] py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-12">
        <div className="section-reveal mb-10 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#91c4ff]">
              <Film className="h-3.5 w-3.5 text-[#91c4ff]" /> 1080p showcase reel · 1:40 · audible Dhun 16-MFSK burst
            </div>
            <h2 className="mt-3 text-4xl font-normal tracking-[-0.035em] text-[#f5f4f0] md:text-5xl">
              Ten chapters in <span className="font-serif-accent text-ice-soft">one hundred seconds</span>
            </h2>
          </div>
          <a
            href="./media/maker_reel.mp4"
            download="Pratyaksh_Raj_Maker_Portfolio_2026.mp4"
            className="pill-ghost inline-flex items-center gap-2 rounded-full px-4 py-2.5 font-mono-tech text-[11px]"
          >
            <Download className="h-3.5 w-3.5" /> Download MP4 (13.3 MB)
          </a>
        </div>

        <div className="section-reveal overflow-hidden rounded-2xl border border-white/[0.12] bg-[#06070b] shadow-[0_32px_90px_-34px_rgba(56,132,255,0.2)]">
          <video
            ref={videoRef}
            controls
            playsInline
            preload="metadata"
            poster="./assets/pradyut_hero.jpg"
            onTimeUpdate={(e) => {
              const cur = e.currentTarget.currentTime;
              const match = [...VIDEO_CHAPTERS].reverse().find((c) => cur >= c.time);
              if (match && match.time !== activeTime) setActiveTime(match.time);
            }}
            className="aspect-video w-full bg-black"
          >
            <source src="./media/maker_reel.mp4" type="video/mp4" />
          </video>

          {/* Clean non-overflowing chapter bar */}
          <div className="grid grid-cols-2 gap-1.5 border-t border-white/[0.08] bg-[#090a0e] p-3 sm:grid-cols-5 lg:grid-cols-10">
            {VIDEO_CHAPTERS.map((ch) => {
              const active = activeTime === ch.time;
              const m = Math.floor(ch.time / 60);
              const s = Math.floor(ch.time % 60);
              return (
                <button
                  key={ch.code}
                  onClick={() => jumpTo(ch.time)}
                  title={`${ch.code} ${ch.label}`}
                  className={`min-w-0 overflow-hidden rounded-lg border px-2.5 py-2 text-left transition ${
                    active
                      ? 'border-[#91c4ff]/70 bg-[#91c4ff]/12 text-[#eef6ff]'
                      : 'border-white/[0.08] bg-white/[0.02] text-[#a1a1a1] hover:border-white/[0.24] hover:text-[#f5f4f0]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 font-mono-tech text-[9px] tabular-nums">
                    <span className={active ? 'text-[#91c4ff]' : 'text-white/38'}>{ch.code}</span>
                    <span>{m}:{s.toString().padStart(2, '0')}</span>
                  </div>
                  <div className="mt-1 flex min-w-0 items-center gap-1 text-[11px] font-medium leading-tight">
                    {active && <Play className="h-2.5 w-2.5 shrink-0 fill-[#91c4ff] text-[#91c4ff]" />}
                    <span className="truncate">{SHORT_LABELS[ch.code] || ch.label}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
