import type { AudienceId } from '@/lib/data';

export type FieldType = 'text' | 'email' | 'tel' | 'url' | 'textarea' | 'select' | 'radio' | 'checks';
export type Field = { name: string; label: string; type: FieldType; required?: boolean; options?: string[]; wide?: boolean };
export type FormSpec = {
  audience: AudienceId; title: string; intro: string; submit: string; success: string; enquiry: string; categoryLabel: string;
  keys: { name: string; email: string; phone: string; org: string };
  sections: { title: string; fields: Field[] }[];
};

const t = (name: string, label: string, required = false, wide = false): Field => ({ name, label, type: 'text', required, wide });
const em = (name: string, label: string, required = false): Field => ({ name, label, type: 'email', required });
const tel = (name: string, label: string, required = false): Field => ({ name, label, type: 'tel', required });
const url = (name: string, label: string): Field => ({ name, label, type: 'url' });
const area = (name: string, label: string, required = false): Field => ({ name, label, type: 'textarea', required, wide: true });
const radio = (name: string, label: string, options: string[], required = false): Field => ({ name, label, type: 'radio', options, required, wide: true });
const checks = (name: string, label: string, options: string[]): Field => ({ name, label, type: 'checks', options, wide: true });
const select = (name: string, label: string, options: string[], required = false): Field => ({ name, label, type: 'select', options, required });

export const PRIVACY_NOTICE = 'The information submitted through this form will be used by TECHINS to understand your enquiry, evaluate relevant opportunities or collaborations, and communicate with you regarding your request.';

