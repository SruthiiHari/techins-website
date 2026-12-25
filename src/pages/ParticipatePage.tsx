import { Link } from 'react-router-dom';
import { ArrowLeft, Info } from 'lucide-react';
import InquiryForm from '@/components/InquiryForm';
import { participatePages, type ParticipateId } from '@/lib/participate';
import { participateForms } from '@/lib/inquiryForms';

export default function ParticipatePage({ pageId }: { pageId: ParticipateId }) {
  const page = participatePages[pageId];
  const formSpec = participateForms[page.formId];

  return (
    <div className="page-content participate-page">
      <section className="page-hero participate-hero">
        <div className="participate-hero__grid">
          <div className="participate-hero__copy">
            <Link className="back-link" to="/join">
              <ArrowLeft size={16} aria-hidden="true" />
              <span>All participation pathways</span>
            </Link>
            <p className="participate-eyebrow">{page.eyebrow}</p>
            <h1>{page.heading}</h1>
            <p className="page-hero-copy">{page.intro}</p>
            {page.statusBanner && (
              <p className="participate-banner" role="status">
                <Info size={16} aria-hidden="true" />
                <span>{page.statusBanner}</span>
              </p>
            )}
          </div>
          <figure className="participate-hero__media">
            <img
              src={page.image.src}
              alt={page.image.alt}
              style={{ objectPosition: page.image.objectPosition }}
              width={1600}
              height={900}
              loading="eager"
              decoding="async"
            />
          </figure>
        </div>
      </section>

      <section className="participate-details">
        <div className="participate-cards">
          <article className="participate-card">
            <h2>Who it is for</h2>
            <p>{page.whoItIsFor}</p>
          </article>

          {page.whatYouCanDo && (
            <article className="participate-card">
              <h2>{page.whatYouCanDo.title}</h2>
              <ul>
                {page.whatYouCanDo.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          )}

          {page.openPositions && (
            <article className="participate-card">
              <h2>Open positions</h2>
              <p>{page.openPositions}</p>
            </article>
          )}

          {page.howItWorks && (
            <article className="participate-card">
              <h2>How it works</h2>
              <p>{page.howItWorks}</p>
            </article>
          )}
        </div>
      </section>

      <section className="participate-form-section" aria-label={formSpec.title}>
        <div className="participate-form-wrap">
          <InquiryForm spec={formSpec} key={page.id} />
        </div>
      </section>
    </div>
  );
}
