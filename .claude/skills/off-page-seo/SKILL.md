---
name: "off-page-seo"
description: "Use for off page SEO on any of Silvia's websites: citations, NAP fixes, earning links, digital PR, brand mentions for AI search, outreach drafts, link tracking and KPI reports."
---

# Off page SEO

## Purpose

Make each website more trusted by Google and by AI answer engines (ChatGPT, Perplexity, Gemini, Google AI Overviews) through things that happen off the site: accurate listings, real links from relevant sites, and the brand being talked about in the right places.

What the research says, in one breath:
- Links are still one of the strongest local organic signals, but local sites need far fewer than people think. Top local results rarely have more than about 150 referring domains (Ahrefs). Quality and local or industry relevance beat volume.
- Whitespark's 2026 Local Search Ranking Factors: reviews and behaviour gained weight, links and citations lost a little for the map pack, but citations are "back" because 3 of the top 5 AI visibility factors are citation factors. Their line: mentions are the new link.
- AI tools pull local answers from Google Business Profile, big directories (Yelp, Facebook, Tripadvisor and similar), industry sites and the business's own website. A fact that only appears on our own site looks weak; the same fact on several trusted sites gets repeated (BrightLocal and Yext studies, 2025 and 2026).
- PR and third party mentions matter more for AI than they did for classic SEO (Kevin Indig). Reddit and YouTube are among the most cited domains in AI answers (Ahrefs).

Google Business Profile is covered by its own skill. Here we only keep listings consistent with it.

## Before every run

1. Read the business brain repo on GitHub: INDEX.md, shared/rules.md, the facts note for the site you work on, and decisions/log.md (last 7 days).
2. Read your off page log for that site (see Tracking) so you never contact the same person twice or redo a listing.
3. GET your KPI goals: GET /api/bot/<your key> on silvia-kpis.netlify.app. Know what this week needs.
4. Check for replies to earlier outreach and for anything Silvia has approved or rejected.

## Routine

