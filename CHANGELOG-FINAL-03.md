# TECHINS FINAL-03 (from TECHINS-FINAL-02) — sector order + sector pages

## IMPLEMENTED

**Navigation order / routing** (`lib/data.ts`, `App.tsx` unchanged)
- Sector order is now EDUTINS → RESINS → INNOVINS → SYSTINS in the desktop nav, mobile menu (both read `navItems`) and the footer "Explore" column.
- Only the order of the entries changed. Each item keeps its own path (`/edutins`, `/resins`, `/innovins`, `/systins`), and `App.tsx` maps each path to `<SectorPage sectorId="…">` with the matching id. `SectorPage` reads its content from `getSector(sectorId)`; nothing depends on nav position. Active-link state uses `location.pathname`, not an index.
- The `sectors` data array order was deliberately NOT changed (it drives homepage cards/ecosystem, which are keyed by sector id).

**Sector hero (all four)**
- The gray hero paragraph is removed from `SectorPage`, and the now-unused `hero` field was deleted from the `Sector` type and all four sector records. Dead `.sector-hero-copy` CSS removed (index.css, v9.css). Hero = wordmark + subtitle + orbit only.
- Orbit is now centred on the page (≥1360px: title top-left, orbit centred on the viewport; below 1360px the title stacks above the centred orbit, because the long EDUTINS subtitle otherwise sits under passing labels). Same layout logic for all four sectors.
- Orbit is orange: orange core, orange rings and glow, orange-outlined labels with orange text (`--accent-ink` darker orange on light theme for contrast, `--accent` on dark). Rotation speeds, counter-rotation and hover behaviour unchanged.

**Cards (all four sectors)**
- The three primary cards (Why / What We Do / How we work) and EDUTINS' program cards enter on scroll from different directions: 1st from the left, 2nd from below, 3rd from the right; 0.8s, `power3.out`, per-card ScrollTrigger, 0.1s stagger on desktop, shorter travel when stacked (≤1000px). Reduced motion skips the animation entirely (content simply visible).
- Hover: small lift (`translate`), `scale: 1.015`, orange border and soft orange shadow. Uses the individual `translate`/`scale` properties so it cannot fight GSAP's `transform`. Disabled under reduced motion.

**Domains / Deliverables spacing**
- Section padding reduced and `.block-subtitle` margin set to 12px, so the headings sit higher and the content starts directly beneath. Measured (1440px): trio→Domains heading 40px (was ≈72), heading→content 12px, same for Deliverables. Alternating section background bands (from `.sector-block:nth-of-type(even)`) are neutralised on sector pages.
- The empty-state panel is removed ("These describe the intended scope of … No published outputs are listed here yet.") together with its `.empty-state` CSS. Deliverable chips are shown directly under the heading. This dashed panel was the only "box" between Deliverables and Collaboration in the code; nothing else was found, so there is no separate second box to remove.

**Collaborate (all four sectors, shared markup/CSS)**
- Boxed `.opportunity-panel` (and `__links`, `.opportunity-link`, `.sector-opportunities`, related media rules) removed from v8/v9/v10 CSS and `SectorPage`.
- New `.collab` row: hairline rule, large "Collaborate" on the left, message + button right-aligned on the right (flush with the content edge); stacks and left-aligns ≤800px. "Collaborate" slides in left→right out of a mask (0.85s), then message/button settle in from the right (0.75s). Button is orange with dark text in both themes and wraps instead of overflowing.
- Message text comes from each sector's own `opportunityText`. SYSTINS now reads "Have a technical issue, project or idea worth exploring?" (was "problem"). The other sectors keep their existing approved wording; a technical-issue sentence on EDUTINS/RESINS would not fit them.

## VERIFIED (what was actually run)
- Real `SectorPage` + `data.ts` bundled with esbuild and server-rendered for all four sectors (router/gsap/icons stubbed). Confirmed: each sector renders its own wordmark/"Why X"/CTA, no sector page contains another sector's heading or CTA, and none contains the removed strings/classes.
- Source search (src, index.html) for: "No published outputs", "intended scope", `empty-state`, `opportunity-panel`, `opportunity-link`, `sector-opportunities`, `sector-hero-copy`, `sector.hero` → none remain.
- Route table: `/systins`, `/resins`, `/innovins`, `/edutins` → matching `sectorId`, checked programmatically.
- Headless Chromium on the rendered pages, all four sectors × light/dark × 320, 375, 768, 1024, 1280, 1359, 1360, 1440, 1920px: no horizontal overflow, no card overlap, orbit labels never outside viewport or blocked from hover, no label–title collisions (orbit sampled at six animation times), Collaborate button inside its container, no clipped headings/Collaborate word, orbit centred to the pixel at ≥1360px. Text contrast ≥4.5:1 (≥3:1 for large headings) for hero, orbit, cards, domains, deliverables and Collaborate in both themes. Screenshots reviewed for SYSTINS light/dark desktop and EDUTINS dark mobile.
- `data.ts` type-checked with `tsc --strict` (icon module stubbed): no errors.

## NOT TESTED
- `npm run typecheck`, `npm run lint`, `npm run build`, `npm run dev`: NOT RUN (npm registry returns 403 here, so dependencies cannot be installed). `SectorPage.tsx` was compiled and rendered by esbuild but not type-checked (no React/GSAP type packages available). Please run all three commands locally.
- GSAP animations (card entrances, Collaborate slide, orbit fade-in) were NOT run: GSAP was stubbed, so timings and directions come from the code only. Hover was not exercised by a pointer; hover CSS was only reviewed in code.
- Real fonts (Playfair/Sora) were unavailable offline, so layout was measured with fallback fonts; text widths can differ slightly. Not checked: 430px, Safari, Firefox, the real React app in a browser, Back/Forward behaviour, route transition curtain.
- Light/dark checks used static renders with the page-entry fade finished; the theme toggle itself was not exercised.

## Notes
- The client-named SYSTINS projects (KABADI-X, Management Portal, Smart Attendance) do not exist anywhere in the FINAL-02 source (no SYSTINS "What we do" card names them), and no descriptions were supplied, so none were added. Send the approved wording and they can be added.
- Orbit labels on the two counter-rotating rings can briefly cross each other (pre-existing behaviour, unchanged).
- Contact form, Google backend, homepage, About, Insights, Join and the intro were not touched.
