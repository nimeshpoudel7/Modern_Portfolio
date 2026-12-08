import { SITE } from '../data/site.js';
import { EDUCATION } from '../data/profile';

export const PERSON_ID = `${SITE.url}/#person`;
export const WEBSITE_ID = `${SITE.url}/#website`;

export const abs = (path: string) => new URL(path, SITE.url).href;

export const KNOWS_ABOUT = [
  'TypeScript',
  'JavaScript',
  'Python',
  'React',
  'Next.js',
  'Node.js',
  'NestJS',
  'Django',
  'FastAPI',
  'PostgreSQL',
  'Redis',
  'AWS',
  'Large language model engineering',
  'Anthropic Claude',
  'AI evaluation',
  'Multi-agent systems',
  'Web accessibility (WCAG 2.2)',
  'Real-time systems',
];

export function personSchema() {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: SITE.name,
    alternateName: SITE.alternateName,
    url: `${SITE.url}/`,
    image: abs('/nimesh-poudel.svg'),
    email: `mailto:${SITE.email}`,
    jobTitle: SITE.jobTitle,
    description: SITE.description,
    address: {
      '@type': 'PostalAddress',
      addressLocality: SITE.location.city,
      addressRegion: SITE.location.region,
      addressCountry: SITE.location.countryCode,
    },
    knowsAbout: KNOWS_ABOUT,
    alumniOf: EDUCATION.map((e) => ({ '@type': 'CollegeOrUniversity', name: e.school })),
    sameAs: Object.values(SITE.social),
  };
}

export function websiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE.url}/`,
    name: SITE.name,
    description: SITE.description,
    inLanguage: 'en-CA',
    publisher: { '@id': PERSON_ID },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: abs(item.path),
    })),
  };
}

export function graph(...nodes: object[]) {
  return { '@context': 'https://schema.org', '@graph': nodes };
}
