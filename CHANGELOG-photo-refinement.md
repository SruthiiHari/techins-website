# TECHINS — Photo Refinement

## Changes
- Preserved the existing v9 information architecture, page structure, typography, routing, spacing system and Google Apps Script backend.
- Ensured the six supplied JPEG assets remain local under `public/images/` with stable filenames.
- Updated About hero and Founder & Leadership photos to use a subtle scroll-reveal motion instead of the heavier mask reveal.
- Updated all four sector Why-section photos to use the same restrained reveal animation.
- Added fixed responsive aspect-ratio containers so the photos align consistently beside the corresponding text and do not overlap.
- Added a very subtle image micro-zoom on desktop hover; disabled under reduced-motion.
- Kept exact photo mapping:
  - EDUTINS → `edutins-classroom.jpg`
  - RESINS → `resins-research-award.jpg`
  - INNOVINS → `innovins-mentoring.jpg`
  - SYSTINS → `systins-award.jpg`
  - About hero → `about-founder-red.jpg`
  - Founder & Leadership → `founder-profile.jpg`

## Verification performed
- Confirmed all six image files exist in `public/images/`.
- Confirmed filenames referenced by the React components exist.
- Confirmed the six ZIP image files match the supplied JPEG assets by content hash.
- Full npm/browser verification remains to be run locally.
