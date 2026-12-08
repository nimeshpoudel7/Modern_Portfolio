import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { SITE } from '../../data/site.js';

// One 1200×630 social image per page, generated at build time.
const require = createRequire(import.meta.url);
const font = (w: number) => readFileSync(require.resolve(`@fontsource/inter/files/inter-latin-${w}-normal.woff`));
const fonts = [
  { name: 'Inter', data: font(400), weight: 400 as const, style: 'normal' as const },
  { name: 'Inter', data: font(700), weight: 700 as const, style: 'normal' as const },
  { name: 'Inter', data: font(800), weight: 800 as const, style: 'normal' as const },
];

type Card = { title: string; kicker: string };

const STATIC: Record<string, Card> = {
  default: { title: `${SITE.name}: ${SITE.jobTitle}`, kicker: 'Toronto, Canada' },
  home: { title: 'Production web platforms and the AI features inside them', kicker: SITE.jobTitle },
  about: { title: 'About Nimesh Poudel', kicker: SITE.jobTitle },
  projects: { title: 'Projects & case studies', kicker: 'AI · Full-stack · Fintech · Accessibility' },
  blog: { title: 'Writing on AI engineering, Postgres and full-stack', kicker: 'Technical articles' },
  cv: { title: 'Nimesh Poudel: CV', kicker: SITE.jobTitle },
  contact: { title: 'Work with Nimesh Poudel', kicker: 'Contact' },
  uses: { title: 'What I use to build', kicker: 'Uses' },
  now: { title: 'What I am working on now', kicker: 'Now' },
};

export const getStaticPaths = (async () => {
  const projects = await getCollection('projects');
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return [
    ...Object.entries(STATIC).map(([slug, card]) => ({ params: { slug }, props: card })),
    ...projects.map((p) => ({ params: { slug: `projects/${p.id}` }, props: { title: p.data.title, kicker: 'Case study' } })),
    ...posts.map((p) => ({ params: { slug: `blog/${p.id}` }, props: { title: p.data.title, kicker: 'Article' } })),
  ];
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const { title, kicker } = props as Card;
  const svg = await satori(
    {
      type: 'div',
      props: {
        style: {
          width: '1200px',
          height: '630px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px',
          background: 'linear-gradient(135deg, #0b1f1d 0%, #0b6e66 100%)',
          color: '#fff',
          fontFamily: 'Inter',
        },
        children: [
          {
            type: 'div',
            props: {
              style: { display: 'flex', alignItems: 'center', gap: '20px' },
              children: [
                {
                  type: 'div',
                  props: {
                    style: { display: 'flex', alignItems: 'center', justifyContent: 'center', width: '72px', height: '72px', borderRadius: '18px', background: '#fff', color: '#0b6e66', fontSize: '30px', fontWeight: 800 },
                    children: 'NP',
                  },
                },
                { type: 'div', props: { style: { fontSize: '30px', fontWeight: 700, opacity: 0.9 }, children: kicker } },
              ],
            },
          },
          {
            type: 'div',
            props: {
              style: { fontSize: title.length > 60 ? '54px' : '66px', fontWeight: 800, lineHeight: 1.1, letterSpacing: '-2px', maxWidth: '1050px' },
              children: title,
            },
          },
          {
            type: 'div',
            props: {
              style: { display: 'flex', justifyContent: 'space-between', fontSize: '28px', opacity: 0.85 },
              children: [
                { type: 'div', props: { children: `${SITE.name} · ${SITE.jobTitle}` } },
                { type: 'div', props: { children: new URL(SITE.url).host } },
              ],
            },
          },
        ],
      },
    },
    { width: 1200, height: 630, fonts },
  );
  const png = new Resvg(svg).render().asPng();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
