import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion, whenStageClear } from '@/lib/gsap';

const WORDS = ['IDEA', 'INNOVATION', 'INVENTION'] as const;
const BULB_SRC = '/images/techins-bulb.webp';

const HOLD = 2.0;       // Phase 1 & 5: Exact 2.0s hold
const CONCEAL = 1.25;   // Phase 2: Disappearance Right to Left
const GAP = 0.5;        // Phase 3: Exact 0.5s pause on left
const REVEAL = 1.25;    // Phase 4: Appearance Left to Right

export default function IdeaCycle() {
  const rootRef = useRef<HTMLSpanElement>(null);
  const aRef = useRef<HTMLElement>(null);
  const bRef = useRef<HTMLElement>(null);
  const bulbRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const wordA = aRef.current;
    const wordB = bRef.current;
    const bulb = bulbRef.current;
    if (!root || !wordA || !wordB || !bulb) return;

    const getMetrics = () => {
      const fs = parseFloat(window.getComputedStyle(root).fontSize) || 48;
      const gap = Math.max(6, Math.round(fs * 0.18));       // Spacing between word and bulb at rest
      const leadGap = Math.max(8, Math.round(fs * 0.14));   // Distance ensuring bulb never touches text
      return { fs, gap, leadGap };
    };

    if (prefersReducedMotion()) {
      let index = 0;
      wordA.textContent = WORDS[0];
      wordB.style.display = 'none';
      const initialW = wordA.offsetWidth;
      const { gap } = getMetrics();
      gsap.set(bulb, { x: initialW + gap, yPercent: -46, autoAlpha: 1 });

      const id = window.setInterval(() => {
        index = (index + 1) % WORDS.length;
        wordA.textContent = WORDS[index];
        const w = wordA.offsetWidth;
        gsap.set(bulb, { x: w + gap });
      }, 2500);
      return () => window.clearInterval(id);
    }

    let currentIndex = 0;
    let outgoing: HTMLElement = wordA;
    let incoming: HTMLElement = wordB;
    let active: gsap.core.Timeline | null = null;
    let holdCall: gsap.core.Tween | null = null;
    let startCall: gsap.core.Tween | null = null;
    let cancelled = false;

    // Initial words setup
    outgoing.textContent = WORDS[0];
    incoming.textContent = WORDS[1];
    gsap.set(outgoing, { autoAlpha: 1 });
    gsap.set(incoming, { autoAlpha: 0 });

    const initialW = outgoing.offsetWidth;
    const { gap: initialGap } = getMetrics();
    gsap.set(bulb, { x: initialW + initialGap, yPercent: -46, autoAlpha: 1 });

    const playTransition = () => {
      if (cancelled) return;
      const nextIndex = (currentIndex + 1) % WORDS.length;
      const nextWord = WORDS[nextIndex];

      incoming.textContent = nextWord;
      incoming.setAttribute('aria-hidden', 'true');
      outgoing.removeAttribute('aria-hidden');

      const { gap, leadGap } = getMetrics();
      const wOut = outgoing.offsetWidth;
      const wIn = incoming.offsetWidth;

      const startX = wOut + gap;
      const endX = wIn + gap;

      const tl = gsap.timeline({
        onComplete: () => {
          // Incoming is now fully revealed & idle
          incoming.style.clipPath = 'none';
          incoming.removeAttribute('aria-hidden');
          gsap.set(incoming, { autoAlpha: 1 });

          // Outgoing is hidden
          outgoing.style.clipPath = 'none';
          outgoing.setAttribute('aria-hidden', 'true');
          gsap.set(outgoing, { autoAlpha: 0 });

          // Swap pointers
          const temp = outgoing;
          outgoing = incoming;
          incoming = temp;
          currentIndex = nextIndex;

          // Phase 5: Hold for 2.0s
          holdCall = gsap.delayedCall(HOLD, playTransition);
        },
      });

      const concealProxy = { p: 0 };
      const revealProxy = { p: 0 };

      // Phase 2 — Disappearance: RIGHT TO LEFT
      // The bulb moves from right (startX) to left (0).
      // The letters vanish just before the bulb passes them (zero overlap).
      tl.set(outgoing, { autoAlpha: 1 }, 0)
        .set(incoming, { autoAlpha: 0 }, 0)
        .to(
          concealProxy,
          {
            p: 1,
            duration: CONCEAL,
            ease: 'power2.inOut',
            onStart: () => {
              bulb.classList.add('idea-cycle__bulb--moving');
            },
            onUpdate: () => {
              const p = concealProxy.p;
              const currentBulbX = startX * (1 - p);
              const cutX = Math.max(0, currentBulbX - leadGap);
              outgoing.style.clipPath = `inset(0 ${Math.max(0, wOut - cutX)}px 0 0)`;
              gsap.set(bulb, { x: currentBulbX });
            },
            onComplete: () => {
              bulb.classList.remove('idea-cycle__bulb--moving');
              gsap.set(outgoing, { autoAlpha: 0 });
              outgoing.style.clipPath = 'none';
              gsap.set(bulb, { x: 0 });
            },
          },
          0
        )

        // Phase 3 — Pause on Left (0.5 seconds)
        // Both words are completely invisible. Bulb breathes gently.
        .to(
          bulb,
          {
            scale: 1.08,
            duration: GAP * 0.5,
            ease: 'sine.inOut',
            yoyo: true,
            repeat: 1,
          },
          CONCEAL
        )

        // Phase 4 — Appearance: LEFT TO RIGHT
        // The bulb moves from left (0) to right (endX).
        // The new word is revealed behind the bulb (zero overlap).
        .addLabel('revealStart', CONCEAL + GAP)
        .set(
          incoming,
          {
            autoAlpha: 1,
            onComplete: () => {
              incoming.style.clipPath = `inset(0 ${wIn}px 0 0)`;
            },
          },
          'revealStart'
        )
        .to(
          revealProxy,
          {
            p: 1,
            duration: REVEAL,
            ease: 'power2.inOut',
            onStart: () => {
              bulb.classList.add('idea-cycle__bulb--moving');
            },
            onUpdate: () => {
              const p = revealProxy.p;
              const currentBulbX = endX * p;
              const cutX = Math.min(wIn, Math.max(0, currentBulbX - leadGap));
              incoming.style.clipPath = `inset(0 ${Math.max(0, wIn - cutX)}px 0 0)`;
              gsap.set(bulb, { x: currentBulbX });
            },
            onComplete: () => {
              bulb.classList.remove('idea-cycle__bulb--moving');
              incoming.style.clipPath = 'none';
              gsap.set(bulb, { x: endX });
            },
          },
          'revealStart'
        );

      active = tl;
    };

    const handleResize = () => {
      if (active && active.isActive()) return;
      const { gap } = getMetrics();
      const currentW = outgoing.offsetWidth;
      gsap.set(bulb, { x: currentW + gap });
    };
    window.addEventListener('resize', handleResize);

    const cancelWait = whenStageClear(() => {
      startCall = gsap.delayedCall(HOLD, playTransition);
    });

    return () => {
      cancelled = true;
      cancelWait();
      window.removeEventListener('resize', handleResize);
      startCall?.kill();
      holdCall?.kill();
      active?.kill();
      gsap.killTweensOf([wordA, wordB, bulb]);
    };
  }, []);

  return (
    <span className="idea-cycle" ref={rootRef}>
      <span className="idea-display idea-cycle__sizer" aria-hidden="true">
        INNOVATION
        <span className="idea-cycle__sizer-bulb" />
      </span>
      <em className="idea-display idea-cycle__word" ref={aRef}>
        IDEA
      </em>
      <em
        className="idea-display idea-cycle__word idea-cycle__word--b"
        ref={bRef}
        aria-hidden="true"
      >
        INNOVATION
      </em>
      <span className="idea-cycle__bulb" ref={bulbRef} aria-hidden="true">
        <span className="idea-cycle__bulb-glow" aria-hidden="true" />
        <img
          src={BULB_SRC}
          alt=""
          width="551"
          height="938"
          decoding="async"
        />
      </span>
    </span>
  );
}
