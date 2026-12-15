# Local layer (sncleaningservices.co.uk and snclean.co.uk)

Both cleaning businesses are service area businesses: the team goes to the customer. The local layer makes each service and area page the best, most trustworthy answer for "{service} {town}" in Google's organic results, in the map results that the Google Business Profile drives, and in AI answers.

Dilvon and Zone Life are not local. See "Not local sites" at the end.

## What drives local results (what we know, not guesses)

Whitespark's 2026 Local Search Ranking Factors survey puts these at the top for **local organic** results: a dedicated page for each service, the city or neighbourhood relevance of the content, the quality and authority of links to the domain, keywords in the title tag of the page the Google Business Profile links to, and links from industry relevant sites. For the **map pack** the top factors are Google Business Profile factors (primary category, proximity, keywords in the business name, address in the city searched, open at the time of search), which the google-business-profile skill handles. The same report says 3 of the top 5 AI search visibility factors are citation factors: mentions of the business on other sites, which the off-page-seo skill handles.

What this means for pages:
1. One dedicated page per service, and per service in each area the profile lists.
2. Every area page is truly about that area.
3. The page the Google Business Profile links to has the main service and town in its title.
4. Links and mentions come from off page work; on page, make the pages worth linking to.

## Location pages that rank without being doorway pages

Google's spam policies define doorway abuse as pages "created to rank for specific, similar search queries", with examples including pages "targeted at specific regions or cities that funnel users to one page" and "substantially similar pages". Scaled content abuse is many pages generated "for the primary purpose of manipulating search rankings". Google's helpful content guidance asks whether content shows first hand expertise and original information, and lists writing to a word count as a warning sign.

So every area page must be a useful final destination on its own.

**The swap test (default check).** Replace the town name with another town. If the page still reads true, it is a doorway page: rewrite it. Every area page needs at least three things that only fit that town.

