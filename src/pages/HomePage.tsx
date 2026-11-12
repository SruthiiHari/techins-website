import TechinsMark from '@/components/TechinsMark';
import IdeaCycle from '@/components/IdeaCycle';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import EcosystemMap from '@/components/EcosystemMap';
import MagneticButton from '@/components/MagneticButton';
import ProcessFlow from '@/components/ProcessFlow';
import Lines from '@/components/Lines';
import Marquee from '@/components/Marquee';
import CounterBand from '@/components/Counter';
import { homeCounters } from '@/lib/content';
import { useScrollReveal, useGsapContext, gsap, whenStageClear } from '@/lib/gsap';
import { approachFlow, audiences, operatingCycle, workCards } from '@/lib/data';

/** Exactly two orbital rings; the four sectors share them (two per ring, opposite sides) so labels never meet. */
const HERO_RINGS: { id: string; size: number; dur: number; reverse: boolean; sectors: [string, number][] }[] = [
  { id: 'outer', size: 96, dur: 64, reverse: false, sectors: [['SYSTINS', 40], ['INNOVINS', 220]] },
  { id: 'inner', size: 59, dur: 50, reverse: true, sectors: [['RESINS', 130], ['EDUTINS', 310]] },
];

const SECTOR_LOGOS: Record<string, string> = {
  EDUTINS: '/images/sectors/orbit-edutins-mark.png',
  SYSTINS: '/images/sectors/orbit-systins-mark.png',
  INNOVINS: '/images/sectors/orbit-innovins-mark.png',
  RESINS: '/images/sectors/orbit-resins-mark.png',
};

export default function HomePage() {
  const revealRef = useScrollReveal();
  const heroRef = useGsapContext((ctx) => {
    const q = ctx.selector!;
    const tl = gsap.timeline({ paused: true });
    tl.fromTo(q('.hero-title-line__inner'), { yPercent: 135, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.1, ease: 'power4.out', stagger: 0.09, delay: 0.1 })
      .fromTo(q('.hero-brand, .hero-intro, .hero-actions'), { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', stagger: 0.08 }, '-=0.65')
      .fromTo(q('.hero-visual-core'), { scale: 0.86, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.2, ease: 'power3.out' }, '-=0.9');

    const cancel = whenStageClear(() => { tl.play(); });
    return cancel;
  }, []);

  return (
    <div ref={revealRef}>
      <section className="hero-section" ref={heroRef}>
        <div className="hero-robot" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-copy">
          <p className="hero-brand wordmark">TECHINS</p>
          <h1 className="hero-title">
            <span className="hero-title-line"><span className="hero-title-line__inner">Where Learning</span></span>
            <span className="hero-title-line"><span className="hero-title-line__inner">Becomes</span></span>
            <span className="hero-title-line hero-title-line--cycle"><span className="hero-title-line__inner"><IdeaCycle /></span></span>
          </h1>
          <p className="hero-intro">We connect education, research, technology and innovation to help people learn, investigate, build and contribute.</p>
          <div className="hero-actions">
            <MagneticButton className="text-link" to="/join">Work With Us <ArrowRight size={15} /></MagneticButton>
          </div>
        </div>
        <div className="hero-visual-field">
          {HERO_RINGS.map((ring) => (
            <div className={`h-ring ${ring.reverse ? 'h-ring--rev' : ''}`} key={ring.id} style={{ '--size': `${ring.size}%`, '--dur': `${ring.dur}s` } as React.CSSProperties}>
              {ring.sectors.map(([id, angle]) => (
                <div className="h-arm" key={id} style={{ '--a': `${angle}deg` } as React.CSSProperties}>
                  <Link className="h-marker" to={`/${id.toLowerCase()}`} aria-label={`Open ${id}`}>
                    <span className="h-marker__in">
                      <img
                        className="h-marker__logo"
                        src={SECTOR_LOGOS[id]}
                        alt=""
                        width="72"
                        height="58"
                        decoding="async"
                      />
                      <span className="h-marker__label" aria-hidden="true">{id}</span>
                    </span>
                  </Link>
                </div>
              ))}
            </div>
          ))}
          <div className="hero-visual-core" aria-hidden="true"><TechinsMark /><span className="wordmark hero-visual-core__name">TECHINS</span></div>
        </div>
        <button
          type="button"
          className="hero-explore"
          aria-label="Explore TECHINS"
          onClick={() => {
            const target = document.getElementById('what-is-techins');
            if (!target) return;
            const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
          }}
        >
          <span className="hero-explore__label">Explore</span>
          <span className="hero-explore__circle" aria-hidden="true">
            <svg className="hero-explore__arrow" viewBox="0 0 18 10" fill="none">
              <path d="M2.5 2.5 9 8 15.5 2.5" stroke="#000000" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <svg className="hero-explore__arrow" viewBox="0 0 18 10" fill="none">
              <path d="M2.5 2.5 9 8 15.5 2.5" stroke="#000000" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </button>
      </section>

      <Marquee />

      <section id="what-is-techins" className="statement-section">
        <div className="statement-layout">
          <h2 className="page-h2" data-lines><Lines lines={['What is', <span key="t" className="wordmark wordmark--display">TECHINS?</span>]} /></h2>
          <div data-reveal="left">
            <p className="large-copy">TECHINS is an ecosystem connecting education, research, technology and innovation to develop knowledge, capabilities and practical solutions.</p>
            <p className="body-copy">We connect education, research, technology and innovation to help people learn, investigate, build and contribute.</p>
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
        <div className="ecosystem-mobile-cta">
          <MagneticButton className="button button--outline" to="/what-we-do">Explore All Sectors <ArrowRight size={15} /></MagneticButton>
        </div>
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
          {workCards.map((card) => (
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
            <MagneticButton className="button button--light" to="/edutins#techins-60">Explore TECHINS 60 <ArrowRight size={15} /></MagneticButton>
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
