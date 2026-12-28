import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function usePortfolioScroll() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.12,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.3,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      // 1. Top hairline reading progress bar (GPU scaleX only!)
      gsap.to('.scroll-progress-bar', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.25,
        },
      });

      // 2. Hero orchestrated load timeline
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      heroTl
        .from('.hero-stagger', {
          y: 26,
          opacity: 0,
          duration: 0.78,
          stagger: 0.08,
          clearProps: 'transform',
        })
        .from(
          '.hero-stage-shell',
          {
            scale: 0.96,
            opacity: 0,
            duration: 0.95,
            ease: 'power2.out',
            clearProps: 'transform',
          },
          0.14
        );

      // 3. Hero subtle scroll-linked parallax out
      gsap.to('.hero-copy-parallax', {
        y: -48,
        ease: 'none',
        scrollTrigger: {
          trigger: '#top',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.7,
        },
      });

      // 4. Flagship sections: clean curtain reveal + secondary parallax
      gsap.utils.toArray<HTMLElement>('.flagship-band').forEach((band) => {
        const copyItems = band.querySelectorAll('.reveal-item');
        const mainPlate = band.querySelector('.plate-curtain');
        const parallaxImgs = band.querySelectorAll('.parallax-img');

        if (copyItems.length > 0) {
          gsap.from(copyItems, {
            y: 24,
            opacity: 0,
            duration: 0.7,
            stagger: 0.07,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: band,
              start: 'top 78%',
              once: true,
            },
          });
        }

        if (mainPlate) {
          gsap.fromTo(
            mainPlate,
            { clipPath: 'inset(7% 0% 0% 0%)', scale: 1.04 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              scale: 1,
              duration: 0.95,
              ease: 'power3.out',
              clearProps: 'transform,clipPath',
              scrollTrigger: {
                trigger: mainPlate,
                start: 'top 82%',
                once: true,
              },
            }
          );
        }

        parallaxImgs.forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: -5 },
            {
              yPercent: 5,
              ease: 'none',
              scrollTrigger: {
                trigger: el.parentElement || el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.9,
              },
            }
          );
        });
      });

      // 5. Generic section header reveals
      gsap.utils.toArray<HTMLElement>('.section-reveal').forEach((el) => {
        gsap.from(el, {
          y: 26,
          opacity: 0,
          duration: 0.72,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            once: true,
          },
        });
      });

      // 6. Monumental statement line-by-line scrub progression
      gsap.utils.toArray<HTMLElement>('.statement-line').forEach((line, idx) => {
        gsap.fromTo(
          line,
          { opacity: 0.16, y: 18 },
          {
            opacity: 1,
            y: 0,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '#manifesto',
              start: `top ${78 - idx * 8}%`,
              end: `top ${45 - idx * 8}%`,
              scrub: 0.6,
            },
          }
        );
      });

      // 7. Batched Timeline cards
      const timelineCards = gsap.utils.toArray<HTMLElement>('.timeline-card');
      if (timelineCards.length) {
        gsap.set(timelineCards, { opacity: 0, y: 24 });
        ScrollTrigger.batch(timelineCards, {
          interval: 0.08,
          batchMax: 4,
          start: 'top 86%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: 0.65,
              stagger: 0.08,
              ease: 'power3.out',
              clearProps: 'transform',
            }),
        });
      }

      // 8. Batched Live Labs reveals
      const labPanels = gsap.utils.toArray<HTMLElement>('.lab-panel');
      if (labPanels.length) {
        gsap.set(labPanels, { opacity: 0, y: 28 });
        ScrollTrigger.batch(labPanels, {
          interval: 0.1,
          batchMax: 2,
          start: 'top 86%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: 0.72,
              stagger: 0.12,
              ease: 'power3.out',
              clearProps: 'transform',
            }),
        });
      }
    });

    // Refresh after fonts and images settle so pinned triggers measure exact pixel widths
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    document.fonts?.ready?.then(refresh);
    const timer = window.setTimeout(refresh, 900);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('load', refresh);
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo = (target: string | HTMLElement, offset = -64) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset, duration: 1.0 });
    } else if (typeof target === 'string') {
      document.querySelector(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return { lenisRef, scrollTo };
}
