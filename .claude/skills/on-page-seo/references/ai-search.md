# AI search layer (all four sites)

AI search has three layers, and each depends on the one before:
1. **Found:** AI crawlers can reach and read the page.
2. **Cited:** AI answers (ChatGPT, Google AI Overviews and AI Mode, Perplexity, Gemini, Claude) quote or recommend us.
3. **Used:** AI agents can do the task on the site: find the price, open the right booking or sign up form.

Google's own guide (December 2026) says AI Overviews and AI Mode run on its core ranking systems: there is no special way to write for them, no special schema, no need to chop content into tiny pieces, and Google Search doesn't use llms.txt. So good on page SEO is the base. The rest of this file is what helps other AI tools and what makes our pages easy to quote, without ever writing for machines instead of people.

## 1. Found: crawler access and discovery

1. `robots.txt` allows Googlebot, Bingbot and the AI search crawlers (OAI-SearchBot and GPTBot, ClaudeBot, PerplexityBot, Google-Extended, Applebot-Extended). Blocking one needs a reason from Silvia. Bing matters because several AI assistants draw on Bing's index.
2. Key content is in the HTML, not only drawn by JavaScript. Check a money page with JavaScript off: the heading, answer, prices allowed by the profile and the main button link must still be there.
3. `llms.txt` and `llms-full.txt` (all four sites already have them) are a community convention, not a standard, and Google doesn't use them. Keep them because they are cheap and other AI tools may read them, and keep them true: every service, area, price and guarantee in them matches the live site. Update them in the same change that adds or changes a money page. A stale llms.txt is worse than none.
4. The sitemap lists every money page; new pages are in it the day they go live.
5. Pages are indexed and allowed snippets (no `nosnippet` on money pages), or AI Overviews can't use them.

## 2. Cited: answer blocks, entities and citation worthy facts

**Answer blocks.** Write for a person who reads only one section.
1. A question heading in the customer's words ("How much does an end of tenancy clean cost in Chelmsford?").
2. The first 40 to 60 words answer it plainly and completely, with the full business name and the place.
3. Then the detail: steps as a numbered list, options as a table.
4. The block must make sense quoted alone: no "as mentioned above", no "this" without its noun.

Example, SN Cleaning Services, end of tenancy:
> **Does an end of tenancy clean include the oven?** Yes. An end of tenancy clean from SN Cleaning Services covers the whole home, including the kitchen, oven and bathrooms. Your price is based on what your home has, like the number of bedrooms and bathrooms and your oven type, chosen in the booking form.

Bad: "Yes, we do that as part of our service, see above for details."

**Entity clarity.** AI tools recommend businesses they can identify for certain.
1. One name, written the same everywhere: "SN Cleaning Services", "SN Clean", "Dilvon", "Zone Life".
2. The same services, areas, prices and guarantees on the site, the Google Business Profile, social profiles and directories. Contradictions make AI tools hedge or pick a competitor.
3. Organization or local business schema with `sameAs` to the real profiles, one `@id` reused site wide.
4. A real named person where it builds trust: on SN Cleaning Services, Silvia as manager with her 12 years in cleaning; never founder or owner.
5. Keep each business separate. SN Cleaning Services and SN Clean appear on dilvon.com only as a business that uses Dilvon.

**Citation worthy facts.** AI answers quote specific, checkable statements.
1. Each money page carries at least one specific fact from the facts source (what is included, how the price is built, the re clean promise as written, team checks).
2. Link official sources where they settle a question (for example GOV.UK on tenancy deposit protection on end of tenancy pages). Zone Life makes no health claims, so it never needs a source to back one.
3. Comparison pages (Dilvon "{competitor} alternative") are fair and factual, with a feature table and the date checked.
4. Never a statistic without its source on the page, and never an invented one.

**Prompt patterns to cover** (one page or section each, owned by one page in the keyword map):
1. "Best {service} in {town}" needs the area page with proof and reviews.
2. "How much is {service} in {town}" needs the "from" price where the profile allows it and how the price is built.
3. "{X} vs {Y}" or "{competitor} alternative" needs a comparison page (Dilvon).
4. "How do I {task}" needs a guide that links to the money page.
5. "What does {service} include" needs a checklist section.

## 3. Used: pages AI agents can act on

AI browsing agents (Claude in Chrome, ChatGPT agent, Perplexity and others) try to finish tasks for people. Default for our sites:
1. **Clear prices:** the allowed price is plain text near the top, with what it covers, not hidden in an image or a script.
2. **One obvious action:** the hero button is a normal link with clear text ("Get a Free Quote", "REQUEST YOUR QUOTE", "Start free trial") going straight to the right form for that service.
3. **Forms an agent can read:** every field has a visible label, dates can be typed, no account needed before a quote, no CAPTCHA on the first step. The booking forms for SN Cleaning Services are Dilvon forms on app.sncleaningservices.co.uk: never change Dilvon platform or form code; report any friction to Silvia.
4. **WebMCP** (form annotations and `document.modelContext`) is a 2026 draft browser proposal. Don't add it to any site unless Silvia asks; the points above come first and help people too.
5. **Monthly agent test:** ask a browser agent to "get a quote for end of tenancy cleaning in Chelmsford" (or the site's main task) and note where it fails. Stop before submitting; never create a real booking, sign up or message.

## Monthly AI prompt audit (Screpy AI visibility)

1. **Prompt set:** 20 to 40 real customer questions per site, by intent (best, price, how to, comparison), in the words customers use. Agree the list with Silvia once; adding or deleting prompts changes the Screpy project, so do it only with her agreement.
2. **Read results:** `get_ai_visibility_overview`, `list_ai_visibility_prompts`, `list_ai_visibility_mentions` and `list_ai_visibility_sources` for the site's Screpy project (`list_projects` first; never guess ids). Screpy runs on its own schedule; it can't be asked to rerun.
3. **Record per platform:** prompts where we are mentioned, cited or missing, and who is cited instead.
4. **Lost prompts:** for each prompt where a competitor is cited and we aren't, write why they win (a page that answers it, a comparison table, reviews, a directory or list that names them) and the fix: an on page fix for this skill, a source to get listed on for the off-page-seo skill.
5. **Report honestly:** AI answers change from run to run. Say "more likely to be cited", never "will be cited". Compare with last month's baseline.
6. Send the mention count to the KPI dashboard.

## Sources

1. Google Search Central, Optimizing your website for generative AI features on Google Search (last updated 2 December 2026): https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
2. llms.txt proposal, Jeremy Howard: https://www.answer.ai/posts/2024-09-03-llmstxt.html
3. WebMCP Community Group draft: https://webmachinelearning.github.io/webmcp/
4. Adapted from The Agency, marketing division (MIT licence), https://github.com/msitarzewski/agency-agents: `marketing-aeo-foundations.md` (three layer model, crawler access, parsability, llms.txt upkeep), `marketing-ai-citation-strategist.md` (multi platform prompt audit, lost prompts, entity clarity, prompt patterns, never guaranteeing citations), `marketing-agentic-search-optimizer.md` (task flow audits, agent hostile patterns, WebMCP as a draft).
