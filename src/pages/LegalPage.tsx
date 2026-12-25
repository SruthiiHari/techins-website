import { Link } from 'react-router-dom';
import { CONTACT_EMAIL } from '@/lib/data';

type LegalSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

function LegalLayout({ title, intro, sections }: { title: string; intro: string; sections: LegalSection[] }) {
  return (
    <div className="page-content legal-page">
      <section className="page-hero legal-hero">
        <p className="legal-draft-banner" role="note">Draft, pending client approval</p>
        <h1>{title}</h1>
        <p className="page-hero-copy">{intro}</p>
        <p className="legal-meta">Last updated: [TO CONFIRM] &bull; Legal entity &amp; registered address: [TO CONFIRM]</p>
      </section>

      <section className="legal-body">
        {sections.map((section) => (
          <article className="legal-section" key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs?.map((p, i) => <p key={i}>{p}</p>)}
            {section.bullets && (
              <ul>
                {section.bullets.map((b, i) => <li key={i}>{b}</li>)}
              </ul>
            )}
          </article>
        ))}

        <article className="legal-section">
          <h2>Contact</h2>
          <p>
            For questions about this document or any information submitted through this website, please contact{' '}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </p>
          <p className="legal-links">
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Use</Link>
            <Link to="/disclaimer">Disclaimer</Link>
          </p>
        </article>
      </section>
    </div>
  );
}

export function PrivacyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      intro="This draft notice describes what information the TECHINS website currently collects, how it is handled, and what browser storage it uses."
      sections={[
        {
          heading: 'Information Collected Through Forms',
          paragraphs: [
            'When you submit an enquiry through the general Contact form, one of the audience-specific enquiry forms (Students, Schools and Institutions, Researchers and Professionals, or Organisations and Partners), or any of the participation forms (/students, /internships, /campus-ambassador, /contributors, /careers, /research-collaboration), the site collects the details you enter.',
          ],
          bullets: [
            'General Contact form: full name, email address, optional phone number, optional organisation or institution, enquiry type, subject, message, and an optional file attachment.',
            'Audience-specific and participation forms: contact details (name, email, optional or required phone, school/college/organisation, class/course/qualification, role/designation, location, and portfolio/GitHub/LinkedIn/publication links as entered), selections describing your interests, contribution areas, or expertise, written responses, availability or participation preferences, consent confirmation, and an optional file attachment (such as a résumé, proposal document, or supporting file).',
            'Under-18 student enquiries: on the Students participation form, applicants indicate whether they are under 18 ("Yes" or "No"); when an applicant is under 18, parent or guardian name and contact details are required and collected so TECHINS can coordinate safely with a parent or guardian.',
            'Forms also include a hidden anti-spam field (company_fax) that human visitors do not fill in; submissions with that field populated are discarded without being saved or emailed.',
            'The page URL from which a portal or participation form is submitted is included inside the enquiry message text so the team knows the context of the request.',
          ],
        },
        {
          heading: 'File Attachments and Résumés',
          paragraphs: [
            'Forms allow an optional file attachment—such as a résumé (on Internships, Campus Ambassador, and Careers), a proposal document (on Research Collaboration), or a supporting attachment—up to 5 MB in supported formats (PDF, DOC, DOCX, XLS, XLSX, PPT, PPTX, CSV, TXT, PNG, JPG, JPEG).',
            'When the Google Apps Script backend is active, attachments and résumés are uploaded to a private Google Drive folder configured for TECHINS enquiries. When the backend endpoint is not configured and the form falls back to opening your email app, browsers cannot attach files automatically, so any selected file stays on your device unless you attach it to the email manually.',
          ],
        },
        {
          heading: 'How Enquiries Are Stored and Delivered',
          bullets: [
            'Google Sheets: Once the Google Apps Script web app endpoint is configured, submitted enquiry details (including timestamp, name, email, phone, organisation, enquiry type, subject, message, attachment file name, and Drive file link) are appended as a row in a Google Sheet.',
            'Google Drive: Any attachment submitted through the active backend is stored in the configured Google Drive folder.',
            'Email Notification: When the backend records an enquiry, it sends an email notification via Google Apps Script (MailApp) to techins.helpdesk@gmail.com with the enquiry details and a link to any stored attachment.',
            'Email-App Fallback: While the backend endpoint is not configured, submitting a form opens your default email client addressed to techins.helpdesk@gmail.com with the subject and message pre-filled; nothing is stored by the website itself in that mode.',
            'Retention period: [TO CONFIRM]. Access controls and internal handling procedures: [TO CONFIRM].',
          ],
        },
        {
          heading: 'Browser Storage',
          paragraphs: [
            'This site does not run third-party advertising or analytics scripts in its source code. It uses only the following browser storage entries for basic interface functionality:',
          ],
          bullets: [
            'localStorage ("techins-theme"): remembers your selected light or dark theme preference.',
            'sessionStorage ("techins-intro-seen"): remembers that the opening animation has already played during your current browser session.',
          ],
        },
        {
          heading: 'Third-Party Hosting and Services',
          paragraphs: [
            'The website is designed to be hosted on Vercel, loads fonts from Google Fonts, and connects to Google services (Apps Script, Sheets, Drive, and MailApp) when the contact backend is enabled. Those providers may process standard technical request data (such as IP address and browser headers) according to their own policies. [TO CONFIRM: full list of processors and applicable regional privacy notices.]',
          ],
        },
        {
          heading: 'Your Requests',
          paragraphs: [
            `To ask about, correct, or request deletion of an enquiry you submitted, email ${CONTACT_EMAIL}. Specific statutory rights, response timelines, and governing jurisdiction: [TO CONFIRM].`,
          ],
        },
      ]}
    />
  );
}

