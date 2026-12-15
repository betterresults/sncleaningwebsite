# Audit checklists

Open only the section you need. Each item is something you check by reading Search Console, Screpy or the live page.

## A. Crawling and indexing

**robots.txt**
- No Disallow rule covers a money page or the booking path.
- Sitemap URL is listed.

**XML sitemap**
- Loads without error and is submitted in Search Console with no errors.
- Contains only live, canonical, indexable pages that return 200. No redirects, 404s or noindex pages.
- Sample at least one URL per page type (service, service plus town, guide, case study). For each, note the status code and, for redirects, where it ends. Say how many you checked.
- Homepage works but deeper pages return 404: usually a broken route or build setting. Brief the website bot.
- Every money page is in it.

**Site structure**
- Money pages within 3 clicks of the homepage.
- No orphan pages (Screpy crawl: pages with no internal links in).
- Town pages linked from their service page and from an areas page.

**Index status**
- Page indexing report: compare indexed pages with the pages you expect.
- For each money page not indexed, note the reason Google gives and the fix:
  - "Excluded by noindex tag": remove the noindex.
  - "Alternate page with proper canonical tag" on a page you want ranked: fix the canonical.
  - "Duplicate, Google chose different canonical": the page is too similar to another; make it genuinely different or ask Silvia about merging.
  - "Crawled, currently not indexed": usually too thin or too similar; add real local value and internal links.
  - "Discovered, currently not indexed": add internal links from strong pages, then request indexing once.
  - "Soft 404": the page looks empty or like an error; add content or fix the template.
  - "Page with redirect" in the sitemap: replace with the final URL.

**Canonicals**
- Every page has one, pointing to itself unless it is a deliberate duplicate.
- https, the same host (www or not) and the same trailing slash style across the site.
- No chains: a canonical never points to a redirect.

**Redirects**
- No chains (A to B to C) or loops. Point every old URL straight to the final page.
- Internal links point to final URLs, not to redirects.

## B. Speed, mobile and security

