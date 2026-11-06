import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion, whenStageClear } from '@/lib/gsap';

const WORDS = ['IDEA.', 'INNOVATION.', 'INVENTION.'] as const;
const SMOKE_SRC = '/images/hero-orange-smoke.png';

export default function IdeaCycle() {
  const rootRef = useRef<HTMLSpanElement>(null);
  const aRef = useRef<HTMLElement>(null);
  const bRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const wordA = aRef.current;
    const wordB = bRef.current;
    if (!root || !wordA || !wordB) return;

    if (prefersReducedMotion()) {
      let index = 0;
      const id = window.setInterval(() => {
        index = (index + 1) % WORDS.length;
        wordA.textContent = WORDS[index];
      }, 2000);
      return () => window.clearInterval(id);
    }

    const smoke = root.querySelector<HTMLElement>('.idea-cycle__smoke');
    const layerA = root.querySelector<HTMLElement>('.idea-cycle__smoke-a');
    const layerB = root.querySelector<HTMLElement>('.idea-cycle__smoke-b');
    if (!smoke || !layerA || !layerB) return;

    let currentIndex = 0;
    let outgoing: HTMLElement = wordA;
    let incoming: HTMLElement = wordB;
    let active: gsap.core.Timeline | gsap.core.Tween | null = null;
    let holdCall: gsap.core.Tween | null = null;
    let startCall: gsap.core.Tween | null = null;
    let cancelled = false;

    gsap.set(incoming, { clipPath: 'inset(0 100% 0 0)' });
    gsap.set(outgoing, { clipPath: 'inset(0 0% 0 0)' });
    gsap.set(smoke, { autoAlpha: 0, xPercent: 70 });

    const playTransition = () => {
      if (cancelled) return;
      const nextIndex = (currentIndex + 1) % WORDS.length;
      incoming.textContent = WORDS[nextIndex];

      const tl = gsap.timeline({
        onComplete: () => {
          incoming.removeAttribute('aria-hidden');
          outgoing.setAttribute('aria-hidden', 'true');
          outgoing.textContent = WORDS[nextIndex];
          gsap.set(outgoing, { clipPath: 'inset(0 100% 0 0)' });
          gsap.set(incoming, { clipPath: 'inset(0 0% 0 0)' });
          const swap = outgoing;
          outgoing = incoming;
          incoming = swap;
          currentIndex = nextIndex;
          holdCall = gsap.delayedCall(2, playTransition);
        },
      });

      tl.set(incoming, { clipPath: 'inset(0 100% 0 0)' })
        .set([layerA, layerB], { xPercent: 0 })
        .fromTo(smoke, { autoAlpha: 0, xPercent: 72 }, { autoAlpha: 1, xPercent: 18, duration: 0.55, ease: 'power2.out' })
        .to(layerA, { xPercent: -22, duration: 1.7, ease: 'none' }, 0)
        .to(layerB, { xPercent: -38, duration: 1.7, ease: 'none' }, 0)
        .to(outgoing, { clipPath: 'inset(0 100% 0 0)', duration: 0.78, ease: 'power2.inOut' }, 0.22)
        .to(incoming, { clipPath: 'inset(0 0% 0 0)', duration: 0.86, ease: 'power2.inOut' }, 0.72)
        .to(smoke, { xPercent: -78, autoAlpha: 0, duration: 0.7, ease: 'power2.in' }, 1.05);

      active = tl;
    };

    const cancelWait = whenStageClear(() => {
      startCall = gsap.delayedCall(3.2, playTransition);
    });

    return () => {
      cancelled = true;
      cancelWait();
      startCall?.kill();
      holdCall?.kill();
      active?.kill();
      gsap.killTweensOf([wordA, wordB, smoke, layerA, layerB]);
    };
  }, []);

  return (
    <span className="idea-cycle" ref={rootRef}>
      <span className="idea-display idea-cycle__sizer" aria-hidden="true">
        INNOVATION.
      </span>
      <em className="idea-display idea-cycle__word" ref={aRef}>
        IDEA.
      </em>
      <em className="idea-display idea-cycle__word idea-cycle__word--b" ref={bRef} aria-hidden="true">
        INNOVATION.
      </em>
      <span className="idea-cycle__smoke" aria-hidden="true">
        <img className="idea-cycle__smoke-a" src={SMOKE_SRC} alt="" width="466" height="258" decoding="async" />
        <img className="idea-cycle__smoke-b" src={SMOKE_SRC} alt="" width="466" height="258" decoding="async" />
      </span>
    </span>
  );
}
