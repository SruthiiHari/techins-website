export type Course = {
  slug: string; name: string; official: string; tagline: string; short: string;
  audience: string; cardAudience: string; levels: string; focus: string[]; outcomes: string[]; outcome: string; journey?: string[];
};

export const coursesIntro = {
  label: 'TECHINS — COURSES',
  heading: 'Learning designed for real life, not just certificates.',
  description: 'TECHINS courses are designed to develop knowledge, practical capability, critical thinking and future readiness through structured learning, application and real-world work.',
  line: 'Explore a course. Build a capability. Create something useful.',
};

export const courses: Course[] = [
  {
    slug: 'lifewise', name: 'LIFEWISE', official: 'LIFEWISE — Life Competency Programme', tagline: 'Know life. Handle life. Build your life.',
    short: 'A practical learning programme that helps students develop the knowledge, judgement and everyday capabilities needed to handle real-life situations, responsibilities and decisions.',
    audience: 'School Students • College Students', cardAudience: 'School • College', levels: 'Basic • Advanced',
    focus: ['Life and personal responsibility', 'Financial awareness', 'Safety and emergency awareness', 'Civic sense and citizenship', 'Communication and decision-making', 'Time and self-management', 'Digital responsibility', 'Real-world knowledge', 'Independent thinking', 'Future readiness'],
    outcomes: ['understand essential real-life concepts', 'make more informed everyday decisions', 'handle basic personal and practical responsibilities', 'recognise common safety and digital risks', 'understand basic financial and civic responsibilities', 'communicate and interact responsibly', 'manage time, priorities and personal responsibilities', 'connect knowledge with real-life situations', 'demonstrate greater independence in practical situations'],
    outcome: 'A more independent, responsible and life-ready learner.',
  },
  {
    slug: 'aially', name: 'AIALLY', official: 'AIALLY — AI as an Ally', tagline: 'Learn with AI. Think beyond AI.',
    short: 'A practical AI programme that teaches students how to use artificial intelligence intelligently, critically and responsibly for learning, productivity, research, creativity and future work.',
    audience: 'School Students • College Students', cardAudience: 'School • College', levels: 'Basic • Advanced',
    focus: ['AI fundamentals', 'Generative AI', 'AI for learning', 'AI for productivity', 'Prompting and interaction', 'Research with AI', 'Verification and critical evaluation', 'Responsible AI use', 'AI-assisted problem solving', 'AI workflows and applications'],
    outcomes: ['understand the fundamentals and practical uses of AI', 'use AI to improve understanding rather than simply obtain answers', 'create effective prompts and instructions', 'use AI for learning, revision and productivity', 'verify AI-generated information', 'recognise AI limitations and errors', 'use AI responsibly', 'apply AI to research, creativity and problem solving', 'develop useful AI-assisted workflows', 'understand how AI is changing academic and professional work'],
    outcome: 'An AI-enabled learner who can use AI without becoming dependent on it.',
  },
  {
    slug: 'foundation-x', name: 'FOUNDATION X', official: 'FOUNDATION X — Real-World Learning Programme', tagline: 'From textbook concepts to real-world understanding.',
    short: 'A school-focused learning experience that connects classroom concepts with real-life objects, situations, systems and problems.',
    audience: 'School Students — Classes VI–IX', cardAudience: 'Classes VI–IX', levels: 'Basic • Advanced',
    focus: ['Real-life application of academic concepts', 'Observation', 'Questioning', 'Scientific thinking', 'Concept connection', 'Practical activities', 'Everyday systems', 'Cross-subject thinking', 'Problem identification', 'Future thinking'],
    outcomes: ['identify academic concepts in everyday situations', 'explain how classroom knowledge is applied in real life', 'observe familiar objects and systems scientifically', 'ask meaningful questions', 'connect concepts across subjects', 'apply classroom knowledge to practical situations', 'analyse familiar objects and systems from multiple perspectives', 'communicate observations and conclusions', 'develop curiosity beyond the textbook', 'recognise how knowledge can be used to understand real problems'],
    outcome: 'An applied learner who can see beyond the textbook.',
  },
  {
    slug: 'concept-to-clarity', name: 'CONCEPT TO CLARITY', official: 'CONCEPT TO CLARITY — Young Innovator Development Programme', tagline: 'Think. Question. Research. Build. Communicate.',
    short: 'A structured development programme that transforms curiosity into practical problem-solving, research and innovation capability.',
    audience: 'Selected School Students', cardAudience: 'Selected School Students', levels: 'Basic • Advanced',
    focus: ['Critical thinking', 'Problem identification', 'Questioning', 'Research', 'Systems thinking', 'Idea generation', 'Design', 'Prototyping', 'Testing', 'Communication', 'Teamwork', 'Leadership', 'Responsible innovation'],
    journey: ['Think', 'Question', 'Research', 'Imagine', 'Design', 'Build', 'Test', 'Communicate', 'Lead', 'Impact'],
    outcomes: ['identify and define real-world problems', 'question assumptions', 'conduct basic structured research', 'distinguish evidence from assumptions', 'analyse problems systematically', 'generate and compare possible solutions', 'design and develop practical solutions', 'test and improve ideas', 'document their development process', 'communicate their problem, method and solution', 'work effectively within a team', 'demonstrate initiative and responsible innovation'],
    outcome: 'A problem-solving innovator capable of turning questions into practical solutions.',
  },
  {
    slug: 'unlock', name: 'UNLOCK', official: 'UNLOCK — Unlocking the Future You', tagline: 'Know yourself. Explore possibilities. Build your path.',
    short: 'A future-readiness programme that helps students understand themselves, explore education and career possibilities, identify capability gaps and build a practical personal pathway.',
    audience: 'School Students • College Students', cardAudience: 'School • College', levels: 'Basic • Advanced',
    focus: ['Self-understanding', 'Interests and strengths', 'Skills and capabilities', 'Education pathways', 'Career exploration', 'Future opportunities', 'Skill-gap identification', 'Goal setting', 'Personal development', 'Career planning', 'Future pathway development'],
    outcomes: ['identify personal interests and strengths', 'understand the difference between interests, skills, qualifications and careers', 'explore education and career possibilities', 'investigate what different pathways require', 'identify relevant skills and knowledge', 'recognise personal capability gaps', 'create short-, medium- and long-term goals', 'plan learning and skill development', 'evaluate possible future pathways', 'create a personal future-development roadmap'],
    outcome: 'A future-ready individual with a clearer direction and actionable pathway.',
  },
];
export const getCourse = (slug?: string) => courses.find((c) => c.slug === slug);
