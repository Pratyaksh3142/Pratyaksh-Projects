import React, { useEffect, useState } from 'react';

const NAV_SECTIONS = [
  { id: 'top', label: 'Stage' },
  { id: 'reel', label: 'Reel' },
  { id: 'flagships', label: 'Works' },
  { id: 'manifesto', label: 'Ethos' },
  { id: 'labs', label: 'Labs' },
  { id: 'cinema', label: 'Cinema' },
  { id: 'archive', label: 'Archive' },
  { id: 'timeline', label: 'Log' },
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
      {/* Top 2px GPU-composited reading progress hairline */}
      <div className="pointer-events-none fixed left-0 right-0 top-0 z-50 h-[2px] bg-white/5">
        <div className="scroll-progress-bar h-full w-full origin-left scale-x-0 bg-[#D8A85C]" />
      </div>

      {/* Discreet right-edge chapter rail (xl+ desktop only) */}
      <aside
        aria-label="Section index"
        className="fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-2.5 xl:flex"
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
                className={`font-mono-tech text-[9px] tracking-[0.14em] uppercase transition ${
                  isActive
                    ? 'translate-x-0 text-[#D8A85C] opacity-100'
                    : 'translate-x-1 text-[#9AA0AD] opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                }`}
              >
                {label}
              </span>
              <span
                className={`block h-[2px] rounded-full transition-all duration-300 ${
                  isActive
                    ? 'w-6 bg-[#D8A85C]'
                    : 'w-2 bg-white/25 group-hover:w-4 group-hover:bg-white/60'
                }`}
              />
            </button>
          );
        })}
      </aside>
    </>
  );
};
