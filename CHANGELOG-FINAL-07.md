# CHANGELOG — TECHINS FINAL-07 (targeted pass 2, built on FINAL-06)

## IMPLEMENTED
- Domains / Programs / sector work headings (EDUTINS Work, RESINS Research, INNOVINS Projects, SYSTINS Technology): one shared orange, uppercase, refined UI-font style (no decorative/cursive font); compact spacing; z-index above cards so hover scale never covers them. Existing approved heading wording kept. (`v10.css`)
- Programs heading only in EDUTINS (unchanged structure).
- "TECHINS 60" -> "Future Me" in the EDUTINS program card title and CTA (`data.ts`); homepage already showed Future Me. The `#techins-60` anchor id is kept so existing links work.
- Sector work cards: staggered top->bottom scroll entrance (per card, clearProps, no bounce); hover lift + slight scale + orange border/shadow; status chips pinned bottom-left (`SectorPage.tsx`, `v10.css`).
- Program-card buttons pinned bottom-left (`margin-top:auto; align-self:flex-start`).
- Join TECHINS: numbered markers removed (markup + CSS); hero min-height/bottom padding reduced; per-card scroll reveal with text stagger (`JoinPage.tsx`).
- Dark-mode logo: new `techins-mark-transparent-dark.png` generated from the existing artwork — only the enclosed book-page interior is filled white; outside stays transparent; geometry unchanged. New `TechinsMark` component swaps assets by `data-theme` via CSS; used in nav, footer, intro, hero, ecosystem map, marquee.
- Marquee: stronger designed surface (light: clean off-white + orange hairline; dark: dark grey-green), edge fades match; dot separators replaced by small TECHINS mark (height 20-30px, transparent); direction left->right and seamless loop kept from FINAL-06.
- Counters: values 2+, 50+, 200+ unchanged and orange; counters now start at 0 (no flash of final value), count up once on entering view in 1.4s, then stop; reduced motion shows final values.
- Preserved (not touched): sector media treatment, landing orbits, sector clicking, About animation, ecosystem entrance order, content, forms, backend.

## NOT TESTED
- `npm run typecheck` — NOT RUN (npm registry blocked in this environment; dependencies could not be installed).
- `npm run lint` — NOT RUN (same reason).
- `npm run build` — NOT RUN (same reason).
- Browser QA at 320/375/768/1024/1440/1920px, light/dark visual check, hover/animation behavior — NOT RUN (no browser). Layout was written with responsive rules but is unverified.
- Source search was done with grep only; the dark logo asset was visually inspected on a dark background.
