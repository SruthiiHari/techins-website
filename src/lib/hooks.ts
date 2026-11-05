import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function useScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); if (frame) cancelAnimationFrame(frame); };
  }, []);
  return progress;
}

export function useScrolled(threshold = 50) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);
  return scrolled;
}

const savedScroll = new Map<string, number>();

/**
 * Jump (never animate) to a scroll position. The stylesheet sets `html { scroll-behavior: smooth }`,
 * which would turn a plain window.scrollTo() into a slow glide that the new page's layout/ScrollTrigger
 * refresh can interrupt — leaving the destination page stuck partway down. Route changes must be instant.
 */
export function jumpScroll(top: number) {
  const root = document.documentElement;
  const prev = root.style.scrollBehavior;
  root.style.scrollBehavior = 'auto';
  window.scrollTo(0, top);
  root.style.scrollBehavior = prev;
}
let restoring = false;

/**
 * Scroll handling for client-side navigation.
 *  - POP (Back/Forward): restore the position saved for that history entry.
 *  - PUSH/REPLACE with #hash: scroll to the element once it exists.
 *  - PUSH/REPLACE without hash: top of page.
 * Positions are keyed by location.key and captured on scroll, so the page transition or the
 * DOM swap on route change can never overwrite the position of the page being left.
 */
export function usePageTop() {
  const location = useLocation();
  const navType = useNavigationType();
  const keyRef = useRef(location.key);

  useEffect(() => {
    const previous = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';
    const onScroll = () => { if (!restoring) savedScroll.set(keyRef.current, window.scrollY); };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); window.history.scrollRestoration = previous; };
  }, []);

  useLayoutEffect(() => {
    keyRef.current = location.key;
    const saved = navType === 'POP' ? savedScroll.get(location.key) : undefined;
    const id = location.hash ? decodeURIComponent(location.hash.slice(1)) : '';
    let done = false;
    const timers: number[] = [];

    const apply = () => {
      if (done) return;
      if (saved !== undefined) { jumpScroll(saved); return; }
      const el = id ? document.getElementById(id) : null;
      if (el) el.scrollIntoView({ block: 'start' });
      else if (!id) jumpScroll(0);
    };
    const stop = () => {
      if (done) return;
      done = true; restoring = false;
      timers.forEach((t) => window.clearTimeout(t));
      ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((ev) => window.removeEventListener(ev, stop));
    };

    restoring = saved !== undefined || !!id;
    apply();
    // Layout can still settle (fonts, images, ScrollTrigger). Re-apply briefly unless the user takes over.
    if (restoring) {
      ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((ev) => window.addEventListener(ev, stop, { passive: true }));
      [60, 180, 420, 800].forEach((ms) => timers.push(window.setTimeout(() => { ScrollTrigger.refresh(); apply(); }, ms)));
      timers.push(window.setTimeout(stop, 1000));
    } else {
      // Normal navigation: ensure top, re-assert after layout settles (fonts, images, ScrollTrigger refresh).
      [0, 60, 200].forEach((ms) => timers.push(window.setTimeout(() => {
        ScrollTrigger.refresh();
        if (!done && window.scrollY !== 0) jumpScroll(0);
      }, ms)));
      timers.push(window.setTimeout(stop, 400));
    }
    return stop;
  }, [location.key, location.hash, navType]);
}
