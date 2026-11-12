import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';

export type Theme = 'light' | 'dark';
const KEY = 'techins-theme';

export function getInitialTheme(): Theme {
  try {
    const p = new URLSearchParams(window.location.search).get('theme');
    if (p === 'light' || p === 'dark') return p;
    const saved = localStorage.getItem(KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch { /* storage unavailable */ }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

const CHROME: Record<Theme, string> = { light: '#fbfbf9', dark: '#0C120C' };

/** Keeps the selected theme on the document so mobile browsers cannot recolor it. */
export function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.dataset.theme = theme;
  // "only" opts out of Chrome/Samsung/Safari automatic darkening of the light theme.
  root.style.colorScheme = theme === 'dark' ? 'only dark' : 'only light';
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', CHROME[theme]);
}

/** Applies data-theme on <html> with cinematic circular View Transition originating from toggle button */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => (document.documentElement.dataset.theme as Theme) || getInitialTheme());
  const isTransitioningRef = useRef(false);

  useEffect(() => { applyTheme(theme); }, [theme]);
  useEffect(() => {
    const reapply = () => applyTheme(theme);
    window.addEventListener('pageshow', reapply);
    return () => window.removeEventListener('pageshow', reapply);
  }, [theme]);

  const toggle = useCallback((event?: React.MouseEvent | MouseEvent) => {
    if (isTransitioningRef.current) return;

    const next: Theme = theme === 'dark' ? 'light' : 'dark';

    // 1. Determine origin coordinates (center of button or click point)
    let x = window.innerWidth / 2;
    let y = 40;

    if (event && typeof event.clientX === 'number' && event.clientX !== 0) {
      x = event.clientX;
      y = event.clientY;
    } else {
      const btn = document.querySelector('.theme-toggle');
      if (btn) {
        const r = btn.getBoundingClientRect();
        x = r.left + r.width / 2;
        y = r.top + r.height / 2;
      }
    }

    // 2. Compute final radius to cover the furthest corner of viewport
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    // Set CSS custom properties on documentElement for keyframes
    document.documentElement.style.setProperty('--theme-toggle-x', `${x}px`);
    document.documentElement.style.setProperty('--theme-toggle-y', `${y}px`);
    document.documentElement.style.setProperty('--theme-toggle-r', `${endRadius}px`);

    const commitTheme = (newTheme: Theme) => {
      applyTheme(newTheme);
      setTheme(newTheme);
      try { localStorage.setItem(KEY, newTheme); } catch { /* storage unavailable */ }
    };

    // 3. Fallback for reduced motion
    const isReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (isReduced) {
      commitTheme(next);
      return;
    }

    // 4. View Transitions API — Expanding circular reveal
    if (typeof document.startViewTransition === 'function') {
      isTransitioningRef.current = true;
      try {
        const transition = document.startViewTransition(() => {
          flushSync(() => {
            commitTheme(next);
          });
        });

        transition.ready
          .then(() => {
            try {
              document.documentElement.animate(
                {
                  clipPath: [
                    `circle(0px at ${x}px ${y}px)`,
                    `circle(${endRadius}px at ${x}px ${y}px)`
                  ]
                },
                {
                  duration: 650,
                  easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
                  pseudoElement: '::view-transition-new(root)'
                } as KeyframeAnimationOptions
              );
            } catch {
              /* Handled by CSS @keyframes fallback */
            }
          })
          .catch(() => {});

        transition.finished.finally(() => {
          isTransitioningRef.current = false;
        });
      } catch {
        commitTheme(next);
        isTransitioningRef.current = false;
      }
      return;
    }

    // 5. Fallback for browsers without View Transitions (e.g. legacy Firefox)
    isTransitioningRef.current = true;
    const overlay = document.createElement('div');
    overlay.className = 'theme-transition-overlay-fallback';
    overlay.style.cssText = `
      position: fixed;
      inset: 0;
      z-index: 999999;
      pointer-events: none;
      background: ${next === 'dark' ? '#0C120C' : '#fbfbf9'};
      clip-path: circle(0px at ${x}px ${y}px);
      transition: clip-path 650ms cubic-bezier(0.16, 1, 0.3, 1);
    `;
    document.body.appendChild(overlay);
    requestAnimationFrame(() => {
      overlay.style.clipPath = `circle(${endRadius}px at ${x}px ${y}px)`;
    });
    setTimeout(() => {
      commitTheme(next);
      setTimeout(() => {
        overlay.remove();
        isTransitioningRef.current = false;
      }, 50);
    }, 620);
  }, [theme]);

  return { theme, toggle };
}
