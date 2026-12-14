---
project: toppet.lol
prd_version: 2
project_version: v0.A
status: planned
owner: Vijo
last_updated: 2026-11-28
---

# toppet.lol — PRD

## 1. Problem

Pet owners already photograph and share their pets on Facebook and
Instagram, but there is no lightweight, social place to turn that pride
into recognition: compete for popularity, collect votes and challenge
other owners. TopPet gives them that, and every contestant has a reason
to recruit friends to vote. (From `AI_AGENTS.md` Summary + ICP.)

## 2. Users

- **Audience:** pet owners, animal lovers, pet influencers and Facebook
  and Instagram pet communities worldwide.
- **Ideal customer:** socially active pet owners who regularly photograph
  their pets, share them on Facebook or Instagram, take part in pet
  communities and enjoy recognition, especially owners who will actively
  recruit friends, family and fellow pet owners to support their pets.
- **What they care about:** emotional attachment, pride, friendly rivalry,
  social sharing.
- **Rough audience size:** ‹FILL›
- (From `AI_AGENTS.md` Audience + ICP + Summary.)

## 3. Goals & non-goals

**Goals:**
- Self-sustaining viral growth through user-driven recruitment and social
  sharing (K-factor > 1, per `docs/growth.md`).
- Establish LaMill's reputation for creating viral consumer products
  before introducing monetization.
- Public, shareable pet profiles, leaderboards, share cards, competition
  results and seasonal contests, distributed on Facebook and Instagram.

**Non-goals:**
- Bidding, payments or any monetization in v1–v4 (bidding is v5 at the
  earliest).
- Cash or dollar-value prizes, or anything implying them; trophies and
  in-app recognition only.
- SEO as the primary channel; it is secondary to social virality (§ 6).
- Thin or templated programmatic pages without original TopPet data.
- Email or other non-social login in v1 (Facebook + Instagram only).
- (Goals from `AI_AGENTS.md` Goals + Content strategy; non-goals from
  decisions recorded in this PRD.)

## 4. Versions

Two-level versioning convention (canonical: `sites/portfolio/AI_AGENTS.md`):

- `vN` = major capability tier; SemVer-MAJOR semantics.
- `vN.X` = phase letter within a tier; internal slicing.

| Version | Theme | Acceptance |
|---|---|---|
| v0 | scaffold | local builds, CF wrangler.jsonc + public/_headers in place, repo initialized |
| v1 | real viral loop: enter a pet, vote, share, recruit | owners register a real pet, friends vote free, share cards and referral links bring new voters and entrants; contest pages are indexable (v1.C) |
| v5 | bidding (paid boosts), not before v5 | <fill in: what users get> |

## 5. Phases

| Phase | Theme | Features | Status |
|---|---|---|---|
| **v0.A** | scaffolded | `portfolio new bootstrap` ran; standard files written; git initialized | ✅ |
| **v1.A** | decisions lock | Lock: backend + data store for pets/votes/referrals; auth: Facebook Login + Instagram login only, no email/other fallback for now (decided 2026-12-14); how each maps to one TopPet account; rendering model (SSR on Workers vs rebuild on data change); photo upload + moderation; vote integrity (1 vote/24h, anti-fraud); quality-gate thresholds (‹FILL› markers in § 6); labeling of AI-generated exhibition pets; viral KPIs (referral conversion, share rate, K-factor) and how they're measured | planned |
| **v1.B** | real viral loop | Replace `sample-data.ts` with real data on the existing routes: register a pet (photo, name, bio); free voting; live leaderboard + hall of fame; per-pet share card with dynamic OG image; invite/referral links with non-monetary rewards (bonus votes, frames, spotlight, badges); seasonal contest with a trophy, no cash prize; clearly labeled exhibition pets to seed the board. Acceptance: a real owner can enter, recruit friends who vote, and see rank change; viral KPIs reported | planned |
| **v1.C** | SEO contest pages | Pages for the *Target keywords* table: `/contests/` hub (dog + cat sections), `/pet-of-the-week/`, `/pet-of-the-day/`, `/leaderboard/dogs/`, `/leaderboard/cats/`; homepage title aimed at "free cutest pet contest"; get `/leaderboard/` + `/hall-of-fame/` indexed. Built on real contest data (needs *Rendering dependency* resolved). Acceptance: pages indexed in GSC; impressions from the contest keyword cluster, not brand-confusion queries | planned |

## 6. SEO strategy (secondary channel)

**Posture.** Social virality is the primary acquisition channel; SEO is
secondary. This section sets URL/indexing architecture so organic search
compounds on top of the competition data we already generate. The routes v1 already
ships (`/`, `/leaderboard/`, `/hall-of-fame/`, `/pet/<id>/`, `/share/<id>/`,
`/support/<id>/`) must obey *URL & indexing architecture*. The contest
keyword pages are **v1.C**, after the current v1 scope (placed 2026-12-14).
Everything else here (breed boards, champion archives, seasonal pages,
*Future programmatic SEO*) is **unslotted** until the operator places it in § 5. No
bidding or payments in v1–v4 (bidding is v5 at the earliest). SEO surfaces rank by votes only, and paid
boosts never change what gets indexed or how it ranks.

