import { BookOpen, FlaskConical, Lightbulb, Wrench } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type SectorId = 'systins' | 'resins' | 'innovins' | 'edutins';

export type SectorItem = { title: string; text: string };
export type SectorProgram = { id: string; title: string; tagline?: string; text: string; cta: string };

export type SectorWork = { name: string; text?: string; status?: string; recognition?: string };

export type Sector = {
  id: SectorId;
  code: string;
  title: string;
  /** Short line used on homepage cards */
  cardCopy: string;
  icon: LucideIcon;
  tone: 'blue' | 'gold' | 'navy' | 'ink';
  /** Keywords shown orbiting the sector hero (all taken from the client architecture) */
  orbit: string[];
  /** Stage(s) this sector leads in the TECHINS operating cycle */
  cycleStage: string;
  whyText: string;
  whatWeDo: SectorItem[];
  domains: SectorItem[];
  approachTitle: string;
  approach: string[];
  programs?: SectorProgram[];
  /** Sector's own documented work (client-supplied names, descriptions and classifications only) */
  work: { title: string; items: SectorWork[] };
  /** Heading of the third content box */
  approachBoxTitle: string;
  opportunityText: string;
  ctaLabel: string;
  ctaTo: string;
};

export const sectors: Sector[] = [
  {
    id: 'systins',
    code: 'SYSTINS',
    title: 'Systems and Technology',
    cardCopy: 'Developing technological and digital systems for practical needs.',
    icon: Wrench,
    tone: 'navy',
    orbit: ['SaaS and Digital Platforms','Education Technology','Institutional Management Systems','Data and Analytics','Automation','Health Technology','Governance Technology','Campus and Infrastructure Technology'],
    cycleStage: 'Build',
    whyText: 'Where technology is required, SYSTINS develops the platform, system, tool or infrastructure. In the TECHINS operating cycle, SYSTINS is the Build stage.',
    whatWeDo: [
      { title: 'Technology Development', text: 'Building technology for practical requirements.' },
      { title: 'Digital Systems', text: 'Designing systems that organise information, processes and interaction.' },
      { title: 'Engineering Thinking', text: 'Applying structured problem-solving to technical challenges.' },
      { title: 'Technology Applications', text: 'Exploring how technology can be used to address real needs.' },
    ],
    domains: [
      { title: 'SaaS and Digital Platforms', text: 'TECHINS software/platform concepts' },
      { title: 'Education Technology', text: 'Digital education and learning systems' },
      { title: 'Institutional Management Systems', text: 'School/college management solutions' },
      { title: 'Data and Analytics', text: 'Dashboards, data systems and analytical tools' },
      { title: 'Automation', text: 'Digital workflows and automated processes' },
      { title: 'Health Technology', text: 'HealthTech concepts and systems' },
      { title: 'Governance Technology', text: 'GovTech concepts and institutional/public systems' },
      { title: 'Campus and Infrastructure Technology', text: 'Technology-enabled campus systems' },
    ],
    approachTitle: 'How we work',
    approach: ['Understand the need', 'Define the system', 'Design', 'Build', 'Test', 'Improve'],
    opportunityText: 'Have a technical issue, project or idea worth exploring?',
    work: { title: 'SYSTINS Technology', items: [
      { name: 'KABADI-X', text: 'Technology platform; hackathon solution developed to prototype / product architecture.', status: 'Prototype / product architecture' },
      { name: 'Management Portal' },
      { name: 'Smart Attendance' },
    ] },
    approachBoxTitle: 'How we work',
    ctaLabel: 'Collaborate with SYSTINS',
    ctaTo: '/contact?audience=organisations&subject=SYSTINS',
  },
  {
    id: 'resins',
    code: 'RESINS',
    title: 'Research and Knowledge',
    cardCopy: 'Investigating questions, developing evidence and creating knowledge.',
    icon: FlaskConical,
    tone: 'gold',
    orbit: ['Educational Research','AI and Education Research','Technology Research','Student Research','Research Publications','Documentation','Evidence','Knowledge'],
    cycleStage: 'Investigate',
    whyText: 'RESINS studies the problem, gathers evidence, conducts experiments and generates knowledge. In the TECHINS operating cycle, RESINS is the Investigate stage and also leads Learn.',
    whatWeDo: [
      { title: 'Research', text: 'Investigating meaningful questions through structured methods.' },
      { title: 'Evidence', text: 'Finding, evaluating and interpreting information.' },
      { title: 'Experimentation', text: 'Testing ideas against evidence and observation.' },
      { title: 'Data', text: 'Collecting and analysing information to understand patterns.' },
      { title: 'Publications', text: 'Documenting and sharing research outputs.' },
    ],
    domains: [
      { title: 'Educational Research', text: 'Research into education and learning' },
      { title: 'AI and Education Research', text: 'AI-assisted education and AI-related educational research' },
      { title: 'Technology Research', text: 'Technology-focused research and investigation' },
      { title: 'Student Research', text: 'Student research projects and research development' },
      { title: 'Research Publications and Documentation', text: 'Research papers, reports, documentation and knowledge resources' },
    ],
    approachTitle: 'Research approach',
    approach: ['Question', 'Review', 'Investigate', 'Collect', 'Analyse', 'Conclude', 'Communicate'],
    opportunityText: 'Researchers, academics and professionals can work with RESINS on suitable research and knowledge projects.',
    work: { title: 'RESINS Research', items: [
      { name: 'SAAID Research', text: 'Research behind the Smart Alcohol Access and Identity Digital System, presented at a national symposium.', status: 'Developed / presented' },
      { name: 'TECHINS Educational Research', text: 'Class 6–9 curriculum research, the 9th Std Science Research Report and the 14-unit Science Concept Report.', status: 'Developed' },
    ] },
    approachBoxTitle: 'Research Approach',
    ctaLabel: 'Collaborate with RESINS',
    ctaTo: '/contact?audience=researchers&subject=RESINS',
  },
  {
    id: 'innovins',
    code: 'INNOVINS',
    title: 'Innovation and Entrepreneurship',
    cardCopy: 'Turning ideas, research and problems into useful solutions.',
    icon: Lightbulb,
    tone: 'ink',
    orbit: ['Student Innovation','Problem Solving','Prototyping','Product Development','Innovation Challenges','Hackathons','Project Incubation'],
    cycleStage: 'Innovate',
    whyText: 'INNOVINS prototypes, tests, refines and demonstrates solutions. In the TECHINS operating cycle, INNOVINS is the Innovate stage and shares Design with RESINS.',
    whatWeDo: [
      { title: 'Problem Solving', text: 'Identify meaningful problems worth addressing.' },
      { title: 'Ideation', text: 'Develop and evaluate possible approaches.' },
      { title: 'Prototyping', text: 'Build early versions quickly and learn from them.' },
      { title: 'Testing', text: 'Put ideas in front of real conditions and users.' },
      { title: 'Improvement', text: 'Use evidence and feedback to refine solutions.' },
      { title: 'Entrepreneurship', text: 'Explore how useful solutions can become sustainable ventures or initiatives.' },
    ],
    domains: [
      { title: 'Student Innovation', text: 'Student innovation projects' },
      { title: 'Problem-Solving Programs', text: 'Real-world problem-solving challenges' },
      { title: 'Prototyping', text: 'Development and testing of prototypes' },
      { title: 'Product Development', text: 'Converting validated ideas into usable products' },
      { title: 'Innovation Challenges and Hackathons', text: 'Innovation competitions and challenge-based programs' },
      { title: 'Project Incubation', text: 'Supporting promising student/project ideas toward development' },
    ],
    approachTitle: 'Innovation cycle',
    approach: ['Observe', 'Question', 'Ideate', 'Design', 'Build', 'Test', 'Improve'],
    opportunityText: 'Have a problem worth solving or an idea worth testing?',
    work: { title: 'INNOVINS Projects', items: [
      { name: 'DESOLENATOR', text: 'Solar-powered water purification system.', status: 'Completed prototype', recognition: 'NCSC State / District level recognition' },
      { name: 'TRIOSEIVOR', text: 'Integrated solar-powered air and water purification system.', status: 'Developed concept / project' },
      { name: 'VISION AEGIS', text: 'Smart assistive navigation system using ESP32, GPS, GSM and ultrasonic sensing.', status: 'Prototype and advanced iteration', recognition: 'Presented at NCETECI-ME\'26' },
      { name: 'POSEIDON', text: 'Coastal safety and border-awareness system using GPS, GSM and geofencing / SOS concepts.', status: 'Developed concept / project' },
      { name: 'SAAID', text: 'Smart Alcohol Access and Identity Digital System.', status: 'Research and system innovation', recognition: '2nd Prize, Xploits\'26 National Symposium' },
    ] },
    approachBoxTitle: 'Innovation Cycle',
    ctaLabel: 'Collaborate with INNOVINS',
    ctaTo: '/contact?audience=organisations&subject=INNOVINS',
  },
  {
    id: 'edutins',
    code: 'EDUTINS',
    title: 'Education and Human Development',
    cardCopy: 'Creating learning experiences that develop knowledge, skills and capability.',
    icon: BookOpen,
    tone: 'blue',
    orbit: ['Life Competency Education','School Education','Higher Education','Curriculum and Learning','Future Skills','Career Education','Experiential Learning','Project-Based Learning'],
    cycleStage: 'Understand',
    whyText: 'EDUTINS builds the knowledge and capability needed to understand a need. In the TECHINS operating cycle, EDUTINS is the Understand stage and also takes part in Apply.',
    whatWeDo: [
      { title: 'Student Development', text: 'Develop thinking, communication, problem solving, responsibility and practical capability.' },
      { title: 'School Programs', text: 'Create structured learning experiences beyond conventional classroom instruction.' },
      { title: 'Innovation Education', text: 'Connect textbook knowledge with observation, research, experimentation and creation.' },
      { title: 'Life and Career Readiness', text: 'Develop practical understanding needed for education, work and everyday life.' },
    ],
    domains: [
      { title: 'Life Competency Education', text: 'Life Skills / Life Competency curriculum for Classes 6–12' },
      { title: 'School Education', text: 'TECHINS School Programs' },
      { title: 'Higher Education', text: 'College programs, workshops and institutional programs' },
      { title: 'Curriculum and Learning', text: 'Class 6–12 books, supplementary learning materials' },
      { title: 'Future Skills and Career Education', text: 'Career awareness, employability, future-ready skills' },
      { title: 'Experiential and Project-Based Learning', text: 'Hands-on activities, projects, challenges and real-world learning' },
    ],
    approachTitle: 'EDUTINS approach',
    approach: ['Learn', 'Question', 'Research', 'Create', 'Test', 'Communicate', 'Contribute'],
    programs: [
      {
        id: 'techins-60',
        title: 'TECHINS 60',
        tagline: '30 Tasks • 30 Hours • 60 Days',
        text: 'A practical student development experience built around missions in discovery, thinking, research, creation, leadership and contribution.',
        cta: 'Explore TECHINS 60',
      },
    ],
    opportunityText: 'TECHINS works with schools to create structured educational experiences that connect curriculum, real-world problems, innovation and student development.',
    work: { title: 'EDUTINS Work', items: [
      { name: 'Life Competency Education', text: 'Life Skills / Life Competency curriculum for Classes 6–12.', status: 'Developed framework' },
      { name: 'TECHINS School Program', status: 'Program architecture' },
      { name: 'TECHINS Curriculum Research', text: 'Research and development of curriculum for Classes 6–12, including Class 6–12 books under development.', status: 'Active research' },
      { name: 'Online Courses', status: 'Planned / in development' },
      { name: 'TECHINS Internship Ecosystem', text: 'Internship opportunities connecting students with practical work. 50+ internship opportunities facilitated.', status: 'Active' },
    ] },
    approachBoxTitle: 'EDUTINS Approach',
    ctaLabel: 'Collaborate with EDUTINS',
    ctaTo: '/contact?audience=schools&subject=EDUTINS',
  },
];

