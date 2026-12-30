import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface DepthCard3DProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  glareOpacity?: number;
  glareColor?: string;
  as?: 'div' | 'button' | 'article';
  onClick?: () => void;
}

/**
 * Tactile mouse-driven 3D perspective card with studio specular light sheen.
 * Uses gsap.quickTo() for zero React re-renders and pure GPU transforms.
 * Uses overflow-clip (never a focus-scroll container!) + isolated glare mask
 * so inner buttons/content can never be accidentally scrolled out of alignment.
 */
export const DepthCard3D: React.FC<DepthCard3DProps> = ({
  children,
  className = '',
  maxTilt = 5.5,
  glareOpacity = 0.16,
  glareColor = 'rgba(216, 168, 92, 0.55)',
  as = 'div',
  onClick,
}) => {
  const cardRef = useRef<HTMLElement | null>(null);
  const glareRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = cardRef.current;
    const glare = glareRef.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    if (reduced || coarse) return;

    gsap.set(el, { transformPerspective: 1150 });
    const rxTo = gsap.quickTo(el, 'rotationX', { duration: 0.45, ease: 'power3.out' });
    const ryTo = gsap.quickTo(el, 'rotationY', { duration: 0.45, ease: 'power3.out' });
    const glareX = glare ? gsap.quickTo(glare, 'xPercent', { duration: 0.35, ease: 'power2.out' }) : null;
    const glareY = glare ? gsap.quickTo(glare, 'yPercent', { duration: 0.35, ease: 'power2.out' }) : null;
    const glareO = glare ? gsap.quickTo(glare, 'opacity', { duration: 0.3, ease: 'power2.out' }) : null;

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      rxTo(-ny * maxTilt * 2);
      ryTo(nx * maxTilt * 2);
      if (glareX && glareY && glareO) {
        glareX(nx * 46);
        glareY(ny * 46);
        glareO(glareOpacity);
      }
    };

    const onLeave = () => {
      rxTo(0);
      ryTo(0);
      if (glareO) glareO(0);
    };

    el.addEventListener('pointermove', onMove, { passive: true });
    el.addEventListener('pointerleave', onLeave, { passive: true });
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, [maxTilt, glareOpacity]);

  const inner = (
    <>
      {children}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 overflow-clip rounded-[inherit]"
      >
        <div
          ref={glareRef}
          className="absolute inset-[-35%] rounded-full opacity-0 blur-2xl"
          style={{
            background: `radial-gradient(circle, ${glareColor} 0%, rgba(255,255,255,0) 60%)`,
          }}
        />
      </div>
    </>
  );

  if (as === 'button') {
    return (
      <button
        ref={(n) => { cardRef.current = n; }}
        onClick={onClick}
        className={`relative overflow-clip ${className}`}
      >
        {inner}
      </button>
    );
  }

  if (as === 'article') {
    return (
      <article
        ref={(n) => { cardRef.current = n; }}
        className={`relative overflow-clip ${className}`}
      >
        {inner}
      </article>
    );
  }

  return (
    <div
      ref={(n) => { cardRef.current = n; }}
      className={`relative overflow-clip ${className}`}
    >
      {inner}
    </div>
  );
};
