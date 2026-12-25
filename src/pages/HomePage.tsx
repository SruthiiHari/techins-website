import TechinsMark from '@/components/TechinsMark';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import EcosystemMap from '@/components/EcosystemMap';
import MagneticButton from '@/components/MagneticButton';
import ProcessFlow from '@/components/ProcessFlow';
import Lines from '@/components/Lines';
import CounterBand from '@/components/Counter';
import { homeCounters } from '@/lib/content';
import { useScrollReveal } from '@/lib/gsap';
import { approachFlow, audiences, operatingCycle, workCards } from '@/lib/data';

/** Exactly two orbital rings; the four sectors share them (two per ring, opposite sides) so labels never meet. */
const HERO_RINGS: { id: string; size: number; dur: number; reverse: boolean; sectors: [string, number][] }[] = [
  { id: 'outer', size: 96, dur: 64, reverse: false, sectors: [['SYSTINS', 40], ['INNOVINS', 220]] },
  { id: 'inner', size: 59, dur: 50, reverse: true, sectors: [['RESINS', 130], ['EDUTINS', 310]] },
];

const SECTOR_INFO: Record<string, { name: string; path: string; logo: string; media: string }> = {
  EDUTINS:  { name: 'Edutins',  path: '/edutins',  logo: '/images/sectors/orbit-edutins-mark.webp',  media: '/media/sectors/edutins.webp' },
  SYSTINS:  { name: 'Systins',  path: '/systins',  logo: '/images/sectors/orbit-systins-mark.webp',  media: '/media/sectors/systins.webp' },
  INNOVINS: { name: 'Innovins', path: '/innovins', logo: '/images/sectors/orbit-innovins-mark.webp', media: '/media/sectors/innovins.webp' },
  RESINS:   { name: 'Resins',   path: '/resins',   logo: '/images/sectors/orbit-resins-mark.webp',   media: '/media/sectors/resins.webp' },
};

type Rect = { left: number; top: number; right: number; bottom: number; width: number; height: number };

function overlapArea(a: Rect, b: Rect): number {
  const w = Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left));
  const h = Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
  return w * h;
}

