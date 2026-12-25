import TechinsMark from '@/components/TechinsMark';
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { sectors } from '@/lib/data';
import { gsap, ScrollTrigger } from '@/lib/gsap';

/**
 * Curved connectors from the core (500,200) to each sector card,
 * in a 1000×400 SVG viewBox that stretches with the grid.
 */
const connectors: Record<string, string> = {
  systins:  'M500 200 C 420 200, 380 90, 250 90',
  resins:   'M500 200 C 580 200, 620 90, 750 90',
  innovins: 'M500 200 C 580 200, 620 310, 750 310',
  edutins:  'M500 200 C 420 200, 380 310, 250 310',
};

/** Sector emblem artwork (client logos, emblem only — cropped from the supplied files). */
const markSrc = (id: string) => `/images/sectors/${id}-mark.webp`;

/**
 * Per-sector timing (seconds from the scroll trigger firing).
 * Core appears at 0 → paths draw at 0.35 → emblems travel out → cards expand.
 *
 * travel:     how long the emblem takes to leave the core and reach its card
 * dotArrival: when the emblem reaches the card (= when the card starts expanding)
 */
const TRAVEL = 1.3;
const timing: Record<string, { pathStart: number; travel: number; dotArrival: number }> = {
  systins:  { pathStart: 0.35, travel: TRAVEL, dotArrival: 0.35 + TRAVEL },
  resins:   { pathStart: 0.55, travel: TRAVEL, dotArrival: 0.55 + TRAVEL },
  edutins:  { pathStart: 0.75, travel: TRAVEL, dotArrival: 0.75 + TRAVEL },
  innovins: { pathStart: 0.95, travel: TRAVEL, dotArrival: 0.95 + TRAVEL },
};

/**
 * TECHINS ecosystem — animated connection sequence:
 *
 *  1. Core scales in
 *  2. Each connector path draws from center → sector (staggered)
 *  3. The sector's own logo emblem leaves the TECHINS core and travels to its card
 *  4. When the emblem arrives, the card expands in with that emblem in its upper-left
 *
 * Respects prefers-reduced-motion: skips to final state instantly.
 */
