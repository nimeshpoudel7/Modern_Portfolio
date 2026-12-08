# Open questions

Facts the site doesn't state yet because they couldn't be verified. Fill them in and the pages update automatically.

| # | Question | Where it goes | Status |
|---|---|---|---|
| 1 | **Work history** (titles, companies, dates, 2–4 bullet points each). LinkedIn couldn't be read automatically, so copy it from there. | `src/data/profile.ts` → `EXPERIENCE` (the CV shows this section as soon as it has entries) | Open |
| 2 | **Lambton College program name and dates** (the site currently says "Studies in Toronto, including a work-integrated learning (WIL) term") | `src/data/profile.ts` → `EDUCATION` | Open |
| 3 | **London Met / Islington College graduation year** | `src/data/profile.ts` → `EDUCATION` (`period`) | Open |
| 4 | **Professional headshot** (square, ≥400×400) | `public/`, plus `image` in `src/lib/schema.ts` and the home page `<img>` | Open: an "NP" monogram is used for now |
| 5 | **Open to work?** The site says "happy to talk about roles", which is neutral. If you're actively looking, say so on `/now` and the home CTA. | `src/pages/now.astro`, `src/pages/index.astro` | Open |
| 6 | **Project periods:** Grocery is dated 2024 (from git history) and EnhanceFund 2024–2026. Adjust if different. | project `.mdx` front matter → `period` | Check |
| 7 | **Live demo URLs** for EnhanceFund (Railway) and Grocery, if they should be public | project `.mdx` → add a link in the body | Open |
| 8 | **Certifications**: the list comes from the 2021 site. Remove any you don't want shown, and add newer ones. | `src/data/profile.ts` → `CERTIFICATIONS` | Check |

Decided:
- Location Toronto, Canada · title "Full-Stack & AI Engineer" · public email 7.nimeshpoudel@gmail.com · domain nimeshpoudel.com.np · LinkedIn linkedin.com/in/nimesh-poudel. Confirmed Dec 8, 2026.
- The sign-language platform is shown as **Handshape**, with no client name.
- No phone number and no date of birth anywhere on the site.
