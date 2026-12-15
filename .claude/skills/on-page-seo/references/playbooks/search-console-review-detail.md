# Review playbooks

Detail for the six checks in SKILL.md. All data comes from Search Console (Performance and Pages reports, URL Inspection) or Screpy, for the last 28 days compared with the previous 28 days. Leave brand searches out unless the check says otherwise.

The impression thresholds below are working guides for small local sites, not rules. If a site has very little data, lower them; if it has a lot, raise them. Never act on a single query with a handful of impressions.

## Rough click through rate by position

These are rough cross industry averages taken from the original skill. They are not Google figures, and local searches with a map pack and ads above the results often get less. Use them only to spot pages that are clearly below the pack.

| Position | Typical click through rate | Clearly weak below |
|---|---|---|
| 1 | 27 to 32% | 20% |
| 2 | 15 to 18% | 10% |
| 3 | 10 to 12% | 7% |
| 4 to 5 | 6 to 8% | 4% |
| 6 to 10 | 2 to 4% | 1.5% |
| 11 to 20 | 0.5 to 1.5% | 0.3% |

Brand searches normally get a much higher click through rate, which is why they are left out.

Missed clicks, a simple way to size a weak click through rate: impressions multiplied by (typical rate minus actual rate).

## Check 1: Striking distance (positions 8 to 20)

Filter: query and page pairs at average position 8 to 20, about 30 or more impressions in 28 days. Sort by booking potential, then impressions.

How to read it:
1. Positions 8 to 13: closest to the top of page one. Small changes (a section, two or three internal links) can be enough. Do these first.
2. Positions 14 to 17: the page needs a clear upgrade for that query.
3. Positions 18 to 20: check the page really matches what the searcher wants. If not, the query may need its own page.
4. Several striking distance queries on one page: strengthen that page once and they all benefit.
5. A service plus town query landing on a general service page: brief a service plus town page, or link to the existing one.

Fixes:
1. Put the query (or a close natural version) in the title, H1, first paragraph and one H2.
2. Add the section the query asks for: prices, what is included, how long it takes, areas covered, checklist, FAQs from "People also ask".
3. Add two or three internal links from related pages that already get impressions, with anchor text close to the query.
4. Look at the pages ranking above you for the query and note what they cover that this page does not. Cover it better, in Silvia's own expert words, never copied.

## Check 2: Weak click through rate

Filter: query and page pairs at position 1 to 10, about 100 or more impressions, click through rate below the "clearly weak" figure above. Sort by missed clicks, Tier 1 pages first.

How to read it:
1. Position 1 to 3 with a weak rate: the title or snippet does not match the search, or a map pack, ads or a "People also ask" box take the clicks. Search the query yourself and look at the results page.
2. Position 4 to 7: the title blends in with competitors. It needs a clear reason to click.
3. Position 8 to 10: pushing the position up (Check 1 fixes) may do more than a new title.
4. High impressions and almost no clicks: the page may not match what people want. Read the queries behind it.

Fixes:
1. New title built from the page's top queries, with the town and one honest reason to click.
2. New meta description that answers the search and ends with the action.
3. Check the page has suitable structured data (LocalBusiness on the right pages, FAQ only where real questions and answers are on the page). Structured data never guarantees a rich result.

## Check 3: Declining pages

Filter: query and page pairs (and whole pages) with about 20 or more impressions where clicks fell by more than about 20%, or position worsened by more than 3, against the previous 28 days. Top performers (position 1 to 5) on money pages count even with a smaller drop. Include brand searches here: a fall in brand clicks is worth knowing.

Find the cause before fixing:
1. Clicks down and position down: a competitor overtook the page, or the page changed. Check the page's recent changes in the change log and its live content.
2. Clicks down and position steady: a click through rate problem, or the results page changed (new map pack, ads, "People also ask"). Look at the results page.
3. Position down and clicks steady: impressions grew from broader queries. Usually no action.
4. Many queries falling on one page: a page level problem. Run URL Inspection (still indexed, right canonical), check it loads and looks right on mobile, and check the Screpy crawl for new errors on that URL.
5. Seasonal: some services rise and fall with the time of year (for example end of tenancy around moving dates). Compare with the same weeks last year before acting.
6. Mobile only: if mobile position is clearly worse than desktop for the same query (Performance report, Devices tab), check the page on a phone for layout, speed and pop ups.

Fixes: refresh the page (current prices, new section, real recent job details or reviews), add fresh internal links, fix any technical problem found.

## Check 4: Cannibalisation

Filter: queries where two or more of the site's pages get impressions at position 50 or better, about 30 or more impressions in total. In Search Console: click the query, then the Pages tab. In Screpy rank tracking: a ranking URL that keeps changing for the same keyword.

How to read it:
1. Both pages in the top 10 and stable: often fine, leave it.
2. One page on page one, one lower: the lower page splits the signals. Make the owner page clearly stronger.
3. Both pages stuck below position 10: the strongest sign. Fix first.
4. Positions far apart and the pages serve different needs (for example a guide and a booking page): probably not a real problem; make the difference clearer.

Fixes (free, do them):
1. Choose the owner page: the money page that matches the query best, usually the one with prices and a booking button.
2. Change the other page's title, H1 and wording to target a different query.
3. Point internal links with the query anchor text at the owner page only.
4. From the other page, add a link to the owner page.

Ask Silvia first: merging two pages, redirecting one to the other, or deleting one.

## Check 5: Money pages not indexed

Filter: every Tier 1 and Tier 2 URL. Flag any that is not indexed in the Pages report or Screpy index status, or that had no impressions in 28 days.

For each one, run URL Inspection and read the status:
1. "URL is not on Google" with "Discovered, currently not indexed": Google knows the URL but has not crawled it. Add internal links from indexed pages, check the sitemap, request indexing.
2. "Crawled, currently not indexed": Google crawled it and chose not to index it. Usually the page is thin or too similar to another page. Brief a content upgrade with unique local detail, then request indexing.
3. Excluded by noindex, blocked by robots.txt, or a different canonical chosen: a technical fix; brief it to the Claude website bot.
4. "Duplicate, Google chose different canonical than user": the page is too close to another. Make it clearly different, or ask Silvia about merging.

Then request indexing through WarpIndex. Do not request indexing again and again for the same URL without fixing the cause.

## Check 6: Quick wins

Pick from the checks above, money pages first:
1. Type A: Tier 1 page at position 1 to 10 with a weak click through rate and about 50 or more impressions. Title and meta rewrite. Fastest win.
2. Type B: Tier 1 page at position 8 to 15 with about 30 or more impressions. One new section plus two or three internal links.
3. Type C: a booking intent query (service plus town, price, quote) landing on the homepage or a general page at position 5 or worse with about 30 or more impressions. Brief a dedicated money page, or send internal links to the right existing page.
4. A page in both Type A and Type B lists for different queries: give it one full upgrade.

## Brief for the Claude website bot

Keep each brief short and exact:
1. URL (or new URL to create, which needs Silvia's yes if it changes an existing URL).
2. Target query, its position and impressions.
3. Exact new title and meta description.
4. Sections to add or change, with headings and the points to cover.
5. Internal links to add: from URL, to URL, anchor text.
6. Keep the site's current look, one call to action in the hero, no placeholders, no small unnecessary text.

## When to check results

1. Title and meta rewrites: click through rate after 2 to 4 weeks.
2. New sections and internal links: position after 3 to 6 weeks.
3. New pages: impressions for the target query after 6 to 8 weeks.
4. Cannibalisation fixes: one stable ranking URL after 4 to 6 weeks.

These are rough expectations, not promises. Compare against the baseline written in the change log.