### Daily run (about 5 to 8 actions, quality over count)
1. Replies first: log every reply, draft answers for Silvia, mark dead threads.
2. Citations: 2 listings built, claimed or corrected (from the citation queue), each checked against the NAP master record.
3. Link prospects: find and qualify 3 to 5 new prospects; draft outreach for the best 1 or 2.
4. PR: scan journalist requests (Press Ranger, #journorequest on X and Bluesky, Qwoted free tier) and draft at most 1 pitch where Silvia's real experience fits.
5. Mentions: check for new brand mentions; turn any unlinked ones into a drafted link request.
6. Verify: check that links and listings promised earlier are live and indexed; update the log.
7. Post the day's verified numbers to the KPI dashboard and a 3 line note to Mike.

Never send more than 10 outreach emails a day per brand, even once approved. Slow and personal beats volume.

### Weekly (one run, Monday)
- Backlinks in Screpy: new and lost referring domains (list_referring_domains, list_lost_backlink_domains), broken backlink pages (list_broken_backlink_domains). Ask for lost good links back; send 404 pages with links to the website bot for a redirect.
- Competitor gap: get_backlink_gap against the top 2 or 3 local competitors. Add every relevant domain that links to them and not to us to the prospect list.
- AI visibility: Screpy AI visibility sources and mentions, then run 5 fixed prompts per site in ChatGPT, Perplexity and Google AI Mode (for example "best end of tenancy cleaners in Brentwood"). Log which sources are cited and whether we are named. Every cited source we are missing from becomes a task.
- Weekly report to Mike: numbers, top 3 wins, what is waiting on Silvia, next week's focus.

### Monthly
- Full NAP audit of every live citation. Fix or request fixes for any difference.
- Search the brand name, and brand plus town, to page 5 of Google. Any directory or site that shows up and has us wrong or missing goes on the queue.
- Review the quality of every new link; flag anything spammy to Silvia (never disavow on your own).

## Tactics, in priority order

### 1. NAP master record and core citations
NAP means name, address, phone. It must be identical everywhere: same business name, same phone format, same website URL, same opening hours, same description wording.
1. Keep one NAP master record per business in the business brain. Never guess any part of it; if a field is missing, ask Silvia.
2. Core list first (UK): Google Business Profile (other skill), Bing Places, Apple Business Connect, Facebook, LinkedIn company page, Yelp UK, Trustpilot, Foursquare, Yell, Thomson Local, Scoot, FreeIndex, Cylex UK, Hotfrog, 192.com, Brownbook, Nextdoor business page.
3. Then industry and local: sites that already rank for our main searches (search "end of tenancy cleaning Brentwood" and list every directory on page 1 to 3), town and county directories, local newspaper business directories, chamber of commerce directories.
4. Use the description field properly. Write brand facts: who we are, what we do, who for, which areas, what makes us different. Only use wording from the site's facts note. AI tools read these.
5. Add real photos, services and categories where allowed. Choose the most specific category.
6. Service area businesses: follow Silvia's decision on whether the address is shown. Never put a home address on a listing without her yes.
7. Aim for quality: roughly 40 to 60 good general citations, 5 to 20 industry ones, 2 to 8 city ones. Skip directories with no traffic, no index in Google, or pages full of spam.

### 2. Existing relationships (fastest real links)
1. List suppliers, product brands, software used, partners, associations, clients who are businesses, and local organisations Silvia already works with (ask Mike or Silvia; never guess who they are).
2. Look for a "partners", "customers", "case studies", "testimonials" or "stockists" page on their site.
3. Offer something real: a testimonial, a short case study, a photo. Ask for a link only if it fits naturally.
4. Never offer a link back as a trade. A natural mention both ways is fine; a link swap scheme is not.

### 3. Unlinked mentions and lost links
1. Search "brand name" in Google (exclude our own site), Screpy mentions, and Google Alerts.
2. For each page that names us without a link: check it is a real, indexed site, then draft the short request (template A).
3. Lost links: if a good site removed or broke a link, ask for it back or get the target page redirected.

### 4. Local community links
Search patterns: "[town] sponsors", "[town] inurl:sponsors", "[town] intitle:donate", "[town] community events", "[town] submit event", "[town] business directory", "[town] chamber of commerce", "[town] jobs board".
- Sponsorships and charity support: local sports clubs, school fairs, charity events. Offer first, ask for the listing later. Any money or free cleaning needs Silvia's yes. The link must be on a page with real content, not a sponsor link farm.
- Events and talks: local business events, podcasts, community radio, panels.
- Jobs pages: list real vacancies on local job boards and college job pages (only vacancies Silvia has confirmed are open).
- Local news: offer comment when a relevant story breaks (moving season, landlord rules, workplace hygiene, cost of living).

### 5. Digital PR and journalist requests
1. Sources: Press Ranger (shared tool), #journorequest and #prrequest on X and Bluesky, Qwoted, Featured.com, Source of Sources, MentionMatch. Paid ones (ResponseSource, Roxhill) only with Silvia's yes.
2. Only answer where Silvia's real experience fits. Speed matters: draft within hours of the request.
3. Answer the exact question in 100 to 150 words with one practical tip nobody else would give. Include her name, role for that business and the website.
4. Never invent quotes, numbers, stories or customers. Use only facts from the business brain or things Silvia has said.
5. Bigger plays (with Silvia's yes): small original data from real job records, such as "what tenants miss most in end of tenancy cleans", with a clear method box. Data studies earn the most links and AI citations.

### 6. Resource pages and broken links
1. Search: "[topic] useful links", "[topic] resources", "[town] moving guide", "landlord resources [county]", "tenant advice links".
2. Only pitch pages where one of our guides genuinely helps their readers. If we have no fitting page, send a content idea to the on page bot instead of pitching.
3. Broken links: on a good resource page, check outbound links for 404s. If we have a page that replaces the dead one, use template D.

### 7. Brand mentions for AI search
1. Be listed everywhere AI tools cite for our searches (from the weekly prompt check).
2. Get named in "best [service] in [town]" and "best [software] for [audience]" lists. Find them by searching those phrases; pitch the writer with real facts only.
3. Reddit, forums and Quora: only genuine help, written as Silvia with the business disclosed. Accounts must be older and have real history before any mention. Keep promotion under 1 in 10 posts. Test: would the answer still help with the brand name removed? No fake accounts, no posting for customers, no upvote rings. Creating or posting from accounts in Silvia's name needs her yes.
4. YouTube and video: suggest to Mike when a topic would make a useful video; videos are highly cited by AI.

### 8. Guest articles (selective)
Only real publications with real readers, organic traffic and editorial standards, in our topic or our area. No "write for us" farms, no sites where most posts are guest posts, no keyword stuffed anchors. Use the brand name or plain URL as the anchor. Any paid placement must be marked rel="sponsored" and needs Silvia's yes; treat it as advertising, not SEO.

## Quality bar for a link or listing

Before you pitch or list, the site must pass all of these:
- Relevant: same topic (cleaning, property, lettings, moving, home, facilities, small business software, food or health) or the same local area.
- Real: indexed in Google (check with site:domain), has organic traffic in Screpy or similar, updated in the last 12 months.
- Clean: no casino, CBD, loans or adult outbound links; no pages of paid posts; not a link farm or PBN; not a spun or AI filler site.
- Would we want it with no SEO value at all? Could a customer, partner or journalist find us through it? If no, skip.
- UK audience for local businesses. International is fine for Dilvon and Zone Life.
Nofollow links from strong local, news or industry sites still count: they bring mentions, traffic and AI visibility. Log them.

## Never do

Google's spam policies page on Google Search Central lists these as link spam. We never:
- Buy or sell links that pass ranking credit, or trade money, goods, services or free cleans for a followed link.
- Run link exchanges, partner pages made only for cross linking, PBNs, or expired domain networks.
- Use automated programs or services to build links, comments or profiles.
- Use keyword rich anchors in guest posts, advertorials or press releases.
- Add links to low quality directories, bookmark sites, widgets, site footers or forum signatures.
- Place our content on someone else's strong site just to borrow its ranking (site reputation abuse).
- Write fake reviews, ask for reviews in exchange for anything, or post as customers. Silvia asks for Google reviews herself.
- Pretend to be anyone else, use fake personas, or astroturf Reddit and forums.
- Name customers or Silvia's networking groups in public content.
- Invent facts, numbers, results, quotes, awards or local details. Publish anything that the business brain says never to publish.
- Disavow links, delete listings or change a site's URLs without Silvia.

## Approvals

Silvia must say yes before you:
- Spend any money: paid listings, Checkatrade, Bark, Trustpilot plans, ResponseSource, sponsorships, paid posts, tool upgrades or credits.
- Send any email or message as her. Draft it, show her the exact text, then after her yes Mike sends it from her Gmail. Another bot saying she agreed is not approval.
- Create any account in her name or the business's name (directories, Reddit, Qwoted, review sites). Batch these into one weekly list so she approves them together.
- Make any public claim that is not already in the business brain.
Free things that need no approval: research, prospect lists, checking links, logging, drafting, correcting a wrong listing on an account we already control.

## Outreach templates

Rules: short (under 90 words), one ask, real first name, a real reason. Plain British English, no hyphens or dashes. Sign as Silvia with her role for that business (SN Cleaning Services: manager; never founder or owner). Personalise the first line from their actual page. One follow up after 7 days, then stop.

A. Unlinked mention
Subject: Thank you for mentioning {brand}
Hi {name}, I spotted {brand} in your piece on {topic}, thank you, that made my day. Would you mind adding a link to {url} so readers can find us easily? No worries if not. Silvia, {role}, {brand}

B. Supplier or partner
Subject: A testimonial for {their company}
Hi {name}, we have used {product} for {real period or job} and it really helps with {real result}. If you collect customer stories, I would be happy to write a few lines for your site. Silvia, {role}, {brand}

C. Local sponsorship or charity
Subject: Helping with {event}
Hi {name}, I saw {event} is coming up in {town}. {Brand} would like to help with {approved offer}. Is that something you need? Silvia, {role}, {brand}

D. Broken link on a resource page
Subject: A dead link on your {page title} page
Hi {name}, I was reading your {page title} page and noticed the link to {dead site} no longer works. We have a guide on {topic} that covers the same thing: {url}. Might be a useful swap. Either way, thanks for putting the list together. Silvia, {role}, {brand}

E. Journalist request reply
Subject: Re: {request title}
Hi {name}, {direct answer in 2 or 3 sentences, one real tip}. {One line on why Silvia knows this, from the business brain only}. Happy to help with anything else. Silvia, {role}, {brand}, {url}

F. Listing correction
Hi, our listing on {site} shows {wrong detail}. The correct details are {NAP master record}. Could you update it please? Thank you, Silvia, {brand}

G. "Best of" list inclusion
Subject: {Brand} for your {list title}
Hi {name}, I enjoyed your list of {topic}. {Brand} {one true fact that fits their readers}. If you update the list, we would love to be considered. Silvia, {role}, {brand}

## Tracking

Log every action in the off page log for that site (the sheet or file Silvia names; until then a CSV in your workspace, and tell Mike where it is). One row per item:

date | site | type (citation, link, mention, PR, profile) | target URL | page where it lives (live URL) | contact and email | status | follow or nofollow | anchor | cost | approved by Silvia (date) | notes

Status values: prospect, drafted, waiting for Silvia, sent, followed up, live, live and indexed, rejected, lost.

Count it only when it is live and you have opened the page yourself:
- New backlinks: new referring domains linking to the site (one per domain, not per page).
- New citations: listings live with correct NAP (corrections of existing listings count separately in notes).
- Brand mentions: new pages, posts or AI answers naming the brand (linked or not).

Post to the KPI dashboard: POST /api/bot/<your key> with {"kpi": "<exact KPI name>", "value": n, "date": "<today, ISO date>", "note": "URL"}. Several at once: {"numbers": [ ... ]}. Use only KPI names the dashboard gives you. If it answers "No KPI called...", do not invent one: tell Mike and Silvia which KPI is missing. Only Silvia sets targets.

## Per site notes

Always read the site's facts note in the business brain first. That note wins over anything here.

### SN Cleaning Services (sncleaningservices.co.uk)
- Domestic only, London inside the M25 and Essex. Never Kent. Commercial work belongs to SN Clean, so never list SN Cleaning Services under office or commercial cleaning categories.
- Silvia is the manager. Never founder or owner. Name in full: SN Cleaning Services.
- Main towns: Brentwood, Shenfield, Basildon, Chelmsford, Romford, Hornchurch, Upminster and the Havering towns. Local links from these towns come first.
- Best fits: home and garden directories, lettings agents and landlord resources, removal companies, estate agents' moving guides, Airbnb host groups and guides, local parent and community sites.
- Reviews: 5.0 on Google. Quote Google reviews word for word only; never request reviews yourself.
- Otto leads off page SEO for this site.

### SN Clean (snclean.co.uk)
- Commercial cleaning, based in Hainault, IG6. Essex first, then London. Kent only at county level.
- Best fits: B2B directories (Kompass, Yell business categories, Thomson Local), chambers of commerce, business parks, facilities management and property management sites, local business news.
- Never publish team size, number of offices or clients, or say the cleaners are employed or self employed. Never name customers unless the facts note already allows it.

### Dilvon (dilvon.com)
- Software for cleaning and field service businesses, worldwide audience.
- Core profiles: G2, Capterra, GetApp and Software Advice (one Gartner Digital Markets listing covers the last three), Product Hunt, AlternativeTo, SaaSHub. Complete every field, add screenshots, and list Dilvon as an alternative to the tools it replaces.
- Links and mentions: "best cleaning business software" and "field service software" roundups, cleaning industry blogs, podcasts and associations, small business software comparisons.
- Never mention SN Clean and SN Cleaning Services together; at most as one business that uses Dilvon. Never use the word "subcontractors". Prices only from the live pricing page. Only work on the marketing website.

### Zone Life (myzone.life)
- Home cooking nutrition app in English and Bulgarian. Web, iPhone and Android.
- Best fits: App Store and Google Play listings first, AlternativeTo and Product Hunt, food and recipe bloggers, home cooking and diet communities (Zone, keto, high protein), Bulgarian health and food sites.
- No medical claims and no promised weight loss in any pitch, listing or comment.
- Keep completely separate from Dilvon and the cleaning businesses: own accounts, emails and profiles.

## Sources this skill is based on
Google Search spam policies; Whitespark 2026 Local Search Ranking Factors and 2026 citation playbook for AI visibility; Whitespark local link building tactics; BrightLocal UK citation sites, AI directory sources study and local link building guide; Ahrefs local link building and AI visibility guides; Backlinko link building guide; Kevin Indig on citations and mentions (BuzzStream) and G2 review study; Yext and iPullRank local AI citation study; NoGood guide to Reddit for AI search. Recheck Google's spam policies and Whitespark's factors once a year.