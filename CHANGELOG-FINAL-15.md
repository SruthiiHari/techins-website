# FINAL-15 — strictly limited refinements

Files touched: `src/components/Layout.tsx` (intro only), `src/pages/HomePage.tsx` (one className), `src/styles/v10.css` (appended rules + one edited light-theme rule).

1. Intro: earlier stages (logo, orbit rings, blue smoke, TECHINS text) untouched. Final expansion: the existing logo expansion is kept (same asset, no recolor), plus a radial flash and 56 streaks (brand orange/gold, EDUTINS/RESINS/INNOVINS/SYSTINS colours, white, black) bursting outward, transform/opacity only. Same ~2.95s total; 3s failsafe unchanged. Reduced motion: streaks/flash hidden, existing fade-only path unchanged.
2. Light theme hero image: `.hero-robot::before` light rule only — opacity .42→.48, filter saturate .8→.92, contrast .92→1.05, brightness 1.05→1.02. Dark rule, image file, mask, overlay and placement unchanged.
3. "IDEA." now has class `idea-display`: upright Playfair Display 600 (already loaded; no new font). It was the only use of that style; size/colour/position unchanged.
4. Sector cards: emblem width clamp(40,3.6vw,52)→clamp(46,4.2vw,60) px (mobile 36→42), heading/text lifted via smaller emblem gap and -6px heading margin. Card size, text, links, animations unchanged (travelling emblem measures the slot at runtime).
5. Hero orbit: `.hero-visual-field` width min(100%,520px,62svh)→min(100%,560px,66svh); mobile min(74vw,34svh,360px)→min(78vw,36svh,380px). Rings, labels, speed, direction unchanged.

Backend, forms, routing, env, package files: untouched.