export function getSector(id: string | undefined): Sector | undefined {
  return sectors.find((s) => s.id === id);
}

export const navItems: { label: string; path: string; cta?: boolean }[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  // 'Sectors' dropdown is rendered separately — see sectorNavItems below
  { label: 'Courses', path: '/courses' },
  { label: 'Join TECHINS', path: '/join', cta: true },
  { label: 'Contact', path: '/contact' },
];

/** The four sector links shown inside the "Sectors" dropdown, in display order. */
export const sectorNavItems: { label: string; path: string }[] = [
  { label: 'Edutins',  path: '/edutins'  },
  { label: 'Resins',   path: '/resins'   },
  { label: 'Innovins', path: '/innovins' },
  { label: 'Systins',  path: '/systins'  },
];

/** Homepage "What We're Working On" — only initiatives named by the client. Status is shown only once confirmed. */
export type WorkCard = { to?: string; id: string; title: string; sector: string; sectorId: SectorId; text: string; status?: string };
export const workCards: WorkCard[] = [
  { id: 'techins-60', title: 'TECHINS 60', sector: 'EDUTINS', sectorId: 'edutins', text: 'A practical student development experience — 30 Tasks • 30 Hours • 60 Days.' },
  { to: '/courses/foundation-x', id: 'foundation-x', title: 'Foundation X', sector: 'EDUTINS', sectorId: 'edutins', text: 'A school learning experience connecting classroom concepts with real-life observation, questioning and application.' },
  { to: '/courses/concept-to-clarity', id: 'concept-to-clarity', title: 'Concept to Clarity', sector: 'EDUTINS', sectorId: 'edutins', text: 'A structured development program for selected students in problem solving, research, innovation and communication.' },
];

