/** Client-supplied statements, counters, achievements and recognition. */
export const marqueeItems = ['MSME Registered', 'New Innovations', 'Real-World Learning', 'Research-Oriented', 'Building Technologies', 'Student First'];

export type Stat = { value: number; prefix?: string; suffix?: string; text?: string; label: string };
export const homeCounters: Stat[] = [
  { value: 2, suffix: '+', label: 'Years Experience' },
  { value: 50, suffix: '+', label: 'Internship Provided' },
  { value: 200, suffix: '+', label: 'Volunteer Members' },
];

export const glanceStats: Stat[] = [
  { value: 250, suffix: '+', label: 'Student Community Members' },
  { value: 50, suffix: '+', label: 'Internship Opportunities Facilitated' },
  { value: 5, suffix: '+', label: 'Projects Supported / Developed' },
  { value: 25, prefix: '₹', suffix: 'K+', label: 'Documented Initiative Revenue' },
  { value: 5, suffix: '+', label: 'Flagship Innovation Projects' },
  { value: 0, text: 'Multiple', label: 'Technical Research and Paper Presentations' },
];
export const revenueNote = '₹25,000+ in documented revenue generated through project and internship initiatives.';

export const documentedWork = ['TECHINS Digital Ecosystem / App', 'KABADI-X technology platform', 'SAAID technology architecture', 'Workshops', 'Technical events', 'Innovation programs', 'Collaborations', 'Student engagement', 'Community building'];

export const recognition: { title: string; detail: string }[] = [
  { title: 'NCSC State Winner', detail: 'DESOLENATOR — Solar-powered water purification' },
  { title: 'NCSC District-Level Recognition', detail: 'DESOLENATOR' },
  { title: "2nd Prize — Xploits'26 National Symposium", detail: 'SAAID — Smart Alcohol Access and Identity Digital System' },
  { title: "NCETECI-ME'26", detail: 'VISION AEGIS — Technical presentation' },
  { title: 'Pragyotsav 2K25', detail: 'Technical research presentation' },
];
