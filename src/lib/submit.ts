import { CONTACT_EMAIL, enquiryTypes } from '@/lib/data';

/**
 * Shared transport for every enquiry form (generic contact form + all four audience-specific forms).
 *
 * Submits JSON to Google Apps Script (VITE_CONTACT_ENDPOINT), which validates the request,
 * saves any attachment to Drive, appends a row to the Sheet, and sends email notification.
 */

// ─── Google endpoint ────────────────────────────────────────────────────────
export const ENDPOINT = (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined) || '';

// ─── Attachment constants (keep in sync with backend/Code.gs) ───────────────
export const MAX_FILE_BYTES = 5 * 1024 * 1024;
const ALLOWED_EXT = ['pdf', 'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx', 'csv', 'txt', 'png', 'jpg', 'jpeg'];

// ─── Types ───────────────────────────────────────────────────────────────────

/** The payload Google Apps Script (backend/Code.gs) receives. */
export type Payload = {
  name: string;
  email: string;
  phone: string;
  organisation: string;
  enquiryType: string;
  subject: string;
  message: string;
  company_fax?: string;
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

// ─── Main submission entry point ─────────────────────────────────────────────

/**
 * Submits an enquiry to Google Apps Script and waits for { ok: true }.
 *
 * @param payload  The Google Apps Script payload.
 * @param file     Optional attachment — base64-encoded and included in the payload.
 */
export async function sendEnquiry(
  payload: Payload,
  file: File | null,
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
  const body = [
    'Name: ' + payload.name,
    'Email: ' + payload.email,
    ...(payload.phone ? ['Phone: ' + payload.phone] : []),
    ...(payload.organisation ? ['Organisation: ' + payload.organisation] : []),
    'Enquiry type: ' + payload.enquiryType,
    '',
    payload.message,
  ].join('\n');
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent(body)}`;
}
