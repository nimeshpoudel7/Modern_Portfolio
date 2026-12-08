# Keyword plan

Target queries per page. Fill in **Rank** from Google Search Console (Performance → Queries) every week, starting 2–4 weeks after launch.

How these were chosen: they are long-tail queries a developer or recruiter would actually type, they match what each page truly covers, and the content answers them better than a generic tutorial because it comes from real production code. Before writing new articles, validate new queries with Google autocomplete, "People also ask" and the Search Console queries report.

Intent key: **N** = navigational (looking for Nimesh), **I** = informational (learning), **C** = commercial (hiring).

## Brand / name (main goal: #1)

| Query | Intent | Target page | Rank |
|---|---|---|---|
| nimesh poudel | N | `/` | |
| nimesh poudel developer | N | `/` | |
| nimesh poudel portfolio | N | `/` | |
| nimesh poudel toronto | N | `/about/` | |
| nimesh poudel cv / resume | N | `/cv/` | |
| nimeshpoudel7 | N | `/` | |
| nimesh poudel github / linkedin | N | `/` (sameAs links) | |
| full stack ai engineer toronto | C | `/` | |

## Handshape (sign-language platform)

| Query | Intent | Target page | Rank |
|---|---|---|---|
| prevent double booking postgres | I | `/blog/postgres-exclusion-constraints-prevent-double-booking/` | |
| postgres exclusion constraint tstzrange | I | same | |
| btree_gist exclusion constraint example | I | same | |
| sqlstate 23P01 exclusion_violation | I | same | |
| llm structured output validation zod | I | `/blog/llm-structured-outputs-in-production/` | |
| llm json repair retry fallback | I | same | |
| claude structured outputs typescript | I | same | |
| human in the loop ai agent | I | `/blog/human-in-the-loop-multi-agent-coordinator-claude/` | |
| multi agent system claude tool use | I | same | |
| ai agent budget step limit cost limit | I | same | |
| llm evals in ci | I | `/blog/llm-evals-in-ci-record-replay/` | |
| record replay llm tests | I | same | |
| llm regression testing github actions | I | same | |
| wcag 2.2 nextjs accessibility testing | I | `/blog/wcag-22-accessibility-nextjs-axe-ci/` | |
| playwright axe accessibility test | I | same | |
| sign language interpreter booking platform | I/C | `/projects/handshape/` | |
| asl lsq interpreter scheduling software | I/C | `/projects/handshape/` | |

## EnhanceFund (P2P lending)

| Query | Intent | Target page | Rank |
|---|---|---|---|
| risk based loan pricing python | I | `/blog/risk-based-loan-pricing-python-django/` | |
| loan amortization schedule python decimal | I | same | |
| django loan repayment schedule | I | same | |
| claude django integration | I | `/blog/ai-explains-not-decides-claude-fintech/` | |
| llm in fintech app safe patterns | I | same | |
| natural language search to filters llm (not sql) | I | same | |
| peer to peer lending platform django react | I/C | `/projects/enhancefund/` | |

## Stockbot

| Query | Intent | Target page | Rank |
|---|---|---|---|
| real time stock alert bot python | I | `/blog/real-time-stock-alert-bot-python-websockets/` | |
| alpaca websocket python example | I | same | |
| finnhub websocket python | I | same | |
| ntfy python push notification | I | same | |
| stock alert hysteresis cooldown | I | same | |
| self hosted stock alerts free | I | `/projects/stockbot/` | |

## Next articles to write (one every 1–2 weeks)

Pick from what Search Console shows people already finding you for. Candidates from existing code:

1. Row-Level Security for multi-tenant SaaS in Postgres (Handshape) → "postgres row level security multi tenant"
2. Transactional outbox in Node.js with BullMQ (Handshape) → "transactional outbox nodejs"
3. PII redaction before LLM calls (Handshape + EnhanceFund) → "redact pii before llm"
4. Extracting transactions from bank statement PDFs with Claude (EnhanceFund) → "parse bank statement pdf llm"
5. Walk-forward validation for stock prediction, honestly (Stockbot) → "walk forward validation python"
6. Erlang C for video-interpreting staffing forecasts (Handshape) → "erlang c python call center"
