# TECHINS FINAL-02 (from TECHINS-FINAL-01)

## IMPLEMENTED
**Landing intro** (`components/Layout.tsx` → `Intro`, `styles/v10.css`)
- Sequence: logo appears first (0–0.55s) → TECHINS text emerges from invisible to visible, slower than before (starts 0.85s, 1.1s long, opacity + blur + small rise, no typewriter) → logo expands dramatically toward the viewer (2.25s, 0.7s, `power4.in`) and fades → intro layer fades to reveal the homepage.
- Timeline ends at 2.95s; a failsafe unmounts the intro at 3.0s. Previously 3.5s.
- The blue mist (`.intro-mist`, its CSS and its tween values) is unchanged.
- Reduced motion: the intro still runs in the same order (logo → text → out) with fades only, no scaling/blur, about 1.9s. Skip button kept.

**TECHINS text typography**
- One `.wordmark` treatment (Sora, bold, uppercase, tracked, never italic) replaces the old Cormorant `.techins-display` and every italic/serif TECHINS heading.
- Applied to: intro word, hero label, hero orbit centre, ecosystem core, "What is TECHINS?", "How an idea moves through TECHINS", "…to be part of TECHINS." (Home), "…work from TECHINS." (Insights), "Why TECHINS exists" (About), mobile-menu label, footer name and copyright.
- Logo artwork untouched. Body-copy sentences that mention TECHINS keep normal text styling.
- Removed: `.techins-display`, Cormorant font reference (CSS and Google Fonts link).

**Homepage orbit**
- Exactly two rings (outer 96%, inner 68%); the four sectors share them (two per ring, opposite sides, rings turn in opposite directions, labels stay upright).
- Logo in the centre with the TECHINS name directly below it; the filled circular card behind the logo was removed.
- Removed the old four-ring CSS and the unused `.hero-orbit` rules.

**Ecosystem ("One ecosystem. Four domains.")**
- Stronger directional entrance: SYSTINS upper-left, RESINS upper-right, INNOVINS lower-right, EDUTINS lower-left (±130/±90px, 0.8s, staggered, starts when the section enters the viewport; shorter travel when stacked on small screens).
- More active orange flow: two travelling pulses per connector (3.2s and 2.7s loops) plus an orange sweep along each card's bottom edge, staggered card to card.
- No "One Organization, Four Equal Sectors" block exists in FINAL-01, so none was changed.

**Card colour variation**
- Dark theme: sector, work, audience and sector-page cards alternate between dark surface with orange outline, light neutral card (dark text) and orange-tinted card. Diagonal/alternating pairs keep the four sectors visually equal.
- Light theme: gentle warm-tint alternation on the same cards.

**About page**
- Why TECHINS and Who we are are height-aware so both cards sit inside the first desktop view; entry animations kept (Why from the right, Who from the left, 0.85s).
- Mission: orange card, white heading, near-white text. Vision: complementary dark card with orange heading and grey text.
- Focus Areas: numbers 1–6 removed (markup and CSS). Light theme: white cards, 1.5px orange border, orange headings (including Education and Student Development), grey body text. Dark theme: translucent cards, alternate orange-outlined cards.

## NOT TESTED
- `npm run typecheck`, `npm run lint`, `npm run build`: NOT RUN (no npm registry access here). A stubbed TypeScript pass found only stub artefacts, no real errors; please run all three locally.
- GSAP motion (intro timeline, card entrances, pulses) was not run in a browser; timings above come from the code. The intro's 3s cap was not stopwatch-measured.
- Layout was rendered in headless Chromium with reduced motion and shimmed router/gsap/icons, using fallback fonts (web fonts unavailable offline). Checked: About first view at 1440×800, 1280×720 and 1024×768; no horizontal overflow at 320, 768 and 1440; hero, ecosystem, Mission/Vision and Focus Areas in light and dark. Not checked: 375/430/1920, real fonts, Safari/Firefox.
- Contact form, Google backend, Join and Insights pages were not modified or re-tested.

## Notes
- White text on the orange Mission card is low contrast by nature (about 2:1); a faint text shadow was added. Consider dark text if accessibility audits matter.
- The dark-navy logo is low-contrast on the dark theme (artwork deliberately unchanged).