export default function HomePage() {
  const revealRef = useScrollReveal();
  const navigate = useNavigate();

  const [activeSector, setActiveSector] = useState<string | null>(null);
  const [tapPinned, setTapPinned] = useState(false);
  const [cardOffset, setCardOffset] = useState<{ x: number; y: number } | null>(null);

  const heroSectionRef = useRef<HTMLElement>(null);
  const coreRef = useRef<HTMLDivElement>(null);
  const markerRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const cardRef = useRef<HTMLDivElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const lastPointerTypeRef = useRef<string>('');

  const cancelClose = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const openSector = useCallback((id: string, pinned: boolean) => {
    cancelClose();
    setActiveSector(id);
    setTapPinned(pinned);
  }, [cancelClose]);

  const closeSector = useCallback(() => {
    cancelClose();
    setActiveSector(null);
    setTapPinned(false);
    setCardOffset(null);
  }, [cancelClose]);

  const scheduleClose = useCallback(() => {
    cancelClose();
    closeTimerRef.current = window.setTimeout(() => {
      setActiveSector(null);
      setTapPinned(false);
      setCardOffset(null);
    }, 150);
  }, [cancelClose]);

  useEffect(() => () => cancelClose(), [cancelClose]);

  // Outside tap / click or Escape closes the active card and resumes the orbit
  useEffect(() => {
    if (!activeSector) return;
    const onPointerDown = (e: PointerEvent) => {
      const markerEl = markerRefs.current[activeSector];
      if (markerEl && !markerEl.contains(e.target as Node)) {
        closeSector();
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      lastPointerTypeRef.current = 'keyboard';
      if (e.key === 'Escape') {
        const trigger = triggerRefs.current[activeSector];
        closeSector();
        trigger?.focus();
      }
    };
    document.addEventListener('pointerdown', onPointerDown, true);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown, true);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [activeSector, closeSector]);

  // Place the sector card beside its paused logo without covering the central TECHINS logo or clipping at edges
  const updateCardPosition = useCallback(() => {
    if (!activeSector) return;
    const triggerEl = triggerRefs.current[activeSector];
    const cardEl = cardRef.current;
    const coreEl = coreRef.current;
    const heroEl = heroSectionRef.current;
    if (!triggerEl || !cardEl || !coreEl) return;

    const triggerRect = triggerEl.getBoundingClientRect();
    const cardW = cardEl.offsetWidth || 160;
    const cardH = cardEl.offsetHeight || 128;
    const coreRaw = coreEl.getBoundingClientRect();
    const corePad = 10;
    const coreBox: Rect = {
      left: coreRaw.left - corePad,
      top: coreRaw.top - corePad,
      right: coreRaw.right + corePad,
      bottom: coreRaw.bottom + corePad,
      width: coreRaw.width + corePad * 2,
      height: coreRaw.height + corePad * 2,
    };

    const heroRect = heroEl?.getBoundingClientRect();
    const margin = 8;
    const minX = Math.max(margin, (heroRect?.left ?? 0) + margin);
    const maxX = Math.min(window.innerWidth - margin, (heroRect?.right ?? window.innerWidth) - margin);
    const minY = Math.max(76, (heroRect?.top ?? 0) + margin);
    const maxY = Math.min(window.innerHeight - margin, (heroRect?.bottom ?? window.innerHeight) - margin);

    const cx = triggerRect.left + triggerRect.width / 2;
    const cy = triggerRect.top + triggerRect.height / 2;
    const coreCx = coreRaw.left + coreRaw.width / 2;
    const coreCy = coreRaw.top + coreRaw.height / 2;
    const outX = cx - coreCx;
    const outY = cy - coreCy;
    const outLen = Math.hypot(outX, outY) || 1;
    const ux = outX / outLen;
    const uy = outY / outLen;

    const gap = 8;
    const candidates: [number, number][] = [
      [triggerRect.right + gap, cy - cardH / 2],              // right
      [triggerRect.left - gap - cardW, cy - cardH / 2],       // left
      [cx - cardW / 2, triggerRect.top - gap - cardH],        // top
      [cx - cardW / 2, triggerRect.bottom + gap],             // bottom
      [triggerRect.right + gap, triggerRect.top - cardH + 28],
      [triggerRect.left - gap - cardW, triggerRect.top - cardH + 28],
      [triggerRect.right + gap, triggerRect.bottom - 28],
      [triggerRect.left - gap - cardW, triggerRect.bottom - 28],
    ];

    const triggerBox: Rect = {
      left: triggerRect.left,
      top: triggerRect.top,
      right: triggerRect.right,
      bottom: triggerRect.bottom,
      width: triggerRect.width,
      height: triggerRect.height,
    };

    let bestX = cx + gap;
    let bestY = cy - cardH / 2;
    let bestScore = Infinity;

    for (const [candX, candY] of candidates) {
      const clampedX = Math.max(minX, Math.min(candX, Math.max(minX, maxX - cardW)));
      const clampedY = Math.max(minY, Math.min(candY, Math.max(minY, maxY - cardH)));
      const cardBox: Rect = {
        left: clampedX,
        top: clampedY,
        right: clampedX + cardW,
        bottom: clampedY + cardH,
        width: cardW,
        height: cardH,
      };

      const coreHit = overlapArea(cardBox, coreBox);
      const triggerHit = overlapArea(cardBox, triggerBox);
      const shift = Math.hypot(clampedX - candX, clampedY - candY);

      const dirX = (clampedX + cardW / 2) - cx;
      const dirY = (clampedY + cardH / 2) - cy;
      const dirLen = Math.hypot(dirX, dirY) || 1;
      const outwardDot = (dirX / dirLen) * ux + (dirY / dirLen) * uy;

      const score = coreHit * 10000 + triggerHit * 400 + shift * 2 - outwardDot * 50;
      if (score < bestScore) {
        bestScore = score;
        bestX = clampedX;
        bestY = clampedY;
      }
    }

    setCardOffset({ x: Math.round(bestX - cx), y: Math.round(bestY - cy) });
  }, [activeSector]);

  useLayoutEffect(() => {
    if (!activeSector) return;
    updateCardPosition();
    window.addEventListener('resize', updateCardPosition);
    window.addEventListener('scroll', updateCardPosition, { passive: true });
    return () => {
      window.removeEventListener('resize', updateCardPosition);
      window.removeEventListener('scroll', updateCardPosition);
    };
  }, [activeSector, updateCardPosition]);

  return (
    <div ref={revealRef}>
      <section className="hero-section" ref={heroSectionRef}>
        <div className="hero-robot" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-copy">
          <p className="hero-brand wordmark">TECHINS</p>
          <h1 className="hero-title">
            <span className="hero-title-line"><span className="hero-title-line__inner">Where Learning</span></span>
            <span className="hero-title-line"><span className="hero-title-line__inner">Becomes</span></span>
            <span className="hero-title-line hero-title-line--cycle"><span className="hero-title-line__inner"><em className="idea-display hero-title-static">Innovation.</em></span></span>
          </h1>
          <p className="hero-intro">Education, research, technology and innovation — connected to help people learn, investigate, build and contribute.</p>
          <div className="hero-actions">
            <MagneticButton className="button button--blue" to="/join">Work With Us</MagneticButton>
          </div>
        </div>
        <div className={`hero-visual-field ${activeSector ? 'hero-visual-field--paused' : ''}`}>
          {HERO_RINGS.map((ring) => {
            const ringHasActive = ring.sectors.some(([id]) => id === activeSector);
            return (
              <div
                className={`h-ring ${ring.reverse ? 'h-ring--rev' : ''} ${ringHasActive ? 'h-ring--active' : ''}`}
                key={ring.id}
                style={{ '--size': `${ring.size}%`, '--dur': `${ring.dur}s` } as React.CSSProperties}
              >
                {ring.sectors.map(([id, angle]) => {
                  const info = SECTOR_INFO[id];
                  const isActive = activeSector === id;
                  return (
                    <div
                      className={`h-arm ${isActive ? 'h-arm--active' : ''}`}
                      key={id}
                      style={{ '--a': `${angle}deg` } as React.CSSProperties}
                    >
                      <div
                        ref={(el) => { markerRefs.current[id] = el; }}
                        className={`h-marker ${isActive ? 'h-marker--active' : ''}`}
                        onPointerEnter={(e) => {
                          if (e.pointerType !== 'touch' && !tapPinned) {
                            openSector(id, false);
                          }
                        }}
                        onPointerLeave={(e) => {
                          if (e.pointerType !== 'touch' && !tapPinned) {
                            scheduleClose();
                          }
                        }}
                        onFocus={() => {
                          const isTouch = lastPointerTypeRef.current === 'touch';
                          openSector(id, isTouch);
                        }}
                        onBlur={(e) => {
                          if (!e.currentTarget.contains(e.relatedTarget as Node) && !tapPinned) {
                            closeSector();
                          }
                        }}
                      >
                        <div className="h-marker__in">
                          <button
                            ref={(el) => { triggerRefs.current[id] = el; }}
                            type="button"
                            className="h-marker__trigger"
                            aria-label={`Inspect ${info.name} sector`}
                            aria-expanded={isActive}
                            onPointerDown={(e) => {
                              lastPointerTypeRef.current = e.pointerType;
                            }}
                            onClick={(e) => {
                              const isTouchLike =
                                lastPointerTypeRef.current === 'touch' ||
                                (e.detail > 0 && window.matchMedia('(hover: none), (pointer: coarse)').matches);

                              if (isTouchLike) {
                                e.preventDefault();
                                openSector(id, true);
                                return;
                              }
                              if (e.detail === 0) {
                                // Keyboard Enter/Space on logo trigger: ensure card is open
                                openSector(id, false);
                                return;
                              }
                              navigate(info.path);
                            }}
                          >
                            <img
                              className="h-marker__logo"
                              src={info.logo}
                              alt=""
                              width="72"
                              height="58"
                              decoding="async"
                            />
                          </button>

                          {isActive && (
                            <div
                              ref={cardRef}
                              className="h-marker__card"
                              style={
                                cardOffset
                                  ? { transform: `translate3d(${cardOffset.x}px, ${cardOffset.y}px, 0)` }
                                  : { visibility: 'hidden' }
                              }
                              onPointerEnter={cancelClose}
                            >
                              <div className="h-marker__card-inner">
                                <img
                                  className="h-marker__card-img"
                                  src={info.media}
                                  alt=""
                                  width="160"
                                  height="104"
                                  decoding="async"
                                />
                                <Link
                                  to={info.path}
                                  className="h-marker__card-link"
                                  onClick={() => closeSector()}
                                >
                                  <span>{info.name}</span>
                                  <ArrowUpRight size={14} aria-hidden="true" />
                                </Link>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })}
          <div className="hero-visual-core" ref={coreRef} aria-hidden="true"><TechinsMark /><span className="wordmark hero-visual-core__name">TECHINS</span></div>
        </div>
      </section>

      <section id="what-is-techins" className="statement-section">
        <div className="statement-layout">
          <h2 className="page-h2" data-lines><Lines lines={['What is', <span key="t" className="wordmark wordmark--display">TECHINS?</span>]} /></h2>
          <div data-reveal="left">
            <p className="large-copy">TECHINS is an ecosystem connecting education, research, technology and innovation to develop knowledge, capabilities and practical solutions.</p>
          </div>
        </div>
      </section>

      <CounterBand stats={homeCounters} />

      <section id="sectors" className="ecosystem-section ecosystem-section--white">
        <div className="section-heading">
          <div><h2 data-lines><Lines lines={['One ecosystem.', <em key="e">Four domains.</em>]} /></h2></div>
          <p className="heading-note" data-reveal="right">TECHINS brings together four connected areas of work. Each addresses a different part of the journey—from developing people and knowledge to building technology and creating practical solutions.</p>
        </div>
        <EcosystemMap />
      </section>

      <section id="how-it-works" className="how-section">
        <div className="section-heading">
          <div><h2 data-lines><Lines lines={['From learning', <em key="e">to contribution.</em>]} /></h2></div>
          <p className="heading-note" data-reveal="right">We believe meaningful learning goes beyond receiving information. It involves asking better questions, investigating what is true, creating something useful, testing it and learning from the result.</p>
        </div>
        <ProcessFlow label="The TECHINS approach" numbered={false} steps={approachFlow.map((label) => ({ label }))} />
        <div className="cycle-block" data-reveal>
          <h3 className="cycle-block__title">How an idea moves through <span className="wordmark wordmark--inline">TECHINS</span></h3>
          <ProcessFlow label="TECHINS operating cycle" numbered={false} steps={operatingCycle.map((s) => ({ label: s.stage, note: s.sector }))} />
        </div>
      </section>

      <section id="working-on" className="work-section">
        <div className="section-heading">
          <div><h2 data-lines><Lines lines={[<em key="e">Work in progress.</em>]} /></h2></div>
          <p className="heading-note" data-reveal="right">Explore selected programs, research, technology and innovation projects developed through TECHINS.</p>
        </div>
        <div className="work-grid" data-stagger="sides">
          {workCards.filter((card) => card.id !== 'techins-60').map((card) => (
            <Link className="work-card" to={card.to ?? `/${card.sectorId}#${card.id}`} key={card.id}>
              <small>{card.sector}</small>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
              {card.status && <span className="work-card__status">{card.status}</span>}
              <span className="work-card__cta">Explore <ArrowRight size={14} /></span>
            </Link>
          ))}
        </div>
        <p className="work-note" data-reveal>Research, technology and innovation projects will be listed here as they become active.</p>
      </section>

      <section id="featured" className="feature-section feature-section--blue feature-section--single">
        <div className="feature-sheen" />
        <div className="featured-layout">
          <div>
            
            <h2 className="light-heading" data-lines><Lines lines={['TECHINS 60']} /></h2>
            <p className="featured-meta" data-reveal>30 Tasks <i>•</i> 30 Hours <i>•</i> 60 Days</p>
          </div>
          <div data-reveal="right">
            <p className="light-copy light-copy--wide">A structured student development experience built around practical missions in thinking, research, creation, leadership and contribution.</p>
            <MagneticButton className="button button--light" to="/edutins#techins-60">Explore TECHINS 60</MagneticButton>
          </div>
        </div>
      </section>

      <section id="work-with-us" className="audience-section">
        <h2 className="page-h2" data-lines><Lines lines={['There are different ways', <span key="e"><em>to be part of </em><span className="wordmark wordmark--display">TECHINS.</span></span>]} /></h2>
        <div className="audience-grid" data-stagger="scale">
          {audiences.map((a) => (
            <Link className="audience-card" to={a.to} key={a.id}>
              <h3>{a.title}</h3>
              <p>{a.text}</p>
              <span className="audience-card__cta">{a.cta} <ArrowRight size={14} /></span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