export function TermsPage() {
  return (
    <LegalLayout
      title="Terms of Use"
      intro="This draft sets out basic terms for visiting and using the TECHINS website."
      sections={[
        {
          heading: 'Website Operator',
          paragraphs: [
            'This website presents information about TECHINS and its sectors (Edutins, Resins, Innovins, and Systins), courses, participation pathways, and enquiry forms. Official legal entity name, registration details, and registered address: [TO CONFIRM].',
          ],
        },
        {
          heading: 'Acceptable Use',
          bullets: [
            'Use the website and its enquiry forms only for genuine questions, collaborations, learning enquiries, or related communication.',
            'Do not submit automated spam, malicious files, or inaccurate contact information intended to mislead.',
            'Only upload files you have the right to share and keep attachments within the stated file type and 5 MB limits.',
          ],
        },
        {
          heading: 'Enquiries and Participation',
          paragraphs: [
            'Submitting an enquiry form expresses interest and does not guarantee admission, internship placement, employment, project acceptance, or a partnership agreement. Availability of programmes, courses, and opportunities may change over time. [TO CONFIRM: formal enrolment or engagement terms, if applicable.]',
          ],
        },
        {
          heading: 'Content and Intellectual Property',
          paragraphs: [
            'The text, branding, logos, photographs, and page designs displayed on this website belong to TECHINS or their respective owners. Do not copy, republish, or misuse them without permission. [TO CONFIRM: specific licensing or attribution terms.]',
          ],
        },
        {
          heading: 'External Links',
          paragraphs: [
            'This site may link to external websites or services (for example, links provided through email or external references). TECHINS is not responsible for the content or practices of third-party websites.',
          ],
        },
        {
          heading: 'Governing Law and Updates',
          paragraphs: [
            'Governing law, dispute resolution, and liability terms: [TO CONFIRM]. These draft terms may be revised before and after final approval.',
          ],
        },
      ]}
    />
  );
}

export function DisclaimerPage() {
  return (
    <LegalLayout
      title="Disclaimer"
      intro="This draft disclaimer explains the general informational nature of the content on the TECHINS website."
      sections={[
        {
          heading: 'Informational Purpose',
          paragraphs: [
            'Information on this website about TECHINS programmes, courses, sectors, projects, and initiatives is provided for general overview purposes. Specific schedules, availability, scope, and participation details may change as work progresses.',
          ],
        },
        {
          heading: 'Form Submissions and Fallback Mode',
          paragraphs: [
            'When the online contact backend is unavailable or not yet configured, enquiry forms fall back to opening your local email application. TECHINS cannot guarantee receipt of an email until it has been sent from your email app and received at techins.helpdesk@gmail.com. Attachments cannot be added automatically through the email-app fallback and must be attached manually.',
          ],
        },
        {
          heading: 'No Professional or Legal Advice',
          paragraphs: [
            'Nothing published on this website constitutes legal, financial, medical, or formal regulatory advice. Specific legal disclaimers, warranties, or limitations of liability: [TO CONFIRM].',
          ],
        },
        {
          heading: 'Project and Recognition Descriptions',
          paragraphs: [
            'Descriptions of student initiatives, prototypes, concepts, research activities, and recognitions reflect the information supplied for this website and may be updated as projects evolve. Any required third-party attributions or clarifications: [TO CONFIRM].',
          ],
        },
      ]}
    />
  );
}
