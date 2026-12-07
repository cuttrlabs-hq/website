# CuttrLabs Phase 1 build plan (7 Dec 2026)

Source of scope: Goutham's email/brief (7 Dec) + Beta Brochure. The 6 Dec meeting notes add ideas (live counter,
Learn/Build/Connect prompt box, AI FAQ box, blog band) that are NOT in the email: parked as questions, not built.

## Scope (Phase 1)
1. Landing page (one page, teaser depth of the brochure story).
2. Waitlist: Kinso-style, one question per screen, numbered, OK + Enter, letter keys, back, progress, warm confirmation.
Nav already carries Docs and Pricing, marked "soon" (the brochure is laid out as "Cûttr Docs / Getting started / …", so it becomes the Docs section later).

## Where the code lives
- Repo `cuttrlabs-hq/website`, local `~/Downloads/claude_Remo/cuttrlabs-website`.
- Branch `beta`. New site is entirely inside `site/` so the live balloon page (repo root, branch `main`) is never touched.
- At go-live: merge `beta` into `main` and set the production Netlify project's base directory to `site` (one setting).

## Staging: beta.cuttrlabs.com (steps for Mahesh, not done by Claude)
1. Push branch `beta` (needs Mahesh's yes).
2. Netlify team `cuttrlabs` → Add new project → same repo → branch `beta` → Base directory `site` → publish `.`.
   Name it `cuttrlabs-beta` → https://cuttrlabs-beta.netlify.app.
3. In that project: Environment variable `CUTTR_NOINDEX=1` (build command in `site/netlify.toml` runs `scripts/noindex.sh`,
   which writes `X-Robots-Tag: noindex` + a blocking robots.txt only when this variable is set, so it can never leak into cuttrlabs.com).
4. Domain management → add `beta.cuttrlabs.com`. GoDaddy DNS → CNAME `beta` → `cuttrlabs-beta.netlify.app`. Wait for HTTPS.
5. Optional later: Netlify password protection needs Pro (~$19/month); not needed for founders' review.

## Design system (from the brochure, all CSS variables in `site/assets/css/tokens.css` so KBR's system can replace them)
- Cream page `#FAFAF4`, ink `#0B0B0C`, deep teal `#0D5466` (CTA frame), Learn blue `#3A5BFF`, Build amber `#FFAA14`,
  Innovate magenta `#C8139E`, Scan green `#11934F`, Connect orange `#FF6B1A`.
- Type: Inter Tight (headings), Inter (body), Playfair Display (wordmark/editorial accents), JetBrains Mono (pills/labels).
- Art: the founders' own clay renders taken from the brochure at native resolution (landscape + temple, apple, dish, magnet,
  9 Edu-Stack blocks, brain, team photos). New art is generated only where nothing exists.
- Clay.com / Aside / Notion = quality bar only (layout rhythm, motion). No assets, code or copy taken from them.

## Page sections
Announcement bar → sticky nav → hero (headline, two CTAs, Learn/Build/Innovate pills, clay landscape rising from the page) →
curricula strip (NEP 2020, CBSE, ICSE/ISC, IB, Cambridge IGCSE; Born in Singapore) → Learnology (3 stacking colour panels) →
How it works (5 steps) → Critical features (CûComm, Cûgents, Crettel, Catalyst) → Edu Stacks (9) → Programmes (Jr, High, Uni) →
Plans teaser (names only, prices wait for the Pricing page) → Our origin + team → final CTA → footer.

## Waitlist
- Questions and branch logic copied from the live Tally form (read 7 Dec) into `site/assets/js/waitlist-schema.js`.
- Storage: NOT decided. Front end posts to `/.netlify/functions/waitlist` (stub). Until storage is chosen the page runs in demo mode
  (answers kept in the browser only, clearly marked). Options: Google Sheet in CuttrLabs' Workspace via a Netlify Function (recommended,
  free, the community head can call from it), Supabase, or Netlify Forms (free tier is small, no logic).
- Referral ("bring 5 people, move up the list") needs a per-person share link → needs the real backend.
- Privacy page: draft only. The Tally form links to another company's privacy policy (revflow.co.uk); CuttrLabs needs its own.

## SEO / AEO baseline
Semantic headings, meta + OG, JSON-LD (Organization + FAQ later), sitemap.xml, robots.txt, llms.txt.
The 12 Instagram reels in the brief were not watched (cannot be played here); baseline applied instead.

## Build order
Tokens + skeleton → hero → waitlist flow → remaining sections → checks at 1920, 1440, 1280, 768, 390, 375 px.
