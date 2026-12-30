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

      // 3. Hero multi-depth scroll parallax split
      gsap.to('.hero-copy-parallax', {
        y: -58,
        ease: 'none',
        scrollTrigger: {
          trigger: '#top',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.65,
        },
      });
      gsap.to('.hero-stage-parallax', {
        y: 34,
        scale: 0.96,
        ease: 'none',
        scrollTrigger: {
          trigger: '#top',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.8,
        },
      });

      // 4. Flagship sections: 3-plane parallax (watermark + 3D plate settle + opposing tile drift)
      gsap.utils.toArray<HTMLElement>('.flagship-band').forEach((band) => {
        const copyItems = band.querySelectorAll('.reveal-item');
        const mainPlate = band.querySelector('.plate-curtain');
        const watermark = band.querySelector('.depth-watermark');
        const parallaxImgs = band.querySelectorAll('.parallax-img');
        const floatChips = band.querySelectorAll('.depth-chip');

        if (watermark) {
          gsap.fromTo(
            watermark,
            { yPercent: -24 },
            {
              yPercent: 24,
              ease: 'none',
              scrollTrigger: {
                trigger: band,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1,
              },
            }
          );
        }

        if (copyItems.length > 0) {
          gsap.from(copyItems, {
            y: 28,
            opacity: 0,
            duration: 0.72,
            stagger: 0.065,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: band,
              start: 'top 80%',
              once: true,
            },
          });
        }

        if (mainPlate) {
          gsap.fromTo(
            mainPlate,
            { clipPath: 'inset(8% 0% 0% 0%)', scale: 1.05, rotationX: 5 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              scale: 1,
              rotationX: 0,
              duration: 1.0,
              ease: 'power3.out',
              clearProps: 'transform,clipPath',
              scrollTrigger: {
                trigger: mainPlate,
                start: 'top 84%',
                once: true,
              },
            }
          );
        }

        parallaxImgs.forEach((el, idx) => {
          const dir = idx % 2 === 0 ? -7 : 7;
          gsap.fromTo(
            el,
            { yPercent: dir },
            {
              yPercent: -dir,
              ease: 'none',
              scrollTrigger: {
                trigger: band,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.9,
              },
            }
          );
        });

        floatChips.forEach((chip) => {
          gsap.fromTo(
            chip,
            { y: 18 },
            {
              y: -22,
              ease: 'none',
              scrollTrigger: {
                trigger: band,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.75,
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
            start: 'top 85%',
            once: true,
          },
        });
      });

      // 5b. Secondary cards opposing subtle glide parallax
      gsap.utils.toArray<HTMLElement>('.secondary-float').forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: i % 2 === 0 ? 18 : -10 },
          {
            y: i % 2 === 0 ? -18 : 10,
            ease: 'none',
            scrollTrigger: {
              trigger: '#secondary',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.85,
            },
          }
        );
      });

      // 6. Monumental statement line-by-line 3D scrub progression
      gsap.utils.toArray<HTMLElement>('.statement-line').forEach((line, idx) => {
        gsap.fromTo(
          line,
          { opacity: 0.14, y: 26, rotationX: -18, transformPerspective: 900 },
          {
            opacity: 1,
            y: 0,
            rotationX: 0,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '#manifesto',
              start: `top ${82 - idx * 8}%`,
              end: `top ${46 - idx * 8}%`,
              scrub: 0.65,
            },
          }
        );
      });
      gsap.fromTo(
        '.manifesto-rule',
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '#manifesto',
            start: 'top 80%',
            end: 'center center',
            scrub: 0.6,
          },
        }
      );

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
