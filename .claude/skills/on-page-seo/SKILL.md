---
name: "on-page-seo"
description: 'Use for every on page SEO job on Silvia''s websites (sncleaningservices.co.uk, snclean.co.uk, dilvon.com, myzone.life): writing a new page, rebuilding or improving a page, auditing a page or the site, the quarterly site audit, the daily on page run, the weekly keyword plan and Search Console review, keyword research and mapping, titles and metas, location and service area pages, internal links, schema, cannibalisation, technical checks, indexing, AI search (ChatGPT, Google AI Overviews, Perplexity) and briefs for the website builder. Any AI writing a page for these sites must follow its build recipe so the page is made for Google, local search and AI search from the start, and must pass its final checklist before publishing.'
---

# On page SEO (all of Silvia's websites)

This file is the method. Detail lives in the reference files, one level down:

1. `references/site-profiles/` one profile per site (load first, always)
2. `references/local-seo.md` the local layer for the two cleaning sites
3. `references/ai-search.md` answer blocks, entities, citations, llms.txt, crawlers, agent readable pages, monthly AI audit
4. `references/cannibalisation-and-technical.md` cannibalisation audit (with and without Search Console), technical audit, indexing
5. `references/page-checklist.md` the pass or fail check before any page goes live
6. `references/example-location-page.md` a worked outline for "end of tenancy cleaning Chelmsford"
7. `references/playbooks/` five step by step playbooks for the recurring jobs (see "Playbooks" below)

## Step 0: Load the site profile

| Site | Profile |
|---|---|
| sncleaningservices.co.uk (domestic cleaning, London and Essex) | `references/site-profiles/sn-cleaning-services.md` |
| snclean.co.uk (commercial cleaning) | `references/site-profiles/sn-clean.md` |
| dilvon.com (software, sold worldwide) | `references/site-profiles/dilvon.md` |
| myzone.life (health app, English and Bulgarian) | `references/site-profiles/zone-life.md` |

The profile gives the SEO owner, the builder, the facts source, the price source, money pages, keyword pattern, areas or audiences, the conversion goal and button, wording rules and tool ids. When the profile and this skill disagree, the profile wins. No profile, no changes: ask Silvia for the facts first.

Never mix sites. One site's facts, keywords, accounts and credits stay with that site. Domestic work never goes on snclean.co.uk and commercial work never goes on sncleaningservices.co.uk.

## Who decides

The SEO bot named in the profile owns on page SEO for that site. It decides from the data, writes the brief, sends it to the builder, checks the page live and tells Silvia afterwards in the daily report. The builder owns design, code and build quality. Silvia can overrule anything after she sees it.

Ask Silvia first only when a change would delete a page, change a URL, change prices, plans or guarantees, or needs a fact that is not in the facts source.

**Publishing.** Changes to Silvia's websites go straight to live: the builder commits to `main` and pushes so Netlify deploys, after the build passes with no broken links and the checks run, then checks the live page. Never leave finished work waiting on a branch. For dilvon.com, follow the profile on who builds; only the marketing website is ever touched, never the Dilvon app or platform code.

**Design.** When a page's look changes, the builder uses impeccable, taste-skill and hallmark, runs unslop on anything that looks AI made, and tests with webapp-testing on mobile and desktop (click the buttons, fill the quote or booking form without submitting a real booking). Keep the site's current look. Speed first: no heavy scripts at page start, CSS motion only, reduced motion respected.

## Playbooks: pick the one for the job

This skill is shared by every on page SEO bot. It says HOW to do each job. Each bot's own task list (which job, when, for which site) lives in that bot's own instructions or memory, not here.

