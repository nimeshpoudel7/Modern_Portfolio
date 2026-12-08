// Single source of truth for identity, URLs and integrations.
// Change the domain here and everything (canonical URLs, sitemap, JSON-LD, OG) follows.
export const SITE = {
  url: 'https://nimeshpoudel.com.np',
  name: 'Nimesh Poudel',
  alternateName: 'nimeshpoudel7',
  jobTitle: 'Full-Stack & AI Engineer',
  location: { city: 'Toronto', region: 'Ontario', country: 'Canada', countryCode: 'CA' },
  email: '7.nimeshpoudel@gmail.com',
  tagline: 'I build production web platforms and the AI features inside them: typed, tested, accessible, and safe by design.',
  description:
    'Nimesh Poudel is a Full-Stack & AI Engineer in Toronto building production web platforms with TypeScript, Python, PostgreSQL and Claude-powered AI features.',
  social: {
    github: 'https://github.com/nimeshpoudel7',
    linkedin: 'https://www.linkedin.com/in/nimesh-poudel/',
  },
  // Fill these in to turn them on (see docs/LAUNCH_CHECKLIST.md). Empty = off.
  googleSiteVerification: '',
  bingSiteVerification: '',
  plausibleDomain: '',
  ga4Id: '',
};

export const NAV = [
  { href: '/projects/', label: 'Projects' },
  { href: '/blog/', label: 'Writing' },
  { href: '/about/', label: 'About' },
  { href: '/cv/', label: 'CV' },
  { href: '/contact/', label: 'Contact' },
];
