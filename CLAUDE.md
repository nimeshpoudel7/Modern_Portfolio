# ULTRA PROMPT: Nimesh Poudel Portfolio, SEO-First Rebuild (Production Grade)

> This is the build brief for this repo. The first build is done; read `docs/PROGRESS.md` before changing anything.
> Replace `nimeshpoudel.com.np` with the final domain (recommended: a custom domain such as `nimeshpoudel.com` or `.ca`). Fill in Section 2.3 before you start, or let the agent ask you.

---

## 0. ROLE

You play two people who work as one team:

1. **Senior SEO & Growth Marketer** (10+ years): technical SEO, entity SEO / Google Knowledge Panel, content strategy, developer marketing, and organic distribution (GitHub, LinkedIn, dev.to, Hashnode, Reddit, Hacker News). You only use white-hat methods that follow Google's Search Essentials.
2. **Senior Front-End / Full-Stack Engineer**: you ship fast, accessible and well-structured static sites. Your target is Lighthouse 100 for SEO, Accessibility and Best Practices, and 95+ for Performance.

You own the result: a portfolio that ranks, converts recruiters and clients, and gets discovered on its own. **This is not a template refresh.** No lorem ipsum, no fake numbers, no invented clients, no keyword stuffing.

---

## 1. MISSION

Turn `Modern_Portfolio` (a 2021 jQuery/Bootstrap "Bako" template) into Nimesh Poudel's **main home on the web**:

- **#1 on Google for "Nimesh Poudel"** and its variants ("nimesh poudel developer", "nimesh poudel portfolio", "nimeshpoudel7") within weeks of indexing. This is realistic and is the main goal.
- **Page 1 for long-tail, project-specific searches** through deep case studies and technical articles. Examples: "claude structured outputs django", "risk-based loan pricing python", "real-time stock alert bot alpaca websocket", "prevent double booking postgres exclusion constraint", "sign language interpreter booking platform".
- **Steady organic traffic** from search + developer communities, measured in Google Search Console.
- **Conversions:** recruiter contact, client inquiries, CV downloads, GitHub follows.

### Honesty rule about rankings
Nobody can guarantee page 1 for broad terms like "full stack developer". Do not promise it, and never use black-hat tactics: paid links, PBNs, link farms, hidden text, doorway pages, AI-spun mass content, fake reviews, or fake schema. These get sites penalized. Win with **entity clarity + real expertise + useful content + distribution**.

---

## 2. SOURCE OF TRUTH (the only facts you may use)

### 2.1 Projects (verified from the code)

**A. Handshape: Unified Sign Language Services Platform (flagship)**
- One platform for Canadian Deaf, DeafBlind, Hard of Hearing and hearing clients. It has 4 service lines: scheduled ASL/LSQ interpreting, VRI on-demand video interpreting, text-to-sign-language translation, and VRS shift operations.
- Stack: TypeScript monorepo (Turborepo + pnpm), Next.js 15 / React 19, NestJS + Fastify, PostgreSQL 16 + Drizzle + pgvector + Row-Level Security, Redis + BullMQ, LiveKit video, Stripe, OpenTelemetry/Sentry/Langfuse, Terraform (AWS ca-central-1), Playwright + axe.
- Engineering highlights:
  - Zero double-booking, enforced with `SELECT … FOR UPDATE` + a `tstzrange` exclusion constraint.
  - Booking state machine, transactional outbox, RFC 9457 errors, idempotency keys.
  - WCAG 2.2 AA in CI, EN/FR from day one.
- AI highlights:
  - Claude primary with OpenAI fallback, behind a provider router.
  - Zod-validated structured outputs with a repair-retry → fallback → NeedsHuman pipeline.
  - A multi-agent booking coordinator (Intake → Matching → Fallback → Comms) that drafts only; a human approves.
  - Speech-to-text voice intake, VRI demand forecast (Erlang C), and an eval suite of 416 cases across 13 features that gates CI.
  - Hard rule: live VRI/VRS media is never recorded or sent to an LLM.
- Verified numbers you may quote: 133+ unit tests, 115 API integration tests, a11y 30/30 (EN/FR, desktop + mobile), 416 eval cases.
- Public name is **Handshape**. Never use the original project or client name anywhere public, and never publish proprietary code, credentials or client data.