**What makes a page truly local** (use the facts that exist; never invent them):
1. **Real jobs in the area.** Job type, property type and what the team did, from Dilvon bookings in that area or from Silvia. No customer names, no house numbers, no street that identifies a home. Never judge the home.
2. **Real photos from those jobs.** Before and after pairs where the after is spotless, file names and alt text naming the service and town.
3. **Reviews from customers in that area**, word for word from Google, with the name exactly as Google shows it.
4. **Area details checked by web search:** neighbourhoods and postcodes covered, typical housing (for example new build flats, Victorian terraces, student lets), parking or permit rules that affect a visit, nearby areas we also cover.
5. **Area specific questions** people ask (parking, how soon we can come, whether the letting agent's checklist is covered), answered from the facts source.
6. **What is the same everywhere** (what is included, guarantees, team checks) can be a shared block, kept short. The local parts carry the page.

**Scale.** Only build area pages the profile lists, main areas first. Build the next area when there is real local proof to put on it. A page with nothing local to say waits.

**SN Clean area pages** follow the profile's own rules: only its own area in the copy, no links to other areas in the text, it must not look like a service page, questions collapsed at the end.

## Name, address and phone on the site

1. The business name, phone and address (or service area) come only from the facts source and the site's business data file (on sncleaningservices.co.uk `data/business-profile.js`).
2. They read exactly the same in the footer, the contact page, the schema and the Google Business Profile. Same spelling, same phone format.
3. Phone numbers are `tel:` links.
4. Never claim an office or address in a town where there isn't one. Write "serving Chelmsford" or "cleaners in Chelmsford", never "based in Chelmsford" unless it is true.
5. Opening hours, if shown, match the Google Business Profile.

## Embedding a map

A map helps visitors; it is not a direct ranking factor. Default:
1. The contact page embeds the Google Business Profile map, lazy loaded (loaded only when scrolled to), so it never slows page start.
2. Area pages show no live map embed by default. If an area page needs a map, use a static image of the area covered with the town named in the alt text.
3. Never embed a map pin at an address that isn't the business's real address.

## Reviews on the page

1. Only real Google reviews, word for word, from the site's review data file (on sncleaningservices.co.uk `data/testimonials.js`). Never edit, shorten into new meaning, or write a review.
2. On area pages, prefer reviews from customers in that area.
3. Show them as static text, not a review widget that loads at page start.
4. Link to the Google reviews page so visitors can check them.
5. Review markup only for the exact reviews shown. Google's LocalBusiness documentation recommends `aggregateRating` and `review` only "for sites that capture reviews about other local businesses", so don't expect star results from our own reviews and never build an `aggregateRating` from reviews not on the page.

## LocalBusiness schema on local pages

Built by code from the data files, never hand written.
1. One business entity with one `@id`, reused on every page. Use the most specific type the site's schema code already uses (on sncleaningservices.co.uk `HomeAndConstructionBusiness`). Don't create a separate business per town: there is no branch there.
2. Required by Google: `name` and `address`; recommended: `telephone`, `url`, `openingHoursSpecification`, `geo`, `priceRange`, `image`. Values only from the facts source.
3. Area pages: a `Service` with `provider` pointing at the business `@id`, `areaServed` naming the town (schema.org supports it; Google doesn't list it, it helps machines read the page), and the profile's allowed "from" price as an `Offer` where prices are allowed.
4. `sameAs` links to the Google Business Profile and the business's real social profiles.
5. Schema matches the visible page. Check with the Rich Results Test.

## "Near me" searches

Google already knows where the searcher is, so the page has to prove it serves that place.
1. Never create "near me" pages and never put "near me" in the business name.
2. Titles and H1s use the town name, not "near me".
3. One natural phrase in the body such as "cleaners near you in Brentwood" is fine. Sterling Sky's client tests found a small organic effect from "near me" wording on existing location pages, but results were mixed, so it is never a fix on its own and never repeated.
4. What wins "near me": the area pages above, a complete Google Business Profile, reviews and proximity.

## Google Business Profile alignment

The Google Business Profile itself (categories, services, posts, photos, review replies, which page it links to) belongs to the google-business-profile skill. On page, this skill makes sure:
1. Every service listed on the profile has a dedicated service page, with the same service name.
2. Every area in the profile's service area that the site profile lists has, or is planned for, area pages.
3. The page the Google Business Profile links to names the main service and main town in its title tag.
4. Name, phone, hours and service wording match the profile exactly.
5. Pages link to the Google reviews page.

## Local proof checklist for one area page

1. Passes the swap test (at least three things only true of this town).
2. At least one real local job or case study, or the page waits.
3. Real photos, named for service and town.
4. Reviews from this area if any exist; never invented ones.
5. Area details checked by web search, with the check noted in the brief.
6. Name, phone and service area match the facts source.
7. Links to the service hub, the area hub and (unless the profile forbids it) 2 or 3 nearby areas.

## Not local sites (Dilvon and Zone Life)

1. No town or city pages, no LocalBusiness schema, no Google Business Profile alignment.
2. Dilvon is sold worldwide: pages are not UK specific unless Silvia asks. Use Organization and SoftwareApplication schema.
3. Zone Life has English and Bulgarian pages: separate pages with their own keyword research, correct `hreflang` (en and bg) and `lang` on each page, never a page mixing both languages.
4. Country pages only if Silvia asks, and only with something genuinely different to say for that country.

## Sources

1. Whitespark, 2026 Local Search Ranking Factors: https://whitespark.ca/local-search-ranking-factors/
2. Google Search Central, spam policies (doorway abuse, scaled content abuse, site reputation): https://developers.google.com/search/docs/essentials/spam-policies
3. Google Search Central, creating helpful, reliable, people first content: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
4. Google Search Central, LocalBusiness structured data: https://developers.google.com/search/docs/appearance/structured-data/local-business
5. Google Business Profile, guidelines for representing your business on Google: https://support.google.com/business/answer/3038177
6. Search Engine Land, Service area pages guide (Miriam Ellis, updated November 2025): https://searchengineland.com/guide/service-area-pages
7. Sterling Sky, service area pages and duplicate content: https://www.sterlingsky.ca/service-area-pages-duplicate-content/
8. Sterling Sky, "near me" optimisation: https://www.sterlingsky.ca/near-me-optimization/
9. AgriciDaniel/claude-seo, `seo-local` skill (MIT licence), used for structure: swap test, service area business checks, NAP comparison across page, schema and profile: https://github.com/AgriciDaniel/claude-seo