export default function EcosystemMap() {
  const scopeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const map = scopeRef.current;
    if (!map) return;

    /* ── Reduced-motion: reveal everything instantly, no animation ── */
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce), (max-width: 899px), (pointer: coarse)').matches;
    if (reduced) {
      map.querySelectorAll<HTMLElement>('.ecosystem-core').forEach((el) => {
        el.style.opacity = '1';
        el.style.transform = 'scale(1)';
      });
      map.querySelectorAll<SVGPathElement>('.eco-path').forEach((el) => {
        el.style.strokeDashoffset = '0';
        el.style.opacity = '1';
      });
      map.querySelectorAll<HTMLElement>('.eco-mark').forEach((el) => {
        el.style.opacity = '0';
      });
      map.querySelectorAll<SVGPathElement>('.eco-pulse').forEach((el) => {
        el.style.opacity = '1';
      });
      map.querySelectorAll<HTMLElement>('.sector-node').forEach((el) => {
        el.style.opacity = '1';
        el.style.transform = 'scale(1)';
      });
      return;
    }

    /* ── Full animation via GSAP context scoped to the map div ── */
    const ctx = gsap.context(() => {
      const q = (sel: string) => Array.from(map.querySelectorAll<Element>(sel));

      /* ScrollTrigger config — map IS the trigger element */
      const st = { trigger: map, start: 'top 72%', once: true };

      /* ── 1. Start everything hidden ── */
      gsap.set(q('.ecosystem-core'), { scale: 0.8, opacity: 0 });
      gsap.set(q('.eco-path'),        { strokeDashoffset: 1, opacity: 0 });
      gsap.set(q('.eco-mark'),        { opacity: 0 });
      gsap.set(q('.eco-pulse'),       { opacity: 0 });
      gsap.set(q('.sector-node'),     { opacity: 0, scale: 0.88 });

      /* ── 2. Core appears ── */
      gsap.fromTo(
        q('.ecosystem-core'),
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.55, ease: 'back.out(1.6)', scrollTrigger: st },
      );

      /* ── 3. Per-sector: path draw → dot travel → card expand ── */
      sectors.forEach((sector) => {
        const t = timing[sector.id] ?? { pathStart: 0.5, travel: 1.1, dotArrival: 1.6 };

        const pathEl = map.querySelector<SVGPathElement>(`.eco-path--${sector.id}`);
        const markEl = map.querySelector<HTMLElement>(`.eco-mark--${sector.id}`);
        const logoEl = map.querySelector<HTMLElement>(`.sector-node--${sector.id} .sector-node__logo`);
        const nodeEl = map.querySelector<HTMLElement>(`.sector-node--${sector.id}`);

        if (!pathEl || !markEl || !logoEl || !nodeEl) return;

        /* 3a. Path draws: strokeDashoffset 1 → 0 (hidden → visible).
         *     pathLength="1" on the element normalises dasharray/dashoffset
         *     to the 0-1 range, so this is independent of actual geometry. */
        gsap.fromTo(
          pathEl,
          { strokeDashoffset: 1, opacity: 0 },
          {
            strokeDashoffset: 0,
            opacity: 1,
            duration: t.travel,
            delay: t.pathStart,
            ease: 'power2.inOut',
            scrollTrigger: st,
          },
        );

        /* 3b. The sector emblem leaves the TECHINS core and travels to the card's logo slot.
         *     Geometry is measured when the tween starts, so it is correct at any breakpoint.
         *     The curve mimics the connector (leaves the core horizontally, then bends to the card). */
        const geo = { cx: 0, cy: 0, tx: 0, ty: 0 };
        const measure = () => {
          const coreEl = map.querySelector<HTMLElement>('.ecosystem-core');
          const m = map.getBoundingClientRect();
          if (coreEl) {
            const c = coreEl.getBoundingClientRect();
            geo.cx = c.left + c.width / 2 - m.left;
            geo.cy = c.top + c.height / 2 - m.top;
          }
          /* The card is still scaled when the emblem departs; undo that scale so we aim at its final slot. */
          const sc = Number(gsap.getProperty(nodeEl, 'scale')) || 1;
          const n = nodeEl.getBoundingClientRect();
          const l = logoEl.getBoundingClientRect();
          const ncx = n.left + n.width / 2;
          const ncy = n.top + n.height / 2;
          geo.tx = ncx + (l.left + l.width / 2 - ncx) / sc - m.left;
          geo.ty = ncy + (l.top + l.height / 2 - ncy) / sc - m.top;
          markEl.style.width = `${logoEl.offsetWidth}px`;
        };
        const bez = (p: number, a0: number, a1: number, a2: number, a3: number) => {
          const u = 1 - p;
          return u * u * u * a0 + 3 * u * u * p * a1 + 3 * u * p * p * a2 + p * p * p * a3;
        };
        const place = (p: number) => {
          const dx = geo.tx - geo.cx;
          const x = bez(p, geo.cx, geo.cx + dx * 0.32, geo.cx + dx * 0.6, geo.tx);
          const y = bez(p, geo.cy, geo.cy, geo.ty, geo.ty);
          gsap.set(markEl, { x, y, xPercent: -50, yPercent: -50 });
        };

        const markProxy = { p: 0 };
        gsap.timeline({ scrollTrigger: st, delay: t.pathStart })
          .call(() => { measure(); place(0); })
          .fromTo(markEl, { opacity: 0, scale: 0.55 }, { opacity: 1, scale: 1.25, duration: 0.25, ease: 'power1.out' })
          .to(markProxy, { p: 1, duration: t.travel - 0.25, ease: 'power2.inOut', onUpdate: () => place(markProxy.p) }, '<0.1')
          .to(markEl, { scale: 1, duration: t.travel - 0.25, ease: 'power2.inOut' }, '<')
          .to(markEl, { opacity: 0, duration: 0.5, ease: 'power1.in' }, t.travel);

        /* 3c. Card expands in after dot arrives */
        nodeEl.classList.add('is-entering');
        gsap.fromTo(
          nodeEl,
          { opacity: 0, scale: 0.85 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.65,
            delay: t.dotArrival,
            ease: 'back.out(1.4)',
            clearProps: 'transform,opacity',
            onComplete: () => nodeEl.classList.remove('is-entering'),
            scrollTrigger: st,
          },
        );
      });

      /* ── 4. Pulse animation becomes visible after all cards are in ── */
      gsap.to(q('.eco-pulse'), {
        opacity: 1,
        duration: 0.4,
        delay: 3.7,
        scrollTrigger: st,
      });
    }, map); /* scope context to the map div */

    /* Refresh ScrollTrigger after layout settles */
    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(raf);
      ctx.revert();
    };
  }, []);

  return (
    <div className="ecosystem-map" ref={scopeRef}>
      <svg
        className="eco-lines"
        viewBox="0 0 1000 400"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {sectors.map((s) => (
          <g key={s.id}>
            {/* Static connector line (draws in) */}
            <path
              className={`eco-path eco-path--${s.id}`}
              d={connectors[s.id]}
              pathLength={1}
            />
            {/* Ambient pulse (looping, appears after animation completes) */}
            <path className="eco-pulse"           d={connectors[s.id]} pathLength={1} />
            <path className="eco-pulse eco-pulse--b" d={connectors[s.id]} pathLength={1} />
          </g>
        ))}
      </svg>

      <div className="ecosystem-core">
        <TechinsMark alt="TECHINS" />
      </div>

      {/* Sector emblems that travel out of the TECHINS core to their cards */}
      {sectors.map((s) => (
        <img key={s.id} className={`eco-mark eco-mark--${s.id}`} src={markSrc(s.id)} alt="" aria-hidden="true" draggable={false} />
      ))}

      {sectors.map((sector) => (
        <Link
          key={sector.id}
          to={`/${sector.id}`}
          data-sector={sector.id}
          className={`sector-node sector-node--${sector.id}`}
          aria-label={`Explore ${sector.code} — ${sector.title}`}
        >
          <img className="sector-node__logo" src={markSrc(sector.id)} alt="" aria-hidden="true" draggable={false} />
          <strong>{sector.code}</strong>
          <span className="sector-node__title">{sector.title}</span>
          <span className="sector-node__copy">{sector.cardCopy}</span>
          <span className="sector-node__cta">
            Explore {sector.code} <ArrowUpRight size={15} aria-hidden="true" />
          </span>
        </Link>
      ))}
    </div>
  );
}