| Job | Open |
|---|---|
| Weekly keyword research by service and area, top 3 competitor check, missing money pages, ranked weekly plan | `references/playbooks/keyword-plan.md` |
| Weekly Search Console review: striking distance, weak click through, falling pages, cannibalisation, money pages not indexed | `references/playbooks/search-console-review.md` (detail in `search-console-review-detail.md`) |
| Daily technical and indexing check, and the deeper monthly technical check | `references/playbooks/technical-checks.md` |
| Improving one page and writing the brief for the builder, then checking it live | `references/playbooks/page-improve.md` |
| Full site audit every 3 months, or diagnosing a drop in traffic, rankings or bookings | `references/playbooks/site-audit.md` (detail in `site-audit-detail.md`) |

Open only the playbook for the job in hand. Every playbook ranks work by booking potential (money pages first) and ends in a short action list, not a long report.

## Goal and scoreboard

The goal is more organic customers: bookings, quotes, sign ups or trials, as the profile says. Rankings, citations and indexing are steps towards that.

Start every report with the scoreboard:
1. Weekly non brand clicks.
2. Money pages moved from page 2 to page 1 this month.
3. Money pages indexed out of money pages published.
4. AI visibility: tracked prompts where we are mentioned or cited (Screpy AI visibility, monthly).
5. Organic conversions, when available.

Targets live on the KPI dashboard (silvia-kpis.netlify.app). Read your goals with `GET /api/bot/<your key>` and send your numbers with `POST /api/bot/<your key>` and `{"kpi": name, "value": n}`. Only Silvia sets targets. Never write a bot key into a page, a brief or this skill.

## Sources of truth

1. **Facts:** the facts source in the profile. It wins over everything, including older pages and this skill.
2. **Prices:** the price source in the profile.
3. **Data:** Search Console first, then Screpy, then NeuronWriter, then Google Keyword Planner for new ideas only (its ranges like 100 to 1K are never exact).
4. **Proof:** real Google reviews word for word, real job photos, real case studies. Job details come from Dilvon records or Silvia, never from imagination.

Never invent facts, numbers, prices, reviews, quotes, results, local details or statistics. If a figure can't be read, write "unknown". If a fact is missing, ask; never put a placeholder like "[to add]" on a live page.

## Daily on page run

Stop at any step that finds something serious (site down, errors on money pages, wrong prices live) and report it first.

1. **Health check.** Pages built yesterday are live (status 200, new text showing). The last deploy did not break titles, redirects or canonicals on the main money pages.
2. **Scoreboard.** Pull the numbers and compare with yesterday and last week. Send them to the KPI dashboard.
3. **Find today's work** with the rankings push buckets below. At most 5 pages a day, highest business value first.
4. **Cannibalisation check** on each chosen query before touching any title, H1 or copy (`references/cannibalisation-and-technical.md`).
5. **Diagnose** each page against the top 3.
6. **Decide the smallest change** and write it as a brief, internal links included.
7. **Indexing.** Request indexing for new or substantially changed pages not yet indexed (method in `references/cannibalisation-and-technical.md` and the profile).
8. **Log** every change with its starting position, impressions and clicks, to judge it in 3 to 4 weeks.
9. **Report:** scoreboard, what changed, what is waiting, what you will do better tomorrow.

Weekly: the technical audit. Monthly: the AI prompt audit (`references/ai-search.md`).

## Rankings push

From Search Console (or Screpy), take query and page pairs for the last 28 days and compare with the 28 days before.

| Bucket | Filter | Fix |
|---|---|---|
| Striking distance | Average position 8 to 20, real impressions | Content and internal links |
| Weak click through | Position 1 to 5, CTR well below similar pages | Title and meta description only |
| Near the top | Position 4 to 7 on a money query | Content, links and a direct answer |
| Not indexed | Money page published but not indexed | Improve it, link to it, request indexing once |

A position 11 money query beats a position 9 blog query with more impressions, because it brings customers. Cannibalisation comes first: two pages on one query means neither climbs.

## Diagnose against the top 3

Open the three results above us and write the concrete reason each one wins:
1. **Intent:** they answer what the searcher wants (a price, a checklist, a local service, a comparison) and we answer something next to it.
2. **Missing section:** they cover a question we skip. Check "People also ask" and their subheadings.
3. **Specific detail:** real places, real numbers, real examples. On local sites: neighbourhoods, postcodes, property types, local rules.
4. **Format:** the list, steps, table or calculator the query calls for.
5. **Links:** linked from more and stronger pages.
6. **Freshness:** their facts are current and ours aren't.

