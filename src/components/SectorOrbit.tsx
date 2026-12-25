import type { CSSProperties } from 'react';

/**
 * Orbital keyword system for a sector hero. Baseline motion is purely time-based CSS (one revolution ≈ 50–60s),
 * no pointer needed. Labels are counter-rotated to stay upright. Hovering one keyword emphasises only that keyword.
 */
export default function SectorOrbit({ sectorId, code, terms }: { sectorId: string; code: string; title: string; terms: string[] }) {
  const outerCount = Math.ceil(terms.length / 2);
  const outer = terms.slice(0, outerCount);
  const inner = terms.slice(outerCount);

  const ring = (items: string[], cls: string, offset: number) => (
    <div className={`orbit-track ${cls}`}>
      {items.map((term, i) => {
        const angle = offset + (360 / items.length) * i;
        return (
          <span className="orbit-item" key={term} style={{ '--a': `${angle}deg` } as CSSProperties}>
            <span className="orbit-fix"><span className="orbit-label" tabIndex={-1}>{term}</span></span>
          </span>
        );
      })}
    </div>
  );

  return (
    <>
      <div className="sector-orbit" role="img" aria-label={`${code} focus areas: ${terms.join(', ')}`}>
        <div className="sector-orbit__glow" />
        <div className="sector-orbit__ring sector-orbit__ring--outer" />
        <div className="sector-orbit__ring sector-orbit__ring--inner" />
        {ring(outer, 'orbit-track--outer', -90)}
        {ring(inner, 'orbit-track--inner', -45)}
        <div className="sector-orbit__core">
          {/* Client-supplied logo EMBLEM only (extracted from the original logo; wordmark and tagline are not shown) */}
          <img className="sector-orbit__mark" src={`/images/sectors/orbit-${sectorId}-mark.webp`} alt="" decoding="async" />
        </div>
      </div>
      <div className="sector-orbit-mobile" aria-label={`${code} focus areas`}>
        <div className="sector-orbit-mobile__head">
          <span className="sector-orbit-mobile__emblem">
            <img src={`/images/sectors/orbit-${sectorId}-mark.webp`} alt="" decoding="async" />
          </span>
          <strong className="sector-orbit-mobile__title">{code} Focus Areas</strong>
        </div>
        <ul className="sector-orbit-mobile__list">
          {terms.map((term) => (
            <li key={term}>{term}</li>
          ))}
        </ul>
      </div>
    </>
  );
}