export const inquiryForms: Record<AudienceId, FormSpec> = {
  students: {
    audience: 'students', title: 'Explore Opportunities with TECHINS', submit: 'SUBMIT MY INTEREST', enquiry: 'student', categoryLabel: 'Students',
    intro: 'Tell us about yourself and what you would like to learn, build, research or explore with TECHINS.',
    success: 'Thank you for your interest in TECHINS. Your details have been received. We’ll review your interests and contact you when a relevant opportunity is available.',
    keys: { name: 'fullName', email: 'email', phone: 'phone', org: 'institution' },
    sections: [
      { title: 'About You', fields: [t('fullName', 'Full Name', true), em('email', 'Email Address', true), tel('phone', 'Phone / WhatsApp Number'), t('classYear', 'Current Class / Year', true), t('institution', 'School / College / Institution', true), t('location', 'Location', true)] },
      { title: 'I am interested in', fields: [checks('interestedIn', 'Select all that apply', ['Learning Programs', 'Life Competency Education', 'Technical Learning', 'Research', 'Innovation & Projects', 'Internships', 'Workshops & Events', 'Competitions / Hackathons', 'Leadership & Student Development', 'Campus / Community Opportunities', 'Other'])] },
      { title: 'Your Interests', fields: [checks('interests', 'Select all that apply', ['Science', 'Engineering & Technology', 'AI & Emerging Technologies', 'Research', 'Innovation', 'Education', 'Entrepreneurship', 'Social Impact', 'Environment', 'Other'])] },
      { title: 'Tell us about yourself', fields: [area('goals', 'What would you like to learn, build or work on with TECHINS?', true), area('idea', 'Do you have a project, idea or research interest you would like to share?'), area('skills', 'What skills would you like to develop?'), radio('experience', 'Experience Level', ['Beginner', 'Some experience', 'Intermediate', 'Advanced']), radio('participation', 'Preferred Participation', ['Online', 'In-person', 'Either'])] },
    ],
  },
  schools: {
    audience: 'schools', title: 'Partner with TECHINS', submit: 'SUBMIT PARTNERSHIP REQUEST', enquiry: 'school', categoryLabel: 'Schools and Institutions',
    intro: 'Tell us about your institution and the kind of student-development or learning initiative you would like to explore with TECHINS.',
    success: 'Thank you for reaching out to TECHINS. We have received your institutional partnership request and will review the information provided before getting in touch with you.',
    keys: { name: 'contactPerson', email: 'email', phone: 'phone', org: 'institutionName' },
    sections: [
      { title: 'Institution Information', fields: [t('institutionName', 'Institution Name', true), select('institutionType', 'Institution Type', ['School', 'College / University', 'Educational Institution', 'Training / Skill Development Institution', 'Other'], true), t('location', 'Location', true), url('website', 'Website'), t('contactPerson', 'Name of Contact Person', true), t('role', 'Designation / Role', true), em('email', 'Official Email Address', true), tel('phone', 'Phone / WhatsApp Number', true)] },
      { title: 'What are you interested in?', fields: [checks('interestedIn', 'Select all that apply', ['Student Development Programs', 'Practical / Applied Learning', 'Life Competency Education', 'Workshops & Events', 'Innovation & Project Development', 'Research & Curriculum Development', 'Technology & Digital Learning', 'Internship / Student Opportunities', 'Customized Institutional Program', 'Other'])] },
      { title: 'Tell us more', fields: [t('studentGroup', 'Student Age / Class / Year'), t('studentCount', 'Approximate Number of Students'), radio('format', 'Preferred Program Format', ['In-person', 'Online', 'Hybrid']), area('details', 'Briefly describe what you would like to explore with TECHINS.', true), radio('timeline', 'Preferred Timeline', ['As soon as possible', 'Within 1 month', 'Within 3 months', 'Later / Exploring'])] },
    ],
  },
  researchers: {
    audience: 'researchers', title: 'Collaborate with TECHINS', submit: 'SUBMIT COLLABORATION REQUEST', enquiry: 'research', categoryLabel: 'Researchers and Professionals',
    intro: 'TECHINS welcomes researchers and professionals interested in contributing to education, research, technology, innovation and student development.',
    success: 'Thank you for your interest in collaborating with TECHINS. We have received your details and will review your area of expertise and proposed collaboration.',
    keys: { name: 'fullName', email: 'email', phone: 'phone', org: 'organisation' },
    sections: [
      { title: 'Professional Information', fields: [t('fullName', 'Full Name', true), em('email', 'Professional Email', true), tel('phone', 'Phone / WhatsApp Number'), t('organisation', 'Current Organisation / Institution', true), t('role', 'Designation / Role', true), t('location', 'Location'), url('profile', 'LinkedIn / Professional Profile'), url('website', 'Website / Portfolio')] },
      { title: 'Area of Expertise', fields: [checks('expertise', 'Select all that apply', ['Education', 'Research', 'Engineering', 'Science', 'Technology', 'AI / Data / Digital Systems', 'Innovation', 'Entrepreneurship', 'Student Development', 'Curriculum / Learning Design', 'Social Impact', 'Other'])] },
      { title: 'I would like to collaborate on', fields: [checks('collabOn', 'Select all that apply', ['Research', 'Technical Projects', 'Curriculum Development', 'Publications / Knowledge Development', 'Student Mentorship', 'Workshops / Guest Sessions', 'Innovation Projects', 'Technology Development', 'Institutional Programs', 'Other'])] },
      { title: 'Collaboration Details', fields: [area('expertiseDesc', 'Please describe your area of expertise.', true), area('collabKind', 'What kind of collaboration are you interested in?', true), area('proposal', 'Do you have a specific research topic, project or proposal you would like to discuss?'), area('work', 'Relevant publications, projects or work you would like to share'), url('workLink', 'Portfolio / Publication / Research Link'), radio('availability', 'Availability', ['One-time collaboration', 'Short-term collaboration', 'Long-term collaboration', 'Open to exploring'])] },
    ],
  },
  organisations: {
    audience: 'organisations', title: 'Start a Conversation with TECHINS', submit: 'START THE CONVERSATION', enquiry: 'general', categoryLabel: 'Organisations and Partners',
    intro: 'Have an idea, requirement, project or partnership opportunity? Tell us what you are working on and how you would like to connect with TECHINS.',
    success: 'Thank you for reaching out to TECHINS. Your enquiry has been received. Our team will review the information and contact you to continue the conversation.',
    keys: { name: 'contactPerson', email: 'email', phone: 'phone', org: 'orgName' },
    sections: [
      { title: 'Organisation Information', fields: [t('orgName', 'Organisation Name', true), select('orgType', 'Organisation Type', ['Company', 'Startup', 'NGO / Non-profit', 'Research Organisation', 'Educational Organisation', 'Government / Public Institution', 'Professional Organisation', 'Technology Organisation', 'Other'], true), url('website', 'Website'), t('location', 'Location'), t('contactPerson', 'Contact Person', true), t('role', 'Designation / Role'), em('email', 'Email Address', true), tel('phone', 'Phone / WhatsApp Number')] },
      { title: 'What would you like to discuss?', fields: [checks('topics', 'Select all that apply', ['Education', 'Research', 'Technology', 'Innovation', 'Student Development', 'Project Collaboration', 'Institutional Partnership', 'Knowledge Partnership', 'Events / Programs', 'Internship / Talent Development', 'Social Impact', 'Other'])] },
      { title: 'Your Proposal', fields: [area('discuss', 'What would you like to discuss with TECHINS?', true), area('collabKind', 'What kind of collaboration are you looking for?'), area('about', 'Briefly describe your organisation / initiative.', true), area('outcome', 'Expected outcome or objective'), url('link', 'Relevant website / document / portfolio link'), radio('engagement', 'Preferred Engagement', ['One-time collaboration', 'Project-based', 'Program-based', 'Long-term partnership', 'Open to discussion'])] },
    ],
  },
};
