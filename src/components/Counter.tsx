import { useEffect, useRef, useState } from 'react';
import type { Stat } from '@/lib/content';

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce), (max-width: 899px), (pointer: coarse)').matches;
const fmt = (s: Stat, n: number) => `${s.prefix ?? ''}${Math.round(n)}${s.suffix ?? ''}`;

/** Counts 0 → final once, when scrolled into view (fast ease-out), then stops. Final value is the SSR/no-JS/reduced-motion value. */
export function CountUp({ stat, duration = 2000 }: { stat: Stat; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(() => (stat.text || reduced() || !('IntersectionObserver' in window) ? stat.value : 0));
  useEffect(() => {
    const el = ref.current;
    if (!el || stat.text || reduced() || !('IntersectionObserver' in window)) return;
    let raf = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min((t - t0) / duration, 1);
        // power-3 ease-out: fast start, clearly readable deceleration
        setN(stat.value * (1 - Math.pow(1 - p, 3)));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [stat, duration]);
  return <span ref={ref} aria-label={stat.text ?? fmt(stat, stat.value)}>{stat.text ?? fmt(stat, n)}</span>;
}

export default function CounterBand({ stats }: { stats: Stat[] }) {
  return (
    <section className="counter-band" aria-label="TECHINS in numbers">
      <div className="counter-band__grid">
        {stats.map((s) => (
          <div className="counter" key={s.label}><strong><CountUp stat={s} /></strong><span>{s.label}</span></div>
        ))}
      </div>
    </section>
  );
}
