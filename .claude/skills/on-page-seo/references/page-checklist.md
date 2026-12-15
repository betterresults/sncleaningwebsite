# Page checklist: the final check before any page goes live

Run it on every new or rebuilt page, and on any page whose copy, title or layout changed. Each line is pass or fail. Any fail is fixed before publishing, or the item is reported with the reason. "N/A" only where the line says which sites it applies to.

## A. Facts and site
1. The site profile was loaded and its rules followed where they differ from the skill.
2. Every fact, number and claim is in the facts source, or an official source linked on the page.
3. Every price is from the price source and in the allowed form (on SN Cleaning Services one "from" price per service, never "fixed price"); none in the title or meta.
4. No invented reviews, results, statistics, customer names or local details. No placeholders.
5. Nothing from another site (domestic on SN Clean, commercial on SN Cleaning Services, cleaning businesses on Dilvon or Zone Life beyond what the profile allows).

## B. Search intent and classic on page
1. One main keyword, from the keyword map, not owned by any other page (cannibalisation check done).
2. Page type matches what the top 3 show for that keyword.
3. Title 50 to 60 characters, keyword first, matches the H1, a real reason to click.
4. Meta description 140 to 160 characters: keyword, outcome, true proof point, action.
5. One H1; H2 and H3 read like real searches.
6. The query is answered in the first two sentences.
7. NeuronWriter score 70 or more.
8. URL follows the site's slug pattern; no existing URL changed without Silvia.
9. Images: real photos, descriptive file names and alt text, compressed, lazy loaded below the fold.

## C. Local layer (sncleaningservices.co.uk and snclean.co.uk only)
1. Swap test passed: at least three things on the page are only true of this town.
2. At least one real local job or case study, with no customer names or identifying addresses.
3. Area details (neighbourhoods, postcodes, housing, parking) checked by web search.
4. Reviews shown are real, word for word, and from this area where possible.
5. Name, phone and service area match the facts source, footer, schema and Google Business Profile exactly; phone is a `tel:` link.
6. No claim of an office in a town without one. No "near me" in titles, H1s or repeated in copy.
7. No live map embed loading at page start.
8. SN Clean area pages: only their own area in the copy, no links to other areas in the text, questions collapsed at the end.

## D. AI answer, entity and citation layer
1. Each question heading is answered in its first 40 to 60 words, and the answer makes sense quoted alone.
2. Steps are numbered lists; comparisons are tables.
3. The business name appears in full in the answers, not only "we".
4. At least one specific, checkable fact from the facts source or a linked official source.
5. A named person only where true (Silvia as manager on SN Cleaning Services, never founder or owner).
6. Main content, allowed price and the main button link are in the HTML with JavaScript off.
7. `llms.txt` and `llms-full.txt` updated in the same change if a service, area, price or guarantee changed.

## E. Schema
1. Built by code from the data files; nothing hand written into page text.
2. Business type, WebSite, WebPage and BreadcrumbList on the page.
3. Service (or SoftwareApplication) with the right provider, area served and allowed price.
4. FAQPage matches the questions shown; Review markup only for the reviews shown; no `aggregateRating` from reviews not on the page.
5. Rich Results Test shows no errors.

## F. Internal links
1. Links in from at least 3 relevant existing pages (new page), and from its service hub and area hub.
2. Links out to its hub(s) and, unless the profile forbids it, 2 or 3 sibling pages.
3. Descriptive anchors, varied, never "click here" or "read more".
4. Breadcrumbs present. No broken links.

## G. Conversion and design
1. The page's one job and one main action are clear.
2. The hero has exactly one button, with the profile's wording and link (SN Cleaning Services: "Get a Free Quote" to the matching booking form; no "Call us" in the hero).
3. The website-conversion skill (sn-cleaning-conversion on sncleaningservices.co.uk) was followed.
4. No small unnecessary helper text: no subtitles, tags, hints or labels repeating what the page shows.
5. If the look changed: impeccable, taste-skill and hallmark used; unslop run if anything looks AI made; the site's current look kept.
6. Tested with webapp-testing on mobile and desktop: buttons clicked, form filled without submitting a real booking.
7. No new script loads at page start; Core Web Vitals not made worse.

## H. Writing
1. British English, warm, practical, one person talking to another.
2. No hyphens joining words, no dashes, no slashes in the copy.
3. Business names in full ("SN Cleaning Services", never "SN").
4. No AI sounding stock phrases; the humanizer skill was run on the copy.
5. Profile wording rules followed (for example "professional products", never "eco friendly"; never judge a client's home; no medical claims on Zone Life).

## I. Publish and after
1. Build passes with no broken links; committed to `main` and pushed so Netlify deploys to live.
2. Live page checked: status 200, new text showing, title, canonical and schema right.
3. Page added to the sitemap; indexing requested once if not indexed.
4. Change logged with the starting position, impressions and clicks.
