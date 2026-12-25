import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import type { SectorId } from '@/lib/data';

type Media = { id: SectorId; src: string; position: string };

/**
 * Supplied client photos (one per sector). All four sector pages show the SAME four photographs in the SAME order:
 * EDUTINS → RESINS → SYSTINS → INNOVINS → (repeat). Nothing here is generated or re-encoded; the files are the
 * existing /public/media/sectors/*.jpg assets.
 */
const SEQUENCE: Media[] = [
  { id: 'edutins', src: '/media/sectors/edutins.webp', position: '50% 50%' },
  { id: 'resins', src: '/media/sectors/resins.webp', position: '50% 45%' },
  { id: 'systins', src: '/media/sectors/systins.webp', position: '50% 45%' },
  { id: 'innovins', src: '/media/sectors/innovins.webp', position: '50% 40%' },
];

/**
 * Framed sector media for the LEFT column of the sector hero, directly beneath the heading and subtitle.
 * It sits in normal flow with a fixed 4:3 box, so the frame never changes size while the slideshow runs.
 *
 * The slideshow is a single CSS keyframe cycle (see "Sector media slideshow" in sector-identity.css): every photo is
 * fully visible ~3.5 s, blurs + fades out, a plain black (dark theme) / white (light theme) screen shows for 1 s, then
 * the next photo fades in. Being pure CSS there are no timers or animation instances to leak or duplicate; unmounting
 * the component (route change) removes the animation. All four images are in the DOM and are decoded before the cycle
 * starts so the next photo is always ready. Under prefers-reduced-motion the cycle is disabled and this page's own
 * photo is shown as a stable image.
 */
export default function SectorMedia({ sectorId }: { sectorId: SectorId }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const loads = SEQUENCE.map(({ src }) => {
      const img = new Image();
      img.src = src;
      return typeof img.decode === 'function' ? img.decode().catch(() => undefined) : Promise.resolve();
    });
    Promise.all(loads).then(() => { if (!cancelled) setReady(true); });
    return () => { cancelled = true; };
  }, []);

  return (
    <figure className="sector-frame" aria-hidden="true" data-sector-media={sectorId} data-slideshow={ready ? 'running' : 'loading'}>
      <div className="sector-frame__inner">
        {SEQUENCE.map((media, i) => (
          <img
            key={media.id}
            className="sector-frame__el"
            data-own={media.id === sectorId ? 'true' : undefined}
            data-first={i === 0 ? 'true' : undefined}
            style={{ objectPosition: media.position, '--i': i } as CSSProperties}
            src={media.src}
            alt=""
            decoding="async"
            loading="eager"
            fetchPriority={i === 0 ? 'high' : 'auto'}
            draggable={false}
          />
        ))}
      </div>
    </figure>
  );
}
