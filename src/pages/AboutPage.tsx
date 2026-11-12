import Lines from '@/components/Lines';
import { useScrollReveal, useGsapContext, gsap, whenStageClear } from '@/lib/gsap';
import { founder } from '@/lib/data';
import { CountUp } from '@/components/Counter';
import { documentedWork, glanceStats, recognition, revenueNote } from '@/lib/content';

export default function AboutPage() {
  const ref = useScrollReveal();
  const introRef = useGsapContext((ctx) => {
    const q = ctx.selector!;
    const small = window.matchMedia('(max-width: 800px)').matches;
    const d = small ? 56 : 180; // clearly visible travel; the page clips sideways overflow
    // WHY TECHINS EXISTS: right → left. WHO WE ARE: left → right. They wait until the intro / route curtain has
    // cleared (previously they played underneath it and were never seen), then settle and stay.
    const tl = gsap.timeline({ paused: true, defaults: { duration: 0.85, ease: 'power3.out' } });
    tl.fromTo(q('.about-box--why'), { opacity: 0, x: d }, { opacity: 1, x: 0, clearProps: 'transform' }, 0)
      .fromTo(q('.about-box--who'), { opacity: 0, x: -d }, { opacity: 1, x: 0, clearProps: 'transform' }, 0.18);
    const cancel = whenStageClear(() => { tl.play(); });
    gsap.fromTo(q('.philosophy-line'), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.16, ease: 'power3.out', scrollTrigger: { trigger: q('.about-philosophy__lines')[0], start: 'top 85%', once: true } });
    return cancel;
  }, []);

  return (
    <div className="page-content about-page" ref={ref}>
      <section className="about-hero about-hero--photo" ref={introRef}>
        <figure className="about-hero__photo">
          <img src="/images/about-photo.jpg" alt="TECHINS founder receiving the Young Business Entrepreneur of the Year award at the Excellence Awards 2026" width={1280} height={854} decoding="async" />
        </figure>
        <div className="about-boxes">
          <article className="about-box about-box--why">
            <h1>Why <span className="wordmark wordmark--display">TECHINS</span> exists</h1>
            <p className="large-copy">TECHINS brings education, research, technology and innovation into one connected ecosystem.</p>
            <p className="body-copy">Learning becomes more meaningful when people can question what they know, investigate real problems, create and test ideas, and understand the consequences of their work. TECHINS exists to create those opportunities.</p>
          </article>
          <article className="about-box about-box--who">
            <h2>Who we are</h2>
            <p className="large-copy">TECHINS is an organisation focused on developing knowledge, capabilities and practical solutions through education, research, technology and innovation.</p>
            <p className="body-copy">Our work spans learning experiences, research activities, technology development, innovation projects and opportunities for people to learn by doing.</p>
          </article>
        </div>
      </section>

      <section className="about-block about-philosophy">
        <div className="about-philosophy__lines">
          <p className="philosophy-line">Learn deeply.</p>
          <p className="philosophy-line">Question deliberately.</p>
          <p className="philosophy-line"><em>Build deliberately.</em></p>
        </div>
      </section>

      <section className="about-block about-vm">
        <div className="vm-grid" data-stagger="sides">
          <article className="vm-card vm-card--vision">
            <h3>Our Vision</h3>
            <p>To build an ecosystem where learning, research, technology and innovation work together to develop capable people and useful solutions.</p>
          </article>
          <article className="vm-card vm-card--mission">
            <h3>Our Mission</h3>
            <p>To create practical opportunities for people to learn, investigate, build and contribute through education, research, technology and innovation.</p>
          </article>
        </div>
      </section>

      <section id="founder" className="about-block founder-section">
        {/* Full-section large-scale subtle orange watermark signature */}
        <div className="founder-bg-signature" aria-hidden="true">
          <img
            src="/images/founder-signature.png"
            alt=""
            className="founder-bg-signature__img"
            draggable={false}
            width={1124}
            height={384}
          />
        </div>

        <div className="founder-layout">
          <figure className="founder-photo" data-reveal="up">
            <img
              src="/images/founder-cutout.png"
              alt="Portrait of Siva K K, Founder and CEO of TECHINS"
              width={1024}
              height={1536}
              loading="lazy"
              decoding="async"
              className="founder-cutout"
            />
          </figure>
          <div className="founder-copy">
            <h2 className="page-h2" data-lines><Lines lines={[<>Founder and <em>Leadership.</em></>]} /></h2>
            <div data-reveal>
              <p className="founder-name">{founder.name}</p>
              <p className="founder-title">{founder.title}</p>
              <p className="founder-descriptor">{founder.descriptor}</p>
            </div>
            <div className="founder-bio" data-stagger="up">
              {founder.bio.map((p) => <p key={p}>{p}</p>)}
            </div>
          </div>
        </div>

        <blockquote className="founder-philosophy" data-reveal="mask">
          <p>“{founder.philosophy}”</p>
        </blockquote>
      </section>

      {/* Focus Areas Section — immediately below Founder & Leadership */}
      <section id="focus-areas" className="about-block focus-areas-section">
        <div className="focus-areas__header" data-reveal="up">
          <h2 className="page-h2 focus-areas__title" data-lines><Lines lines={[<>Focus <em>Areas.</em></>]} /></h2>
          <p className="focus-areas__intro">
            Strategic domains and core initiatives driving multidisciplinary innovation, research translation, and practical capability development across the TECHINS ecosystem.
          </p>
        </div>

        <div className="focus-grid" data-stagger="sides">
          {founder.focusAreas.map((f) => (
            <article className="focus-card" key={f.title}>
              <h4>{f.title}</h4>
              <p>{f.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="achievements" className="about-block achievements">
        <h2 className="page-h2" data-lines><Lines lines={['TECHINS', <em key="e">at a Glance</em>]} /></h2>
        <div className="glance-grid" data-stagger="up">
          {glanceStats.map((st) => (
            <div className="glance" key={st.label}><strong><CountUp stat={st} /></strong><span>{st.label}</span></div>
          ))}
        </div>
        <p className="glance-note" data-reveal>{revenueNote}</p>

        <div className="ach-split">
          <div className="ach-work" data-reveal="left">
            <h3>Documented work</h3>
            <ul>{documentedWork.map((w) => <li key={w}>{w}</li>)}</ul>
          </div>
          <div className="ach-recognition">
            <h3 data-reveal>Selected Recognition</h3>
            <ol className="recog-list" data-stagger="sides">
              {recognition.map((r) => (
                <li className="recog" key={r.title}><strong>{r.title}</strong><span>{r.detail}</span></li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </div>
  );
}
