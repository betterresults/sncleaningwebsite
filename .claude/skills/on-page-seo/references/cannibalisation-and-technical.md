# Cannibalisation, technical audit and indexing

## Cannibalisation audit (before any title, H1, meta or copy change)

When two of our pages compete for one query, positions bounce and neither climbs. Check before every change, not only when something looks wrong.

**With Search Console (default)**
1. Pull the last 28 days with dimensions page and query, filtered on the target keyword and its close variants.
2. Conflict: two or more of our pages in the top 20 for the same query with split clicks or impressions.
3. Pick one owner per query: the page whose topic matches best (an area page owns "{service} {town}", the service hub owns "{service}" with no town, a guide owns "how" and "what" questions). If the match is equal, the page with more clicks and impressions owns it.
4. Fix:
   1. Move the useful parts of the other page into the owner, or cut them back on the other page.
   2. Link from the other page to the owner with the query as natural anchor text.
   3. Make sure the titles and H1s no longer share the main keyword; give the other page its own distinct keyword.
   4. Keep self referencing canonicals; no cross canonicals unless pages are being merged.
   5. Merging, redirecting or changing a URL needs Silvia.
5. Log the query, both pages, the owner and the date; judge after 3 to 4 weeks.

**Without Search Console** (new site, access blocked, or checking a competitor)
1. **Inventory:** from `sitemap.xml`, list every URL whose title, H1 or body targets the topic. Flag the homepage on its own: it is the most common silent cannibal, because it wins on authority and starves the dedicated page.
2. **Intent overlap:** for each pair ask "for this search, which ONE page should win?" Homepage and a dedicated page on the same main keyword is a conflict: the homepage links out to the dedicated page and takes its own distinct keyword.
3. **Title and H1 clash:** search every page's title and H1 for the main keyword. Two pages sharing it means internal competition; give one the keyword and the other a distinct, longer phrase.
4. **Canonical and language:** each dedicated page has a self referencing canonical. On myzone.life, English and Bulgarian are separate URLs with `lang` set on each page and `hreflang` both ways; never one page mixing both languages.
5. Recheck with real Search Console data as soon as it is available.

Typical clashes on Silvia's sites:
1. The service hub ("end of tenancy cleaning") and an area page ("end of tenancy cleaning Brentwood") both chasing the town query.
2. A blog post or questions page targeting the same commercial query as a money page.
3. On snclean.co.uk, "commercial cleaning {town}" and "office cleaning {town}" pages using the same title words.
4. On dilvon.com, the features page and a feature page both chasing "{feature} for cleaning companies".

## Technical audit (weekly)

**Crawling and indexing**
1. Every money page returns 200, has a self referencing canonical, is in the sitemap and is not noindex.
2. `robots.txt` allows search and AI search crawlers (see `ai-search.md`) and declares the sitemap; any block is intentional.
3. Sitemap health: URLs in the sitemap against indexed URLs in Search Console; no 404s, redirects or non canonical URLs in the sitemap.
4. No broken internal links, no redirect chains.

**Site structure**
1. Every money page is within 3 clicks of the homepage.
2. No orphan pages (zero internal links in).
3. The pages we most want to rank have the most internal links.

**Rendering**
1. Main content, headings, allowed prices and the main button link are in the HTML without JavaScript.
2. Schema renders: check with the Rich Results Test (a plain fetch can't see schema built by scripts, so never report "no schema" from a fetch alone). No validation errors.

**Speed (Core Web Vitals, field data where available)**
1. LCP under 2.5 seconds, INP under 200 ms, CLS under 0.1 on the main money pages, mobile first.
2. Nothing new loads at page start: no review widgets, chat scripts or map embeds above the fold.

**Mobile**
1. The main button is easy to tap, no horizontal scroll, readable text, same content as desktop.

**Meta and sharing**
1. Every page has a unique title and meta; Open Graph title, description and image set.
2. On myzone.life, `hreflang` en and bg pairs are correct.

Report as a short pass or fail table with the fix for each fail.

## Indexing

1. Request indexing once for each new or substantially changed money page that isn't indexed, newest and most valuable first, up to Google's daily limit (about 10 per site). Never request pages already indexed or noindex pages (privacy, terms, cookies, booking and quote forms).
2. Use the method in the site profile (on snclean.co.uk, the indexing bot email; elsewhere, Search Console URL inspection in the signed in browser).
3. Requesting again doesn't speed anything up. If a page still isn't indexed after 3 weeks, find the cause: thin or duplicate content, too few internal links, wrong canonical, noindex, or blocked in `robots.txt`. Then improve the page and its links.
4. Log every request with the time. Count only requests that went through. If the browser or tool isn't reachable, say so and carry the list to the next run; never mark planned requests as done.
5. Screpy's index status tools read its latest existing audit only; they don't start a new one.

## Sources

Adapted from The Agency, marketing division (MIT licence), `marketing-seo-specialist.md`: the cannibalisation audit template, the audit without Search Console, the on page checklist and the technical audit template. https://github.com/msitarzewski/agency-agents
