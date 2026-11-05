import emailjs from '@emailjs/browser';
import { CONTACT_EMAIL, enquiryTypes } from '@/lib/data';

/**
 * Shared transport for every enquiry form (generic contact form + all four audience-specific forms).
 *
 * Flow:
 *  1. POST to Google Apps Script (VITE_CONTACT_ENDPOINT) — primary data store.
 *  2. Only after confirmed { ok: true } from Google: fire EmailJS notification.
 *     EmailJS failure is caught and logged; it NEVER invalidates a successful Google submission.
 *
 * The Google payload shape is unchanged from the original backend/Code.gs contract.
 * EmailJS template params are built separately and do not affect the Google payload.
 */

// ─── Google endpoint ────────────────────────────────────────────────────────
export const ENDPOINT = (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined) || '';

// ─── EmailJS credentials (VITE_EMAILJS_* from .env — baked into bundle at build time) ───
const EJS_SERVICE  = (import.meta.env.VITE_EMAILJS_SERVICE_ID  as string | undefined) || '';
const EJS_TEMPLATE = (import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined) || '';
const EJS_KEY      = (import.meta.env.VITE_EMAILJS_PUBLIC_KEY  as string | undefined) || '';

// ─── Attachment constants (keep in sync with backend/Code.gs) ───────────────
export const MAX_FILE_BYTES = 5 * 1024 * 1024;
const ALLOWED_EXT = ['pdf', 'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx', 'csv', 'txt', 'png', 'jpg', 'jpeg'];

// ─── Types ───────────────────────────────────────────────────────────────────

/** The exact payload Google Apps Script (backend/Code.gs) receives. Never change this shape. */
export type Payload = {
  name: string;
  email: string;
  phone: string;
  organisation: string;
  enquiryType: string;
  subject: string;
  message: string;
};

/**
 * Extra fields that are sent ONLY to the EmailJS template.
 * These values come from the visible form fields but are NOT added to the Google payload —
 * doing so would break the backend validation/limits in Code.gs.
 */
export type EmailJSExtras = {
  class_year?: string;
  location?: string;
  website?: string;
  interest?: string;
  experience?: string;
  participation?: string;
  source_page?: string;
};

// ─── Helpers ─────────────────────────────────────────────────────────────────

export const enquiryLabel = (value: string) =>
  enquiryTypes.find((t) => t.value === value)?.label ?? '';

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('read'));
    reader.onload  = () => resolve(String(reader.result).split(',')[1] ?? '');
    reader.readAsDataURL(file);
  });
}

/** Returns an error message for a rejected attachment, or '' when acceptable. */
export function checkAttachment(file: File | null): string {
  if (!file) return '';
  const ext = (file.name.split('.').pop() ?? '').toLowerCase();
  if (!ALLOWED_EXT.includes(ext))
    return 'This file type is not accepted. Please attach a PDF, Office document, image, CSV or text file.';
  if (file.size > MAX_FILE_BYTES)
    return 'The attachment is larger than 5 MB. Please attach a smaller file.';
  return '';
}

// ─── EmailJS notification (fire-and-forget after Google success) ─────────────

function sendEmailJS(payload: Payload, extras: EmailJSExtras = {}): void {
  if (!EJS_SERVICE || !EJS_TEMPLATE || !EJS_KEY) return; // keys not configured — skip silently

  const params: Record<string, string> = {
    category:         payload.enquiryType,
    name:             payload.name,
    email:            payload.email,
    phone:            payload.phone,
    organization:     payload.organisation,       // note: EmailJS template uses 'organization' (US spelling)
    message:          payload.message,
    class_year:       extras.class_year    ?? '',
    location:         extras.location      ?? '',
    website:          extras.website       ?? '',
    interest:         extras.interest      ?? '',
    experience:       extras.experience    ?? '',
    participation:    extras.participation ?? '',
    source_page:      extras.source_page   ?? (typeof window !== 'undefined' ? window.location.pathname + window.location.search : ''),
    submission_time:  new Date().toISOString(),
  };

  emailjs.send(EJS_SERVICE, EJS_TEMPLATE, params, { publicKey: EJS_KEY })
    .then(() => { /* success — nothing to do */ })
    .catch((err: unknown) => {
      // EmailJS failure does NOT affect the already-confirmed Google submission.
      // Log for debugging; never surface to the user.
      console.error('[TECHINS] EmailJS notification failed:', err);
    });
}

// ─── Main submission entry point ─────────────────────────────────────────────

/**
 * Submits an enquiry.
 * 1. POST JSON to Google Apps Script → waits for { ok: true }.
 * 2. On success: fires EmailJS notification (non-blocking; failure is logged only).
 * 3. On Google failure: throws Error(user-facing message); EmailJS is NOT called.
 *
 * @param payload  The Google Apps Script payload (unchanged contract).
 * @param file     Optional attachment — base64-encoded and included in the Google payload.
 * @param extras   Optional extra fields sent ONLY to EmailJS (not to Google).
 */
export async function sendEnquiry(
  payload: Payload,
  file: File | null,
  extras: EmailJSExtras = {},
): Promise<void> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 90_000);
  try {
    const res = await fetch(ENDPOINT, {
      method:   'POST',
      headers:  { 'Content-Type': 'text/plain;charset=utf-8' },
      body:     JSON.stringify({
        ...payload,
        attachment: file
          ? { name: file.name, type: file.type, data: await fileToBase64(file) }
          : null,
      }),
      redirect: 'follow',
      signal:   controller.signal,
    });
    const result = (await res.json()) as { ok?: boolean; error?: string };
    if (!res.ok || result.ok !== true) throw new Error(result.error || 'failed');

    // ── Google confirmed ok:true — now fire EmailJS ──
    sendEmailJS(payload, extras);

  } catch (err) {
    const msg =
      err instanceof Error &&
      err.message &&
      err.message !== 'failed' &&
      !/fetch|network|json|abort|unexpected/i.test(err.message)
        ? err.message
        : '';
    throw new Error(msg);
  } finally {
    window.clearTimeout(timer);
  }
}

export function openMailFallback(payload: Payload): void {
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent(payload.message)}`;
}
