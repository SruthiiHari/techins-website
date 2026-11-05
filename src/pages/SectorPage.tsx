import { useEffect } from 'react';
import SectorOrbit from '@/components/SectorOrbit';
import SectorMedia from '@/components/SectorMedia';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import MagneticButton from '@/components/MagneticButton';
import { useScrollReveal, useGsapContext, gsap } from '@/lib/gsap';
import { getSector, type SectorId } from '@/lib/data';

/**
 * One template for all four sectors so none is presented above another. The ROUTE decides the content
 * (App.tsx passes sectorId; nothing here depends on navigation position).
 * Hero (LEFT: wordmark + subtitle + framed sector media · RIGHT: orbit with the sector logo mark) → Why / What we do / Approach cards → Domains → (Programs) → Deliverables → Collaborate
 */
export default function SectorPage({ sectorId }: { sectorId: SectorId }) {
  const sector = getSector(sectorId)!;
  const ref = useScrollReveal([sectorId]);

  const visualRef = useGsapContext((ctx) => {
    const q = ctx.selector!;
    gsap.fromTo(q('.sector-orbit'), { scale: 0.92, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.9, ease: 'power3.out', delay: 0.15 });
    const small = window.matchMedia('(max-width: 1000px)').matches;
    // WHY / WHAT WE DO / HOW WE WORK: each card drops from the top down into place, one after another
    // (0.8s per card, 0.2s apart; when stacked, each drops as it scrolls into view). Reduced motion never reaches here.
    q('.sector-trio').forEach((group: Element) => {
      Array.from(group.children).forEach((card, i) => {
        gsap.fromTo(card, { opacity: 0, y: small ? -44 : -90 }, {
          opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', clearProps: 'transform',
          delay: small ? 0 : i * 0.2,
          scrollTrigger: { trigger: small ? card : group, start: small ? 'top 92%' : 'top 85%', once: true },
        });
      });
    });
    // Sector work cards: each drops from above into place, staggered, as it scrolls into view.
    q('.work-list').forEach((group: Element) => {
      Array.from(group.children).forEach((card, i) => {
        gsap.fromTo(card, { opacity: 0, y: small ? -36 : -70 }, {
          opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', clearProps: 'transform',
          delay: small ? 0 : (i % 3) * 0.15,
          scrollTrigger: { trigger: card, start: 'top 92%', once: true },
        });
      });
    });
    // Other card groups (programs) keep their coordinated left / below / right entrance.
    const dirs = small ? [{ x: -28, y: 0 }, { x: 0, y: 36 }, { x: 28, y: 0 }] : [{ x: -90, y: 0 }, { x: 0, y: 70 }, { x: 90, y: 0 }];
    q('[data-cards]:not(.sector-trio)').forEach((group: Element) => {
      Array.from(group.children).forEach((card, i) => {
        gsap.fromTo(card, { opacity: 0, ...dirs[i % 3] }, {
          opacity: 1, x: 0, y: 0, duration: 0.8, ease: 'power3.out', clearProps: 'transform',
          delay: small ? 0 : (i % 3) * 0.1,
          scrollTrigger: { trigger: card, start: 'top 90%', once: true },
        });
      });
    });
    // Collaborate: the word slides in left → right out of a mask, then the message and button settle from the right.
    const collab = q('.collab')[0];
    if (collab) {
      gsap.timeline({ scrollTrigger: { trigger: collab, start: 'top 88%', once: true } })
        .fromTo(q('.collab__title-inner'), { xPercent: -105, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.85, ease: 'power3.out' })
        .fromTo(q('.collab__action'), { x: small ? 0 : 48, y: small ? 20 : 0, opacity: 0 }, { x: 0, y: 0, opacity: 1, duration: 0.75, ease: 'power3.out', clearProps: 'transform' }, '-=0.5');
    }
  }, [sectorId]);

  useEffect(() => {
    document.title = `${sector.code} — ${sector.title} | TECHINS`;
    return () => { document.title = 'TECHINS — Where Learning Becomes Innovation'; };
  }, [sector]);

  return (
    <div ref={ref} className="sector-env" data-sector={sectorId}>
    <div className="page-content sector-page" ref={visualRef}>
      {/* 1. Hero: wordmark + subtitle, orbit as the main visual (no descriptive paragraph) */}
      <section className="sector-hero">
        <div className="sector-hero__copy">
          <h1 className="sector-wordmark">{sector.code}</h1>
          <p className="sector-subtitle">{sector.title}</p>
          <SectorMedia sectorId={sectorId} key={sectorId} />
        </div>
        <div className={`sector-hero__visual sector-hero__visual--${sector.tone}`}>
          <SectorOrbit sectorId={sectorId} code={sector.code} title={sector.title} terms={sector.orbit} />
        </div>
      </section>

      {/* 2. Why / What we do / How we work — three cards, three directions */}
      <section id="why" className="sector-block sector-trio-section">
        <div id="what-we-do" className="sector-trio" data-cards>
          <article className="sector-trio__box">
            <h2>Why {sector.code}</h2>
            <p className="sector-trio__lead">{sector.cardCopy}</p>
            <p>{sector.whyText}</p>
          </article>
          <article className="sector-trio__box">
            <h2>What We Do in {sector.code}</h2>
            <ul>{sector.whatWeDo.map((item) => <li key={item.title}><strong>{item.title}.</strong> {item.text}</li>)}</ul>
          </article>
          <article className="sector-trio__box">
            <h2>{sector.approachBoxTitle}</h2>
            <ul>{sector.approach.map((step) => <li key={step}>{step}</li>)}</ul>
          </article>
        </div>
      </section>

      {/* 3. Domains */}
      <section id="domains" className="sector-block sector-domains">
        <h2 className="block-subtitle" data-reveal>Domains</h2>
        <ul className="domain-list" data-stagger="up">
          {sector.domains.map((d) => <li key={d.title}><strong>{d.title}</strong><span>{d.text}</span></li>)}
        </ul>
      </section>

      {/* 4. Programs (only where approved) */}
      {sector.programs && (
        <section id="programs" className="sector-block sector-programs">
          <h2 className="block-subtitle" data-reveal>Programs</h2>
          <div className="program-cards program-cards--compact" data-cards>
            {sector.programs.map((p) => (
              <article className="program-card" id={p.id} key={p.id}>
                <h3>{p.title}</h3>
                {p.tagline && <p className="program-card__tagline">{p.tagline}</p>}
                <p>{p.text}</p>
                <MagneticButton className="text-link" to={`/contact?audience=students&subject=${encodeURIComponent(p.title)}`}>Enquire about {p.title} <ArrowRight size={15} /></MagneticButton>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* 5. The sector's own documented work (client-supplied) */}
      <section id="work" className="sector-block sector-work">
        <h2 className="block-subtitle" data-reveal>{sector.work.title}</h2>
        <div className="work-list">
          {sector.work.items.map((w) => (
            <article className="work-item" key={w.name}>
              <h3 className="work-item__name">{w.name}</h3>
              {w.text && <p>{w.text}</p>}
              {w.status && <span className="work-item__status">{w.status}</span>}
              {w.recognition && <span className="work-item__recognition">{w.recognition}</span>}
            </article>
          ))}
        </div>
        {sectorId === 'edutins' && <p className="work-more" data-reveal><Link to="/courses">Explore the five TECHINS courses <ArrowRight size={14} /></Link></p>}
      </section>

      {/* 6. Collaborate — lightweight editorial CTA, no boxed panel */}
      <section id="opportunities" className="sector-block sector-collab">
        <div className="collab">
          <h2 className="collab__title"><span className="collab__title-inner">Collaborate</span></h2>
          <div className="collab__action">
            <p className="collab__text">{sector.opportunityText}</p>
            <MagneticButton className="button button--blue collab__button" to={sector.ctaTo}>{sector.ctaLabel} <ArrowRight size={15} /></MagneticButton>
          </div>
        </div>
      </section>
    </div>
    </div>
  );
}