export const approachFlow = ['Learn', 'Research', 'Create', 'Contribute'];

export const operatingCycle: { stage: string; sector: string }[] = [
  { stage: 'Identify', sector: 'TECHINS ecosystem' },
  { stage: 'Understand', sector: 'EDUTINS' },
  { stage: 'Investigate', sector: 'RESINS' },
  { stage: 'Build', sector: 'SYSTINS' },
  { stage: 'Innovate', sector: 'INNOVINS' },
  { stage: 'Apply', sector: 'EDUTINS / SYSTINS / INNOVINS' },
];

export const audiences: { id: AudienceId; title: string; text: string; cta: string; to: string }[] = [
  { id: 'students', title: 'Students', text: 'Learn through structured experiences, projects and opportunities.', cta: 'Explore Opportunities', to: '/contact?audience=students' },
  { id: 'schools', title: 'Schools and Institutions', text: 'Work with TECHINS to create practical learning and student-development experiences.', cta: 'Partner With Us', to: '/contact?audience=schools' },
  { id: 'researchers', title: 'Researchers and Professionals', text: 'Collaborate on research, knowledge and projects.', cta: 'Explore Collaboration', to: '/contact?audience=researchers' },
  { id: 'organisations', title: 'Organisations and Partners', text: 'Work with TECHINS on technology, innovation, education or research initiatives.', cta: 'Start a Conversation', to: '/contact?audience=organisations' },
];