**Principle.** Index pages only when they carry authentic user-generated
content (real pets, photos, captions written by owners) or original competition data
(votes, ranks, champions). No templated pages without data behind them.

### Target keywords → one owning page each

Sources: operator's Ahrefs research, 2026-11-28 (SV/KD), and SE Ranking via
Treg, 2026-12-14 (SV/KD, US monthly). The two tools disagree; both are shown.
One primary URL per cluster, so pages don't compete with each other.

| Keyword | SV Ahrefs | SV SE Ranking | KD (Ahrefs / SER) | Owning page | Notes |
|---|---|---|---|---|---|
| pet photo contest | 250 | 480 | 8 / 22 | `/contests/` | hub of open + past contests |
| dog photo contest | — | 480 | — / 18 | `/contests/` (dog section) | added 2026-12-14 |
| pet of the week | 600 | 480 | 1 / 7 | `/pet-of-the-week/` | current champion + archive links |
| pet contest(s) | — | 260 | — / 17–21 | `/contests/` | secondary keyword on hub |
| cat photo contest | 100 | 260 | 3 / 10 | `/contests/` (cat section), or `/contests/cats/` once there are cat-only rounds | |
| cutest dog contest | 150 | 210 | 6 / 15 | `/contests/` (dog section), or `/contests/dogs/` once there are dog-only rounds | don't create until a dog-only round exists |
| cutest cat contest | — | 170 | — / 13 | `/contests/` (cat section) | added 2026-12-14 |
| world's cutest cat | 400 | 150 | 0 / 0 | `/leaderboard/cats/` | |
| cutest pet contest | 100 | 140 | 0 / 11 | `/contests/` + homepage title | |
| pet of the day | 150 | 140 | 0 / 7 | `/pet-of-the-day/` | current champion |
| world's cutest dog | 900 | 10 | 0 / 26 | `/leaderboard/dogs/` | SE Ranking shows a collapse from ~290–540 (H1 2026) to 10–50 since Aug 2026; deprioritized |

**Brand-confusion note (2026-12-14).** The first 355 GSC impressions
(Nov 29 – Dec 7) were ~97% "top pet(s)" / "toppet(s)" queries on the
homepage, position ~6.8, 0 clicks. "top pet" rose 260 → 1,500/mo
Jul–Dec 2026 with navigational intent for another destination. Not a
target; don't optimize for it. Impressions went to 0 from Dec 8.

### URL & indexing architecture

