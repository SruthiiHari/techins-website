import { getCourse } from '@/lib/courses';

type Metadata = { title: string; description: string; noindex?: boolean };

const routes: Record<string, Metadata> = {
  '/': { title: 'TECHINS — Where Learning Becomes Innovation', description: 'TECHINS connects education, research, technology and innovation to develop knowledge, capabilities and practical solutions.' },
  '/about': { title: 'About TECHINS', description: 'Learn about the TECHINS ecosystem, its approach, founder and work across education, research, technology and innovation.' },
  '/edutins': { title: 'EDUTINS | TECHINS', description: 'Explore learning experiences, life competency education, school programmes and student development.' },
  '/resins': { title: 'RESINS | TECHINS', description: 'Explore research, knowledge development, experimentation and collaboration.' },
  '/innovins': { title: 'INNOVINS | TECHINS', description: 'Explore innovation, practical problem solving, prototypes and entrepreneurship.' },
  '/systins': { title: 'SYSTINS | TECHINS', description: 'Explore technology, automation, digital systems and practical solutions.' },
  '/courses': { title: 'Courses | TECHINS', description: 'Explore structured learning programmes for practical capability, critical thinking and future readiness.' },
  '/join': { title: 'Work With Us | TECHINS', description: 'Explore participation, student opportunities, research collaboration and future roles.' },
  '/students': { title: 'Students | TECHINS', description: 'Take part in TECHINS learning programmes, projects, workshops and research opportunities.' },
  '/internships': { title: 'Internships | TECHINS', description: 'Register your interest to hear about future internship opportunities at TECHINS.' },
  '/campus-ambassador': { title: 'Campus Ambassador | TECHINS', description: 'Represent TECHINS on your campus and help students discover learning, research and innovation opportunities.' },
  '/contributors': { title: 'Contributors | TECHINS', description: 'Contribute your knowledge, skills, time or experience to suitable TECHINS initiatives.' },
  '/careers': { title: 'Careers | TECHINS', description: 'Explore professional opportunities and share your profile for future roles at TECHINS.' },
  '/research-collaboration': { title: 'Research Collaboration | TECHINS', description: 'Collaborate with TECHINS on research, technical projects, publications and student mentorship.' },
  '/contact': { title: 'Contact | TECHINS', description: 'Contact TECHINS about learning, projects, partnerships, research or other enquiries.' },
  '/privacy': { title: 'Privacy Policy | TECHINS', description: 'Draft information about how TECHINS handles website enquiries.', noindex: true },
  '/terms': { title: 'Terms of Use | TECHINS', description: 'Draft terms for visiting and using the TECHINS website.', noindex: true },
  '/disclaimer': { title: 'Disclaimer | TECHINS', description: 'Draft information about the scope of TECHINS website content.', noindex: true },
};

export function getRouteMetadata(pathname: string): Metadata {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (Object.prototype.hasOwnProperty.call(routes, path)) return routes[path];
  if (path.startsWith('/courses/')) {
    const course = getCourse(path.slice('/courses/'.length));
    if (course) return { title: course.name + ' | TECHINS', description: course.short };
  }
  return { title: 'Page Not Found | TECHINS', description: 'Find your way back to TECHINS.', noindex: true };
}

export function applyRouteMetadata(pathname: string) {
  const path = pathname.replace(/\/+$/, '') || '/';
  const metadata = getRouteMetadata(path);
  document.title = metadata.title;
  const putMeta = (attribute: 'name' | 'property', key: string, value: string) => {
    let element = document.querySelector<HTMLMetaElement>('meta[' + attribute + '="' + key + '"]');
    if (!element) {
      element = document.createElement('meta');
      element.setAttribute(attribute, key);
      document.head.appendChild(element);
    }
    element.content = value;
  };
  putMeta('name', 'description', metadata.description);
  putMeta('property', 'og:title', metadata.title);
  putMeta('property', 'og:description', metadata.description);
  putMeta('name', 'twitter:title', metadata.title);
  putMeta('name', 'twitter:description', metadata.description);
  // Never remove other robots directives (for example, staging exclusions).
  let routeRobots = document.querySelector<HTMLMetaElement>('meta[data-techins-route-robots]');
  if (metadata.noindex) {
    if (!routeRobots) {
      routeRobots = document.createElement('meta');
      routeRobots.name = 'robots';
      routeRobots.setAttribute('data-techins-route-robots', '');
      document.head.appendChild(routeRobots);
    }
    routeRobots.content = 'noindex, follow';
  } else routeRobots?.remove();
  const canonical = 'https://techins.in' + path;
  putMeta('property', 'og:url', canonical);
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }
  link.href = canonical;
}