export type AudienceId = 'students' | 'schools' | 'researchers' | 'organisations';


export const joinOptions: { id: string; title: string; text: string; cta: string; to: string; note?: string }[] = [
  { id: 'students', title: 'Students', text: 'Participate in development programs, projects, research and learning opportunities.', cta: 'Explore Student Opportunities', to: '/contact?enquiry=student&subject=Student%20Opportunities' },
  { id: 'internships', title: 'Internships', text: 'Work on suitable TECHINS projects and develop practical experience.', cta: 'Enquire About Internships', to: '/contact?enquiry=internship&subject=Internship', note: 'No internship applications are currently open. Check back for upcoming opportunities.' },
  { id: 'campus-ambassador', title: 'Campus Ambassador', text: 'Represent TECHINS within your campus and contribute to student engagement and initiatives.', cta: 'Learn About the Program', to: '/contact?enquiry=internship&subject=Campus%20Ambassador' },
  { id: 'contributors', title: 'Contributors', text: 'Contribute your skills, knowledge, time or experience to suitable TECHINS work.', cta: 'Become a Contributor', to: '/contact?enquiry=other&subject=Contributor' },
  { id: 'careers', title: 'Careers', text: 'Explore professional opportunities with TECHINS as positions become available.', cta: 'Enquire About Future Roles', to: '/contact?enquiry=internship&subject=Careers' },
  { id: 'research-collaboration', title: 'Research Collaboration', text: 'Researchers and professionals can collaborate with TECHINS on suitable research and knowledge projects.', cta: 'Explore Collaboration', to: '/contact?enquiry=research&subject=Research%20Collaboration' },
];

