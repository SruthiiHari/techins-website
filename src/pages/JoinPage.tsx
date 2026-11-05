import { ArrowRight } from 'lucide-react';
import MagneticButton from '@/components/MagneticButton';
import Lines from '@/components/Lines';
import { useScrollReveal, useGsapContext, gsap } from '@/lib/gsap';
import { joinOptions } from '@/lib/data';

export default function JoinPage() {
  const ref = useScrollReveal();
  // Each item reveals as it scrolls into view: the card settles up, then its text follows in a short stagger.
  const gridRef = useGsapContext((ctx) => {
    ctx.selector!('.join-card').forEach((card: Element) => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: card, start: 'top 90%', once: true } });
      tl.fromTo(card, { opacity: 0, y: 36 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', clearProps: 'transform' })
        .fromTo(Array.from(card.children), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out', stagger: 0.09, clearProps: 'transform' }, '-=0.45');
    });
  }, []);
  return (
    <div className="page-content join-page" ref={ref}>
      <section className="page-hero">
        <h1 data-lines><Lines lines={['Learn. Build.', <em key="e">Research. Contribute.</em>]} /></h1>
        <p className="page-hero-copy" data-reveal>Explore ways to participate in the work of TECHINS.</p>
      </section>
      <section className="join-section" ref={gridRef}>
        <div className="join-grid">
          {joinOptions.map((o) => (
            <article className="join-card" id={o.id} key={o.id}>
              <h2>{o.title}</h2>
              <p>{o.text}</p>
              {o.note && <p className="join-card__note" role="status">{o.note}</p>}
              <MagneticButton className="text-link" to={o.to}>{o.cta} <ArrowRight size={15} /></MagneticButton>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
