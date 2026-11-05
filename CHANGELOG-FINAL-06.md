# TECHINS — FINAL 06 (targeted revision of FINAL-05)

Only the items below were changed. Content, routes, backend, forms, courses, themes and all other sections are untouched.

## Changes
1. **Landing** — two thin orbit rings (`.intro-orbits`, inside the existing GSAP intro timeline) sit behind the logo + word, slowly turning and fading out with the word. Outer ring ≈ 1.27× the logo mark, well inside the logo + word composition. Blue smoke, sequence and ~3s timing unchanged. Reduced motion: fade only.
2. **Homepage orbit** — still exactly two rings. Each sector label is now a real `<Link>` to `/edutins`, `/resins`, `/innovins`, `/systins` (derived from the label itself), keyboard-focusable. Individual hover/focus: orange fill, glow, scale 1.14. The orbit keeps turning.
3. **One Ecosystem, Four Domains** — wave 1: EDUTINS (upper-left) + INNOVINS (upper-right) drop downward in; wave 2 (+0.55s): SYSTINS + RESINS. 0.8s per card, clearProps on completion. The CSS transform transition is switched off during the entrance (`.is-entering`), which was smoothing away the motion before.
4. **About** — WHY TECHINS EXISTS enters right → left, WHO WE ARE left → right (180px desktop / 56px mobile, 0.85s). Root cause of "missed" animation: it played underneath the intro / route curtain. It now waits for them to clear (`whenStageClear`). `.about-page` clips sideways overflow.
5. **Sector media** — rebuilt as left-side media: sharp left → softer centre → heavily blurred right, dissolving into the page background via a masked frame (works in light and dark). Three backdrop-blur layers, one `<video>` only. Stacked layouts (<1000px) use a top-sharp → bottom-soft block with the orbit below. Mapping unchanged: EDUTINS video, INNOVINS/RESINS/SYSTINS images.
6. **EDUTINS video** — no longer limited to ≥900px screens, no longer hidden until `canplay`; fades in on `playing`, poster underneath always. `autoplay muted loop playsInline`, `controls={false}`, `preload="auto"`. Audio track removed and `faststart` applied (video stream copied, not re-encoded).
7. **Sector Why / What / How cards** — now drop top → bottom in sequence (0.2s apart; per-card when stacked). Program cards keep their previous entrance. Hover unchanged.

## Verification
- `npm run typecheck`, `npm run lint`, `npm run build`: **NOT RUN** — the sandbox has no network and no `node_modules`. Only brace/paren balance checks and source greps were done.
- Browser testing: **NOT DONE**. Animations, blur masks, video playback and responsive layouts have not been seen in a real browser. Please check `npm install && npm run build` and a visual pass at desktop / tablet / 320px.
- Source greps: one homepage orbit implementation, two rings, one `<video>` element, no controls, no stale `is-ready` references, media mapping as specified.
