// Facts about Nimesh. Only verified information goes here (see docs/OPEN_QUESTIONS.md).

export interface Education {
  school: string;
  detail: string;
  place: string;
  period?: string;
}

export const EDUCATION: Education[] = [
  {
    school: 'Lambton College',
    detail: 'Studies in Toronto, including a work-integrated learning (WIL) term',
    place: 'Toronto, Ontario',
  },
  {
    school: 'London Metropolitan University',
    detail: 'BSc (Hons) Computing, delivered at Islington College',
    place: 'Kathmandu, Nepal',
  },
];

export interface Role {
  title: string;
  company: string;
  place: string;
  period: string;
  points: string[];
}

// Work history: copy from LinkedIn (docs/OPEN_QUESTIONS.md). The CV hides this section while it is empty.
export const EXPERIENCE: Role[] = [];

export const CERTIFICATIONS = [
  'Data Analysis Using Python (IBM)',
  'Programming for Everybody: Getting Started with Python',
  'Python Data Structures',
  'JavaScript ES6',
  'AWS Big Data',
];

export const SKILLS: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'Java', 'SQL'] },
  { group: 'Front end', items: ['React 19', 'Next.js 15', 'React Native', 'Vite', 'Astro', 'Tailwind CSS'] },
  { group: 'Back end', items: ['Node.js', 'NestJS', 'Fastify', 'Express', 'Django & DRF', 'FastAPI', 'WebSockets'] },
  { group: 'Data', items: ['PostgreSQL 16', 'pgvector', 'Row-Level Security', 'Drizzle ORM', 'Redis', 'BullMQ', 'SQLite', 'MongoDB'] },
  {
    group: 'AI engineering',
    items: ['Anthropic Claude', 'OpenAI', 'Structured outputs', 'Tool use & multi-agent loops', 'Evals in CI', 'RAG', 'Speech-to-text', 'PII redaction'],
  },
  { group: 'Cloud & delivery', items: ['AWS', 'Terraform', 'Docker', 'GitHub Actions', 'Railway', 'Vercel', 'OpenTelemetry', 'Sentry'] },
  { group: 'Quality', items: ['Vitest', 'Playwright', 'axe-core', 'k6', 'pytest / Django tests', 'WCAG 2.2 AA', 'EN/FR i18n'] },
  { group: 'Payments & media', items: ['Stripe', 'LiveKit video', 'FFmpeg'] },
];
