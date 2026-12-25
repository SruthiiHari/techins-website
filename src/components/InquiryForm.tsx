import { useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Paperclip } from 'lucide-react';
import { CONTACT_EMAIL } from '@/lib/data';
import { PRIVACY_NOTICE, type Field, type FormSpec } from '@/lib/inquiryForms';
import {
  checkAttachment,
  ENDPOINT,
  enquiryLabel,
  openMailFallback,
  sendEnquiry,
  type Payload,
} from '@/lib/submit';

type Status = 'idle' | 'sending' | 'sent' | 'mailto' | 'error';

const ALLOWED_ACCEPT = '.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.csv,.txt,.png,.jpg,.jpeg';

/**
 * Shared portal form used on /contact?audience=… and all six participation pages.
 * Serialises every extra field with its label into `message` for Google Apps Script.
 */
export default function InquiryForm({ spec, subject }: { spec: FormSpec; subject?: string }) {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [fileName, setFileName] = useState('');
  const [values, setValues] = useState<Record<string, string>>({});
  const submittingRef = useRef(false);

  const fileFieldName = spec.keys.file ?? 'attachment';
  const hasExplicitFileField = spec.sections.some((s) => s.fields.some((f) => f.type === 'file'));

  const isFieldRequired = (f: Field, getter: (name: string) => string) =>
    Boolean(f.required || (f.requiredWhen && getter(f.requiredWhen.field) === f.requiredWhen.value));

  const clearFieldError = (name: string) => {
    setFieldErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submittingRef.current || status === 'sending') return;

    const form = e.currentTarget;
    const data = new FormData(form);
    const get = (n: string) => String(data.get(n) ?? '').trim();
    const getAll = (n: string) => data.getAll(n).map(String).filter(Boolean).join(', ');

    const nextErrors: Record<string, string> = {};

    for (const section of spec.sections) {
      for (const f of section.fields) {
        const req = isFieldRequired(f, get);
        if (f.type === 'checks') {
          if (req && !getAll(f.name)) {
            nextErrors[f.name] = `Please select at least one option for ${f.label}.`;
          }
        } else if (f.type === 'radio') {
          if (req && !get(f.name)) {
            nextErrors[f.name] = `Please select an option for ${f.label}.`;
          }
        } else if (f.type === 'file') {
          const raw = data.get(f.name);
          const fObj = raw instanceof File && raw.size > 0 ? raw : null;
          const fileProblem = checkAttachment(fObj);
          if (fileProblem) {
            nextErrors[f.name] = fileProblem;
          } else if (req && !fObj) {
            nextErrors[f.name] = `Please attach a file for ${f.label}.`;
          }
        } else {
          const val = get(f.name);
          if (req && !val) {
            if (f.requiredWhen && f.name === 'guardian') {
              nextErrors[f.name] = 'Parent or guardian name and contact is required when you are under 18.';
            } else if (f.type === 'select') {
              nextErrors[f.name] = `Please select ${f.label.toLowerCase()}.`;
            } else {
              nextErrors[f.name] = `Please enter ${f.label.toLowerCase()}.`;
            }
          } else if (f.type === 'email' && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
            nextErrors[f.name] = 'Please enter a valid email address.';
          } else if (f.type === 'url' && val && !/^https?:\/\/\S+\.\S+/i.test(val)) {
            nextErrors[f.name] = 'Please enter a valid link starting with http:// or https://.';
          }
        }
      }
    }

    const rawFile = data.get(fileFieldName);
    const file = rawFile instanceof File && rawFile.size > 0 ? rawFile : null;
    if (!hasExplicitFileField) {
      const problem = checkAttachment(file);
      if (problem) nextErrors[fileFieldName] = problem;
    }

    if (!data.get('consent')) {
      nextErrors.consent = 'Please confirm that you agree to be contacted by TECHINS.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      setError('Please complete the highlighted required fields before submitting.');
      setStatus('error');
      const firstInvalidKey = Object.keys(nextErrors)[0];
      const targetEl = form.querySelector<HTMLElement>(`[name="${CSS.escape(firstInvalidKey)}"]`);
      targetEl?.focus();
      return;
    }

    // Serialise every visible field (except file binary) into the message body
    const lines: string[] = [
      `Form: ${spec.categoryLabel}`,
      `Source page: ${window.location.pathname}${window.location.search}`,
      '',
    ];
    spec.sections.forEach((s) =>
      s.fields.forEach((f) => {
        if (f.type === 'file') return;
        const v = f.type === 'checks' ? getAll(f.name) : get(f.name);
        if (v) lines.push(`${f.label}: ${v}`);
      }),
    );
    if (data.get('consent')) lines.push('Consent to be contacted: Yes');

    const senderName = get(spec.keys.name);
    const who = get(spec.keys.org) || senderName;
    const computedSubject = spec.subjectPrefix
      ? `${spec.subjectPrefix}: ${senderName || who}`
      : `${spec.categoryLabel}${subject ? ` — ${subject}` : ''} — ${who}`;

    const payload: Payload = {
      name: senderName.slice(0, 120),
      email: get(spec.keys.email).slice(0, 200),
      phone: get(spec.keys.phone).slice(0, 40),
      organisation: get(spec.keys.org).slice(0, 200),
      enquiryType: enquiryLabel(spec.enquiry) || spec.categoryLabel,
      subject: computedSubject.slice(0, 200),
      message: lines.join('\n'),
      company_fax: get('company_fax'),
    };

    if (payload.message.length > 10000) {
      setError('Your combined responses exceed 10,000 characters. Please shorten the longer answers.');
      setStatus('error');
      return;
    }

    setFieldErrors({});

    if (!ENDPOINT) {
      openMailFallback(payload);
      setStatus('mailto');
      return;
    }

    setError('');
    setStatus('sending');
    submittingRef.current = true;
    try {
      await sendEnquiry(payload, file);
      setStatus('sent');
      form.reset();
      setFileName('');
      setValues({});
    } catch (err) {
      setError(err instanceof Error ? err.message : '');
      setStatus('error');
    } finally {
      submittingRef.current = false;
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
    <form className="portal-form" onSubmit={onSubmit} noValidate aria-describedby="portal-status">
      <header className="portal-form__head">
        <p className="portal-form__eyebrow">TECHINS enquiry portal</p>
        <h2>{spec.title}</h2>
        <p>{spec.intro}</p>
      </header>

      {spec.sections.map((section) => (
        <fieldset className="portal-section" key={section.title}>
          <legend>{section.title}</legend>
          <div className="portal-grid">
            {section.fields.map((f) => {
              const req = isFieldRequired(f, (name) => values[name] ?? '');
              const errMsg = fieldErrors[f.name];
              const errId = errMsg ? `err-${f.name}` : undefined;
              const maxLen =
                f.name === spec.keys.name
                  ? 120
                  : f.name === spec.keys.phone
                    ? 40
                    : f.type === 'textarea'
                      ? 1200
                      : 200;

              return (
                <div className={`pf ${f.wide ? 'pf--wide' : ''} ${errMsg ? 'pf--invalid' : ''}`} key={f.name}>
                  {f.type === 'radio' || f.type === 'checks' ? (
                    <div role="group" aria-label={f.label} aria-describedby={errId}>
                      <span className="pf__label">
                        {f.label}
                        {req && <b aria-hidden="true"> *</b>}
                      </span>
                      <div className="pf__choices">
                        {f.options!.map((o) => (
                          <label className="choice" key={o}>
                            <input
                              type={f.type === 'radio' ? 'radio' : 'checkbox'}
                              name={f.name}
                              value={o}
                              required={f.type === 'radio' && req}
                              onChange={() => {
                                if (f.type === 'radio') {
                                  setValues((prev) => ({ ...prev, [f.name]: o }));
                                  if (f.name === 'under18' && o !== 'Yes') {
                                    clearFieldError('guardian');
                                  }
                                }
                                clearFieldError(f.name);
                              }}
                            />
                            <span>{o}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ) : f.type === 'file' ? (
                    <label>
                      <span className="pf__label">
                        {f.label}
                        {req ? <b aria-hidden="true"> *</b> : <em> (Optional)</em>}
                      </span>
                      <span className="file-drop">
                        <Paperclip size={16} aria-hidden="true" />
                        <span className="file-drop__name">
                          {fileName || f.hint || 'Choose a file (PDF, Office, image, CSV or text, up to 5 MB)'}
                        </span>
                        <input
                          name={f.name}
                          type="file"
                          accept={ALLOWED_ACCEPT}
                          aria-invalid={Boolean(errMsg)}
                          aria-describedby={errId}
                          onChange={(e) => {
                            const picked = e.target.files?.[0] ?? null;
                            setFileName(picked?.name ?? '');
                            const problem = checkAttachment(picked);
                            if (problem) {
                              setFieldErrors((prev) => ({ ...prev, [f.name]: problem }));
                            } else {
                              clearFieldError(f.name);
                            }
                          }}
                        />
                      </span>
                    </label>
                  ) : (
                    <label>
                      <span className="pf__label">
                        {f.label}
                        {req && <b aria-hidden="true"> *</b>}
                        {!req && f.hint && <em> ({f.hint})</em>}
                        {req && f.requiredWhen && <em> ({f.hint})</em>}
                      </span>
                      {f.type === 'textarea' ? (
                        <textarea
                          name={f.name}
                          rows={4}
                          required={req}
                          maxLength={maxLen}
                          aria-invalid={Boolean(errMsg)}
                          aria-describedby={errId}
                          onChange={() => clearFieldError(f.name)}
                        />
                      ) : f.type === 'select' ? (
                        <select
                          name={f.name}
                          required={req}
                          defaultValue=""
                          aria-invalid={Boolean(errMsg)}
                          aria-describedby={errId}
                          onChange={(e) => {
                            setValues((prev) => ({ ...prev, [f.name]: e.target.value }));
                            clearFieldError(f.name);
                          }}
                        >
                          <option value="" disabled>Select</option>
                          {f.options!.map((o) => <option key={o} value={o}>{o}</option>)}
                        </select>
                      ) : (
                        <input
                          name={f.name}
                          type={f.type}
                          required={req}
                          maxLength={maxLen}
                          aria-invalid={Boolean(errMsg)}
                          aria-describedby={errId}
                          onChange={(e) => {
                            setValues((prev) => ({ ...prev, [f.name]: e.target.value }));
                            clearFieldError(f.name);
                          }}
                        />
                      )}
                    </label>
                  )}
                  {errMsg && (
                    <p id={errId} className="pf__error" role="alert">
                      {errMsg}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </fieldset>
      ))}

      <div className="hp-field" aria-hidden="true">
        <label>
          Company Fax
          <input name="company_fax" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        </label>
      </div>

      {!hasExplicitFileField && (
        <div className={`pf pf--wide ${fieldErrors[fileFieldName] ? 'pf--invalid' : ''}`}>
          <label>
            <span className="pf__label">Attachment <em>(Optional)</em></span>
            <span className="file-drop">
              <Paperclip size={16} aria-hidden="true" />
              <span className="file-drop__name">
                {fileName || 'Choose a file (PDF, Office, image, CSV or text, up to 5 MB)'}
              </span>
              <input
                name={fileFieldName}
                type="file"
                accept={ALLOWED_ACCEPT}
                aria-invalid={Boolean(fieldErrors[fileFieldName])}
                aria-describedby={fieldErrors[fileFieldName] ? `err-${fileFieldName}` : undefined}
                onChange={(e) => {
                  const picked = e.target.files?.[0] ?? null;
                  setFileName(picked?.name ?? '');
                  const problem = checkAttachment(picked);
                  if (problem) {
                    setFieldErrors((prev) => ({ ...prev, [fileFieldName]: problem }));
                  } else {
                    clearFieldError(fileFieldName);
                  }
                }}
              />
            </span>
          </label>
          {fieldErrors[fileFieldName] && (
            <p id={`err-${fileFieldName}`} className="pf__error" role="alert">
              {fieldErrors[fileFieldName]}
            </p>
          )}
        </div>
      )}

      <div className={`pf pf--wide ${fieldErrors.consent ? 'pf--invalid' : ''}`}>
        <label className="consent">
          <input
            type="checkbox"
            name="consent"
            required
            aria-invalid={Boolean(fieldErrors.consent)}
            aria-describedby={fieldErrors.consent ? 'err-consent' : undefined}
            onChange={() => clearFieldError('consent')}
          />
          <span>
            I agree to be contacted by TECHINS regarding this enquiry and have read the{' '}
            <Link to="/privacy">Privacy Policy</Link>. <b aria-hidden="true">*</b>
          </span>
        </label>
        {fieldErrors.consent && (
          <p id="err-consent" className="pf__error" role="alert">
            {fieldErrors.consent}
          </p>
        )}
      </div>

      <div className="portal-actions">
        <button className="button button--blue" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : spec.submit}
        </button>
      </div>

      <div id="portal-status" className="form-status" aria-live="polite">
        {status === 'mailto' && (
          <p>
            Your email app should have opened with this enquiry ready to send to {CONTACT_EMAIL}.
            {fileName
              ? ` Please attach "${fileName}" to the email manually — attachments cannot be sent through the email-app fallback.`
              : ''}{' '}
            If nothing opened, write to us directly at that address.
          </p>
        )}
        {status === 'error' && (
          <p className="form-status--error" role="alert">
            {error || `Your enquiry could not be sent. Please try again, or email ${CONTACT_EMAIL}.`}
          </p>
        )}
      </div>

      <p className="portal-note">
        <strong>Privacy Notice:</strong> {PRIVACY_NOTICE}{' '}
        <Link to="/privacy">Read our Privacy Policy</Link>.
      </p>
      <p className="portal-note">Required fields are marked with *.</p>
    </form>
  );
}