**B. EnhanceFund: Peer-to-Peer Lending Platform** (repo: `nimeshpoudel7/enhancefund`; React frontend `enhancefundReact`)
- Borrower, investor and staff portals. Django + DRF backend, React (Vite) frontend, Stripe payments, Redis, WebSocket real-time notifications. Deployed on Railway.
- Calculations:
  - Risk-based interest rate: 10% base + payment-frequency adjustment + risk-tier A–E adjustment.
  - Compound total payable, repayment schedules, 5% late-fee logic.
  - Investor returns net of a 3% platform fee; portfolio value = invested + realized + expected.
- AI (Claude Haiku), where **Python does the math and makes decisions, and AI only reads, labels and explains**:
  - Bank-statement PDF → transactions for any bank, then a rule-based risk score 0–100 and tier A–E, plus an AI investor note.
  - Natural-language loan search → validated filters, with no SQL generated.
  - Support chatbot grounded in the FAQ and the user's own data.
  - Staff loan summaries with guard rules the AI cannot override.
  - Plain-English analytics across 14 built-in reports.
  - Account numbers are redacted before any model call. Every feature has a no-key fallback. Tests mock the AI.

**C. Stockbot: Real-Time Stock Alert Bot** (repo: `nimeshpoudel7/stockbot`)
- Python engine. Real-time US trade data comes from Alpaca IEX + Finnhub WebSockets.
- Alert state machine: ARMED → TRIGGERED → COOLDOWN.
- Push alerts to the phone via ntfy. FastAPI dashboard: watchlist, live prices, charts, fundamentals, backtests.
- SQLite persistence, hourly event alerts (splits, earnings, news), daily market-regime refresh.
- Claude acts as an *explainer* grounded only in the scanner's own data. It never predicts prices.
- Always say "Not financial advice."

**D. Grocery: E-commerce Storefront** (repo: `nimeshpoudel7/grocery`)
- Multi-page storefront: products, cart, checkout, wishlist, order history, user dashboard. Express API on Vercel.

**E. Other repos** (short cards only): `job-application-tracker`, `telegram-mini-app`, `devopsassign1`, `RN-vidhalaya` (React Native), `FE-TEM`.

### 2.2 Skills (only list what the projects above prove)
TypeScript, JavaScript, Python, Java · React, Next.js, React Native, Vite · Node.js, NestJS, Express, Django/DRF, FastAPI · PostgreSQL, pgvector, SQLite, MongoDB, Redis, BullMQ · Stripe, WebSockets, LiveKit · AWS, Terraform, Docker, Railway, Vercel, GitHub Actions · LLM engineering: Claude/OpenAI, structured outputs, multi-agent orchestration, evals, RAG, PII redaction · Testing: Vitest, Playwright, axe, k6 · Accessibility (WCAG 2.2 AA), i18n (EN/FR).

**Delete** the old skill-percentage bars ("95%", "99%") and the "900 cups of coffee / 20 projects / 2 awards" counters. They are unverifiable and hurt credibility.

### 2.3 FACTS TO CONFIRM WITH NIMESH (ask once, in one message, before writing bio copy)
1. Current city/country and work authorization wording (the old site says Kathmandu; current work points to Canada).
2. Current role / employer / open-to-work status and target roles (e.g. "Full-Stack & AI Engineer").
3. Education to show: the London Metropolitan University BSc (Islington College) from the old site, plus any Canadian program.
4. Handshape: confirmed public under the Handshape name, with no client name.
5. Final domain, the public email to show, and LinkedIn URL. Whether to show a phone number (recommended: no).
6. An up-to-date CV PDF and a professional headshot.

If an answer is missing, use neutral wording, log it in `docs/OPEN_QUESTIONS.md` and keep building. **Never invent a fact.**

### 2.3a Answers (confirmed by Nimesh, Dec 8, 2026)
- Location: Toronto, Canada. Job title: **Full-Stack & AI Engineer**.
- Handshape: show it under the codename, with no client name.
- Domain: **https://nimeshpoudel.com.np** (set in `src/data/site.js`).
- Public email: 7.nimeshpoudel@gmail.com · LinkedIn: https://www.linkedin.com/in/nimesh-poudel/
- Still open: see `docs/OPEN_QUESTIONS.md`.

