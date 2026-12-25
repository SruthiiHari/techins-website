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
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // These nodes used to fade in from opacity 0 on a paused timeline that waited
    // for the intro curtain. That left the two boxes and the circular portrait
    // blank after the curtain cleared. Keep them painted immediately; only a
    // short settle runs once the stage is clear.
    const visible = q('.about-intro__visual, .about-intro__box, .about-intro__box-bg, .about-intro__portrait-bg, .about-intro__img, .about-intro__heading, .about-intro__statement');
    gsap.set(visible, { opacity: 1 });

    const tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } });
    if (!reduced) {
      tl.fromTo(
        q('.about-intro__visual, .about-intro__box'),
        { y: small ? 8 : 12 },
        { y: 0, duration: 0.35, clearProps: 'transform' },
        0
      );
    }

    const cancel = whenStageClear(() => {
      if (!reduced) tl.play();
    });
    gsap.fromTo(
      q('.philosophy-line'),
      { opacity: 0, y: 26 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.16,
        ease: 'power3.out',
        scrollTrigger: { trigger: q('.about-philosophy__lines')[0], start: 'top 85%', once: true },
      }
    );
    return cancel;
  }, []);

  return (
    <div className="page-content about-page" ref={ref}>
      <section className="about-intro" ref={introRef}>
        <div className="about-intro__grid">
          {/* Left Column: Why TECHINS exists Rectangular Box */}
          <article className="about-intro__box about-intro__box--why">
            <div className="about-intro__box-bg" aria-hidden="true" />
            <div className="about-intro__box-content">
              <h1 className="about-intro__heading">
                Why <span className="wordmark wordmark--display">TECHINS</span> exists
              </h1>
              <p className="about-intro__statement">
                <strong>TECHINS brings education, research, technology and innovation into one connected ecosystem.</strong>
              </p>
            </div>
          </article>

          {/* Centre Column: Circular Founder Portrait with #D57D04 Glow */}
          <div className="about-intro__visual">
            <div className="about-intro__halo" aria-hidden="true" />
            <figure className="about-intro__portrait">
              <div className="about-intro__portrait-bg" aria-hidden="true" />
              <img
                src="/images/founder-circular.webp"
                alt="Siva K K, Founder of TECHINS"
                className="about-intro__img"
                width={935}
                height={935}
                loading="eager"
                decoding="async"
              />
            </figure>
          </div>

          {/* Right Column: Who we are Rectangular Box */}
          <article className="about-intro__box about-intro__box--who">
            <div className="about-intro__box-bg" aria-hidden="true" />
            <div className="about-intro__box-content">
              <h2 className="about-intro__heading">
                Who we are
              </h2>
              <p className="about-intro__statement">
                <strong>TECHINS is an organisation focused on developing knowledge, capabilities and practical solutions through education, research, technology and innovation.</strong>
              </p>
            </div>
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
            src="/images/founder-signature.webp"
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
              src="/images/founder-cutout.webp"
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
            <div className="glance" key={st.label}>
              <strong className="glance__value"><CountUp stat={st} /></strong>
              <span className="glance__label">{st.label}</span>
            </div>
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
