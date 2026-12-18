# December website rework

**Status:** The static review site is implemented on `rework-2026-12`. Serve `site/` as the web root. The branch is ready for design and content review. The next implementation step is connecting approved server services.

## Delivered

- **Landing and navigation** — Three school announcements with founder letters and call requests, the generated studio landscape with ball motion, curriculum strip, rotating Learnology previews, searchable page directory with Cmd/Ctrl+K, product previews, Crettel outline and connection views, recruiter invitation, nine documented Edu Stacks, domino CTA, founder story, six FAQs and flip-clock CTA. Users can pause rotating views. Reduced motion is respected.
- **Product** — `/learnology/`, `/cugents/`, `/crettel/`, `/cucomm/` and `/current-programmes/`. Interactive examples use sample content. The Cugent responds to the pointer and clicks. Crettel includes five audience perspectives. The programme directory separates current institutional offerings from upcoming plans.
- **Pricing** — School and individual views, custom quotes for the three current programmes, and coming-soon Basic, Architect and Innovator plans. The future-programme calculator uses clearly labelled invented rates for students, hours and credits.
- **Use cases** — Institutions, Enterprise, Start-ups and Universities each have a page and talent-network waitlist entry points. Institutions can assemble a sample brief using a selected notebook context. University and Industry Leader programmes are marked coming soon.
- **Company** — About, Careers, Contact and Press. About includes the existing team portraits. Careers includes fifteen provisional roles and a team filter. The founder form at `/careers/admin/` previews a draft in memory. Contact opens an email draft or the existing call-request form.
- **Waitlist and discovery** — Preserved Netlify Forms registration, field names, conditional questions, referrals and call intent. Updated the programme choices and future-plan labels. Updated the sitemap, site directory, search aliases, social preview metadata and structured organisation data. The static site uses the existing Netlify configuration.

## Backend handoff

The adapters in `site/assets/js/studio.js` are disabled until their endpoints are configured. Keep credentials server-side.

| Feature | Front end | Required service |
| --- | --- | --- |
| Ask away | Accepts a question, handles unavailable service and expands long answers | POST `{question}`, return `{answer}` from approved public documents. Supply a server-side OpenRouter key, retrieval and rate limits. |
| AI page finder | Local directory and natural-language keyword matching work now. Configuring the endpoint enables the AI control. | POST `{query}`, return `{path}` from the public page directory. The client accepts listed destinations only. |
| Shared counter | One `countOffset` value, set to 750. With no service, the display identifies the offset and says the live count is unavailable. | GET `{count}` as a nonnegative integer from confirmed, deduplicated waitlist submissions. Exclude the display offset and all personal data. The client refreshes every minute. |
| Founder jobs | Non-indexed local draft form. Drafts clear on reload. Public listings are static. | Founder authentication, server authorization and validation, persistent listings and publication workflow. |

## Artwork and defaults

Generated and optimized four original WebP assets under `site/assets/img/art/`. `studio.webp` is the sculptural hero, `buddy.webp` the Cugent, `programme-stills.webp` the speaking/music/coding triptych, and `field-recorder.webp` the Learnology course cover. Programme stills are illustrative. Existing team photographs, brochure imagery and nine named badges were retained.

The curriculum strip uses names in type. Partner logos, programme videos, the remainder of the Edu Stack list, approved social links, benefits, compensation, equity and verified job arrangements are pending. Programme duration is agreed with the institution on a call. The page gives an email-draft action for enquiries and uses the waitlist form to request a call.

## Verification

- Checked every new page in headless Chrome at 1440 px and 375 px, including switchers, search, runtime errors and horizontal overflow. Also checked the retained waitlist, privacy and 404 pages at both widths.
- Reviewed landing screenshots at both widths and adjusted the mobile image crop and text placement.
- Exercised the three letters, FAQ fallback, counter preview, calculator, project builder, founder draft form, Cugent and full school call-request journey locally at both widths. The journey used the local preview path and verified the recorded intent, programme and meeting request.
- Checked local links, asset references and fragments across all nineteen HTML files. No live registration or external contact message was sent.
- Opened the available live references. Hover checks succeeded on Arc, Clay, Notion, Obsidian, Kinso, Grok, NextWork and heyclicky. The secondary Kinso and Mercor pages opened, but the selected hover target did not resolve. The supplied scope has no Aside URL.

## Questions for Goutham and next steps

1. Confirm the names of the three Learnology workspaces, final programme features and durations, gamification details, and remaining Edu Stacks.
2. Supply approved brand assets, usable partner logos, programme footage, social profile URLs, the Aside reference and the flip-clock reel.
3. Confirm approved jobs, salary and equity ranges, work arrangements, benefits, press guidance, launch milestones and privacy wording. Approve or replace provisional copy before publication.
4. Choose the owner of the waitlist count service, the approved FAQ documents and the founder identity provider. Connect the services and test them on an authorized preview deployment.
5. Review the branch before deciding on any merge or deployment.