**Core Web Vitals** (Google's good thresholds, measured at the 75th percentile of real visits)
- LCP 2.5 seconds or less. Usual causes: large hero image, slow server, render blocking fonts or scripts.
- INP 200 milliseconds or less. Usual causes: heavy scripts, chat widgets, tag managers.
- CLS 0.1 or less. Usual causes: images without width and height, banners or forms that load late and push content down.
- Use Search Console field data first. If there is not enough data, use Screpy or PageSpeed Insights lab data and label it as lab data.

**Speed causes to look for**: uncompressed or oversized images, no modern image format, images below the fold not lazy loaded, fonts loading late, third party scripts loading at page start, the booking form iframe slowing the first view.

**Mobile**
- Responsive, viewport set, no sideways scroll.
- Tap targets big enough and not crowded.
- Booking button reachable without pinching or hunting.
- Same main content as desktop (Google indexes the mobile version).

**Security**
- https on every page, valid certificate, no mixed content warnings.
- http and the other host version (www or not) redirect to the canonical version in one step.
- Back button returns to the previous page on desktop and mobile, with no forced redirects or popups. Do not click paid ads to test this.

**URLs**
- Lowercase, readable, words separated the same way across the site, no unneeded parameters.
- Service plus town pages follow one consistent pattern.

## C. Titles and meta descriptions

**Before writing a title**, search the target query and look at what ranks: what format wins (service page, list, guide), which words searchers expect (a town, "prices", "same day"), and what none of them offer.

**Title pattern for money pages**
`[Service] [Town] | [one reason to click] | [Business name]`
Example: `End of Tenancy Cleaning Chelmsford | Fixed Prices | SN Cleaning Services`
- Service and town in the first words.
- Keep the important words in the first 50 or so characters; Google cuts by pixel width.
- The reason to click must be true on the page (prices shown, deposit back guarantee only if Silvia offers it).
- Unique on every page. Title, H1, URL and meta description all describe the same thing.
- Brand last. Use the full name: "SN Cleaning Services" or "SN Clean".

**Google rewrites titles** that are too long, stuffed with keywords or repeated boilerplate, out of line with the H1, or generic. If Search Console or a live search shows a different title from ours, tighten it and align it with the H1.

**Meta description**
- Unique per page, says what the visitor gets (service, area, price from, what is included), ends with a reason to book.
- Not a list of keywords.

**Low click through fix**: change only the title and meta description, one page at a time, record the starting click through rate, judge after 3 to 4 weeks.

**Bulk table** for the website bot brief:

| URL | Current title | New title | Reason |
|---|---|---|---|

## D. Content and internal links

**Headings**
- One H1 with the service and town. Logical H2 and H3 order, headings describe the section.

**Money page content**
- Service and town in the first 100 words.
- Answers what the searcher needs to book: what is included, price or price from, areas covered, how booking works, what happens if something is missed, reviews.
- Real experience: photos of real jobs, real reviews, real numbers from the business. No invented claims.
- Questions from "People also ask" answered in short, direct paragraphs.
- Facts current. Change a visible "updated" date only for a real content change, never for a year swap or redeploy.

**Thin or duplicate pages**
- Town pages that differ only by town name: add local value (jobs done there, local reviews, local details) or ask Silvia about merging.
- Two pages chasing one query: pick the owner page; ask Silvia before merging or redirecting the other.

**Images**
- Descriptive file names and alt text that says what the photo shows.
- Compressed, modern format, width and height set.

**Internal links**
- Each money page gets links from related service pages, its town or areas page, and relevant guides, with anchor text that describes the target (for example "end of tenancy cleaning in Brentwood", not "click here").
- No broken internal links.
- Guides and case studies link to the money page they support.

**Trust**
- Business name, phone, email and service area visible. Privacy page present. Reviews real and attributed.

## E. Local signals

- Name, phone and service area identical on the site, Google Business Profile and main directories. A different phone or old address is a priority fix; small spelling differences are not.
- Service area business: no street address shown if customers are not served there. Never publish a private address.
- Service plus town pages say the area is covered by visiting customers; never imply an office in each town.
- LocalBusiness schema matches the visible page (name, phone, URL, area served). Google's LocalBusiness rich result needs an address; if none is public, say the rich result is not available rather than inventing one.
- No self serving review stars in schema copied from the Google profile.
- Google Business Profile website link goes to the right live page.
- Local ranking on Google depends on relevance, distance and prominence. A bigger declared service area does not move the searcher closer; never promise map pack positions.

## F. Quick wins workflow

1. Search Console, last 28 days, query plus page. Compare with the previous 28 days to ignore spikes.
2. Sort into three buckets:

| Bucket | Filter | Fix |
|---|---|---|
| Striking distance | Average position 8 to 20, real impressions | Missing section, internal links, query in title and H1 |
| Weak click through | Position 1 to 5, click through rate well below similar positions | Title and meta description only |
| Near the top | Position 4 to 7 on a money query | Content, internal links, answer in the first two sentences |

3. Check cannibalisation first: if two of our pages get impressions for the query, choose one owner.
4. Open the top 3 results and name why each one wins: intent, missing section, freshness, format, or links.
5. Make the smallest change that closes that gap. Do not rewrite a page that already ranks.
6. Record starting position, impressions and click through rate. Wait 3 to 4 weeks.
7. If two rounds move nothing, stop editing: the problem is intent (Google wants a different kind of page) or authority (hand to the off page skill).

**New page checklist** (before it goes live)
- Links from at least three related existing pages with descriptive anchors.
- Unique title and meta description, one H1 matching the title.
- Self referencing canonical, in the sitemap, not blocked, no noindex.
- Main content in the page HTML, not only after scripts run.
- Schema where it fits, matching the visible page.
- Clear booking call to action.
- Request indexing once with WarpIndex. Asking again does not speed it up.

## G. Drop causes and fixes

| What you see | Likely cause | Fix |
|---|---|---|
| Impressions down, clicks steady | Reporting change or low value queries lost | Usually nothing; note it |
| One page lost, others fine | Change to that page, new competitor, or cannibalisation | Compare with the last commit to that page; restore what was removed; check top 3 |
| Many pages lost on the same day as a commit | Template, robots.txt, noindex, canonical or redirect mistake | Revert or fix the change, then request indexing for the money pages |
| Sitewide loss matching a Google update date | Content quality across the site | Improve thin and near duplicate pages, money pages first; no quick fix, judge over weeks |
| Money pages moved to "not indexed" | Indexing problem | Follow section A index reasons |
| Position steady, click through down | Results page changed (ads, map pack, AI Overview) or a weaker title | Title and meta description; strengthen Google Business Profile |
| Website clicks steady, calls and bookings down | Booking path broken | Test the booking button, quote form and phone link on mobile now |
| Manual action or security issue | Google penalty or hacked content | Fix exactly what the report says, then request review; tell Silvia |

Always confirm with Dilvon whether bookings actually fell before treating a drop as urgent.
