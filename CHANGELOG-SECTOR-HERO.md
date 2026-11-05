# Sector page hero update (EDUTINS / RESINS / INNOVINS / SYSTINS only)
- Hero: LEFT = heading, subtitle, framed sector media (rounded, bordered, no bottom fade/blur); RIGHT = existing orbit.
- Orbit centre: client logo emblem only (transparent PNGs extracted from the original logos: public/images/sectors/orbit-*-mark.png).
- Accent colours sampled from each logo's TINS lettering, scoped to .sector-env[data-sector] in src/styles/sector-identity.css.
- Files touched: SectorPage.tsx, SectorOrbit.tsx, SectorMedia.tsx, main.tsx (one import), new sector-identity.css, 4 new mark PNGs.

# Follow-up
- Sector media replaced with the four supplied images (EDUTINS video removed; same file paths under public/media/sectors/).
- About: "Selected Recognition" heading nudged up 10px (visual offset only).

# Follow-up 2
- RESINS / INNOVINS / SYSTINS hero now matches EDUTINS: shared column width (hidden sizers in sector-identity.css) so frame size, heading and subtitle positions are identical.
- Repaired a malformed CSS block in sector-identity.css (stray nested @media from the previous edit).