| Surface | URL pattern | Index? | Structured data |
|---|---|---|---|
| Pet profile | `/pet/<name>-<shortid>/` (readable slug; id stays stable on rename, old slug 301s) | yes, if it passes the *Index quality gate* | `ImageObject` (creator = owner display name), `BreadcrumbList` |
| Share / support pages | `/share/<id>/`, `/support/<id>/` | **noindex**, `canonical` → pet profile | — |
| Species leaderboard | `/leaderboard/dogs/`, `/leaderboard/cats/`, … | yes | `ItemList` of ranked profiles, `BreadcrumbList` |
| Breed leaderboard | `/leaderboard/dogs/<breed>/` | only once it reaches ‹FILL: min entries› pets; noindex below that | `ItemList` |
| Pet of the day | `/pet-of-the-day/` (current) + `/pet-of-the-day/<yyyy-mm-dd>/` | current: yes. Daily archives: noindex, rolled into the monthly page | `ItemList` |
| Pet of the week | `/pet-of-the-week/` + `/pet-of-the-week/<yyyy>-w<ww>/` | yes | `ItemList` |
| Pet of the month | `/pet-of-the-month/` + `/pet-of-the-month/<yyyy-mm>/` | yes (also lists that month's daily winners) | `ItemList` |
| Contests hub | `/contests/` | yes | `ItemList` of contests |
| Seasonal contest | `/contests/<season>-<year>/` (e.g. `christmas-2026`, from `src/lib/season.ts`) | yes; stays live after close as a permanent results page | `Event` (online), `ItemList` of finalists |
| Hall of fame | `/hall-of-fame/` | yes | `ItemList` |

Cross-cutting rules:
- **Canonical URLs.** Every indexable page self-canonicals with a trailing slash
  (already enforced by `astro.config.mjs` + CHECK_161). Query params
  (`?ref=`, `?name=`, sort/filter) never change the canonical.
- **Dynamic OG images.** One per pet profile, champion and contest page (pet photo,
  rank, contest badge). These serve social sharing first and also show up as
  search result thumbnails. URL is versioned by content hash so social
  scrapers refresh when the rank changes.
- **Automated sitemaps.** A sitemap index split by type (static, pets,
  leaderboards, champions, contests). Only indexable URLs go in. `lastmod`
  comes from the actual data change (new vote total, new champion), never the
  build time.
- **No `AggregateRating`/`Review` markup for votes.** Votes are popularity
  counts, not reviews. Marking them up as ratings breaks Google's
  structured-data guidelines.
- **Internal linking.** Profile → its species/breed board, contests it
  entered, and any champion titles it won. Champion and contest pages link
  back to profiles. This web of links is what keeps profiles crawlable.

### Rendering dependency (load-bearing)

The site is currently `output: 'static'` with `getStaticPaths()` over
`sample-data.ts`. Indexable user-generated pages need real HTML for each pet
and board. They can be served at request time (SSR on Workers) or rebuilt
when data changes. Either way this depends on the backend that V1 needs
anyway. It's an open question below, not a decision made here.

### Index quality gate (anti-thin)

A pet profile is indexable only when **all** hold:
- at least one owner-uploaded photo that passes moderation
- an owner-written name and caption/bio of at least ‹FILL: min chars›
- at least ‹FILL: min votes› real votes, or entry in at least one contest
- owner has not opted out of search indexing (owner-level setting; default ‹FILL: on/off›)

Pages that fail the gate still render, with `noindex,follow`. Empty or
near-empty breed boards and daily archives are noindex. No owner real names or
locations go on indexable pages without explicit consent.

### Future programmatic SEO (documented only; do not build yet)

| Opportunity | Allowed only if built on | Gate |
|---|---|---|
| Cutest pets by breed | real breed leaderboards | it *is* the breed board; no separate templated page |
| Popular pet names by breed / country | TopPet's own registration data | minimum sample size per page ‹FILL›; show the count and the date range |
| Pet name meanings & popularity | name meanings + our popularity data + real TopPet pets with that name | must carry original data; a page that is only a meaning is not allowed |
| Pet name generator | a tool page (interactive), seeded by real popular names | one tool page, not one page per output |

**KingPet.com: findings (2026-11-28).** Source: DataForSEO Labs via
Treg, Google US, `kingpet.com` including subdomains. These are modelled
estimates, not KingPet's analytics. Treg call ids `1b84ee52…`, `0deb37ac…`,
`22d65307…`, `23b0c972…`.

| Metric | Dec 2024 (peak) | Nov 2026 | Change |
|---|---|---|---|
| Ranked keywords | 110,778 | 13,013 | −88% |
| Estimated monthly organic visits | ~37,100 | ~9,100 | −75% |
| Keywords ranking 21–100 | 91,108 | 8,609 | −91% |
| Keywords in top 10 | 5,291 | 1,703 | −68% |
| Keywords in top 3 | 770 | 357 | −54% |

- **When it fell:** ranked keywords dropped from 104,155 (Jan 2025) to 28,942
  (Apr 2025) and kept sliding through Nov 2026. The data doesn't show the
  cause. Whether a Google update lines up with it was not checked.
- **What fell:** mostly the long tail (positions 21–100). That pattern fits
  Google dropping many low-value pages, but this data can't prove it.
- **Where its traffic is now:** 2,860 pages still rank. 2,453 of them (86%) are
  `/name/<letter>/<name>` pages, yet the top 25 by traffic are the homepage and
  mostly `/breeds/` pages (281 pages). Even the best-performing name pages get
  little traffic each.
- **Takeaway for TopPet:** don't copy the one-page-per-name template. Breed
  pages with real content held up better than name pages. That supports
  building *Cutest pets by breed* on real leaderboards, and keeping name
  pages gated on original TopPet data.
- **Not yet pulled:** what happened to the name pages alone over time (would
  need page-level history), and whether the decline lines up with a dated
  Google update.

### Measurement

Track in `docs/growth.md`: Search Console impressions/clicks per
owning page in *Target keywords*, indexed-page count vs sitemap count (gap = quality-gate or
crawl issue), and organic-landing → vote/registration conversion. Organic
traffic is never traded for viral-loop features.

## 7. Open questions

- *(append-only log; mark answered with date but never delete)*
- 2026-11-28 — Where do the § 6 SEO workstreams slot in § 5? (V1 currently
  only has to obey the *URL & indexing architecture* rules on its existing routes.)
  **Partly answered 2026-12-14:** contest keyword pages → v1.C. Breed boards,
  champion archives, seasonal pages and programmatic SEO still unslotted.
- 2026-11-28 — Rendering model for user-generated pages: SSR on Workers or
  rebuild on data change? (*Rendering dependency*)
- 2026-11-28 — Quality-gate thresholds and the breed-board
  minimum (‹FILL› markers).
- 2026-11-28 — KingPet first pass done (see *Future programmatic SEO*);
  name-page history and update-timing check still open.
