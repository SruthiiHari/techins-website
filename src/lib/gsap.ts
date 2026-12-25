import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function useGsapContext(callback: (ctx: gsap.Context, scope: HTMLDivElement) => void | (() => void), deps: unknown[] = []) {
  const scopeRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!scopeRef.current || typeof window === 'undefined' || prefersReducedMotion() || !window.matchMedia('(min-width: 900px) and (pointer: fine)').matches) return;
    let cleanup: void | (() => void);
    const ctx = gsap.context((self) => { cleanup = callback(self, scopeRef.current!); }, scopeRef);
    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => { cancelAnimationFrame(raf); if (typeof cleanup === 'function') cleanup(); ctx.revert(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return scopeRef;
}

/**
 * Runs `cb` once the intro screen and the route-change curtain are no longer covering the page, so entrance
 * motion is actually seen instead of playing underneath them. Returns a cancel function.
 */
export function whenStageClear(cb: () => void, maxWaitMs = 8500): () => void {
  let raf = 0;
  const start = performance.now();
  const tick = () => {
    const covered = document.querySelector('.intro-screen, .route-wipe');
    if (!covered || performance.now() - start > maxWaitMs) { raf = 0; cb(); return; }
    raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);
  return () => { if (raf) cancelAnimationFrame(raf); };
}

const fromFor = (mode: string | null) => {
  switch (mode) {
    case 'left': return { x: -56, y: 0 };
    case 'right': return { x: 56, y: 0 };
    case 'scale': return { x: 0, y: 24, scale: 0.94 };
    default: return { x: 0, y: 34 };
  }
};

/**
 * One hook for a page's scroll choreography. Markup opts in with data attributes:
 *  data-reveal="up|left|right|scale|mask"  single element entrance
 *  data-stagger="up|sides|scale"           children enter in sequence (sides = alternate left/right)
 *  data-lines                              children `.mask-line__inner` rise out of a mask
 *  data-parallax data-parallax-speed="0.2" subtle scrubbed drift (desktop only)
 */
export function useScrollReveal(deps: unknown[] = []) {
  return useGsapContext((ctx) => {
    const q = ctx.selector!;

    q('[data-reveal]').forEach((el: Element) => {
      const mode = el.getAttribute('data-reveal');
      const trigger = { trigger: el, start: 'top 88%', once: true };

      // Real photos get a restrained lift + micro-zoom rather than a dramatic mask wipe.
      // This keeps the image visible, premium and responsive while still giving it motion.
      if (mode === 'photo') {
        const image = el.querySelector('img');
        if (image) gsap.set(image, { scale: 1.035, willChange: 'transform' });
        gsap.fromTo(el, { opacity: 0, y: 24, scale: 0.985 }, {
          opacity: 1, y: 0, scale: 1, duration: 0.78, ease: 'power3.out', clearProps: 'transform',
          scrollTrigger: trigger,
        });
        if (image) {
          gsap.to(image, {
            scale: 1, duration: 0.9, ease: 'power2.out', clearProps: 'willChange',
            scrollTrigger: trigger,
          });
        }
        return;
      }

      if (mode === 'mask') {
        gsap.fromTo(el, { clipPath: 'inset(0 0 100% 0)', y: 28 }, {
          clipPath: 'inset(0 0 0% 0)', y: 0, duration: 1.05, ease: 'power4.out',
          scrollTrigger: trigger,
        });
        return;
      }
      gsap.fromTo(el, { opacity: 0, ...fromFor(mode) }, {
        opacity: 1, x: 0, y: 0, scale: 1, duration: 0.95, ease: 'power4.out', clearProps: 'transform',
        scrollTrigger: trigger,
        onComplete: () => {
          el.classList.add('is-revealed');
        },
      });
    });

    q('[data-stagger]').forEach((group: Element) => {
      const mode = group.getAttribute('data-stagger');
      const kids = Array.from(group.children);
      if (!kids.length) return;
      kids.forEach((kid, i) => {
        const from = mode === 'sides' ? { x: i % 2 === 0 ? -48 : 48, y: 16 } : fromFor(mode);
        gsap.fromTo(kid, { opacity: 0, ...from }, {
          opacity: 1, x: 0, y: 0, scale: 1, duration: 0.85, ease: 'power3.out', clearProps: 'transform',
          delay: Math.min(i, 6) * 0.08,
          scrollTrigger: { trigger: group, start: 'top 86%', once: true },
        });
      });
    });

    q('[data-lines]').forEach((block: Element) => {
      const inner = block.querySelectorAll('.mask-line__inner');
      gsap.fromTo(inner, { yPercent: 115 }, {
        yPercent: 0, duration: 1.05, ease: 'power4.out', stagger: 0.11,
        scrollTrigger: { trigger: block, start: 'top 90%', once: true },
      });
    });

    if (window.matchMedia('(min-width: 900px) and (pointer: fine)').matches) {
      q('[data-parallax]').forEach((el: Element) => {
        const speed = parseFloat(el.getAttribute('data-parallax-speed') || '0.15');
        gsap.fromTo(el, { y: -speed * 90 }, {
          y: speed * 90, ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      });
    }
  }, deps);
}

export { gsap, ScrollTrigger };
