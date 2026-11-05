# TECHINS v8 — client document architecture

Source of truth: *Finalized domain architecture TECHINS* (docx). Visual base unchanged (palette, Playfair display type, Inter Tight UI type).

## Information architecture
- Nav locked to: Home | About | Systins | Resins | Innovins | Edutins | Insights | Join TECHINS | Contact.
- Routes: `/`, `/about`, `/systins`, `/resins`, `/innovins`, `/edutins`, `/insights`, `/join`, `/contact`.
- Retired routes redirect: /research→/resins, /technology→/systins, /innovation→/innovins, /programs→/edutins, /what-we-do→/#sectors, /partnerships→/join.
- Founder & Leadership lives inside `/about#founder` (no founder route).
- Homepage order: Hero → What is TECHINS? → Four Sectors → How TECHINS Works → What We're Working On → Featured Initiative → Evidence → Who Can Work With TECHINS → Insights → Final CTA → Footer.
- One `SectorPage` template for all four sectors: Hero → Why this sector → What we do → Current work → Outputs → Who it's for → Opportunities/CTA.

## Content
- All copy sourced from the client document or the supplied founder profile. Nothing invented.
- Where the client has not supplied items (project statuses, published insights, outputs) the UI shows an honest empty state instead of placeholders.
- Legal footer entries (Privacy Policy, Terms of Use, Disclaimer) are listed as text only until the client supplies the pages.

## Contact form
- All client fields incl. optional Attachment.
- Set `VITE_CONTACT_ENDPOINT` (see `.env.example`) to a form service URL: the enquiry + attachment are POSTed and the client's thank-you message is shown on success.
- Without an endpoint: opens a pre-filled email to techins.helpdesk@gmail.com and tells the visitor to attach the file manually (mailto cannot attach files). The thank-you message is *not* shown in that case because nothing has been received yet.

## Animation
- Masked line reveals (`data-lines`), directional entrances (`data-reveal="left|right|mask|scale"`), sequenced card groups (`data-stagger`), scrubbed process flows, subtle desktop-only parallax, two-layer page curtain + content rise.
- Removed particle/float loops; hero orbits rotate slowly. Intro shows once per session. All motion respects `prefers-reduced-motion`.

## Technical
- Fonts via `<link>` + preconnect (removed render-blocking CSS `@import`); real favicon/title/OG tags.
- Mobile menu: Esc, focus containment, scroll lock, hidden from tab order when closed. Skip link, `aria-current`, focus moves to `<main>` on navigation.
- New: `src/styles/v8.css` (layered after index.css).
