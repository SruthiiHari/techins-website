# TECHINS FINAL-04 (from TECHINS-FINAL-03)

## IMPLEMENTED
- **Courses replaces Insights.** Nav and footer say "Courses"; `/courses` and `/courses/:slug` added; `/insights` redirects to `/courses`. `InsightsPage`, `InsightsBrowser` and the insights data/types are deleted.
- **Five courses** (`lib/courses.ts`): LIFEWISE, AIALLY, FOUNDATION X, CONCEPT TO CLARITY (with learning journey), UNLOCK. Cards show name, official title, tagline, audience, level, "Explore Course". Detail pages carry the full supplied focus, outcomes and programme outcome, plus enquiry links into the student and school forms.
- **Sector work** (`Sector.work`, replaces the earlier deliverables chips, which were not client-supplied): EDUTINS (Life Competency Education, TECHINS School Program, TECHINS Curriculum Research, Online Courses, TECHINS Internship Ecosystem, with a link to Courses); RESINS (SAAID Research, TECHINS Educational Research); INNOVINS (DESOLENATOR, TRIOSEIVOR, VISION AEGIS, POSEIDON, SAAID); SYSTINS (KABADI-X, Management Portal, Smart Attendance). Status labels come from the client classification table. Management Portal and Smart Attendance show the name only (no description supplied). Foundation X and Concept to Clarity moved from EDUTINS cards to Courses; TECHINS 60 stays on EDUTINS; homepage cards link to the course pages.
- **About**: "TECHINS at a Glance" (six stats, count-up), revenue wording, documented-work chips and Selected Recognition (five entries), below Founder and Leadership.
- **Homepage**: marquee between hero and What is TECHINS, moving left to right, seamless (two halves, -50% to 0), reduced-motion static fallback. Counter band below What is TECHINS (2+ / 50+ / 200+), starts on viewport entry, about 1.5s ease-out, runs once and stops. No reference media embedded.
- **Four audience forms** (`lib/inquiryForms.ts`, `InquiryForm.tsx`): `/contact?audience=students|schools|researchers|organisations`, with the supplied fields, options, consent, submit labels, success messages, privacy notice and required-fields note. Optional attachment kept.
- **Backend**: `backend/Code.gs` and `VITE_CONTACT_ENDPOINT` untouched. Same payload (name, email, phone, organisation, enquiryType, subject, message, attachment); the extra answers plus "Audience" and "Source page" lines are written into `message`, and the subject is prefixed with the audience. Success is shown only after `{ ok: true }`. Shared transport in `lib/submit.ts`.
- Preserved from FINAL-03: intro, two-ring hero, wordmark treatment, About composition, orange sector orbit, card animations, collaboration row.

## NOT TESTED
- `npm run typecheck`, `npm run lint`, `npm run build`, `npm run dev`: NOT RUN (npm registry 403, dependencies cannot be installed). Only an esbuild syntax pass over every .ts/.tsx file was done.
- No browser testing at any width; marquee direction, counters, form submission (including attachments and the Google backend), routing and theme appearance were not exercised.
- Not done: Internal tracking fields (Inquiry ID, Status, Priority and so on) need a `Code.gs` change; left out because the backend must not change. `@supabase/supabase-js` is unused but remains in package.json, because the lockfile cannot be regenerated offline; run `npm uninstall @supabase/supabase-js`.
- New CSS is appended to `styles/v10.css`; older stylesheet layers were not consolidated.
- 250+ members vs 200+ volunteer members are both used as supplied; please confirm the verified figures.
