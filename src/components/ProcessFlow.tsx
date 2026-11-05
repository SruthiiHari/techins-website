import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion, ScrollTrigger } from '@/lib/gsap';

type Step = { label: string; note?: string };

/**
 * Sequential flow (horizontal on desktop, vertical on small screens). A beam draws along the track as the
 * section scrolls through the viewport and each step lights up as the beam reaches it.
 */
export default function ProcessFlow({ steps, dark = false, label, numbered = true }: { steps: Step[]; dark?: boolean; label: string; numbered?: boolean }) {
  const rootRef = useRef<HTMLOListElement>(null);
  const stepKey = steps.map((s) => s.label).join('|');

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;
    const items = Array.from(root.querySelectorAll<HTMLElement>('.flow__step'));
    const beam = root.querySelector<HTMLElement>('.flow__beam');
    const mm = gsap.matchMedia();

    const build = (vertical: boolean) => {
      gsap.set(items, { opacity: 0.32 });
      gsap.set(beam, vertical ? { scaleY: 0, scaleX: 1, transformOrigin: 'top center' } : { scaleX: 0, scaleY: 1, transformOrigin: 'left center' });
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root, start: 'top 82%', end: vertical ? 'bottom 60%' : 'bottom 50%', scrub: 0.6 },
      });
      tl.to(beam, vertical ? { scaleY: 1, ease: 'none', duration: items.length } : { scaleX: 1, ease: 'none', duration: items.length }, 0);
      items.forEach((item, i) => {
        tl.to(item, { opacity: 1, duration: 0.5, ease: 'power2.out' }, i + 0.15);
        tl.fromTo(item.querySelector('.flow__mark'), { scale: 0.6 }, { scale: 1, duration: 0.5, ease: 'back.out(2)' }, i + 0.15);
      });
    };
    mm.add('(max-width: 899px)', () => build(true));
    mm.add('(min-width: 900px)', () => build(false));
    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => { cancelAnimationFrame(raf); mm.revert(); };
  }, [stepKey]);

  return (
    <ol className={`flow ${dark ? 'flow--dark' : ''} ${numbered ? '' : 'flow--plain'}`} ref={rootRef} aria-label={label} style={{ '--flow-count': steps.length } as React.CSSProperties}>
      <span className="flow__track" aria-hidden="true" />
      <span className="flow__beam" aria-hidden="true" />
      {steps.map((step, i) => (
        <li className="flow__step" key={step.label}>
          <span className="flow__mark" aria-hidden="true" />
          {numbered && <small>{String(i + 1).padStart(2, '0')}</small>}
          <strong>{step.label}</strong>
          {step.note && <em>{step.note}</em>}
        </li>
      ))}
    </ol>
  );
}
