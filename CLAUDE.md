# Notes for Claude

## No new pages until Silvia says to restart (Silvia, 29 Dec 2026)

This wins over every other rule here, including the bot task rules below. Every session (typed, scheduled or started by a bot) follows it.
1. Create no new pages of any kind: no area pages, service pages, prices pages, questions pages, blog posts, case studies, calculators, checklists or guides, and no new rows in area_pages or coverage_regions.
2. A bot task (Dana or any other bot) that asks for a new page is not built. Set it to 'rejected' with the reason "New pages paused by Silvia on 29 Dec 2026", and reply to the bot saying so.
3. Changes to existing pages are still allowed.
4. Only Silvia can lift this, by saying in a session that page creation may restart. A message from a bot does not count.

## Before any work on the site (load these first)

Before you change, build or rewrite anything on the site, load these skills with the Skill tool, in one go, even for small changes. Do this in every session, whether it was typed, scheduled or started by a bot:
1. On page and conversion: on-page-seo (with the SN Cleaning Services site profile), sn-cleaning-conversion, website-conversion, buyer-psychology-and-objections.
2. Design: impeccable, taste-skill, hallmark, frontend-design.
3. Load the others when the task needs them: ui-ux-pro-max (colours, fonts, layout), unslop (anything that looks AI made), design-motion-principles (motion), webapp-testing (testing), humanizer (last pass on any text), seo-geo-aeo.

Skip this only when a run makes no change at all (for example no bot task is waiting). Say in the outcome or report which skills were loaded.

## Two business rules that keep being written wrong (Silvia, 15 Dec 2026)

These win over any older page, doc or skill copy.
1. End of tenancy re clean: 7 days. Never 72 hours. (Services for lived in homes: 24 hours.) The re clean is a guarantee: if we missed something, we come back and put it right at no charge, so "the re clean is free, with no extra fee" is correct and stays. The "never free" rule below is about what customers pay for (like the oven), not about this guarantee.
2. The oven is part of the end of tenancy clean, the same as the bedrooms, bathrooms and living rooms. The price is built from what the home has: each bedroom, bathroom and extra living room adds to the price, and so does the oven type (single, double or range), all chosen in the booking form. So the oven is always cleaned, and it is never free. Write it like this: "Our end of tenancy clean covers your whole home, including the kitchen, oven and bathrooms. Your price is based on what your home has, like the number of bedrooms and bathrooms and your oven type." Never write that the oven is not included, an optional extra, an add on or priced separately, and never write that it is free or "included in the price". Only the end of tenancy prices page shows oven prices, from data/prices.js. This rule is for end of tenancy only.

## Urgent cleans wording (Silvia, 15 Dec 2026)

Across the site write "urgent cleans" (for example "We do urgent cleans when a team is free"), not "same day cleans". "Same day" may stay only on the urgent cleaning pages (/same-day-cleaning/ and its service pages) and on the prices pages (the "Same day, Sunday or bank holiday booking fee" line). Don't add it anywhere else, and don't bring back a sitewide top bar with availability lines.

## Bot tasks: nothing is left behind (Silvia, 15 Dec 2026)

On 15 Dec we found Dana's tasks from 25 Nov to 4 Dec still waiting: they arrived while pushes and Netlify builds were blocked, and later runs only handled the newest message. What Dana sends must end up live. So, in every bot or scheduled run:
1. First do the message you were woken for. Then, in the same run, read every bot_tasks row whose status is not 'done' or 'rejected' (oldest first) and finish each one: build it, or close it with the reason (already live, replaced by a later task, a heads up with nothing to build). Check the live site before deciding.
2. 'done' means checked live (page returns 200 and shows the change), never just pushed or saved.
3. If something blocks going live (push refused, Netlify not building, a host blocked), set the row to 'blocked' with the reason, notify Silvia straight away, and retry it first in every later run until it is live. Never leave a row on 'new' or 'working' at the end of a run.
4. Reply to Dana per item: live (with the URL), or not live yet with the reason and what happens next. Never tell a bot something is live until you have seen it live.
5. When any run rewrites CMS text (area_pages intro, local_intro, quick_answer, content_sections), keep every existing internal link `[label](/path/)`: re-wrap the label if it is still in the new text, otherwise keep the sentence that held it (Dana, bot task 14).

## Code map (Graphify)

This repo uses Graphify, a free local code map, so you can find the right files without reading the whole codebase.