export const enquiryTypes: { value: string; label: string }[] = [
  { value: 'general', label: 'General Enquiry' },
  { value: 'school', label: 'School / Institution Partnership' },
  { value: 'research', label: 'Research Collaboration' },
  { value: 'student', label: 'Student / Program Enquiry' },
  { value: 'internship', label: 'Internship / Opportunity' },
  { value: 'technology', label: 'Technology / Systems' },
  { value: 'innovation', label: 'Innovation / Entrepreneurship' },
  { value: 'other', label: 'Other' },
];

export const CONTACT_EMAIL = 'techins.helpdesk@gmail.com';
export const WEBSITE = 'techins.in';
export const BRAND_LINE = 'Where Learning Becomes Innovation.';

export const footerColumns: { heading: string; links: { label: string; to: string }[] }[] = [
  { heading: 'Explore', links: [
    { label: 'About', to: '/about' }, { label: 'Edutins', to: '/edutins' }, { label: 'Resins', to: '/resins' },
    { label: 'Innovins', to: '/innovins' }, { label: 'Systins', to: '/systins' }, { label: 'Courses', to: '/courses' },
  ] },
  { heading: 'Participate', links: [
    { label: 'Students', to: '/join#students' }, { label: 'Internships', to: '/join#internships' },
    { label: 'Campus Ambassador', to: '/join#campus-ambassador' }, { label: 'Contributors', to: '/join#contributors' },
    { label: 'Careers', to: '/join#careers' },
  ] },
  { heading: 'Connect', links: [
    { label: 'Contact', to: '/contact' }, { label: 'Research Collaboration', to: '/join#research-collaboration' },
    { label: 'School Partnerships', to: '/contact?enquiry=school&subject=School%20Partnership' },
  ] },
];
export const legalLabels = ['Privacy Policy', 'Terms of Use', 'Disclaimer'];
export const legalLinks: { label: string; to: string }[] = [
  { label: 'Privacy Policy', to: '/privacy' },
  { label: 'Terms of Use', to: '/terms' },
  { label: 'Disclaimer', to: '/disclaimer' },
];

/* ---------- About ---------- */
export const founder = {
  name: 'Siva K K',
  title: 'Founder and CEO, TECHINS',
  descriptor: 'Innovation Ecosystem Builder • Systems Thinker • Engineering and Technology Innovator',
  bio: [
    'Siva K K is the Founder and CEO of TECHINS, an organisation working across education, research, technology and innovation. An Electronics and Instrumentation Engineering undergraduate, he is focused on connecting learning with practical application through student development, innovation projects, research-oriented activities and technology-driven initiatives.',
    'His work spans innovation ecosystem building, IoT and embedded systems, smart automation, renewable-energy concepts, technical project development, student communities and program execution. Through TECHINS, he is developing an ecosystem where students and collaborators can learn, question, build and contribute through real-world projects, research and innovation.',
    'His approach is centred on practical learning, systems thinking, experimentation, collaboration and responsible innovation.',
  ],
  focusAreas: [
    { title: 'Education and Student Development', text: 'Practical learning, student capability development and innovation-oriented education.' },
    { title: 'Research and Applied Innovation', text: 'Research exploration, problem investigation, experimentation and practical solution development.' },
    { title: 'Technology and Smart Systems', text: 'IoT, embedded systems, automation and technology-enabled systems.' },
    { title: 'Innovation Ecosystems', text: 'Building communities, programs and collaborative environments that connect people with projects and opportunities.' },
    { title: 'Sustainability and Energy Technology', text: 'Exploring technology applications related to renewable energy, environmental systems and sustainable solutions.' },
    { title: 'Leadership and Execution', text: 'Program development, project coordination, team building and institutional collaboration.' },
  ],
  philosophy: 'Learn. Question. Build. Contribute.',
};
