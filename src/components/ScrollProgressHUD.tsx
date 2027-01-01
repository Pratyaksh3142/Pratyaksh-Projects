import React, { useEffect, useState } from 'react';

const NAV_SECTIONS = [
  { id: 'top', label: 'Intro' },
  { id: 'top-three', label: 'Main 7' },
  { id: 'evidence', label: 'Proof' },
  { id: 'art-films', label: 'Films' },
  { id: 'private-ip', label: 'IP' },
  { id: 'archive', label: 'Archive' },
  { id: 'labs', label: 'Labs' },
  { id: 'reel', label: 'Reel' },
  { id: 'faq', label: 'Notes' },
  { id: 'dossier', label: 'PDF' },
];

export const ScrollProgressHUD: React.FC<{ onNavigate: (id: string) => void }> = ({ onNavigate }) => {
  const [active, setActive] = useState('top');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: '-28% 0px -45% 0px', threshold: [0.05, 0.25, 0.5] }
    );
    NAV_SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="pointer-events-none fixed left-0 right-0 top-0 z-50 h-[2px] bg-white/[0.04]">
        <div
          className="scroll-progress-bar h-full w-full origin-left scale-x-0"
          style={{ background: 'linear-gradient(90deg, #3884ff, #91c4ff, #e8b996)' }}
        />
      </div>

      <aside
        aria-label="Section index"
        className="fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-2.5 2xl:flex"
      >
        {NAV_SECTIONS.map(({ id, label }) => {
          const isActive = active === id;
          return (
            <button
              key={id}
              onClick={() => onNavigate(`#${id}`)}
              className="group flex items-center gap-2 focus:outline-none"
            >
              <span
                className={`rounded px-1.5 py-0.5 font-mono-tech text-[9px] uppercase tracking-[0.12em] transition ${
                  isActive
                    ? 'translate-x-0 text-[#91c4ff] opacity-100'
                    : 'translate-x-1 text-white/45 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                }`}
              >
                {label}
              </span>
              <span
                className={`block h-[2px] rounded-full transition-all duration-300 ${
                  isActive
                    ? 'w-6 bg-[#91c4ff]'
                    : 'w-2 bg-white/22 group-hover:w-4 group-hover:bg-white/55'
                }`}
              />
            </button>
          );
        })}
      </aside>
    </>
  );
};
