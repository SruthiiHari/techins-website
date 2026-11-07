import { useCallback, useEffect, useState } from 'react';

export type Theme = 'light' | 'dark';
const KEY = 'techins-theme';

export function getInitialTheme(): Theme {
  try {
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

/** Applies data-theme on <html> (no React re-render of the page tree) and persists the choice. */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => (document.documentElement.dataset.theme as Theme) || getInitialTheme());
  useEffect(() => { applyTheme(theme); }, [theme]);
  useEffect(() => {
    const reapply = () => applyTheme(theme);
    window.addEventListener('pageshow', reapply);
    return () => window.removeEventListener('pageshow', reapply);
  }, [theme]);
  const toggle = useCallback(() => {
    const root = document.documentElement;
    root.classList.add('theme-transition');
    window.setTimeout(() => root.classList.remove('theme-transition'), 700);
    setTheme((t) => {
      const next: Theme = t === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(KEY, next); } catch { /* storage unavailable */ }
      return next;
    });
  }, []);
  return { theme, toggle };
}
