import { useState, type FormEvent } from 'react';
import { CheckCircle2, Paperclip } from 'lucide-react';
import { CONTACT_EMAIL } from '@/lib/data';
import { PRIVACY_NOTICE, type FormSpec } from '@/lib/inquiryForms';
import {
  checkAttachment,
  ENDPOINT,
  enquiryLabel,
  openMailFallback,
  sendEnquiry,
  type Payload,
} from '@/lib/submit';

type Status = 'idle' | 'sending' | 'sent' | 'mailto' | 'error';

/**
 * Audience-specific enquiry form (students / schools / researchers / organisations).
 * All audience field values are serialised into `message` for Google Apps Script.
 */
export default function InquiryForm({ spec, subject }: { spec: FormSpec; subject?: string }) {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError]   = useState('');
  const [fileName, setFileName] = useState('');

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const get      = (n: string) => String(data.get(n) ?? '').trim();
    const getAll   = (n: string) => data.getAll(n).map(String).filter(Boolean).join(', ');

    // ── Serialise every visible field into the message body (existing behaviour, unchanged) ──
    const lines: string[] = [
      `Audience: ${spec.categoryLabel}`,
      `Source page: ${window.location.pathname}${window.location.search}`,
      '',
    ];
    spec.sections.forEach((s) =>
      s.fields.forEach((f) => {
        const v = f.type === 'checks' ? getAll(f.name) : get(f.name);
        if (v) lines.push(`${f.label}: ${v}`);
      }),
    );
    if (data.get('consent')) lines.push('Consent to be contacted: Yes');

    // ── Build the Google Apps Script payload ───────────────────────────────────────────────
    const who = get(spec.keys.org) || get(spec.keys.name);
    const payload: Payload = {
      name:         get(spec.keys.name),
      email:        get(spec.keys.email),
      phone:        get(spec.keys.phone),
      organisation: get(spec.keys.org).slice(0, 200),
      enquiryType:  enquiryLabel(spec.enquiry),
      subject:      `${spec.categoryLabel}${subject ? ` — ${subject}` : ''} — ${who}`.slice(0, 200),
      message:      lines.join('\n'),
      company_fax:  get('company_fax'),
    };

    if (payload.message.length > 5000) {
      setError('Your combined responses exceed 5,000 characters. Please shorten the longer answers.');
      setStatus('error');
      return;
    }

    // ── Fallback: no endpoint configured ────────────────────────────────────────────────────
    if (!ENDPOINT) { openMailFallback(payload); setStatus('mailto'); return; }

    // ── Validate attachment ──────────────────────────────────────────────────────────────────
    const raw  = data.get('attachment');
    const file = raw instanceof File && raw.size > 0 ? raw : null;
    const problem = checkAttachment(file);
    if (problem) { setError(problem); setStatus('error'); return; }

    // ── Submit ───────────────────────────────────────────────────────────────────────────────
    setError('');
    setStatus('sending');
    try {
      await sendEnquiry(payload, file);
      setStatus('sent');
      form.reset();
      setFileName('');
    } catch (err) {
      setError(err instanceof Error ? err.message : '');
      setStatus('error');
    }
  };

  if (status === 'sent') {
    return (
      <div className="form-success" role="status">
        <CheckCircle2 size={30} aria-hidden="true" />
        <h2>Thank you.</h2>
        <p>{spec.success}</p>
      </div>
    );
  }

  return (
    <form className="portal-form" onSubmit={onSubmit} aria-describedby="portal-status">
      <header className="portal-form__head">
        <p className="portal-form__eyebrow">TECHINS enquiry portal</p>
        <h2>{spec.title}</h2>
        <p>{spec.intro}</p>
      </header>
      {spec.sections.map((section) => (
        <fieldset className="portal-section" key={section.title}>
          <legend>{section.title}</legend>
          <div className="portal-grid">
            {section.fields.map((f) => (
              <div className={`pf ${f.wide ? 'pf--wide' : ''}`} key={f.name}>
                {f.type === 'radio' || f.type === 'checks' ? (
                  <div role="group" aria-label={f.label}>
                    <span className="pf__label">{f.label}{f.required && <b aria-hidden="true"> *</b>}</span>
                    <div className="pf__choices">
                      {f.options!.map((o) => (
                        <label className="choice" key={o}>
                          <input
                            type={f.type === 'radio' ? 'radio' : 'checkbox'}
                            name={f.name}
                            value={o}
                            required={f.type === 'radio' && f.required}
                          />
                          <span>{o}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                ) : (
                  <label>
                    <span className="pf__label">{f.label}{f.required && <b aria-hidden="true"> *</b>}</span>
                    {f.type === 'textarea' ? (
                      <textarea name={f.name} rows={4} required={f.required} maxLength={1200} />
                    ) : f.type === 'select' ? (
                      <select name={f.name} required={f.required} defaultValue="">
                        <option value="" disabled>Select</option>
                        {f.options!.map((o) => <option key={o} value={o}>{o}</option>)}
                      </select>
                    ) : (
                      <input name={f.name} type={f.type} required={f.required} maxLength={f.name === spec.keys.name ? 120 : f.name === spec.keys.phone ? 40 : 200} />
                    )}
                  </label>
                )}
              </div>
            ))}
          </div>
        </fieldset>
      ))}
      <div className="hp-field" aria-hidden="true">
        <label>
          Company Fax
          <input name="company_fax" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        </label>
      </div>
      <div className="pf pf--wide">
        <span className="pf__label">Attachment <em>(Optional)</em></span>
        <span className="file-drop">
          <Paperclip size={16} aria-hidden="true" />
          <span className="file-drop__name">{fileName || 'Choose a file (PDF, Office, image, CSV or text, up to 5 MB)'}</span>
          <input name="attachment" type="file" onChange={(e) => setFileName(e.target.files?.[0]?.name ?? '')} />
        </span>
      </div>
      <label className="consent">
        <input type="checkbox" name="consent" required />
        <span>I agree to be contacted by TECHINS regarding this enquiry. <b aria-hidden="true">*</b></span>
      </label>
      <div className="portal-actions">
        <button className="button button--blue" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'SENDING…' : spec.submit}
        </button>
      </div>
      <div id="portal-status" className="form-status" aria-live="polite">
        {status === 'mailto' && (
          <p>Your email app should have opened with this enquiry ready to send to {CONTACT_EMAIL}.{fileName ? ` Please attach "${fileName}" to the email manually — attachments cannot be sent through the email-app fallback.` : ''} If nothing opened, write to us directly at that address.</p>
        )}
        {status === 'error' && (
          <p className="form-status--error">{error || `Your enquiry could not be sent. Please try again, or email ${CONTACT_EMAIL}.`}</p>
        )}
      </div>
      <p className="portal-note"><strong>Privacy Notice:</strong> {PRIVACY_NOTICE}</p>
      <p className="portal-note">Required fields are marked with *.</p>
    </form>
  );
}