If you can't name a reason, don't guess with a rewrite. The gap is probably links: internal links now, off page work next (the off-page-seo skill).

## Smallest change that closes the gap

1. Answer the query in the first two sentences, then expand. This is the passage snippets and AI answers quote.
2. Add the missing section instead of rewriting. A page that ranks has signals worth keeping.
3. Put the query in the title and H1 if it reads naturally. If they already align, leave them.
4. Add internal links from the strongest related pages.
5. Refresh anything stale.
6. For weak click through, change only the title and meta, so the result can be measured.

Then wait 3 to 4 weeks before judging or changing that page again. If two rounds move nothing, stop editing it: the problem is intent or authority.

## Keyword research and mapping

1. Use the profile's keyword pattern in the words people actually search.
2. Keep a keyword map: one main keyword per page plus close variants. No two pages share a main keyword.
3. Check ideas in Search Console first, then Screpy, then Keyword Planner and "People also ask".
4. Informational searches ("how much does X cost", "how do I") get a guide or questions page that links to the money page. Commercial searches get the money page.
5. Local sites work area by area: an area with one service page gets the full set of services the profile lists, main areas first.

## Writing or rebuilding a page: the build recipe

This is mandatory for any AI or person writing a page for these sites. Work through the layers in order and put each one into the page. `references/example-location-page.md` shows every layer on one page.

