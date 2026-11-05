# CHANGELOG — TECHINS-FINAL-07 Sector Media Fix

**Date:** 2026-10-04
**Scope:** Sector hero media composition correction only.
All other pages, components, content, navigation, forms, and backend are unchanged.

---

## Files Modified

| File | Change |
|------|--------|
| `src/styles/v10.css` | Sector media layout, dissolve mask, blur layers, and veil gradient |
| `src/components/SectorMedia.tsx` | No changes required — existing implementation verified correct |

---

## Changes in `src/styles/v10.css`

### Comment block
Updated from `V6` to `V7` to reflect this revision.

### `.sector-media__frame` — width
| Before | After |
|--------|-------|
| `width: 68%` | `width: 52%` |

The media frame now occupies approximately the left half of the hero width, ensuring the recognisable photo/video is clearly on the left and does not extend behind the right-side sector orbit.

### `.sector-media__frame` — horizontal dissolve mask
| Before | After |
|--------|-------|
| Sharp zone: 0–42% of frame | Sharp zone: 0–55% of frame |
| Dissolve stops: 42 / 54 / 70 / 86 / 100% | Dissolve stops: 55 / 68 / 82 / 94 / 100% |

The sharp zone now covers a larger proportion of the (narrower) frame, keeping the left side of the photo/video fully clear. The dissolve transition runs across the right portion of the frame and completes at the frame edge — no hard rectangular boundary.

### `.sector-media` — vertical bottom fade
| Before | After |
|--------|-------|
| `#000 68%, transparent 100%` | `#000 72%, transparent 100%` |

Slight extension of the opaque zone before the vertical bottom fade, preserving more of the media height in the hero.

### Blur layers — mask stop-points (desktop)
| Layer | Before (transparent start) | After (transparent start) |
|-------|---------------------------|--------------------------|
| `--blur--1` (4px) | 32% | 52% |
| `--blur--2` (12px) | 50% | 66% |
| `--blur--3` (28px) | 66% | 80% |

Blur intensities also adjusted:
| Layer | Before | After |
|-------|--------|-------|
| `--blur--1` | `blur(3px)` | `blur(4px)` |
| `--blur--2` | `blur(10px)` | `blur(12px)` |
| `--blur--3` | `blur(24px)` | `blur(28px)` |

All blur layers now start in the right-hand portion of the frame. The left side of the media receives no blur, giving the sharp → soft → blurred directional gradient the requirements specify.

### `.sector-media__veil` — light theme
| Before | After |
|--------|-------|
| Radial: `ellipse 52% 30% at 12% 15%`, opacity `.66` | Radial: `ellipse 38% 24% at 8% 14%`, opacity `.52` |
| Linear tint starts at `45%` | Linear tint starts at `52%` |

The radial veil behind the wordmark is smaller and softer. The linear right-edge tint now begins only after the frame edge, ensuring the left photo/video is not washed out.

### `.sector-media__veil` — dark theme (`:root[data-theme="dark"]`)
| Before | After |
|--------|-------|
| Radial: `ellipse 52% 30% at 12% 15%`, opacity `.72` | Radial: `ellipse 38% 24% at 8% 14%`, opacity `.58` |
| Linear tint starts at `45%` | Linear tint starts at `52%` |

### Mobile / tablet (`max-width: 999px`) — vertical orientation
| Element | Before | After |
|---------|--------|-------|
| Frame mask opaque zone | `#000 44%` | `#000 48%` |
| Frame dissolve stops | 44 / 60 / 78 / 100% | 48 / 64 / 80 / 100% |
| `--blur--1` start | `30%` | `48%` |
| `--blur--2` start | `48%` | `64%` |
| `--blur--3` start | `64%` | `80%` |
| Veil radial opacity | `.66` | `.52` |

The mobile layout keeps the media as a full-width top band (unchanged behaviour) but the blur layers now begin lower — more of the top of the image stays sharp.

---

## Verification

| Check | Command | Result |
|-------|---------|--------|
| TypeScript | `npm run typecheck` | ✅ Exit 0, no errors |
| Lint | `npm run lint` | ✅ Exit 0 (pre-existing TS 5.6.3 version warning is unrelated to this change) |
| Production build | `npm run build` | ✅ Exit 0, 1611 modules, `dist/assets/index-BQEEJDmS.css` 137.43 kB |

---

## Media asset verification

| Asset | Path | Status |
|-------|------|--------|
| EDUTINS video | `public/media/sectors/edutins.mp4` | Unchanged, location unchanged |
| EDUTINS poster | `public/media/sectors/edutins-poster.jpg` | Unchanged, location unchanged |
| INNOVINS image | `public/media/sectors/innovins.jpg` | Unchanged, location unchanged |
| RESINS image | `public/media/sectors/resins.jpg` | Unchanged, location unchanged |
| SYSTINS image | `public/media/sectors/systins.jpg` | Unchanged, location unchanged |

No files were moved, renamed, duplicated, or replaced.

---

## What was NOT changed

- `src/components/SectorMedia.tsx` — verified correct; no edits made
- `src/components/SectorOrbit.tsx` — not touched
- `src/pages/SectorPage.tsx` — not touched
- `src/styles/v9.css` — not touched
- `src/index.css` — not touched
- `src/styles/v8.css` — not touched
- All other pages: homepage, About, Courses, Join, Contact — not touched
- Navigation, fonts, typography — not touched
- Google Apps Script backend — not touched
- Forms and inquiry logic — not touched
- Routing — not touched

---

## Known limitations

- Visual result is browser-dependent: `backdrop-filter` (used for the blur layers) is not supported in Firefox without `layout.css.backdrop-filter.enabled` being set. This is a pre-existing limitation of the implementation; no change introduced or worsened it.
- The `objectPosition` values (`edutins: 50% 38%`, `innovins: 50% 40%`, `resins/systins: 50% 45%`) are unchanged. If the framing of any specific image needs adjustment after visual review, only the `position` field in the `MEDIA` lookup table in `SectorMedia.tsx` needs updating — no CSS change required.
