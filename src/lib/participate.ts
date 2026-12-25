export type ParticipateId =
  | 'students'
  | 'internships'
  | 'campus-ambassador'
  | 'contributors'
  | 'careers'
  | 'research-collaboration';

export type ParticipateListSection = {
  title: string;
  items: string[];
};

export type ParticipatePageData = {
  id: ParticipateId;
  path: `/${ParticipateId}`;
  eyebrow: string;
  heading: string;
  intro: string;
  statusBanner?: string;
  image: {
    src: string;
    alt: string;
    objectPosition: string;
  };
  whoItIsFor: string;
  whatYouCanDo?: ParticipateListSection;
  openPositions?: string;
  howItWorks?: string;
  formId: ParticipateId;
};

export const participatePages: Record<ParticipateId, ParticipatePageData> = {
  students: {
    id: 'students',
    path: '/students',
    eyebrow: 'Participate • Students',
    heading: 'Learn, build and explore with TECHINS',
    intro: 'Take part in learning programmes, projects and research that help you turn curiosity into practical skill.',
    image: {
      src: '/images/participate/students.webp',
      alt: 'School and college students collaborating around a hands-on engineering and science project at a table',
      objectPosition: '50% 26%',
    },
    whoItIsFor: 'School and college students from any stream.',
    whatYouCanDo: {
      title: 'What you can do',
      items: [
        'Join learning and life competency programmes.',
        'Work on technical, research and innovation projects.',
        'Attend workshops, events and competitions.',
      ],
    },
    howItWorks: 'Share your interests, TECHINS reviews them, and you are contacted when a relevant opportunity is available.',
    formId: 'students',
  },

  internships: {
    id: 'internships',
    path: '/internships',
    eyebrow: 'Participate • Internships',
    heading: 'Gain practical experience on real work',
    intro: 'Work on suitable TECHINS projects and apply what you have learned.',
    statusBanner: 'No internship applications are currently open. Register your interest to hear about future opportunities.',
    image: {
      src: '/images/participate/internships.webp',
      alt: 'An intern working at a laptop alongside an engineering mentor in a bright workspace',
      objectPosition: '50% 24%',
    },
    whoItIsFor: 'College students and recent graduates.',
    formId: 'internships',
  },

  'campus-ambassador': {
    id: 'campus-ambassador',
    path: '/campus-ambassador',
    eyebrow: 'Participate • Campus Ambassador',
    heading: 'Represent TECHINS on your campus',
    intro: 'Help students on your campus discover learning, research and innovation opportunities.',
    image: {
      src: '/images/participate/campus-ambassador.webp',
      alt: 'A student campus ambassador speaking with fellow students on a college campus',
      objectPosition: '50% 22%',
    },
    whoItIsFor: 'Currently enrolled college students who enjoy organising and communicating.',
    whatYouCanDo: {
      title: 'Responsibilities',
      items: [
        'Share announcements with students on your campus.',
        'Help organise events and student activities.',
        'Bring student feedback and connect interested students with TECHINS.',
      ],
    },
    formId: 'campus-ambassador',
  },

  contributors: {
    id: 'contributors',
    path: '/contributors',
    eyebrow: 'Participate • Contributors',
    heading: 'Share your skills with TECHINS',
    intro: 'Contribute knowledge, time or experience to suitable TECHINS work.',
    image: {
      src: '/images/participate/contributors.webp',
      alt: 'A diverse group of students, educators and professionals planning together at a whiteboard and table',
      objectPosition: '50% 26%',
    },
    whoItIsFor: 'Students, educators, professionals and volunteers.',
    whatYouCanDo: {
      title: 'Ways to contribute',
      items: [
        'Technology',
        'Content and curriculum',
        'Design',
        'Mentoring',
        'Events',
        'Outreach',
      ],
    },
    howItWorks: 'Tell us what you can offer, TECHINS matches it to suitable work, and scope and credit are agreed before starting.',
    formId: 'contributors',
  },

  careers: {
    id: 'careers',
    path: '/careers',
    eyebrow: 'Participate • Careers',
    heading: 'Build your career with TECHINS',
    intro: 'Professional opportunities will be listed here as positions become available.',
    statusBanner: 'No openings are listed at present.',
    image: {
      src: '/images/participate/careers.webp',
      alt: 'Members of the TECHINS team collaborating in their everyday workspace with laptops and notebooks',
      objectPosition: '50% 25%',
    },
    whoItIsFor: 'Professionals interested in future roles across education, research, technology and innovation at TECHINS.',
    openPositions: 'No openings are listed at present.',
    formId: 'careers',
  },

  'research-collaboration': {
    id: 'research-collaboration',
    path: '/research-collaboration',
    eyebrow: 'Participate • Research Collaboration',
    heading: 'Research with TECHINS',
    intro: 'Researchers and professionals can collaborate on suitable research and knowledge projects.',
    image: {
      src: '/images/participate/research-collaboration.webp',
      alt: 'Researchers examining an experiment and data charts together on a laboratory bench',
      objectPosition: '50% 24%',
    },
    whoItIsFor: 'Faculty, researchers, research scholars and industry professionals.',
    whatYouCanDo: {
      title: 'Ways to collaborate',
      items: [
        'Joint research',
        'Technical projects',
        'Publications',
        'Student mentorship',
        'Guest sessions',
      ],
    },
    howItWorks: 'Send a proposal, discuss scope, agree roles, authorship and data handling, then begin.',
    formId: 'research-collaboration',
  },
};
