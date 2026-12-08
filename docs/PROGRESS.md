# Progress

## Done (Dec 8, 2026): first full build, branch `portfolio-v2`

**Privacy fixes (CLAUDE.md §2.4)**
- The old 2021 template has been removed from this branch: no date of birth, no phone number, no "Bako" template meta tags, no `contact.php`, no lorem ipsum. Keep the old site on a `legacy-2021` branch (see LAUNCH_CHECKLIST step 1).
- The old deployment at `portfolio-aslg.onrender.com` still shows the date of birth. Taking it down is a manual step (LAUNCH_CHECKLIST step 1.5).

**Site (Astro 7, static, about 4 KB of JavaScript)**
- Pages: `/`, `/about/`, `/projects/` (keyboard-accessible filter), 4 case studies (`handshape`, `enhancefund`, `stockbot`, `grocery`), `/blog/` + 8 articles, `/cv/` (print to PDF), `/contact/`, `/uses/`, `/now/`, `/404`, `/rss.xml`, sitemap, robots.txt.
- Redirect stubs for the old URLs: `/works-2.html` and `/work-single.html` → `/projects/` (noindex + canonical).
- SEO:
  - unique title, description and canonical on every page; OG and Twitter cards; a generated 1200×630 social image for every page.
  - JSON-LD: Person (`#person`, with sameAs), WebSite, ProfilePage, AboutPage, ContactPage, CollectionPage, Blog, BlogPosting, CreativeWork/SoftwareSourceCode, and BreadcrumbList on every inner page.
  - Content schemas enforce title ≤ 60 characters and description 120–160 at build time.
- Diagrams: an accessible SVG component (`Flow.astro`) with a title and description for screen readers.
- Light/dark theme (follows the system setting, with a toggle), skip link, visible focus, reduced motion, print stylesheet for the CV.

**Content.** Every fact was checked against the source code (Handshape on `D:\asign-platform`, EnhanceFund, Stockbot, Grocery and the other repos on GitHub):
- 4 case studies, with real numbers only (eval results from the recorded Claude Sonnet 5.5 run, test counts from the project notes).
- 8 articles (1,500–2,500 words each). The SQL in the Postgres article was run against a real Postgres engine (PGlite). The amortization code in the pricing article was run, and it found a real overcharge in EnhanceFund's formula, which the article and case study describe.
- docs: KEYWORDS, LAUNCH_CHECKLIST (with ready-to-paste GitHub/LinkedIn copy), SEO_REPORT, OPEN_QUESTIONS.

**Quality: verified locally**
- `astro check`: 0 errors, 0 warnings.
- `html-validate`: 0 errors across 23 pages.
- Internal links: 609 checked, 0 broken.
- Playwright + axe (WCAG 2.2 AA), all pages × light/dark × desktop/mobile, plus keyboard (skip link, project filter, theme toggle) and SEO checks (one h1, canonical, valid JSON-LD): **92/92 pass**.
- Lighthouse (mobile) on home, projects, a case study, an article and the CV: **100 / 100 / 100 / 100** (Performance / Accessibility / Best Practices / SEO), LCP about 0.76 s, CLS 0.

**CI**
- `.github/workflows/deploy.yml`: build, HTML check, link check, deploy to GitHub Pages on push to `master`.
- `.github/workflows/quality.yml`: the full quality suite on every PR and push.

## Next (needs Nimesh)

1. Push `portfolio-v2`, merge it, and enable Pages + DNS (LAUNCH_CHECKLIST steps 1–2).
2. Fill in `docs/OPEN_QUESTIONS.md`: work history from LinkedIn, Lambton program, headshot.
3. Search Console + Bing, then GitHub/LinkedIn profile updates (LAUNCH_CHECKLIST steps 2–3).
4. Cross-post the articles with canonical URLs, one or two a week (step 4).

## Next (engineering)

- Write the next articles from `docs/KEYWORDS.md` (RLS multi-tenancy, transactional outbox, PII redaction).
- After 2–4 weeks of Search Console data, rewrite titles and descriptions for pages with high impressions and low click-through.