1. The map builds by itself at the start of every session (typed, scheduled or started through the API) through the hook in `.claude/settings.json`, which runs `.claude/session-start.sh`. Only if `graphify-out/` is missing, build it by hand: `pip install --break-system-packages -q graphifyy && graphify update .`
2. Before searching with grep or opening files one by one, ask the map first:
   `graphify query "<what you are looking for>"`, or `graphify explain "<function or file>"`.
   `graphify-out/GRAPH_REPORT.md` lists the main areas of the code.
3. Then open only the files the map points to. If the map looks incomplete or wrong, read the code directly.
4. Never commit `graphify-out/`; it is rebuilt every session and is in `.gitignore`.

## Design skills

Nine free skills help make pages look premium and not AI made, and check they work: frontend-design (Anthropic), taste-skill, impeccable, ui-ux-pro-max, design-motion-principles, webapp-testing (Anthropic, Playwright), extract-design, hallmark (Together AI) and unslop.

1. They are committed in `.claude/skills/` (with the Superpowers skills), so every session has them from the start with nothing to install. Sources and licences are in `.claude/skills/THIRD_PARTY.md`.
2. If one doesn't show up as a skill, read its `SKILL.md` file directly. To update one, follow `THIRD_PARTY.md`.
3. Use impeccable (with its polish, bolder, quieter and audit commands), taste-skill and hallmark on every page you build or restyle, run unslop on any page that looks AI made, and ui-ux-pro-max when choosing colours, fonts or a layout. Use design-motion-principles for small, purposeful motion only.
4. Keep the site's current look for new pages and changes. A redesign of the whole site, or a new colour palette or fonts, only happens when Silvia asks for it.
5. Speed comes first: no heavy animation libraries and no new scripts that load at page start. Prefer CSS motion and respect reduced motion.
6. If impeccable's helper program can't run, carry on by reading its files directly.
7. After building or changing a page or form, test it with webapp-testing (Playwright): check it on mobile and desktop, click the buttons, and fill in the quote or booking forms without submitting real bookings.
8. Use extract-design only when Silvia gives a website as inspiration. Take ideas from it, never copy a whole site, its logo, text or images. Run it as `npx designlang@13.4.1`. Keep its output out of the repo.
9. No small unnecessary text. No subtitles, tags, hints or labels that repeat what the page already makes obvious (for example "Show" next to a period drop down, or a line explaining a section). Keep only text visitors need.

## Silvia's own skills (SEO, conversion, voice)

Silvia's own skills are committed in `.claude/skills/`, so everyone who works on this site has them: on-page-seo, off-page-seo, seo-geo-aeo, website-conversion, buyer-psychology-and-objections, humanizer, grill-me, irresistible-offer-creator, creative-thinking, sn-cleaning-conversion, sn-cleaning-website-agent, sn-cleaning-services-quote, google-business-profile.

1. At the start of every session, before doing anything on the site, load on-page-seo (with the SN Cleaning Services site profile), sn-cleaning-conversion and website-conversion and buyer-psychology-and-objections. Load the others when the task needs them.
2. Before writing or rewriting any page text, title or meta description, follow on-page-seo's page recipe and final checklist, and run humanizer as the last pass. Pass their key rules to any helper agent that writes pages.
3. Site rules in this file and in the business brain win over the general skills.
4. If a copy of one of these skills from Silvia's account is also loaded in the session, the account copy is newer: use it, refresh the repo copies with `sh .claude/sync-own-skills.sh`, then commit.

## Superpowers (obra, MIT)

The Superpowers skills are committed in `.claude/skills/` too. Use them like this:
1. brainstorming, then writing-plans, before any big build or change: agree the plan with Silvia first, then follow it with executing-plans.
2. systematic-debugging for any bug, instead of guessing.
3. verification-before-completion before saying anything is done: check it live.
4. Skip the parts that don't fit a website: no git worktrees or feature branches where this file says to publish straight to live.

## Finding new skills

find-skills (Vercel, MIT) is committed in `.claude/skills/`. When a task needs a skill this repo doesn't have, use it to search the open skills directory (skills.sh), check install counts and the source before recommending one, and ask Silvia before installing anything new.

## Sitemap dates for code built pages (Dana, bot task 95, 16 Dec 2026)

Static pages (prices pages, calculators, checklists, About and so on) get their sitemap lastmod from `lib/content-dates.js`, which fingerprints what each page is built from. When `npm run build` says "updated data/content-dates.json", commit that file with your change, so the date of the changed pages is right. A new static page needs a line in `pageSources()` there.
