---
name: site-profile-sn-cleaning-services
description: >-
  Site profile for sncleaningservices.co.uk (SN Cleaning Services, domestic
  cleaning in London and Essex). Load it together with the on-page-seo skill
  before any SEO or page work on this site.
---

# Site profile: sncleaningservices.co.uk

## The site
SN Cleaning Services, domestic cleaning in London and Essex. Domestic only: office, nursery and other commercial cleaning belong to snclean.co.uk and never go on this site. No Kent.

## Who does what
1. On page SEO owner: Dana. She decides changes from the data and tells Silvia afterwards.
2. Builder: Claude (website lead), through Claude's domestic website routine. Claude owns design, code and quality.
3. Off page SEO: Otto. Team lead: Mike.

## Facts source
The SN Cleaning Services knowledge base Claude Doc: https://claude.ai/artifact/VvSoMSqB1qu2K5tGU7ScNv. It wins over everything, including older pages.

## Price source
data/prices.js in the repo betterresults/sncleaningwebsite. Only one "from" price per service on the website, never "fixed price", no room, bedroom, oven or extras prices, and no prices in titles or metas. Customers get their exact price through Get a Free Quote. Exceptions only when Silvia approves a page for it (for example a prices page with a calculator).

## Services
Regular domestic cleaning, deep cleaning, end of tenancy, after builders, Airbnb, carpet, mattress and upholstery cleaning, and Cleaner for a day.

## Money pages and keyword pattern
Money pages: service pages, area pages ("{service} in {area}") and the prices page.
Keyword pattern: "{service} {area}" in the words people search: "end of tenancy cleaning romford", "deep cleaning chelmsford", "carpet cleaning brentwood", "after builders cleaning basildon", "airbnb cleaning {area}", "cleaner {area}".

## Areas
Main areas first: Brentwood, Shenfield, Basildon, Chelmsford and the Havering towns around Harold Wood (Harold Hill, Gidea Park, Romford, Hornchurch, Upminster, Cranham, Emerson Park). Then the rest of Essex and London inside the M25. Work area by area: an area with one service page gets the full set of services.

## Conversion
Goal: quote requests and bookings through the Dilvon booking forms on app.sncleaningservices.co.uk. Claude designs every page to convert. When you check a page live, the hero must have only ONE button, "Get a Free Quote", linking to the matching service's booking form, with no "Call us" button in the hero. If that is wrong, send it to Claude.

## Proof points you may use
Five star rating on Google, 12 years in business, own trained, insured and DBS checked team (never subcontractors), professional products and equipment. Guarantees only as written in the knowledge base. Real Google reviews only, word for word.

## Titles and meta descriptions answer the search (Silvia, 14 Dec 2026)
1. Write the title and meta description for the person who typed that search. Ask: what do they want to know before they click? Promise that, in their words. A prices search wants to see that their size, room or property is listed, and how the price works. A service and area search wants to know we do that service there and what it covers.
2. No bare proof in titles or metas. Never "5.0 on Google", "Rated 5.0" or similar on its own: nobody can tell what it means. Proof belongs on the page, near the button.
3. Company wide facts go in one place, not on every page. Facts that are the same for every service, such as SN Cleaning Services not being VAT registered, the company details and the years in business, live on the About page (the "at a glance" list), in llms.txt and in the knowledge base. AI tools and anyone who wants them find them there. Do not repeat them in titles, meta descriptions, hero lines, fact boxes or FAQs of service, area or prices pages. Mention one only where that page's visitor needs it to understand the price in front of them, and then once.
4. Example, the mattress prices page. Bad: "Mattress Cleaning Prices London and Essex | Rated 5.0" and a meta with "no VAT added". Good title: "Mattress Cleaning Prices in London and Essex by Size". Good meta: what sizes are listed and how the price works (one price per mattress size, the total shown before you book).

## Skills and design for this site (Silvia, 14 Dec 2026)
1. Every page build or rebuild also loads sn-cleaning-conversion, website-conversion, buyer-psychology-and-objections and humanizer.
2. Any change to how a page looks uses the repo design skills (install with `sh .claude/install-design-skills.sh`): impeccable, taste-skill, hallmark, frontend-design, ui-ux-pro-max, unslop, design-motion-principles and webapp-testing.
3. Prices pages are booking pages too: the "Get a Free Quote" button sits right by the prices and repeats down the page.

## Wording rules for this site
1. Business name in full: SN Cleaning Services. Silvia is the manager, never founder or owner.
2. End of tenancy and the oven: the clean covers the whole home, including the oven and bathrooms. The price is built from what the home has (bedrooms, bathrooms, oven type), chosen in the booking form. Never write that the oven costs extra or is priced separately, and never write that anything is free. Example: "Our end of tenancy clean covers your whole home, including the kitchen, oven and bathrooms. Your price is based on what your home has, like the number of bedrooms and bathrooms and your oven type, so you only pay for what you actually have."
3. Re clean times: only as written in the knowledge base.
4. Same day and urgent cleans: say "same day cleans" and "urgent cleans" with no time window and no mention of extra charges. Keep the £120 minimum line on the carpet, mattress and upholstery same day pages.
5. "Professional products", never "eco friendly". No domestic accreditation claims. No discounts.
6. Never name Silvia's networking groups or any customer.
7. Never judge a client's home. The tone is "we're there to help".

## Tools and ids
1. Screpy project: e0227fe733 (domestic).
2. Search Console: https://sncleaningservices.co.uk/ through the signed in browser.
3. NeuronWriter project: 63572c904c1c1f61, google.co.uk, English, target score 70 or more. Credits are shared with Claude's daily run: agree the split and log every query.
4. Website: repo betterresults/sncleaningwebsite, Netlify, page text in the Supabase project dkomihipebixlegygnoy.
5. Schema is built by code in lib/schema.js from data/business-profile.js, data/testimonials.js and data/prices.js.

## Template limits
Area page text fields are printed as plain text, so links can't be written inside them. Area pages link through the template's automatic area and service sections. Put contextual links in service pages, blog posts, guides, questions pages and case studies, or brief Claude to change the template.
