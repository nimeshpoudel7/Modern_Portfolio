# Launch checklist

Do these in order. Everything marked 📋 has copy ready to paste.

## 1. Publish the site (about 15 minutes)

1. **Push this branch and merge it into `master`.** (Keep the old site: `git push origin master:legacy-2021` *before* merging.)
2. GitHub → repo **Settings → Pages → Build and deployment → Source: GitHub Actions**. The `Deploy to GitHub Pages` workflow publishes on every push to `master`.
3. Same page → **Custom domain:** `nimeshpoudel.com.np` → Save → tick **Enforce HTTPS** once it's available (can take up to an hour). The `public/CNAME` file already contains the domain.
4. **DNS** at your `.com.np` DNS provider (wherever the domain's nameservers point):
   - Apex `nimeshpoudel.com.np` → four **A** records: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `www` → **CNAME** `nimeshpoudel7.github.io`
   - Remove any old A/CNAME records (for example ones pointing to Render).
5. **Turn off the old copy** at `portfolio-aslg.onrender.com`. It still shows the 2021 template, with **your date of birth and placeholder text**, and it competes with the new site for your name. Delete the Render service (or make it redirect), then use Google's [Remove outdated content](https://search.google.com/search-console/remove-outdated-content) tool for its URLs.

## 2. Tell search engines (about 20 minutes)

1. **Google Search Console** → Add property → **Domain** → `nimeshpoudel.com.np` → verify with the DNS **TXT** record it gives you.
   - Sitemaps → submit `https://nimeshpoudel.com.np/sitemap-index.xml`
   - URL Inspection → **Request indexing** for: `/`, `/about/`, `/projects/handshape/`, `/projects/enhancefund/`, `/projects/stockbot/`, `/blog/`
2. **Bing Webmaster Tools** → Import from Google Search Console (one click). Bing also feeds DuckDuckGo, Yahoo and ChatGPT search.
3. Optional: if you prefer a meta-tag verification, paste the code into `googleSiteVerification` / `bingSiteVerification` in `src/data/site.js`.
4. Analytics (pick one): create a Plausible site and set `plausibleDomain: 'nimeshpoudel.com.np'`, **or** create a GA4 property and set `ga4Id`. Both live in `src/data/site.js`.

## 3. Make every profile point to the site (the "entity" step)

Google decides who "Nimesh Poudel" is by connecting profiles that link to each other with the same name, photo and headline. The site's JSON-LD `sameAs` already lists GitHub and LinkedIn. Add any new profile there too.

### GitHub 📋
- **Profile → Edit profile:** Website `https://nimeshpoudel.com.np` · Location `Toronto, Canada` · Bio:
  > Full-Stack & AI Engineer in Toronto. TypeScript, Python, PostgreSQL, Claude. Case studies → nimeshpoudel.com.np
- **Profile README:** create a public repo named exactly `nimeshpoudel7`, with this `README.md`:
  ```md
  ### Hi, I'm Nimesh 👋
  Full-Stack & AI Engineer in Toronto. I build production web platforms and the AI features inside them: typed, tested, accessible.

  - 🧩 **Handshape**: bilingual sign-language services platform with a human-approved multi-agent Claude coordinator → [case study](https://nimeshpoudel.com.np/projects/handshape/)
  - 💸 **EnhanceFund**: P2P lending with explainable risk scoring and Claude that explains, never decides → [case study](https://nimeshpoudel.com.np/projects/enhancefund/)
  - 📈 **Stockbot**: real-time stock alert engine (Alpaca/Finnhub WebSockets, ntfy) → [case study](https://nimeshpoudel.com.np/projects/stockbot/)

  ✍️ Writing: [nimeshpoudel.com.np/blog](https://nimeshpoudel.com.np/blog/) · 💼 [LinkedIn](https://www.linkedin.com/in/nimesh-poudel/)
  ```
- **Pin** `enhancefund`, `stockbot`, `Modern_Portfolio`, `grocery`.
- On each pinned repo → ⚙️ next to **About** → **Website**:
  - enhancefund → `https://nimeshpoudel.com.np/projects/enhancefund/`
  - stockbot → `https://nimeshpoudel.com.np/projects/stockbot/`
  - grocery → `https://nimeshpoudel.com.np/projects/grocery/`
  - Modern_Portfolio → `https://nimeshpoudel.com.np`
- Add **topics** (enhancefund: `django react fintech p2p-lending claude`; stockbot: `python websockets stock-alerts alpaca finnhub ntfy fastapi`).
- Add a line at the top of each README: `📖 Case study: https://nimeshpoudel.com.np/projects/<name>/`

### LinkedIn 📋
- **Headline:** `Full-Stack & AI Engineer | TypeScript · Python · PostgreSQL · Claude | Toronto`
- **Contact info → Website:** `https://nimeshpoudel.com.np` (type: Portfolio)
- **Featured:** add links to the Handshape, EnhanceFund and Stockbot case studies.
- **One post per article** (spread over weeks). Template:
  > I shipped a booking system where double-booking is impossible, enforced by Postgres instead of application code. One exclusion constraint, a half-open tstzrange, and a 409 for the loser of the race.
  > Full write-up with runnable SQL 👇
  > https://nimeshpoudel.com.np/blog/postgres-exclusion-constraints-prevent-double-booking/
  > #PostgreSQL #BackendEngineering #SoftwareEngineering

## 4. Cross-post the articles (keep the SEO credit)

Post each article on **dev.to** and **Hashnode** (and Medium if you like) **with the canonical URL set to the original**, so Google credits your site:
- dev.to front matter: `canonical_url: https://nimeshpoudel.com.np/blog/<slug>/`
- Hashnode: Article settings → "Are you republishing?" → original URL.
- Medium: Import story from URL (sets the canonical automatically).

Add the dev.to / Hashnode profile URLs to `SITE.social` in `src/data/site.js` (they feed JSON-LD `sameAs`).

## 5. Share where it's useful, not spammy

Read each community's self-promotion rules first, and lead with the lesson, not the link.
- **Show HN** (Hacker News): *"Show HN: A self-hosted real-time stock alert bot (Python, free data tiers)"*, linking the GitHub repo; or the evals article as a normal submission.
- **Reddit:** r/PostgreSQL (exclusion constraints), r/django (pricing / Claude patterns), r/webdev, r/accessibility (WCAG article), r/LocalLLaMA or r/ClaudeAI (evals, structured outputs).
- **Stack Overflow:** answer questions on overlapping-booking constraints or LLM JSON validation, and link the article only where it genuinely answers the question.

## 6. Keep it fresh

- Update `/now` monthly (`src/pages/now.astro`).
- Publish 1 article every 1–2 weeks (ideas in `docs/KEYWORDS.md`).
- Fill in `docs/SEO_REPORT.md` weekly.
- Never buy links, never use link farms, never mass-produce AI articles. These get sites penalized.

## 7. Before you post your photo

Add a real headshot (square, at least 400×400) as `public/nimesh-poudel.jpg`, then update `image` in `src/lib/schema.ts` and the `<img>` on the home page. A real photo helps Google's knowledge panel and LinkedIn previews. Use the same photo everywhere.