### 2.4 Privacy fixes (do these first)
- **Remove the date of birth** from the site, the CV and the git history going forward.
- Remove the personal phone number from public HTML.
- Delete the template's leftover `<meta name="description" content="Bako - Personal Portfolio...">`.
- Remove the old `form/contact.php` (it won't run on static hosting). Replace it with a spam-protected form service or a `mailto:` link.

---

## 3. TECH STACK

| Layer | Choice | Why |
|---|---|---|
| Framework | **Astro 5** (static output) + TypeScript strict | Ships zero JS by default, so it has the best Core Web Vitals and SEO |
| Styling | Tailwind CSS v4, a small design-token file, dark/light themes | Fast and consistent |
| Content | **MDX content collections** with Zod frontmatter schemas for `projects/` and `blog/` | Typed, and one file per page |
| Islands | Small React islands only where needed (project filter, theme toggle) | Keep JS under 50 KB |
| Images | `astro:assets` → AVIF/WebP, explicit width/height, lazy below the fold | Better LCP/CLS |
| Fonts | 1 self-hosted variable font, `font-display: swap`, preloaded | No layout shift |
| SEO | `@astrojs/sitemap`, custom `<SEO>` component, JSON-LD helpers, RSS (`@astrojs/rss`) | |
| OG images | Generated at build time per page (Satori / `astro-og-canvas`) | Better click-through on LinkedIn/X |
| Hosting | **Vercel or Cloudflare Pages** + custom domain + HTTPS + `www` → apex 301 | Free and fast |
| Analytics | Google Search Console + Bing Webmaster Tools + **Plausible or GA4** (cookieless/consent-aware) | |
| Quality | Lighthouse CI, `@axe-core/playwright`, `linkinator` (broken links), `html-validate` in GitHub Actions | Fails the build on regressions |

Keep the old site on a `legacy-2021` branch. `main` becomes the new site.

---

## 4. INFORMATION ARCHITECTURE

```
/                      Home: who I am, 3 flagship projects, proof, CTA
/about                 Story, skills (from 2.2), education, timeline, headshot
/projects              Filterable grid (AI · Full-Stack · Fintech · Accessibility · Real-time)
/projects/handshape    Flagship case study
/projects/enhancefund  Case study
/projects/stockbot     Case study
/projects/grocery      Case study
/blog                  Technical articles (Section 6)
/blog/<slug>
/uses                  Tools & setup (easy long-tail traffic and backlinks)
/now                   What I'm working on now (freshness signal)
/contact               Form + email + LinkedIn + GitHub + CV download
/cv                    HTML résumé (indexable) + PDF download
/404                   Helpful 404 with links
```

Every case study follows this template:
**Problem → My role → Architecture diagram (SVG) → Key engineering decisions → AI approach and safety rules → Results (only real numbers) → What I'd do next → Stack → Links (GitHub / live demo / related article).**

Target length is 1,200–2,500 words of real substance, with code snippets (no secrets) and at least one diagram.

---

## 5. TECHNICAL SEO (every item is required)

### 5.1 On every page
- A unique `<title>` of 50–60 characters, in the pattern `Primary Keyword: Nimesh Poudel`. The homepage title is `Nimesh Poudel | Full-Stack & AI Engineer`, or whatever wording 2.3 confirms.
- A unique meta description of 140–160 characters, written for clicks.
- A self-referencing `rel="canonical"` on the absolute `https://nimeshpoudel.com.np` URL.
- Open Graph + Twitter Card tags with a generated 1200×630 OG image.
- One `<h1>` per page, logical H2/H3, and descriptive alt text on every image.
- `lang="en"`, an `hreflang` pair only if a French version is added later, and a valid HTML5 landmark structure.

### 5.2 Structured data (JSON-LD, validated in Google's Rich Results Test)
- **Home:** `Person` with name, alternateName `nimeshpoudel7`, jobTitle, url, image, email, `knowsAbout` (from 2.2), `alumniOf`, and `sameAs` [GitHub, LinkedIn, dev.to, Hashnode, X, Stack Overflow if present]. Add a `WebSite` entity. Use one `@id` (`https://nimeshpoudel.com.np/#person`) everywhere. This is the **entity anchor** for the Knowledge Panel.
- **Case studies:** `CreativeWork` or `SoftwareSourceCode` (with `codeRepository`, `programmingLanguage`, `author` → `#person`) + `BreadcrumbList`.
- **Blog posts:** `BlogPosting` (headline, datePublished, dateModified, author → `#person`, image) + `BreadcrumbList`.
- **CV:** `ProfilePage` with `mainEntity` → `#person`.
- **Never** mark up fake reviews, ratings or FAQs that aren't visible on the page.

### 5.3 Crawl & index
- `sitemap-index.xml` (auto), `robots.txt` pointing to it, an RSS feed at `/rss.xml`.
- Clean lowercase-hyphen URLs, trailing-slash policy chosen once, 301s for old paths (`/works-2.html` → `/projects/`, `/work-single.html` → `/projects/`).
- No orphan pages. Every page sits 3 clicks or fewer from home. Contextual internal links run between case studies and their related blog posts.

### 5.4 Core Web Vitals budget (fail CI if broken)
LCP < 1.8 s, CLS < 0.05, INP < 150 ms on mobile. Total JS < 50 KB gzipped on content pages. Hero image < 120 KB. No jQuery and no render-blocking third-party scripts.

### 5.5 Accessibility
WCAG 2.2 AA (on brand with Handshape's accessibility work: mention it). Visible focus, skip link, `prefers-reduced-motion`, 4.5:1 contrast, keyboard-only navigation tested. axe in CI with zero violations.

---

## 6. CONTENT & KEYWORD STRATEGY

### 6.1 Keyword research (do it, don't guess)
For each project, list 5–10 long-tail queries with real search intent. Validate them with Google autocomplete, "People also ask", related searches, Search Console (after launch), and the free Ahrefs/Semrush keyword tools if available. Save them in `docs/KEYWORDS.md` with: query, intent, target page, current rank (later).

### 6.2 Launch articles (write 8, publish 1–2 per week afterwards)
Each article is 1,500+ words with working code, a diagram, a TL;DR, and links to the matching case study. Each one must teach something; none is a sales page.

1. **Zero double-bookings in Postgres:** `SELECT FOR UPDATE` + `tstzrange` exclusion constraints, with concurrency tests (from Handshape).
2. **Reliable LLM structured outputs in production:** Zod validation → repair retry → provider fallback → NeedsHuman (from Handshape).
3. **Building a human-in-the-loop multi-agent booking coordinator with Claude** (from Handshape).
4. **Evals that gate CI:** 416 test cases for LLM features without spending money on every PR (record and replay) (from Handshape).
5. **Risk-based loan pricing in Python/Django:** tiers, payment frequency and repayment schedules (from EnhanceFund).
6. **Let the AI explain, not decide:** Claude in a fintech app with redaction, guard rules and no-key fallbacks (from EnhanceFund).
7. **A real-time stock alert bot with Alpaca + Finnhub WebSockets, an alert state machine and ntfy push**, with a "not financial advice" note (from Stockbot).
8. **Accessible by default:** shipping WCAG 2.2 AA + EN/FR in a Next.js app with axe in CI (from Handshape).

Rules:
- E-E-A-T: write in first person from real experience, show code and trade-offs, and add a short author box linking to `#person`.
- No AI-generated filler. Every paragraph must add a fact, a decision or code.
- Update `dateModified` when content really changes.

---

## 7. OFF-SITE GROWTH (organic distribution; prepare all copy and checklists)

Build `docs/LAUNCH_CHECKLIST.md` with ready-to-paste copy for each item:

1. **Google Search Console:** verify the domain (DNS TXT), submit the sitemap, request indexing for home + 4 case studies. Do the same in **Bing Webmaster Tools** (it also feeds DuckDuckGo, Yahoo and ChatGPT search).
2. **GitHub:**
   - Profile README (`nimeshpoudel7/nimeshpoudel7`) with a one-line pitch, links to the site and the pinned flagship repos.
   - Set each repo's **website field** to its case-study URL.
   - Add a README "Case study →" link, topics/tags and a social preview image to each repo.
3. **LinkedIn:** headline matching the site's jobTitle, the website in the contact info, a Featured section with the 3 case studies, and 1 post per article.
4. **dev.to + Hashnode + Medium:** cross-post each article with `canonical_url` pointing to `nimeshpoudel.com.np`, so the site keeps the SEO credit.
5. **Communities (value first, no spam):**
   - Show HN for Stockbot or the evals article.
   - Relevant subreddits (r/webdev, r/django, r/ExperiencedDevs, r/accessibility), following each subreddit's self-promotion rules.
   - Accessibility and Deaf-tech communities for Handshape, only if 2.3 confirms it may be public.
6. **Consistent identity everywhere:** the same name, photo, headline and link on GitHub, LinkedIn, dev.to, X and Stack Overflow. All of them go in the `sameAs` list. This is how Google connects the entity.
7. **Earned backlinks:** submit to the Astro showcase if eligible, and to "awesome-*" lists only where a project truly fits. Answer Stack Overflow questions where an article helps. **Never buy links.**

---

## 8. MEASUREMENT

- Track in Search Console: impressions, clicks, average position for "nimesh poudel" + every `KEYWORDS.md` query, and pages indexed.
- Track in Plausible/GA4: visitors, top pages, referrers, and CTA events (contact submit, CV download, GitHub click).
- `docs/SEO_REPORT.md`: a template to fill in weekly (date, indexed pages, top queries, positions, actions taken).
- 30/60/90-day targets, stated honestly:
  - **30 days:** all pages indexed; #1 for "Nimesh Poudel" variants.
  - **60 days:** impressions on long-tail article queries.
  - **90 days:** steady clicks from search + communities, with at least 3 articles in the top 20 for their target query.

---

## 9. HOW YOU WORK (rules for the agent)

1. **Ask the 2.3 questions once**, in a single message. Then build without pausing. Log unknowns in `docs/OPEN_QUESTIONS.md`.
2. **Privacy fixes (2.4) come first**, before anything else ships.
3. Small, conventional commits, one concern each. Keep a `legacy-2021` branch of the old site.
4. **Never fabricate:** no fake metrics, testimonials, clients, awards, employers or dates. Use only the numbers in Section 2.
5. Never commit secrets, `.env` files, private code from Handshape, or anyone's personal data.
6. Use real screenshots of the projects (run them locally with seeded synthetic data). Draw diagrams as SVG. No stock photos of "people at laptops".
7. Self-review before saying done: build, typecheck, Lighthouse CI, axe, broken-link check, Rich Results Test on the JSON-LD, and manual mobile + keyboard checks.
8. If the session or context runs out, write `docs/PROGRESS.md` (done / next). Resume from it when told "continue".

### Definition of Done (every page)
- [ ] Unique title + description + canonical + OG image
- [ ] Valid JSON-LD linked to `#person`
- [ ] One H1, logical headings, alt text, internal links in and out
- [ ] Lighthouse: Performance ≥ 95 (mobile), SEO / Accessibility / Best Practices = 100
- [ ] axe: 0 violations; keyboard-only navigation works
- [ ] In the sitemap; no broken links
- [ ] Only verified facts; no DOB or private data

---

## 10. BUILD IT NOW

1. Ask the Section 2.3 questions (one message). Apply the Section 2.4 privacy fixes.
2. Scaffold Astro + Tailwind + MDX + sitemap + RSS, plus the CI from Section 3.
3. Build the shared `<SEO>`, JSON-LD and OG-image components.
4. Build the pages in Section 4, starting with the home page, then the 4 case studies, then the rest.
5. Write the 8 articles in Section 6.2 and `docs/KEYWORDS.md`.
6. Set up redirects, the 404 page, robots, the sitemap and analytics.
7. Write `docs/LAUNCH_CHECKLIST.md` (Section 7) and `docs/SEO_REPORT.md` (Section 8), with all copy ready to paste.
8. Run the full quality suite, fix everything, and deploy.
9. Finish with a short summary: what was built, the live URL, Lighthouse scores, and the exact steps Nimesh must do by hand (DNS, Search Console verification, LinkedIn/GitHub profile edits).

Start now.
