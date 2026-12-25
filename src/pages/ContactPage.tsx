import { useRef, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, Paperclip } from 'lucide-react';
import Lines from '@/components/Lines';
import { useScrollReveal } from '@/lib/gsap';
import InquiryForm from '@/components/InquiryForm';
import { inquiryForms } from '@/lib/inquiryForms';
import { CONTACT_EMAIL, WEBSITE, enquiryTypes, type AudienceId } from '@/lib/data';
import {
  checkAttachment,
  ENDPOINT,
  enquiryLabel,
  openMailFallback,
  sendEnquiry,
  type Payload,
} from '@/lib/submit';

/**
 * Contact page — generic enquiry form (no ?audience= param).
 *
 * Submission flow (shared with InquiryForm via submit.ts):
 *  - POST JSON to Google Apps Script (VITE_CONTACT_ENDPOINT), which saves the enquiry,
 *    stores any attachment in Drive, and sends email notification.
 *
 * When VITE_CONTACT_ENDPOINT is empty the form falls back to opening the visitor's email app.
 * Audience-specific forms (?audience=…) are rendered by <InquiryForm> and never reach this handler.
 */

type Status = 'idle' | 'sending' | 'sent' | 'mailto' | 'error';

export default function ContactPage() {
  const ref = useScrollReveal();
  const [params] = useSearchParams();
  const audienceParam = params.get('audience') as AudienceId | null;
  const spec = audienceParam && Object.prototype.hasOwnProperty.call(inquiryForms, audienceParam) ? inquiryForms[audienceParam] : null;
  const requestedType = params.get('enquiry');
  const initialType = enquiryTypes.some((t) => t.value === requestedType) ? (requestedType as string) : '';
  const initialSubject = params.get('subject') ?? '';
  const [status, setStatus] = useState<Status>('idle');
  const [fileName, setFileName] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const submittingRef = useRef(false);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submittingRef.current || status === 'sending') return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const typeLabel = enquiryLabel(String(data.get('enquiryType') ?? ''));

    if (!ENDPOINT) {
      // No endpoint configured — open the visitor's email app as fallback.
      const fallbackPayload: Payload = {
        name:         String(data.get('name')         ?? ''),
        email:        String(data.get('email')        ?? ''),
        phone:        String(data.get('phone')        ?? ''),
        organisation: String(data.get('organisation') ?? ''),
        enquiryType:  typeLabel,
        subject:      String(data.get('subject')      ?? ''),
        message:      String(data.get('message')      ?? ''),
      };
      openMailFallback(fallbackPayload);
      setStatus('mailto');
      return;
    }

    // Validate attachment before touching status.
    const rawFile = data.get('attachment');
    const file = rawFile instanceof File && rawFile.size > 0 ? rawFile : null;
    const attachProblem = checkAttachment(file);
    if (attachProblem) { setErrorMessage(attachProblem); setStatus('error'); return; }

    setErrorMessage('');
    setStatus('sending');
    submittingRef.current = true;

    const payload: Payload = {
      name:         String(data.get('name')         ?? ''),
      email:        String(data.get('email')        ?? ''),
      phone:        String(data.get('phone')        ?? ''),
      organisation: String(data.get('organisation') ?? ''),
      enquiryType:  typeLabel,
      subject:      String(data.get('subject')      ?? ''),
      message:      String(data.get('message')      ?? ''),
      company_fax:  String(data.get('company_fax')  ?? ''),
    };

    try {
      await sendEnquiry(payload, file);
      setStatus('sent');
      form.reset();
      setFileName('');
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : '');
      setStatus('error');
    } finally {
      submittingRef.current = false;
    }
  };

  return (
    <div className="page-content contact-page" ref={ref}>
      <section className="page-hero page-hero--dark contact-hero">
        <div className="contact-hero__robot" aria-hidden="true" />
        <h1 className="light-heading" data-lines><Lines lines={['Start a', <em key="e">conversation.</em>]} /></h1>
        <p className="page-hero-copy light-copy" data-reveal>Tell us what you want to work on, learn about or explore with TECHINS.</p>
      </section>

      <section className="contact-body">
        <aside className="contact-info" data-reveal="left">
          <h2>Contact information</h2>
          <dl>
            <div><dt>General Enquiries</dt><dd><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL} <ArrowUpRight size={15} /></a></dd></div>
            <div><dt>Website</dt><dd><a href={`https://${WEBSITE}`} target="_blank" rel="noopener noreferrer">{WEBSITE} <ArrowUpRight size={15} /></a></dd></div>
          </dl>
        </aside>

        <div className="contact-form-wrap" data-reveal="right">
          {spec ? (
            <InquiryForm spec={spec} subject={initialSubject} key={params.toString()} />
          ) : status === 'sent' ? (
            <div className="form-success" role="status"><CheckCircle2 size={30} aria-hidden="true" /><h2>Thank you.</h2><p>Your enquiry has been received.</p></div>
          ) : (
            <>
              <form key={params.toString()} className="contact-form contact-form--modern" onSubmit={onSubmit} aria-describedby="form-status">
              <div className="field-row">
                <label className="field"><span>Full Name</span><input name="name" type="text" autoComplete="name" maxLength={120} required /></label>
                <label className="field"><span>Email Address</span><input name="email" type="email" autoComplete="email" maxLength={200} required /></label>
              </div>
              <div className="field-row">
                <label className="field"><span>Phone Number <em>(Optional)</em></span><input name="phone" type="tel" autoComplete="tel" maxLength={40} /></label>
                <label className="field"><span>Organisation / Institution <em>(Optional)</em></span><input name="organisation" type="text" autoComplete="organization" maxLength={200} /></label>
              </div>
              <label className="field">
                <span>What is your enquiry about?</span>
                <select name="enquiryType" defaultValue={initialType} required>
                  <option value="" disabled>Select an enquiry type</option>
                  {enquiryTypes.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
                </select>
              </label>
              <label className="field"><span>Subject</span><input name="subject" type="text" defaultValue={initialSubject.slice(0, 200)} maxLength={200} required /></label>
              <label className="field"><span>Message</span><textarea name="message" rows={6} maxLength={5000} required /></label>
              <div className="hp-field" aria-hidden="true">
                <label>
                  Company Fax
                  <input name="company_fax" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                </label>
              </div>
              <label className="field field--file">
                <span>Attachment <em>(Optional)</em></span>
                <span className="file-drop"><Paperclip size={16} aria-hidden="true" /><span className="file-drop__name">{fileName || 'Choose a file (PDF, Office, image, CSV or text — up to 5 MB)'}</span>
                <input name="attachment" type="file" onChange={(e) => setFileName(e.target.files?.[0]?.name ?? '')} /></span>
              </label>
              <p className="portal-note">We use your details to respond to this enquiry. Please read our <Link to="/privacy">privacy notice</Link> before submitting.</p>
              <div className="form-actions">
                <button className="button button--blue" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send Enquiry'}</button>
              </div>
              <div id="form-status" className="form-status" aria-live="polite">
                {status === 'mailto' && <p>Your email app should have opened with this enquiry ready to send to {CONTACT_EMAIL}.{fileName ? ` Please attach "${fileName}" to the email manually — attachments cannot be sent through the email-app fallback.` : ''} If nothing opened, write to us directly at that address.</p>}
                {status === 'error' && <p className="form-status--error">{errorMessage || `Your enquiry could not be sent. Please try again, or email ${CONTACT_EMAIL}.`}</p>}
              </div>
            </form>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
