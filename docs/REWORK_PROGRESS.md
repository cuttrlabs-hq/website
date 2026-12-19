# December website rework

**Status (18 Dec 2026):** rebuilt from the beta site on branch `rework-2026-12`, ready for design and content review. `main` and `beta` are untouched.

## What changed in this round

The first version replaced the beta's design with a new one and lost its logo, fonts and motion. This version starts from the beta code again:

- `tokens.css` and `site.css` are the beta files, unchanged. `site.js` is the beta file with small additions.
- New parts live in `pages.css` and `pages.js`, using the beta's colours and timing.
- Pages are generated: edit `tools/parts.py` (menu, footer, shared blocks) or `tools/build.py` (page copy), then run `python3 tools/build.py`. The waitlist page is kept by hand. Nothing in `tools/` is published.
- Raise `V` in `tools/parts.py` whenever CSS or JS changes.

## Reference map

| Section | Base | Meeting reference (idea only, no copied art, wording or code) |
| --- | --- | --- |
| Logo, fonts, colours, menu, hero, marquee, ask box, sticky cards, Edu Stacks, origin, footer | Beta site | none |
| Three programme letters | new | Arc: black banner that opens a letter |
| Ball on the stairs | Beta hero art | Clay: ball travelling through a 3D scene |
| Product menu picture | Beta menu | Aside: picture follows the row |
| Learnology tabs | Beta stage cards | Clay: tabs that recolour the panel. NextWork: project steps |
| Crettel OS and web views | new | Notion: one workspace. Obsidian: graph view |
| Cugent characters | new | Grok bots: simple shapes with eyes that follow |
| Circle and ask | new | heyclicky: screen context, voice, background tasks |
| Dominoes, calculator, search | new | Clay |
| About circles, four hiring steps | new | Clay company pages |

Type: the brief mentions Arc typography. The site keeps the beta's fonts (Inter Tight, Inter, Playfair Display, JetBrains Mono). Changing them is one edit in `tokens.css` plus the font link in `tools/parts.py`.

## Placeholders to replace

- Waitlist counter shows 750, labelled "goes live at launch". It is not a real count.
- "Ask away" says live answers arrive with the web app and gives the email address.
- Product windows are sample content marked "Preview" or "Sample".
- Basic, Architect and Innovator features come from the brochure plans and need confirming.
- Programme photos are illustrative.

## Server work still needed

Endpoints are set in `config` at the top of `pages.js`. Keep keys on the server.

| Feature | Required service |
| --- | --- |
| Ask away | POST `{question}`, return `{answer}` from approved documents, with rate limits |
| Counter | GET `{count}` of confirmed waitlist entries. `countOffset` is added on the page |
| Search with AI | Not connected. Keyword search works now |
| Founder jobs | Sign-in, storage and publishing. `/careers/admin/` keeps drafts on the page only |

## Files no longer used

Left in place for a decision: `studio.css`, `clay.css`, `studio.js`, `fx.js`, `ballrun.js`, `workspaces.js`, and the images in `assets/img/clay/` and `assets/img/run/`, plus `buddy.webp`.

## Questions for the founders

1. Final names of the three Learnology blocks, programme features, and the rest of the Edu Stacks list (nine of about fourteen are here).
2. Brand guidelines, partner logos, programme videos, social links, the Aside link and the flip-clock reel.
3. Jobs, salary and equity ranges, benefits, and the privacy wording.
4. Company name: the privacy page says "CuttrLabs Pte. Ltd.", the footer says "Cuttr Labs Private Limited" as asked. Which is right?

## 18 December, second pass: new pictures, texture and motion
- Every old picture is replaced except the logo and the four team portraits. New files are in `site/assets/img/v2/`. The old files in `art/`, `stacks/` and `og.jpg` are kept but no longer used by the pages (logo and grain texture excepted).
- Hero: squiggle, clouds, then a ball that runs the track into the bowl. It runs again on Learnology.
- Sponge cards on the Cûgents, curved domino run, floating shapes and a changing Cûgent on the four use-case pages, three programme clips (generated, fictional people).
- Close check done on desktop (1440) and phone width (375) in Chrome: dominoes rebuilt as solid blocks, picture crops fixed on phones, small labels darkened, repeated clips removed from Current programmes, achievements and portrait pop-in added to About.
- Still to do: Safari and a real phone, references from Mahesh.
- Founders to confirm: the "CuttrTalkX launched in India" line (no date given), short bios for the team.
- Question for the founders: what should the Catalyst page say? It is in the scope but has no content, so it is not built.
- Also checked: every tab, the three menus, the letter, search, the phone menu and the waitlist screens. Fixed: share image rebuilt, phones pan to follow the ball, the Crettel map has a tall phone version, menu picture fills its card. The ball waits until the track is on screen.
- Founders also to confirm: what the Catalyst page should say.

## 19 December, second round: scope cross-check and full review
- The founders' scope page was read again in full. Only the pricing section had changed. Missing parts were added in `tools/more.py`, with behaviour in `site/assets/js/more.js` and styles at the end of `world.css`.
- Home: spaces switch, colour dial, three link cards. Crettel: context, spark ideas, shelf, sharing. Cûgents: build flow, every-step card, team chat, six ready-made jobs, safety, its own FAQ. Pricing: Cûttr AI (coming soon) and Current programmes. Open roles links.
- Full design review done; most findings fixed: chat panel, builder text, flip clock under reduced motion, Cûgents FAQ, joined lines, menu position, tab heights, tick marks, small labels.
- Last look over every page at 1440 and 375 px: reworded headings that sat close to the reference sites, fixed the domino overlap, the programme tick marks and the Start-ups map.
- Known and not fixed: about 1.27 MB of pictures on the phone home page after a full scroll (target 0.7 MB); spare space inside the Learnology tabs on a phone; Cûgents is long and has two builders; waitlist intro is the same for every entry point.
- The waitlist clock shows a sample number and says so. When a live count is connected it shows only the real count; nothing is added to it.
- Not checked: Safari, a real phone, a real waitlist entry.
- Open with the founders: legal company name (privacy page and footer differ) and approval of the privacy text, "world's first" and "three years" wording, how the referral list moves people up, Catalyst, blog, social links, prices, live count, role pay and benefits, typeface.
- `/careers/admin/` opens without a sign-in. It saves nothing. Leave it out of the public release until sign-in exists.
- Unused older art and files are still in the repo; removal needs the owner's approval.

## 19 December, later: demos you can use, and a landing picture that moves

**Demos.** App windows on the home page and eight more pages play by themselves and can be taken over at any moment by mouse, touch or keyboard. Markup in `tools/live.py`, behaviour in `assets/js/live.js`, styles in `assets/css/live.css`. Each carries a "Preview" tag, because the products are not built yet.

**Landing.** `assets/js/hero.js` lays moving parts over the same still picture, on the same pixels:

- The ball rolls from the book under the bridge, comes out of the periscope's opening (the lens slides up), drops to the rail, is thrown into the tray and climbs home. It follows the rails measured from the picture, with gravity.
- The block taps the bridge, the hand lifts, the lens looks toward the pointer.
- Visitors can drag or throw the ball, tap it, or use "Roll the ball". A pause button stops all moving scenes.
- Layers load only after the page has loaded (about 95 KB on desktop, 60 KB on phone). With reduced motion, data saver or any loading error, the still picture stays.
- Changing the picture means cutting the `hero-*.webp` layers again; they are tied to it pixel for pixel.

**Not checked yet:** Safari, Firefox, real phones, screen readers.