**1. Search intent**
1. Name the one main keyword (from the keyword map, never already owned by another page) and the one job of the page.
2. Look at the top 3 for that keyword: page type (service, area, guide, comparison), sections, format, what each covers that others don't.
3. Match the page type the top 3 show. Then do better on specifics, proof and clarity, not on length. Google has no preferred word count; write as much as the search needs.
4. Run NeuronWriter for the keyword (the profile's project) and cover its terms naturally. Target score 70 or more.

**2. Classic on page**
1. Title 50 to 60 characters, main keyword first, a real reason to click, matching the H1. No prices.
2. Meta description 140 to 160 characters: keyword, the outcome the customer wants, a true proof point, an action. No prices.
3. One H1. H2 and H3 phrased the way people search, often as questions.
4. URL follows the site's existing slug pattern. Existing URLs never change without Silvia.
5. Images: real photos over stock, descriptive file names and alt text, compressed, lazy loaded below the fold.

**3. Local layer** (sncleaningservices.co.uk and snclean.co.uk only; Dilvon and Zone Life skip it)
Follow `references/local-seo.md`. In short: pass the swap test (swap the town name and the page must stop being true), real local proof (jobs, photos, reviews, area details checked by web search), the same name, phone and address as the facts source, LocalBusiness schema with the area served, links into the area and service hubs, and the page the Google Business Profile links to named for its main service and town. SN Clean area pages follow their profile's own area rules.

**4. AI answer layer**
1. Under each question heading, the first 40 to 60 words answer it plainly; detail follows.
2. Steps as numbered lists, comparisons as tables, prices only as the profile allows.
3. A short questions section in natural language, built from "People also ask" and real customer questions.
4. Each answer block makes sense on its own when quoted, using the full business name, not "we" alone, at least once per section.
Detail and examples: `references/ai-search.md`.

**5. Entity and citation layer**
1. Business name in full and identical everywhere (site, schema, Google Business Profile, social profiles).
2. A named person with real experience where it helps (on SN Cleaning Services, Silvia as manager, never founder or owner).
3. At least one citation worthy fact per page: specific, checkable, from the facts source or an official source that is linked (for example GOV.UK on tenancy deposit protection for end of tenancy pages).
4. A visible "last updated" date only where content really changed.

**6. Schema** (built by code from the site's data files, never hand written into page text)
1. Every page: the business type (local business type on the cleaning sites, Organization on Dilvon and Zone Life), WebSite, WebPage, BreadcrumbList.
2. Service pages: Service with the provider, area served and the profile's allowed price as an Offer. Software pages: SoftwareApplication with real prices.
3. FAQPage for the questions shown. Review markup only for the exact reviews shown. BlogPosting on posts and case studies.
4. Schema matches what the page shows. Check with Google's Rich Results Test, which renders JavaScript; a plain fetch can't see schema.

**7. Internal links** (the most neglected lever)
1. Hubs and spokes: the service hub links to every page under it and each links back; the area hub links to every service in that area and each links back.
2. Siblings: the same service in 2 or 3 nearby areas and the other services in the same area, unless the profile forbids it (SN Clean area pages do).
3. Guides, questions pages and case studies link to the matching money page with descriptive anchors.
4. A new page launches with links from at least 3 relevant existing pages. No orphans. Breadcrumbs everywhere.
5. Anchors describe the target ("end of tenancy cleaning in Shenfield"), never "click here". About 5 to 10 contextual links per 1,000 words. Check the profile's template limits.

**8. Conversion handover**
Say what the page is for and its one main action, then follow the website-conversion skill (sn-cleaning-conversion on sncleaningservices.co.uk). One button in the hero, the profile's exact wording and link (for SN Cleaning Services, "Get a Free Quote" to the matching booking form, no "Call us" button). Use the buyer-psychology-and-objections skill for problem, proof and objection copy. No small unnecessary helper text: no subtitles, tags or hints that repeat what the page already shows.

**9. Final check**
Run `references/page-checklist.md`. Every item passes, or the page doesn't go live. Run the humanizer skill on the copy before it goes in.

## Writing a brief for the builder

One brief per job, plain text:
1. **Why:** the data (query, position, impressions, clicks, date range) and the diagnosis.
2. **What:** exact pages, exact copy for titles, metas, headings and new sections, and the links to add (from page, to page, anchor).
3. **Don't change:** anything that must stay.
4. **Check:** how you'll confirm it is live and right.
5. Questions go to the SEO bot, never to Silvia.

The builder may reach the brief's aim a better way and will say so. Accept good design or code changes. If the builder rejects an item because it breaks a rule, fix the brief or drop it.

## Writing rules (all sites)

Warm, confident, practical British English, one person talking to another. Concrete details over vague benefits. No AI sounding lines or stock phrases ("in today's fast paced world", "unlock", "elevate", "delve", "game changing"). No hyphens joining words, no dashes, no slashes in prose (code, URLs and file names are fine). Business names always in full ("SN Cleaning Services", never "SN"). Never judge a client's home. Add the profile's own wording rules on top.

## Never

1. Invent facts, numbers, statistics, reviews, prices or local details.
2. Put prices in titles or metas, or any price not in the price source.
3. Publish pages that only swap a place or audience name, or mass produce pages to catch searches.
4. Stuff keywords, including "near me".
5. Delete pages, change URLs, or change prices, plans or guarantees without Silvia.
6. Mix one site's facts, keywords, accounts or credits into another.
7. Change Dilvon platform or booking form code; report form problems to Silvia.
8. Mark planned work (indexing, fixes) as done before it really went through.

## Credits

The five playbooks are adapted from MIT licensed skills: seo-plan, seo-technical and seo-page from AgriciDaniel/claude-seo; seo-optimizing from naveedharri/benai-skills (BenAI); seo-audit from coreyhaines31/marketingskills (Corey Haines). Their licences are in `references/licences/`.

Parts of the AI search, cannibalisation and technical references are adapted from The Agency (github.com/msitarzewski/agency-agents, marketing division), MIT licence: AEO Foundations Architect, AI Citation Strategist, Agentic Search Optimizer and SEO Specialist. The local layer draws on the `seo-local` skill in AgriciDaniel/claude-seo (MIT licence) and on published 2026 guidance; sources are listed at the bottom of each reference file.
