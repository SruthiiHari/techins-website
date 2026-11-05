# TECHINS FINAL-20 — Change Notes

This is a targeted update of the supplied TECHINS-FINAL-19 project.

## Updated files

- `src/pages/HomePage.tsx`
  - Added a mobile-only “Explore All Sectors” CTA below the four sector cards.
- `src/styles/v10.css`
  - Increased the homepage statistics number size on desktop and mobile.
  - Pauses the homepage orbit and counter-rotating label animation while a label is hovered or keyboard-focused, then resumes when hover/focus ends.
  - On mobile, slightly enlarges and centers the hero orbit, adjusts ring proportions and label legibility, removes the circular background behind the central TECHINS emblem in the Four Domains section, stacks the four sector cards vertically, and improves spacing for the Work in Progress and Learning to Contribution sections.

## Run locally

From this folder in a terminal:

```bash
npm install
npm run dev
```

Optional checks:

```bash
npm run typecheck
npm run build
```

Note: The build/typecheck could not be completed in the editing environment because dependency installation timed out and left `node_modules` incomplete. Run `npm install` locally before checking the project. No unrelated pages were intentionally edited.
