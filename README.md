# nimeshpoudel.com.np

Personal site of **Nimesh Poudel**, Full-Stack & AI Engineer in Toronto. It has case studies, technical writing and a CV.

Built with [Astro](https://astro.build): static HTML, almost no JavaScript, accessible to WCAG 2.2 AA, with SEO built in (JSON-LD, sitemap, RSS, generated social images).

## Run it

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # type-check + static build into dist/
npm run preview    # serve dist/
```

## Quality checks (the same ones CI runs)

```bash
npm run test:html   # HTML validation
npm run test:links  # every internal link and asset resolves
npm run test:a11y   # Playwright + axe (WCAG 2.2 AA) on every page, light + dark, desktop + mobile; keyboard + SEO checks
npm run lighthouse  # Lighthouse CI: Performance ≥ 95, Accessibility / Best Practices / SEO = 100
npm run qa          # all of the above
```

Locally, Playwright and Lighthouse can use an installed Chrome: `CHROME_PATH=/path/to/chrome npm run qa`.

## Where things live

| What | Where |
|---|---|
| Name, domain, social links, analytics IDs | `src/data/site.js` |
| Education, work history, skills, certifications | `src/data/profile.ts` |
| Case studies | `src/content/projects/*.mdx` |
| Articles | `src/content/blog/*.mdx` |
| SEO tags / JSON-LD | `src/components/SEO.astro`, `src/lib/schema.ts` |
| Social images (generated at build) | `src/pages/og/[...slug].png.ts` |
| Diagrams | `src/components/Flow.astro` |

The content schemas (`src/content.config.ts`) enforce SEO rules at build time: titles ≤ 60 characters, descriptions 120–160.

## Deploy

GitHub Actions builds and deploys to GitHub Pages on every push to `master` (`.github/workflows/deploy.yml`). Custom domain: `public/CNAME`. Launch steps: `docs/LAUNCH_CHECKLIST.md`.

## Docs

- `CLAUDE.md`: the build brief
- `docs/PROGRESS.md`: what's done and what's next
- `docs/OPEN_QUESTIONS.md`: facts still to confirm
- `docs/KEYWORDS.md`: target searches per page
- `docs/LAUNCH_CHECKLIST.md`: DNS, Search Console, GitHub/LinkedIn copy
- `docs/SEO_REPORT.md`: weekly tracking template
