# TECHINS — final client revision

## Changed
- **Palette**: new tokens in `src/styles/v10.css` (`--accent #FA9A02`, `--dark #0C120C`, `--grey #B7B7B7`). Hard-coded blues/golds/navies in `index.css`, `v8.css`, `v9.css` now point at tokens. Logo and founder photo untouched. Intro mist is the one intentional blue.
- **Light/dark theme**: `lib/theme.ts`, small sun/moon control in the nav (no new nav item), persisted in `localStorage`, system preference on first visit, pre-paint script in `index.html`, 0.6s colour transition, no re-render of the page tree. `AmbientBackground` = soft drifting light spots (light) / sparse constellation on one canvas (dark). Static under reduced motion.
- **Intro** (~3.2s, GSAP timeline): logo → wordmark (Cormorant Garamond) emerging from faint blue mist → mist clears → logo scales up and dissolves into the page. Skipped under reduced motion; skip button kept.
- **Nav logo** enlarged (52px / 46px mobile) inside the nav height.
- **Hero**: descender clipping on "Learning" fixed (line-height / mask padding). Two rings → four rings with SYSTINS, RESINS, INNOVINS, EDUTINS capsule markers (46–62s per revolution, upright, distinct radii).
- **Ecosystem**: centre text removed; TECHINS logo + wordmark core; curved SVG connectors with a travelling pulse on entering the viewport; directional card entrances (UL / UR / LR / LL) on scroll; radius 18px.
- **Homepage copy**: "One ecosystem. Four domains."; 4-stage approach (Learn, Research, Create, Contribute); 6-stage cycle (Identify, Understand, Investigate, Build, Innovate, Apply); no stage numbers; Work in Progress and featured card now "Future Me" (homepage only; EDUTINS TECHINS 60 program unchanged).
- **Removed from home**: Built through work, Ideas/research/work (Insights section), final Build what comes next CTA.
- **Audience forms**: `/contact?audience=students|schools|researchers|organisations` with tailored heading/description/preset enquiry type/required fields. Same backend payload; `Code.gs`, `VITE_CONTACT_ENDPOINT` untouched.
- **About**: founder hero photo removed; two-box composition (Why TECHINS exists top-left sliding in from right, Who we are bottom-right sliding in from left); Knowledge should lead somewhere, timeline, Values and the closing CTA removed; three-line philosophy; Vision/Mission moved up; Founder and Leadership heading on one line, photo left, text shifted right; Focus Areas spacing increased.
- **Sector pages** (one shared template): sector photos removed; wordmark + subtitle top-left; hero buttons removed; slower orbit (54s) with a visible hover state per keyword; Why / What We Do / Approach boxes enter from left / bottom / right; Domains; Deliverables/Outputs (scope categories only, with a note that nothing is listed as published); EDUTINS keeps Foundation X, Concept to Clarity, TECHINS 60 as compact cards; Collaboration CTA routed to the audience contact forms. Current work, separate Outputs and Who-is-it-for removed.
- **Contact**: modern field styling, attachment control, success/error states. Behaviour unchanged.
- **Ampersands** in visible text replaced by "and" (URLs/IDs unchanged).
- Deleted unused sector/about photos from `public/images`; removed unused data (`evidence`, `principles`, `values`, sector `photo`/`audience`/`outputs`).

## Not changed
Insights page and data, Join page, `backend/Code.gs`, `.env.example`, routes, nine nav items.

## Verification status
See the report in the chat: dependencies could not be installed in the build environment, so typecheck/lint/build and browser tests were NOT run. Files were syntax-checked with esbuild only.
