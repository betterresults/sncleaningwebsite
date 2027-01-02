// Per-page SEO overrides for area pages (Dana, 24 Nov 2026). DATA ONLY, applied in server.js renderArea.
//
// WHY: the daily rebuild rewrites area_pages.meta_description / quick_answer in the CMS (Supabase). Values here are
// applied AFTER the CMS row is read, so they win and survive that rewrite. Delete a key to hand the page back to the CMS text.
//
// pages: key '<service-slug>/<area_pages.slug>'. Fields (all optional):
//   title (<= 60 chars, no prices; replaces the global title formula for this page only), metaDescription (<= 155 chars, no prices),
//   h1 (visible H1), leadFirst (sentence put at the start of the hero intro = area_pages.quick_answer),
//   leadKeepOriginal (true: leadFirst is added in front of the CMS intro; false: it replaces the CMS intro's first sentence),
//   leadSwap (optional list of [from, to] pairs): replaces those exact sentences in the hero intro, after leadFirst is applied.
//   quickAnswer (replaces the whole hero lead, so it survives the daily CMS rewrite of quick_answer),
//   linkPhrases ([{ phrase, href }]: wrap the first exact phrase in intro, local_intro, content_sections, faqs and quick_answer as an internal markdown link, after the CMS row is read).
const pages = {
  // Bot task 21 (Dana, 8 Dec 2026): per page titles with the 12 years trust signal, new metas. Delete a key to roll that page back.
  "after-builders-cleaning/london": {"title": "After Builders Cleaning London | 12 Years in Business", "metaDescription": "After builders cleaning in London by our own insured, DBS checked team. Fine dust, paint splashes and plaster cleared room by room. Get your price online."},
  "after-builders-cleaning/hammersmith-and-fulham": {"title": "After Builders Clean Hammersmith & Fulham | Dust Free Home", "metaDescription": "Builders gone, dust everywhere? Our own DBS checked team clears dust, paint and plaster in Hammersmith and Fulham. Urgent cleans available. Get a quote.", "h1": "After Builders Cleaning in Fulham and Hammersmith", "leadFirst": "SN Cleaning Services provides after builders cleaning in Fulham and Hammersmith from £179.", "leadKeepOriginal": false},
  "after-builders-cleaning/richmond": {"title": "After Builders Cleaning Richmond | 12 Years in Business", "metaDescription": "After builders cleaning in Richmond upon Thames, Twickenham, Teddington, Kew and Barnes by our own DBS checked team, 12 years in business. Get a quote.", "h1": "After Builders Cleaning in Richmond upon Thames", "leadFirst": "SN Cleaning Services sends after builders cleaners to homes across Richmond upon Thames.", "leadKeepOriginal": true},
  "after-builders-cleaning/kensington-and-chelsea": {"title": "After Builders Cleaning Kensington | 12 Years in Business", "metaDescription": "After builders cleaning in Kensington and Chelsea: mansion flats, mews and stucco houses cleared of dust by our own DBS checked team. Get a quote.", "h1": "After Builders Cleaning in Kensington and Chelsea", "leadFirst": "SN Cleaning Services provides after builders cleaning in Kensington and Chelsea.", "leadKeepOriginal": true},
  "after-builders-cleaning/barnet": {"title": "After Builders Cleaning Barnet | 5★ Rated, Get a Quote", "metaDescription": "After builders cleaning in Barnet, from Finchley to Mill Hill and Colindale. Plaster dust cleared by our own DBS checked cleaners. Book online.", "leadFirst": "SN Cleaning Services provides after builders cleaning in Barnet.", "leadKeepOriginal": true},
  "after-builders-cleaning/kingston": {"title": "After Builders Cleaning Kingston, KT1 to KT9 | 5★ Rated", "metaDescription": "After builders cleaning in Kingston upon Thames, KT1 to KT9. Plaster dust and paint cleared by our own DBS checked team. WhatsApp us or book online."},
  "airbnb-cleaning/greenwich": {"title": "Airbnb Cleaners Greenwich | 5★ Rated, Get a Quote", "metaDescription": "Airbnb cleaners in Greenwich, from SE10 and the Peninsula to Woolwich and Blackheath. Turnover cleans between guests by our own insured team. Get a quote.", "h1": "Airbnb Cleaners in Greenwich", "leadFirst": "SN Cleaning Services provides Airbnb cleaners in Greenwich.", "leadKeepOriginal": true},
  "airbnb-cleaning/croydon": {"title": "Airbnb Cleaning Croydon | Changeovers Between Guests", "metaDescription": "Airbnb cleaning in Croydon: our own DBS checked cleaners turn your short let round between guests on time, with a 24 hour re clean guarantee. Book online.", "leadFirst": "SN Cleaning Services provides Airbnb cleaning in Croydon.", "leadKeepOriginal": true},
  "airbnb-cleaning/wandsworth": {"title": "Airbnb Cleaning Wandsworth, Putney & Balham | 5★ Rated", "metaDescription": "Airbnb and short let cleaning in Wandsworth, Putney and Balham. Same day changeovers on tight turnarounds by our own insured cleaners. Get a quote.", "h1": "Airbnb Cleaning in Wandsworth, Putney and Balham", "leadFirst": "SN Cleaning Services provides Airbnb cleaning in Wandsworth.", "leadKeepOriginal": true},
  "airbnb-cleaning/kingston": {"title": "Airbnb Cleaning Kingston & Surbiton | 5★ Rated", "metaDescription": "Airbnb and short let cleaning in Kingston upon Thames and Surbiton. Same day changeovers available, with a 24 hour re clean guarantee. Get a quote online.", "h1": "Airbnb Cleaning in Kingston and Surbiton"},
  "airbnb-cleaning/ealing": {"title": "Airbnb Cleaning Ealing, Acton & Hanwell | 5★ Rated", "metaDescription": "Airbnb and short let cleaning in Ealing Broadway, Acton, Hanwell, Southall and Greenford (W3, W5, W7, W13). Checklist turnovers, our own team. Get a quote.", "h1": "Airbnb Cleaning in Ealing, Acton and Hanwell"},
  "airbnb-cleaning/newham": {"title": "Airbnb & Short Let Cleaning Newham | 5★ Rated", "metaDescription": "Airbnb and short let changeover cleaning in Newham for hosts in Stratford, Canning Town and the Royal Docks. Our own DBS checked team. Book online.", "h1": "Airbnb and Short Let Turnover Cleaning in Newham", "leadFirst": "This is Airbnb and short let turnover cleaning in Newham, not a regular domestic clean.", "leadKeepOriginal": true, "leadSwap": [["Changeovers are from £23 per hour, with a two hour minimum per visit.", "Check in and check out changeovers are from £25 per hour, with a two hour minimum."], ["Changeovers are from £23 per hour, with a two hour minimum.", "Check in and check out changeovers are from £25 per hour, with a two hour minimum."]]},
  "end-of-tenancy-cleaning/manor-park": {"title": "End of Tenancy Cleaning Manor Park | 12 Years in Business", "metaDescription": "End of tenancy cleaning in Manor Park, E12, by our own DBS checked cleaners: terraces and flats cleaned to the inventory, 7 day re clean. Get a quote.", "h1": "End of Tenancy Cleaning in Manor Park E12", "leadFirst": "SN Cleaning Services provides end of tenancy cleaning in Manor Park, E12.", "leadKeepOriginal": true},
  "end-of-tenancy-cleaning/havering/harold-hill": {"title": "End of Tenancy Cleaning Harold Hill RM3 | 5★ Rated", "metaDescription": "End of tenancy cleaning in Harold Hill, RM3: ex council houses, maisonettes and flats cleaned by our DBS checked team. Deposit back guarantee. Get a quote.", "h1": "End of Tenancy Cleaning in Harold Hill RM3", "leadFirst": "SN Cleaning Services provides end of tenancy cleaning in Harold Hill, RM3.", "leadKeepOriginal": true},
  "end-of-tenancy-cleaning/city-of-london": {"h1": "End of Tenancy Cleaning in the City of London"},
  "end-of-tenancy-cleaning/london": {"title": "End of Tenancy Cleaning London | 12 Years in Business", "metaDescription": "End of tenancy cleaning in London by our own DBS checked cleaners, 12 years in business, with a free re clean if your agent flags anything within 7 days.", "h1": "End of Tenancy and Move Out Cleaning in London", "leadFirst": "SN Cleaning Services provides end of tenancy and move out cleaning in London.", "leadKeepOriginal": true},
  "end-of-tenancy-cleaning/beckton": {"title": "End of Tenancy Cleaning Beckton E6 & E16 | 5★ Rated", "metaDescription": "End of tenancy cleaning in Beckton, E6 and E16, Newham. Our own DBS checked cleaners, deposit back guarantee and a free 7 day re clean. Get a quote.", "h1": "End of Tenancy Cleaning in Beckton, E6 and E16"},
  "end-of-tenancy-cleaning/essex/brentwood": {"title": "End of Tenancy Cleaning Brentwood, Essex | 5★ Rated", "metaDescription": "End of tenancy cleaning in Brentwood, Shenfield and Hutton from our Shenfield Road base. Deposit back guarantee, 7 day re clean. Get a quote online.", "h1": "End of Tenancy Cleaning in Brentwood, Essex", "leadFirst": "SN Cleaning Services provides end of tenancy cleaning in Brentwood.", "leadKeepOriginal": true},
  "end-of-tenancy-cleaning/redbridge/gants-hill": {"title": "End of Tenancy Cleaning Gants Hill IG2 | 5★ Rated", "metaDescription": "End of tenancy cleaning in Gants Hill, Redbridge, IG2 and IG1 near Ilford: flats and interwar semis cleaned by our own team. 7 day re clean. Get a quote.", "h1": "End of Tenancy Cleaning in Gants Hill IG2", "leadFirst": "SN Cleaning Services provides end of tenancy cleaning in Gants Hill, IG2.", "leadKeepOriginal": true},
  "end-of-tenancy-cleaning/havering/gidea-park": {"title": "End of Tenancy Cleaning Gidea Park RM2 | 5★ Rated", "metaDescription": "End of tenancy cleaning in Gidea Park, RM2, from Garden Suburb houses to flats near the Elizabeth line. Our own DBS checked cleaners. Get a quote.", "h1": "End of Tenancy Cleaning in Gidea Park RM2", "leadFirst": "SN Cleaning Services provides end of tenancy cleaning in Gidea Park, RM2.", "leadKeepOriginal": true},
  "end-of-tenancy-cleaning/havering/rainham": {"title": "End of Tenancy Cleaning Rainham RM13 | 5★ Rated", "metaDescription": "End of tenancy cleaning in Rainham and Wennington, RM13, east London. Our own DBS checked cleaners, deposit back guarantee and 7 day re clean. Get a quote.", "h1": "End of Tenancy Cleaning in Rainham RM13", "leadFirst": "SN Cleaning Services provides end of tenancy cleaning in Rainham and Wennington.", "leadKeepOriginal": true},
  "end-of-tenancy-cleaning/barking-and-dagenham/becontree": {"title": "End of Tenancy Cleaning Becontree RM8-RM10 | 5★ Rated", "metaDescription": "End of tenancy cleaning for Becontree terraces and flats in RM8, RM9 and RM10. Our own DBS checked team, show up and 7 day re clean guarantee. Get a quote.", "h1": "End of Tenancy Cleaning in Becontree RM8 to RM10", "leadFirst": "SN Cleaning Services provides end of tenancy cleaning services in Becontree.", "leadKeepOriginal": true},
  "end-of-tenancy-cleaning/havering/elm-park": {"title": "End of Tenancy Cleaning Elm Park RM12 | 5★ Rated", "metaDescription": "End of tenancy cleaning in Elm Park, RM12, for 1930s houses and flats. Our own DBS checked cleaners, a show up guarantee and a 7 day re clean. Get a quote.", "h1": "End of Tenancy Cleaning in Elm Park RM12", "leadFirst": "SN Cleaning Services provides end of tenancy cleaning in Elm Park, RM12.", "leadKeepOriginal": true},
  "end-of-tenancy-cleaning/havering/emerson-park": {"title": "End of Tenancy Cleaning Emerson Park RM11 | 5★ Rated", "metaDescription": "End of tenancy cleaning in Emerson Park, Hornchurch RM11: our own DBS checked cleaners for big family homes, with a 7 day re clean guarantee. Get a quote.", "h1": "End of Tenancy Cleaning in Emerson Park RM11"},
  "end-of-tenancy-cleaning/havering/collier-row": {"title": "End of Tenancy Cleaning Collier Row RM5 | 5★ Rated", "metaDescription": "End of tenancy cleaning in Collier Row, Romford RM5. Our own DBS checked cleaners work to your inventory, 7 day re clean. Get a quote.", "h1": "End of Tenancy Cleaning in Collier Row RM5"},
  "end-of-tenancy-cleaning/redbridge": {"title": "End of Tenancy Cleaning Redbridge & Ilford | 5★ Rated", "metaDescription": "End of tenancy cleaning in Redbridge: Ilford, Gants Hill, Barkingside, Wanstead and Woodford. Our own DBS checked team, 7 day re clean. Get a quote online.", "h1": "End of Tenancy Cleaning in Redbridge and Ilford"},
  "domestic-cleaning/newham": {"title": "Domestic Cleaning Newham | 5★ Rated, Book Online", "metaDescription": "Domestic cleaning in Newham: weekly or fortnightly cleans in Stratford, Forest Gate, East Ham and Manor Park by our own DBS checked cleaners. Book online.", "h1": "Domestic Cleaners in Newham", "leadFirst": "SN Cleaning Services provides regular weekly and fortnightly domestic cleaning in Newham, for homes you live in.", "leadKeepOriginal": true},
  "domestic-cleaning/havering": {"title": "Cleaners in Havering | Romford, Hornchurch & Upminster", "metaDescription": "Cleaners in Havering for weekly or fortnightly house cleaning in Romford, Hornchurch, Upminster and Harold Hill. Our own DBS checked team. Book online.", "h1": "Domestic Cleaners in Havering", "leadFirst": "SN Cleaning Services provides regular domestic cleaners across Havering, including Romford, Hornchurch and Upminster.", "leadKeepOriginal": true},
  // Bot task 49 (Dana, 10 Dec 2026): "cleaners dagenham" should land on the domestic page. Title, meta and H1 only.
  "domestic-cleaning/barking-and-dagenham/dagenham": {"title": "Cleaners in Dagenham | Domestic Cleaning, 5★ Rated", "metaDescription": "Cleaners in Dagenham, RM8, RM9 and RM10, for weekly, fortnightly or one off home cleans. Our own DBS checked team, rated 5.0 on Google. Get a quote online.", "h1": "Domestic Cleaners in Dagenham"},
  "domestic-cleaning/broomfield": {"title": "Domestic Cleaners Broomfield, Chelmsford CM1 | 5★ Rated", "metaDescription": "Domestic cleaners in Broomfield, Chelmsford CM1: the same cleaner from our own DBS checked team each visit, products included. Book online.", "h1": "Domestic Cleaners in Broomfield"},
  "domestic-cleaning/gidea-park": {"title": "Domestic Cleaning Gidea Park RM2 | 5★ Rated, Book", "metaDescription": "Domestic cleaning services in Gidea Park, RM2: weekly or fortnightly cleans for period and family homes by our own insured, DBS checked team. Book online.", "h1": "Domestic Cleaning Services in Gidea Park"},
  "domestic-cleaning/hutton": {"title": "Domestic Cleaning Hutton, Brentwood CM13 | 5★ Rated", "metaDescription": "House cleaners in Hutton, Brentwood, Essex: Hutton Mount and Ingrave, CM13. Weekly or fortnightly visits by our own DBS checked team. Book online.", "h1": "Domestic Cleaning in Hutton, Brentwood"},
  "domestic-cleaning/emerson-park": {"title": "Cleaning Services Emerson Park, Hornchurch | 5★ Rated", "metaDescription": "Cleaning services in Emerson Park, Hornchurch: weekly or fortnightly domestic cleaning for big detached homes by our own DBS checked team. Book online.", "h1": "Domestic Cleaning Services in Emerson Park"},
  "domestic-cleaning/sutton": {"title": "Cleaning Services Sutton, Cheam & Carshalton | 5★ Rated", "metaDescription": "Cleaning services in Sutton, Cheam, Carshalton and Wallington. Our own DBS checked domestic cleaners, products included, rated 5.0 on Google. Book online.", "h1": "Domestic Cleaning Services in Sutton", "linkPhrases": [{"phrase": "carpet cleaning in Sutton, Cheam and Carshalton", "href": "/carpet-cleaning-services/sutton/"}]},
  "carpet-cleaning-services/sutton": {"title": "Carpet Cleaning Sutton, Cheam & Carshalton | 5★ Rated", "metaDescription": "Carpet cleaning in Sutton: our own DBS checked carpet cleaners treat stains and deep clean homes in Cheam, Carshalton and Wallington. Book online.", "h1": "Carpet Cleaning in Sutton, Cheam and Carshalton", "leadFirst": "In the London Borough of Sutton we clean fitted carpets, stairs and rugs in family houses in Cheam, Carshalton and Wallington, and in flats around Sutton town centre and Hackbridge, from £49.", "leadKeepOriginal": false, "quickAnswer": "In the London Borough of Sutton we clean fitted carpets, stairs and rugs in family houses in Cheam, Carshalton and Wallington, and in flats around Sutton town centre and Hackbridge, from £49. Our own trained, insured and DBS checked carpet cleaners check the fibre, pre treat stains and spillages, and deep clean with hot water extraction. A 24 hour re clean guarantee is included at no extra cost.", "linkPhrases": [{"phrase": "Hutton near Brentwood, CM13", "href": "/carpet-cleaning-services/hutton/"}]},
  "carpet-cleaning-services/hutton": {"title": "Carpet Cleaning Hutton, Brentwood CM13 | 5★ Rated", "metaDescription": "Carpet cleaning in Hutton, Brentwood, covering Hutton Mount and Ingrave, CM13. Stains pre treated by our own DBS checked team. Book online.", "h1": "Carpet Cleaning in Hutton, Brentwood", "linkPhrases": [{"phrase": "the London Borough of Sutton in south-west London", "href": "/carpet-cleaning-services/sutton/"}]},
  "mattress-cleaning/chelmsford": {"title": "Mattress Cleaning Chelmsford | Cleaned at Your Home", "metaDescription": "Mattress cleaning in Chelmsford, Springfield and Great Baddow, CM1 to CM3. Stains, odours and dust mites treated at your home by our own team. Book online.", "h1": "Mattress Cleaning Service in Chelmsford", "leadFirst": "SN Cleaning Services provides a mattress cleaning service in Chelmsford.", "leadKeepOriginal": true},
  "upholstery-cleaning/london": {"title": "Sofa and Upholstery Cleaning London | Carpet Cleaners Too", "h1": "Sofa and Upholstery Cleaning in London"},
  "mattress-cleaning/london": {"title": "Mattress Cleaning Service London | Upholstery Cleaners Too"},
  "upholstery-cleaning/billericay": {"title": "Sofa & Upholstery Cleaning Billericay | 5★ Rated", "metaDescription": "Sofa and upholstery cleaning in Billericay, Queen's Park and South Green. Sofas and armchairs cleaned at home by our own DBS checked team. Book online.", "h1": "Sofa and Upholstery Cleaning in Billericay", "leadFirst": "SN Cleaning Services provides a sofa cleaning service in Billericay.", "leadKeepOriginal": true},
  "end-of-tenancy-cleaning/sutton": {"h1": "End of Tenancy Cleaning in Sutton and Cheam", "leadFirst": "SN Cleaning Services provides end of tenancy cleaning in Sutton and Cheam.", "leadKeepOriginal": true, "linkPhrases": [{"phrase": "Carpet cleaning in Sutton", "href": "/carpet-cleaning-services/sutton/"}]},
  "deep-house-cleaning/london": {"h1": "Deep House Cleaning Services in London", "leadFirst": "SN Cleaning Services offers a deep cleaning service for flats and houses across London.", "leadKeepOriginal": true, "title": "Deep Cleaning Services London | 12 Years in Business", "metaDescription": "Deep cleaning services in London for flats and houses: grease, limescale and built up dirt cleared by our own DBS checked team, 24 hour re clean."},
  "airbnb-cleaning/london": {"h1": "Airbnb Cleaning Service in London", "leadFirst": "SN Cleaning Services is an Airbnb cleaning service for hosts across London.", "leadKeepOriginal": true},
  "carpet-cleaning-services/london": {"linkPhrases": [{"phrase": "carpet cleaning in the London Borough of Sutton", "href": "/carpet-cleaning-services/sutton/"}]},
  // Page 2 upgrades (26 Nov 2026). New keys only. Delete a key to roll that page back.
  "domestic-cleaning/west-horndon": {"title": "Domestic Cleaners West Horndon, CM13 | 5★ Rated", "metaDescription": "Domestic cleaners in West Horndon and East Horndon, Brentwood CM13. Weekly or fortnightly house cleaning by our own DBS checked team. Book online.", "h1": "Domestic Cleaners in West Horndon", "leadFirst": "SN Cleaning Services provides domestic cleaners in West Horndon, Brentwood.", "leadKeepOriginal": true, "linkPhrases": [{"phrase": "following a checklist for every room", "href": "/domestic-cleaning-checklist/"}]},
  "after-builders-cleaning/chelmsford": {"title": "After Builders Cleaning Chelmsford, Essex | 5★ Rated", "metaDescription": "After builders cleaning in Chelmsford, Essex, across CM1, CM2 and CM3. Plaster dust, paint splatters and grout haze cleared by our own team. Book online.", "h1": "After Builders Cleaning in Chelmsford, Essex", "leadFirst": "SN Cleaning Services provides after builders cleaning in Chelmsford, Essex.", "leadKeepOriginal": true},
  "end-of-tenancy-cleaning/warley": {"title": "End of Tenancy Cleaning Warley, Brentwood | 5★ Rated", "metaDescription": "End of tenancy cleaning in Warley, Brentwood: a move out clean for tenants and landlords by our own DBS checked team, with a 7 day re clean. Book online.", "h1": "End of Tenancy Cleaning in Warley, Brentwood", "leadFirst": "SN Cleaning Services provides end of tenancy cleaning in Warley, near Brentwood.", "leadKeepOriginal": true},
  "domestic-cleaning/shenfield": {"title": "Domestic Cleaners Shenfield and Hutton | 5★ Rated", "metaDescription": "Domestic cleaners in Shenfield and Hutton by our own vetted, fully insured cleaners. Weekly or fortnightly, the same cleaner each visit. Book online.", "h1": "Domestic Cleaners in Shenfield", "leadFirst": "SN Cleaning Services provides domestic cleaners in Shenfield, near Brentwood.", "leadKeepOriginal": true, "linkPhrases": [{"phrase": "a checklist you can personalise", "href": "/domestic-cleaning-checklist/"}]},
  "airbnb-cleaning/lambeth": {"title": "Airbnb Cleaning Lambeth, Brixton & Waterloo | 5★ Rated", "metaDescription": "Airbnb cleaning in Lambeth: Waterloo, Vauxhall, Brixton and Clapham. Our own DBS checked cleaners turn your short let round between guests. Book online.", "h1": "Airbnb Cleaning in Lambeth, Brixton and Waterloo", "leadFirst": "SN Cleaning Services provides Airbnb cleaning in Lambeth, including Brixton, Waterloo, Vauxhall and Clapham.", "leadKeepOriginal": true},
  "mattress-cleaning/billericay": {"title": "Mattress Cleaning Billericay | 5★ Rated, Book Online", "metaDescription": "Mattress cleaning in Billericay across CM11 and CM12. Dust mites, stains and odours treated at home by our team, with a 24 hour re clean. Book online.", "h1": "Mattress Cleaning Service in Billericay", "leadFirst": "SN Cleaning Services provides a mattress cleaning service in Billericay.", "leadKeepOriginal": true},
  "airbnb-cleaning/hutton": {"title": "Airbnb Cleaning Hutton, Brentwood CM13 | 5★ Rated", "metaDescription": "Airbnb cleaning in Hutton, CM13. Turnover cleans between guests with fresh linen and bathrooms reset by a reliable local team from Brentwood. Book online.", "h1": "Airbnb Cleaning in Hutton, Brentwood", "leadFirst": "SN Cleaning Services provides Airbnb cleaning in Hutton, near Brentwood.", "leadKeepOriginal": true},
  "airbnb-cleaning/southend-on-sea": {"title": "Airbnb Cleaning Southend and Westcliff | 5★ Rated", "metaDescription": "Airbnb and holiday let cleaning in Southend on Sea, Westcliff, Chalkwell and Thorpe Bay. Turnover cleans by our own insured team. Get a quote.", "h1": "Airbnb and Holiday Let Cleaning in Southend on Sea", "leadFirst": "SN Cleaning Services provides Airbnb and holiday let cleaning in Southend on Sea, including Westcliff.", "leadKeepOriginal": true, "linkPhrases": [{"phrase": "end of tenancy cleaning", "href": "/end-of-tenancy-cleaning/southend-on-sea/"}]},
  // Page 2/3 batch 2 (26 Nov 2026). New keys only. Delete a key to roll that page back.
  "after-builders-cleaning/islington": {"title": "After Builders Cleaning Islington | 12 Years in Business", "metaDescription": "After builders cleaning in Islington, N1 to N19: fine dust cleared from Georgian terraces and converted flats by our own DBS checked team. Get a quote.", "h1": "After Builders Cleaning in Islington, London", "leadFirst": "SN Cleaning Services provides after builders cleaning in Islington, London, including Barnsbury and Holloway.", "leadKeepOriginal": true, "linkPhrases": [{"phrase": "end of tenancy clean", "href": "/end-of-tenancy-cleaning/islington/"}]},
  "deep-house-cleaning/havering": {"title": "Deep House Cleaners Havering and Romford | 5★ Rated", "metaDescription": "Deep house cleaners in Havering, from Romford to Upminster. A one off deep or spring clean by our own DBS checked team. Book online.", "h1": "Deep House Cleaners in Havering", "leadFirst": "SN Cleaning Services provides deep house cleaners in Havering, from Romford to Upminster, from £27 an hour.", "leadKeepOriginal": true},
  "deep-house-cleaning/hutton": {"title": "Deep House Cleaning Hutton, Brentwood | 5★ Rated", "metaDescription": "Deep cleaning in Hutton and Hutton Mount, near Brentwood, CM13. Kitchens degreased and bathrooms descaled by our own team. Book online.", "h1": "Deep House Cleaning in Hutton, Brentwood", "leadFirst": "SN Cleaning Services provides deep house cleaning in Hutton, near Brentwood in Essex.", "leadKeepOriginal": true},
  "deep-house-cleaning/haringey": {"title": "Deep House Cleaning Haringey, Crouch End | 5★ Rated", "metaDescription": "Deep cleaning in Haringey, including Crouch End, Muswell Hill, Tottenham and Wood Green, by our own DBS checked team. Book online.", "h1": "Deep House Cleaning in Haringey, Crouch End", "leadFirst": "SN Cleaning Services provides deep house cleaning in Haringey, including Crouch End, Muswell Hill, Tottenham and Wood Green.", "leadKeepOriginal": true, "linkPhrases": [{"phrase": "a regular cleaner in Haringey", "href": "/domestic-cleaning/haringey/"}]},
  "mattress-cleaning/essex": {"title": "Mattress Cleaning Essex | 5★ Rated, Book Online", "metaDescription": "Mattress cleaning across Essex for stains, odours and dust mites, done at home by our own team. Add carpet or upholstery cleaning. Book online.", "h1": "Mattress Cleaning in Essex", "leadFirst": "SN Cleaning Services provides mattress cleaning in homes across Essex.", "leadKeepOriginal": true},
  "deep-house-cleaning/lambeth": {"title": "Deep Cleaners Lambeth, Brixton | 5★ Rated", "metaDescription": "Deep cleaners in Lambeth, from Brixton to Streatham and SW2 to SE27. Our own DBS checked team and a 24 hour re clean. Book online.", "h1": "Deep House Cleaners in Lambeth", "leadFirst": "SN Cleaning Services provides deep house cleaners in Lambeth, including Brixton and Streatham, from £27 an hour.", "leadKeepOriginal": true},
  "deep-house-cleaning/hammersmith-and-fulham": {"title": "Deep Cleaning Fulham and Hammersmith | 5★ Rated", "metaDescription": "Deep cleaning in Fulham and Hammersmith: kitchens, bathrooms, grout and hidden dust, by our own insured, DBS checked team. Book online.", "h1": "Deep Cleaning in Fulham and Hammersmith", "leadFirst": "SN Cleaning Services provides deep cleaning in Fulham and Hammersmith, from £27 an hour.", "leadKeepOriginal": true},
  "airbnb-cleaning/essex": {"title": "Airbnb and Holiday Let Cleaning Essex | 5★ Rated", "metaDescription": "Airbnb and holiday let cleaning across Essex, including Clacton and Southend. Fresh linen, guest ready turnarounds by our own insured team. Book online.", "h1": "Airbnb and Holiday Let Cleaning in Essex", "leadFirst": "SN Cleaning Services provides Airbnb and holiday let cleaning across Essex, including Clacton, with beds made in your linen.", "leadKeepOriginal": true, "linkPhrases": [{"phrase": "regular domestic cleaning from £23 per hour", "href": "/domestic-cleaning/essex/"}, {"phrase": "a deep clean from £27 per hour", "href": "/deep-house-cleaning/essex/"}]},
  "deep-house-cleaning/havering/harold-wood": {"title": "Deep House Cleaners Harold Wood, RM3 | 5★ Rated", "metaDescription": "Deep house cleaners in Harold Wood, Kings Park and Harold Park, RM3. A thorough clean by our own DBS checked team. Book online.", "h1": "Deep House Cleaners in Harold Wood", "leadFirst": "SN Cleaning Services provides deep house cleaners in Harold Wood, RM3, including Kings Park and Harold Park, from £27 an hour.", "leadKeepOriginal": true, "linkPhrases": [{"phrase": "end of tenancy cleaning", "href": "/end-of-tenancy-cleaning/havering/harold-wood/"}]},
  "end-of-tenancy-cleaning/ealing": {"title": "End of Tenancy Cleaning Ealing and Acton | 5★ Rated", "metaDescription": "End of tenancy cleaning in Ealing, Acton, Hanwell, West Ealing, Southall and Greenford. Own DBS checked team and a deposit back guarantee. Book online.", "h1": "End of Tenancy Cleaning in Ealing and Acton", "leadFirst": "SN Cleaning Services provides end of tenancy cleaning in Ealing and Acton, from £179.", "leadKeepOriginal": true},
  // Page 2/3 batch 3 (26 Nov 2026). New keys only. Delete a key to roll that page back.
  "end-of-tenancy-cleaning/brent": {"title": "End of Tenancy Cleaners Brent | 5★ Rated", "metaDescription": "End of tenancy cleaners in Brent: Wembley, Willesden, Harlesden and Kilburn. Our own DBS checked team, show up guarantee and a 7 day re clean.", "h1": "End of Tenancy Cleaning in Brent", "leadFirst": "SN Cleaning Services provides end of tenancy cleaning in Brent from £179, covering Wembley, Willesden, Harlesden and Kilburn.", "leadKeepOriginal": true},
  "deep-house-cleaning/bexley": {"title": "Deep House Cleaning Bexley | 5★ Rated", "metaDescription": "Deep cleaning in Bexley: Bexleyheath, Sidcup, Welling and Erith. Kitchens, bathrooms and limescale by our own insured team. Book online.", "h1": "Deep House Cleaning in Bexley", "leadFirst": "SN Cleaning Services provides deep house cleaning in Bexley from £27 an hour, including Bexleyheath, Sidcup, Welling and Erith.", "leadKeepOriginal": true, "linkPhrases": [{"phrase": "end of tenancy cleaning", "href": "/end-of-tenancy-cleaning/bexley/"}, {"phrase": "weekly or fortnightly", "href": "/domestic-cleaning-checklist/"}]},
  "end-of-tenancy-cleaning/barnet": {"title": "End of Tenancy Cleaning Barnet | 5★ Rated", "metaDescription": "End of tenancy cleaning in Barnet: Colindale, Finchley, Friern Barnet and Mill Hill. Deposit back guarantee, show up guarantee and a 7 day re clean.", "h1": "End of Tenancy Cleaning in Barnet", "leadFirst": "SN Cleaning Services provides end of tenancy cleaning in Barnet from £179, including Colindale, Finchley, Friern Barnet, Mill Hill and Brent Cross.", "leadKeepOriginal": true, "linkPhrases": [{"phrase": "regular domestic cleaning", "href": "/domestic-cleaning/barnet/"}]},
  "airbnb-cleaning/redbridge": {"title": "Airbnb Cleaning Redbridge | 5★ Rated", "metaDescription": "Airbnb and short let cleaning in Redbridge: Ilford, Wanstead, Gants Hill and Woodford. Turnovers to a checklist around check in times.", "h1": "Airbnb Cleaning in Redbridge", "leadFirst": "SN Cleaning Services provides Airbnb cleaning in Redbridge from £25 an hour, including Ilford, Wanstead, Gants Hill and Woodford.", "leadKeepOriginal": true},
  "end-of-tenancy-cleaning/barking-and-dagenham/creekmouth": {"title": "Tenancy Cleaning Creekmouth and Barking | 5★ Rated", "metaDescription": "End of tenancy cleaning in Creekmouth, Barking Riverside and Thames View, IG11. Deposit back guarantee and a 7 day re clean at no extra cost.", "h1": "End of Tenancy Cleaning in Creekmouth", "leadFirst": "SN Cleaning Services provides end of tenancy cleaning in Creekmouth, Barking Riverside and Thames View from £179.", "leadKeepOriginal": true, "linkPhrases": [{"phrase": "new flats of Barking Riverside", "href": "/end-of-tenancy-cleaning/barking-and-dagenham/barking-riverside/"}]},
  "after-builders-cleaning/herongate": {"title": "After Builders Cleaning Herongate | 5★ Rated", "metaDescription": "After builders cleaning in Herongate and Ingrave, Brentwood CM13. Building dust, paint and plaster cleared by our own insured team.", "h1": "After Builders Cleaning in Herongate", "leadFirst": "SN Cleaning Services provides after builders cleaning in Herongate and Ingrave from £179, covering Brentwood CM13.", "leadKeepOriginal": true},
  "upholstery-cleaning/shenfield": {"title": "Upholstery Cleaning Shenfield | 5★ Rated", "metaDescription": "Upholstery cleaning in Shenfield, Hutton and Brentwood, Essex. Sofas, armchairs and footstools cleaned at home by our own insured team.", "h1": "Upholstery Cleaning in Shenfield", "leadFirst": "SN Cleaning Services provides upholstery cleaning in Shenfield, Hutton and Brentwood from £69, with a £120 minimum visit charge you can reach by combining sofas, carpets and mattresses.", "leadKeepOriginal": true, "linkPhrases": [{"phrase": "carpet cleaning", "href": "/carpet-cleaning-services/shenfield/"}, {"phrase": "mattress cleaning", "href": "/mattress-cleaning/shenfield/"}]},
  "deep-house-cleaning/kelvedon-hatch": {"title": "Deep House Cleaning Kelvedon Hatch | 5★ Rated", "metaDescription": "Deep cleaning in Kelvedon Hatch, Essex CM15. A thorough clean by our own DBS checked team, with a free 24 hour re clean. Book online.", "h1": "Deep House Cleaning in Kelvedon Hatch", "leadFirst": "SN Cleaning Services provides deep house cleaning in Kelvedon Hatch from £27 an hour.", "leadKeepOriginal": true, "linkPhrases": [{"phrase": "domestic cleaning", "href": "/domestic-cleaning/kelvedon-hatch/"}, {"phrase": "end of tenancy cleaning", "href": "/end-of-tenancy-cleaning/kelvedon-hatch/"}]},
  "end-of-tenancy-cleaning/west-ham": {"title": "End of Tenancy Cleaning West Ham | 5★ Rated", "metaDescription": "End of tenancy cleaning in West Ham, Newham, near the station and West Ham Park. Victorian terraces and flats cleaned to the inventory.", "h1": "End of Tenancy Cleaning in West Ham", "leadFirst": "SN Cleaning Services provides end of tenancy cleaning in West Ham from £179, including Victorian terraces and flats near West Ham Park and the station.", "leadKeepOriginal": true, "linkPhrases": [{"phrase": "regular domestic cleaning", "href": "/domestic-cleaning/newham/"}]},
  "deep-house-cleaning/shenfield": {"title": "Deep House Cleaning Shenfield | 5★ Rated", "metaDescription": "Deep cleaning in Shenfield and Hutton for larger homes with en suites and utility rooms, by our own DBS checked team. 24 hour re clean.", "h1": "Deep House Cleaning in Shenfield", "leadFirst": "SN Cleaning Services provides deep house cleaning in Shenfield and Hutton from £27 an hour, including larger homes with en suites and utility rooms.", "leadKeepOriginal": true, "linkPhrases": [{"phrase": "weekly or fortnightly domestic cleaning", "href": "/domestic-cleaning/shenfield/"}, {"phrase": "end of tenancy cleaning", "href": "/end-of-tenancy-cleaning/shenfield/"}]},
  "deep-house-cleaning/enfield": {"title": "Deep House Cleaning Enfield | 5★ Rated", "metaDescription": "Deep cleaning in Enfield. Our own DBS checked team tackles grease, limescale and dust in EN1 to N21 homes, with a 24 hour re clean.", "h1": "Deep House Cleaning in Enfield", "leadFirst": "SN Cleaning Services provides deep house cleaning in Enfield from £27 an hour, covering EN1 to N21 homes.", "leadKeepOriginal": true, "linkPhrases": [{"phrase": "spring clean", "href": "/domestic-cleaning-checklist/"}, {"phrase": "regular domestic cleaning", "href": "/domestic-cleaning-checklist/"}]},
  "airbnb-cleaning/chelmsford": {"title": "Airbnb Cleaning Chelmsford | 5★ Rated", "metaDescription": "Airbnb cleaning in Chelmsford, CM1 to CM3. Our own DBS checked team changes linen and resets kitchens and bathrooms between guests.", "h1": "Airbnb Cleaning in Chelmsford", "leadFirst": "SN Cleaning Services provides Airbnb cleaning in Chelmsford from £25 an hour, covering CM1 to CM3, including linen changes and kitchen and bathroom resets.", "leadKeepOriginal": true},
  "airbnb-cleaning/lewisham": {"title": "Airbnb Cleaning Lewisham | 5★ Rated", "metaDescription": "Airbnb cleaning in Lewisham. Our own DBS checked team turns your Brockley, Deptford or Forest Hill short let around between guests.", "h1": "Airbnb Cleaning in Lewisham", "leadFirst": "SN Cleaning Services provides Airbnb cleaning in Lewisham from £25 an hour, including Brockley, Deptford and Forest Hill.", "leadKeepOriginal": true, "linkPhrases": [{"phrase": "Greenwich", "href": "/airbnb-cleaning/greenwich/"}, {"phrase": "Domestic cleaning", "href": "/domestic-cleaning/lewisham/"}]},
  "after-builders-cleaning/basildon": {"title": "After Builders Cleaning Basildon | 5★ Rated", "metaDescription": "After builders cleaning in Basildon, SS13 to SS16, Billericay and Wickford. Plaster dust and paint cleared by our own insured team.", "h1": "After Builders Cleaning in Basildon", "leadFirst": "SN Cleaning Services provides after builders cleaning in Basildon from £179, including SS13 to SS16, Billericay and Wickford.", "leadKeepOriginal": true, "linkPhrases": [{"phrase": "end of tenancy clean", "href": "/end-of-tenancy-cleaning/basildon/"}]},
  "domestic-cleaning/harold-wood": {"title": "Domestic Cleaning Harold Wood and Harold Hill | 5★ Rated", "metaDescription": "Domestic cleaning in Harold Wood and Harold Hill. Our own insured, DBS checked cleaners look after RM3 homes weekly or fortnightly.", "h1": "Domestic Cleaning in Harold Wood and Harold Hill", "leadFirst": "SN Cleaning Services provides domestic cleaning in Harold Wood and Harold Hill from £23 an hour, weekly, fortnightly or monthly.", "leadKeepOriginal": true, "linkPhrases": [{"phrase": "weekly or fortnightly", "href": "/domestic-cleaning-checklist/"}, {"phrase": "Gidea Park", "href": "/domestic-cleaning/gidea-park/"}, {"phrase": "end of tenancy cleaning", "href": "/end-of-tenancy-cleaning/havering/harold-wood/"}]},
  // Page 2/3 batch 4 (26 Nov 2026). New keys only. Delete a key to roll that page back.
  "carpet-cleaning-services/basildon": {"title": "Carpet Cleaning Basildon, Essex | 5★ Rated", "metaDescription": "Carpet cleaning in Basildon, Pitsea, Laindon and Langdon Hills. Stains pre treated and deep cleaned by our own DBS checked team. Book online.", "h1": "Carpet Cleaning in Basildon", "leadFirst": "SN Cleaning Services provides carpet cleaning in Basildon from £49, including Pitsea, Laindon and Langdon Hills.", "leadKeepOriginal": true},
  "end-of-tenancy-cleaning/waltham-forest": {"title": "End of Tenancy Cleaning Walthamstow | 12 Years in Business", "metaDescription": "End of tenancy cleaning in Walthamstow, Leyton, Leytonstone and Chingford by our own DBS checked team. Deposit back guarantee, 7 day re clean. Get a quote.", "h1": "End of Tenancy Cleaning in Waltham Forest", "leadFirst": "SN Cleaning Services provides end of tenancy cleaning in Waltham Forest from £179, including Walthamstow, Leyton, Leytonstone and Chingford.", "leadKeepOriginal": true},
  "end-of-tenancy-cleaning/east-ham": {"title": "End of Tenancy Cleaning East Ham E6 | 5★ Rated", "metaDescription": "End of tenancy cleaning in East Ham, Newham E6. Terraces and flats cleaned to the inventory by our own DBS checked team. Get a quote.", "h1": "End of Tenancy Cleaning in East Ham", "leadFirst": "SN Cleaning Services provides end of tenancy cleaning in East Ham, Newham E6, from £179.", "leadKeepOriginal": true},
  "end-of-tenancy-cleaning/bexley": {"title": "End of Tenancy Cleaning Bexley | 5★ Rated", "metaDescription": "End of tenancy cleaning in Bexleyheath, Sidcup, Welling and Erith. A checklist move out clean with a 7 day re clean. Get a quote.", "h1": "End of Tenancy Cleaning in Bexley", "leadFirst": "SN Cleaning Services provides end of tenancy cleaning in Bexley from £179, including Bexleyheath, Sidcup, Welling and Erith.", "leadKeepOriginal": true},
  "domestic-cleaning/kensington-and-chelsea": {"title": "Domestic Cleaners Kensington & Chelsea | 5★ Rated", "metaDescription": "Domestic cleaners in Chelsea, South Kensington and Notting Hill. Weekly or fortnightly visits by our own vetted, DBS checked team. Book online.", "h1": "Domestic Cleaners in Kensington and Chelsea", "leadFirst": "SN Cleaning Services provides regular domestic cleaning in Kensington and Chelsea from £23 an hour, with a 3 hour minimum.", "leadKeepOriginal": true},
  "deep-house-cleaning/ingatestone": {"title": "Deep House Cleaning Ingatestone, CM4 | 5★ Rated", "metaDescription": "Deep house cleaning in Ingatestone and Fryerning, CM4. Kitchens, bathrooms and built up dust reset by our own team. Book online.", "h1": "Deep House Cleaning in Ingatestone", "leadFirst": "SN Cleaning Services provides deep house cleaning in Ingatestone and Fryerning from £27 an hour.", "leadKeepOriginal": true},
  "after-builders-cleaning/warley": {"title": "After Builders Cleaning Warley, Brentwood | 5★ Rated", "metaDescription": "After builders cleaning in Warley, Brentwood. Plaster dust, paint and debris cleared by our own insured team. Book online.", "h1": "After Builders Cleaning in Warley, Brentwood", "leadFirst": "SN Cleaning Services provides after builders cleaning in Warley, near Brentwood, from £179.", "leadKeepOriginal": true},
  "end-of-tenancy-cleaning/barking-and-dagenham": {"title": "End of Tenancy Cleaning Barking & Dagenham | 5★ Rated", "metaDescription": "End of tenancy cleaning in Barking, Dagenham and Becontree. Our own DBS checked team, deposit back guarantee and a 7 day re clean. Get a quote.", "h1": "End of Tenancy Cleaning in Barking and Dagenham", "leadFirst": "SN Cleaning Services provides end of tenancy cleaning in Barking and Dagenham from £179, including Becontree.", "leadKeepOriginal": true},
  "deep-house-cleaning/merton": {"title": "Deep House Cleaning Merton & Wimbledon | 5★ Rated", "metaDescription": "Deep house cleaning in Merton: Wimbledon, Mitcham and Morden. Kitchens and bathrooms reset by our own DBS checked team. Book online.", "h1": "Deep House Cleaning in Merton", "leadFirst": "SN Cleaning Services provides deep house cleaning in Merton from £27 an hour, including Wimbledon, Mitcham and Morden.", "leadKeepOriginal": true},
  "end-of-tenancy-cleaning/havering/havering-atte-bower": {"title": "End of Tenancy Cleaning Havering-atte-Bower | 5★ Rated", "metaDescription": "End of tenancy cleaning in Havering-atte-Bower, RM4. Village houses and cottages cleaned to the inventory, with a 7 day re clean. Get a quote.", "h1": "End of Tenancy Cleaning in Havering-atte-Bower", "leadFirst": "SN Cleaning Services provides end of tenancy cleaning in Havering-atte-Bower, RM4, from £179.", "leadKeepOriginal": true},
  "mattress-cleaning/romford": {"title": "Mattress Cleaning Romford | 5★ Rated, Book Online", "metaDescription": "Mattress cleaning in Romford. Stains, odours and dust mites treated at home by our own team, with a 24 hour re clean. Book online.", "h1": "Mattress Cleaning in Romford", "leadFirst": "SN Cleaning Services provides mattress cleaning in Romford.", "leadKeepOriginal": true},
  "after-builders-cleaning/essex/brentwood": {"title": "After Builders Cleaning Brentwood, Essex | 5★ Rated", "metaDescription": "After builders cleaning in Brentwood, Shenfield and Hutton. Fine dust and paint cleared by our own team from our Shenfield Road base. Book online.", "h1": "After Builders Cleaning in Brentwood, Essex", "leadFirst": "SN Cleaning Services provides after builders cleaning in Brentwood, Shenfield and Hutton from £179.", "leadKeepOriginal": true},
  "domestic-cleaning/london": {"title": "Domestic Cleaners in London | 5★ Rated, Book Online", "metaDescription": "Domestic cleaners across London for weekly or fortnightly house cleaning. Our own DBS checked team, products included. Book online.", "h1": "Domestic Cleaners in London", "leadFirst": "SN Cleaning Services provides regular domestic cleaning across London from £23 an hour, with a 3 hour minimum.", "leadKeepOriginal": true},
  "carpet-cleaning-services/ingatestone": {"title": "Carpet Cleaning Ingatestone, CM4 | 5★ Rated", "metaDescription": "Carpet cleaning in Ingatestone and Fryerning, CM4. Fitted carpets and stairs deep cleaned by our own DBS checked team. Book online.", "h1": "Carpet Cleaning in Ingatestone", "leadFirst": "SN Cleaning Services provides carpet cleaning in Ingatestone and Fryerning from £49.", "leadKeepOriginal": true},
  "domestic-cleaning/ingatestone": {"title": "Domestic Cleaners Ingatestone, CM4 | 5★ Rated", "metaDescription": "Domestic cleaners in Ingatestone and Fryerning, CM4. Weekly or fortnightly visits by our own DBS checked team. Book online.", "h1": "Domestic Cleaners in Ingatestone", "leadFirst": "SN Cleaning Services provides domestic cleaners in Ingatestone and Fryerning from £23 an hour, with a 3 hour minimum.", "leadKeepOriginal": true},
  // Page 2/3 batch 5 (26 Nov 2026). New keys only. Delete a key to roll that page back.
  "domestic-cleaning/upminster": {"title": "Domestic Cleaners Upminster RM14 | 12 Years in Business", "metaDescription": "Domestic cleaners in Upminster and Cranham, RM14, for weekly or fortnightly house cleaning by our own DBS checked team, products included. Book online.", "h1": "Domestic Cleaners in Upminster", "leadFirst": "SN Cleaning Services provides regular domestic cleaning in Upminster from £23 an hour, with a 3 hour minimum.", "leadKeepOriginal": true},
  "end-of-tenancy-cleaning/billericay": {"title": "End of Tenancy Cleaning Billericay | 12 Years in Business", "metaDescription": "End of tenancy cleaning in Billericay, CM11 and CM12, to the agent's checklist by our own team. Deposit back guarantee and a 7 day re clean. Get a quote.", "h1": "End of Tenancy Cleaning in Billericay", "leadFirst": "SN Cleaning Services provides end of tenancy cleaning in Billericay from £179, including Queen's Park and South Green.", "leadKeepOriginal": true},
  "end-of-tenancy-cleaning/havering/upminster-bridge": {"title": "End of Tenancy Cleaning Upminster Bridge | 5★ Rated", "metaDescription": "End of tenancy cleaning in Upminster Bridge, between Hornchurch and Upminster. Deposit back guarantee and a 7 day re clean. Get a quote.", "h1": "End of Tenancy Cleaning in Upminster Bridge", "leadFirst": "SN Cleaning Services provides end of tenancy cleaning in Upminster Bridge from £179.", "leadKeepOriginal": true},
  "end-of-tenancy-cleaning/hounslow": {"title": "End of Tenancy Cleaning Hounslow | 5★ Rated", "metaDescription": "End of tenancy cleaning in Hounslow, Feltham, Brentford and Isleworth. Our own DBS checked team and a 7 day re clean. Get a quote.", "h1": "End of Tenancy Cleaning in Hounslow", "leadFirst": "SN Cleaning Services provides end of tenancy cleaning in Hounslow from £179, including Feltham, Brentford and Isleworth.", "leadKeepOriginal": true},
  "after-builders-cleaning/doddinghurst": {"title": "After Builders Cleaning Doddinghurst | 5★ Rated", "metaDescription": "After builders cleaning in Doddinghurst, near Brentwood, CM15. Plaster dust and paint cleared by our own insured team. Book online.", "h1": "After Builders Cleaning in Doddinghurst", "leadFirst": "SN Cleaning Services provides after builders cleaning in Doddinghurst, near Brentwood, from £179.", "leadKeepOriginal": true},
  "domestic-cleaning/hornchurch": {"title": "Domestic Cleaners Hornchurch RM11-RM12 | 5★ Rated", "metaDescription": "Domestic cleaners in Hornchurch, RM11 and RM12, including Emerson Park. Weekly or fortnightly visits by our own DBS checked team. Book online.", "h1": "Domestic Cleaners in Hornchurch", "leadFirst": "SN Cleaning Services provides regular domestic cleaning in Hornchurch from £23 an hour, with a 3 hour minimum.", "leadKeepOriginal": true},
  "deep-house-cleaning/newham": {"title": "Deep House Cleaning Newham | 5★ Rated", "metaDescription": "Deep house cleaning in Newham: Stratford, Forest Gate, East Ham and Beckton. A one off reset by our own DBS checked team. Book online.", "h1": "Deep House Cleaning in Newham", "leadFirst": "SN Cleaning Services provides deep house cleaning in Newham from £27 an hour, including Stratford, Forest Gate, East Ham and Beckton.", "leadKeepOriginal": true},
  "end-of-tenancy-cleaning/barking-and-dagenham/dagenham": {"title": "End of Tenancy Cleaning Dagenham | 5★ Rated", "metaDescription": "End of tenancy cleaning in Dagenham, including Dagenham East and Dagenham Heathway. Deposit back guarantee and a 7 day re clean. Get a quote.", "h1": "End of Tenancy Cleaning in Dagenham", "leadFirst": "SN Cleaning Services provides end of tenancy cleaning in Dagenham from £179.", "leadKeepOriginal": true},
  "after-builders-cleaning/harrow": {"title": "After Builders Cleaning Harrow | 5★ Rated", "metaDescription": "After builders cleaning in Harrow, Pinner, Stanmore and Wealdstone. Plaster dust and paint cleared by our own insured team. Book online.", "h1": "After Builders Cleaning in Harrow", "leadFirst": "SN Cleaning Services provides after builders cleaning in Harrow from £179, including Pinner, Stanmore and Wealdstone.", "leadKeepOriginal": true},
  "deep-house-cleaning/wickford": {"title": "Deep House Cleaning Wickford, Essex | 5★ Rated", "metaDescription": "Deep house cleaning in Wickford, near Basildon and Billericay. A thorough one off clean by our own DBS checked team. Book online.", "h1": "Deep House Cleaning in Wickford", "leadFirst": "SN Cleaning Services provides deep house cleaning in Wickford from £27 an hour.", "leadKeepOriginal": true},
  "end-of-tenancy-cleaning/hillingdon": {"title": "End of Tenancy Cleaning Hillingdon | 5★ Rated", "metaDescription": "End of tenancy cleaning in Hillingdon: Uxbridge, Hayes and Ruislip. Our own DBS checked team and a 7 day re clean. Get a quote.", "h1": "End of Tenancy Cleaning in Hillingdon", "leadFirst": "SN Cleaning Services provides end of tenancy cleaning in Hillingdon from £179, including Uxbridge, Hayes and Ruislip.", "leadKeepOriginal": true},
  "mattress-cleaning/essex/brentwood": {"title": "Mattress Cleaning Brentwood, Essex | 5★ Rated", "metaDescription": "Mattress cleaning in Brentwood, Shenfield and Hutton. Stains, odours and dust mites treated at home by our own team. Book online.", "h1": "Mattress Cleaning in Brentwood, Essex", "leadFirst": "SN Cleaning Services provides mattress cleaning in Brentwood, Shenfield and Hutton.", "leadKeepOriginal": true},
  "airbnb-cleaning/essex/brentwood": {"title": "Airbnb Cleaning Brentwood, Essex | 5★ Rated", "metaDescription": "Airbnb and short let cleaning in Brentwood, Shenfield and Hutton. Turnover cleans between guests by our own insured team. Get a quote.", "h1": "Airbnb Cleaning in Brentwood, Essex", "leadFirst": "SN Cleaning Services provides Airbnb cleaning in Brentwood, Shenfield and Hutton from £25 an hour.", "leadKeepOriginal": true},
  "upholstery-cleaning/rayleigh": {"title": "Sofa & Upholstery Cleaning Rayleigh | 5★ Rated", "metaDescription": "Sofa and upholstery cleaning in Rayleigh, SS6. Sofas and armchairs cleaned at home by our own DBS checked team. Book online.", "h1": "Sofa and Upholstery Cleaning in Rayleigh", "leadFirst": "SN Cleaning Services provides upholstery cleaning in Rayleigh from £69, with a £120 minimum visit charge you can reach by combining sofas, carpets and mattresses.", "leadKeepOriginal": true},
  "deep-house-cleaning/essex/brentwood": {"title": "Deep House Cleaning Brentwood, Essex | 5★ Rated", "metaDescription": "Deep house cleaning in Brentwood, Shenfield and Hutton. Kitchens, bathrooms and built up grease by our own DBS checked team. Book online.", "h1": "Deep House Cleaning in Brentwood, Essex", "leadFirst": "SN Cleaning Services provides deep house cleaning in Brentwood, Shenfield and Hutton from £27 an hour.", "leadKeepOriginal": true},
  // Page 2/3 batch 6 (27 Nov 2026). New keys only. Delete a key to roll that page back.
  "deep-house-cleaning/croydon": {"title": "Deep House Cleaning Croydon | 5★ Rated", "metaDescription": "Deep house cleaning in Croydon: South Croydon, Purley, Thornton Heath and Addiscombe. A thorough one off clean by our own DBS checked team. Book online.", "h1": "Deep House Cleaning in Croydon", "leadFirst": "SN Cleaning Services provides deep house cleaning in Croydon from £27 an hour, including South Croydon, Purley and Thornton Heath.", "leadKeepOriginal": true},
  "end-of-tenancy-cleaning/redbridge/woodford-wells": {"title": "End of Tenancy Cleaning Woodford Wells | 5★ Rated", "metaDescription": "End of tenancy cleaning in Woodford Wells, Redbridge IG8, near Woodford Green. Deposit back guarantee and a 7 day re clean. Get a quote.", "h1": "End of Tenancy Cleaning in Woodford Wells", "leadFirst": "SN Cleaning Services provides end of tenancy cleaning in Woodford Wells, Redbridge, from £179.", "leadKeepOriginal": true},
  "after-builders-cleaning/enfield": {"title": "After Builders Cleaning Enfield | 5★ Rated", "metaDescription": "After builders cleaning in Enfield, from Enfield Town to Edmonton and Southgate. Plaster dust and paint cleared by our own insured team. Book online.", "h1": "After Builders Cleaning in Enfield", "leadFirst": "SN Cleaning Services provides after builders cleaning in Enfield from £179, including Enfield Town, Edmonton and Southgate.", "leadKeepOriginal": true},
  "domestic-cleaning/barnet": {"title": "Domestic Cleaners Barnet | 5★ Rated, Book Online", "metaDescription": "Domestic cleaners in Barnet for Finchley, Hendon, Edgware and High Barnet. Weekly or fortnightly visits by our own DBS checked team. Book online.", "h1": "Domestic Cleaners in Barnet", "leadFirst": "SN Cleaning Services provides regular domestic cleaning in Barnet from £23 an hour, with a 3 hour minimum.", "leadKeepOriginal": true},
  "deep-house-cleaning/greenwich": {"title": "Deep House Cleaning Greenwich | 5★ Rated", "metaDescription": "Deep house cleaning in Greenwich, from SE10 and the Peninsula to Woolwich and Blackheath. Kitchens and bathrooms by our own DBS checked team. Book online.", "h1": "Deep House Cleaning in Greenwich", "leadFirst": "SN Cleaning Services provides deep house cleaning in Greenwich from £27 an hour, including Woolwich and Blackheath.", "leadKeepOriginal": true},
  "after-builders-cleaning/havering": {"title": "After Builders Cleaning Havering | 5★ Rated", "metaDescription": "After builders cleaning in Havering, from Romford to Hornchurch and Upminster. Plaster dust and paint cleared by our own insured team. Book online.", "h1": "After Builders Cleaning in Havering", "leadFirst": "SN Cleaning Services provides after builders cleaning in Havering from £179, including Romford, Hornchurch and Upminster.", "leadKeepOriginal": true},
  "after-builders-cleaning/west-horndon": {"title": "After Builders Cleaning West Horndon | 5★ Rated", "metaDescription": "After builders cleaning in West Horndon and East Horndon, Brentwood CM13. Plaster dust and paint cleared by our own insured team. Book online.", "h1": "After Builders Cleaning in West Horndon", "leadFirst": "SN Cleaning Services provides after builders cleaning in West Horndon, near Brentwood, from £179.", "leadKeepOriginal": true},
  "deep-house-cleaning/barnet": {"title": "Deep House Cleaning Barnet | 5★ Rated", "metaDescription": "Deep house cleaning in Barnet: Finchley, Hendon, Mill Hill and Edgware. A one off reset by our own DBS checked team. Book online.", "h1": "Deep House Cleaning in Barnet", "leadFirst": "SN Cleaning Services provides deep house cleaning in Barnet from £27 an hour, including Finchley, Hendon and Mill Hill.", "leadKeepOriginal": true},
  "end-of-tenancy-cleaning/havering/harold-wood": {"title": "End of Tenancy Cleaning Harold Wood RM3 | 5★ Rated", "metaDescription": "End of tenancy cleaning in Harold Wood, Kings Park and Harold Park, RM3. Our own DBS checked team and a 7 day re clean. Get a quote.", "h1": "End of Tenancy Cleaning in Harold Wood", "leadFirst": "SN Cleaning Services provides end of tenancy cleaning in Harold Wood, RM3, from £179.", "leadKeepOriginal": true},
  "after-builders-cleaning/bexley": {"title": "After Builders Cleaning Bexley | 5★ Rated", "metaDescription": "After builders cleaning in Bexleyheath, Sidcup, Welling and Erith. Plaster dust and paint cleared by our own insured team. Book online.", "h1": "After Builders Cleaning in Bexley", "leadFirst": "SN Cleaning Services provides after builders cleaning in Bexley from £179, including Bexleyheath, Sidcup, Welling and Erith.", "leadKeepOriginal": true},
  "end-of-tenancy-cleaning/redbridge/hainault": {"title": "End of Tenancy Cleaning Hainault IG6 | 5★ Rated", "metaDescription": "End of tenancy cleaning in Hainault, Redbridge IG6, near Fairlop and Hainault Forest. Deposit back guarantee and a 7 day re clean. Get a quote.", "h1": "End of Tenancy Cleaning in Hainault", "leadFirst": "SN Cleaning Services provides end of tenancy cleaning in Hainault, Redbridge, from £179.", "leadKeepOriginal": true},
  "carpet-cleaning-services/wickford": {"title": "Carpet Cleaning Wickford, Essex | 5★ Rated", "metaDescription": "Carpet cleaning in Wickford, SS11 and SS12, near Basildon and Billericay. Stains pre treated by our own DBS checked team. Book online.", "h1": "Carpet Cleaning in Wickford", "leadFirst": "SN Cleaning Services provides carpet cleaning in Wickford from £49.", "leadKeepOriginal": true},
  "after-builders-cleaning/hackney": {"title": "After Builders Cleaning Hackney | 5★ Rated", "metaDescription": "After builders cleaning in Hackney: Dalston, Hackney Wick, Homerton and Stoke Newington. Plaster dust cleared by our own insured team. Book online.", "h1": "After Builders Cleaning in Hackney", "leadFirst": "SN Cleaning Services provides after builders cleaning in Hackney from £179, including Dalston, Homerton and Stoke Newington.", "leadKeepOriginal": true},
  "deep-house-cleaning/benfleet": {"title": "Deep House Cleaning Benfleet, Essex | 5★ Rated", "metaDescription": "Deep house cleaning in Benfleet and South Benfleet, SS7. A thorough one off clean by our own DBS checked team. Book online.", "h1": "Deep House Cleaning in Benfleet", "leadFirst": "SN Cleaning Services provides deep house cleaning in Benfleet from £27 an hour.", "leadKeepOriginal": true},
  "deep-house-cleaning/southwark": {"title": "Deep House Cleaning Southwark | 5★ Rated", "metaDescription": "Deep house cleaning in Southwark: Bermondsey, Peckham, Camberwell and Dulwich. A one off reset by our own DBS checked team. Book online.", "h1": "Deep House Cleaning in Southwark", "leadFirst": "SN Cleaning Services provides deep house cleaning in Southwark from £27 an hour, including Bermondsey, Peckham and Camberwell.", "leadKeepOriginal": true},
  // Page 2/3 batch 7 (27 Nov 2026). New keys only. Delete a key to roll that page back.
  "deep-house-cleaning/basildon": {"title": "Deep House Cleaning Basildon | 12 Years in Business", "metaDescription": "Deep house cleaning in Basildon, Pitsea, Laindon and Vange, SS13 to SS16. A one off reset by our own DBS checked team with a 24 hour re clean. Book online.", "h1": "Deep House Cleaning in Basildon", "leadFirst": "SN Cleaning Services provides deep house cleaning in Basildon, Pitsea, Laindon and Vange from £27 an hour.", "leadKeepOriginal": true},
  "domestic-cleaning/essex/brentwood": {"title": "Domestic Cleaners Brentwood, Essex | 5★ Rated", "metaDescription": "Housekeeping in Brentwood, CM14 and CM15, from our Shenfield Road base. Weekly, fortnightly or one off cleans by our own DBS checked team. Book online.", "h1": "Domestic Cleaners in Brentwood, Essex", "leadFirst": "SN Cleaning Services provides domestic cleaners in Brentwood from our Shenfield Road base, from £23 an hour, with a 3 hour minimum.", "leadKeepOriginal": true},
  "domestic-cleaning/billericay": {"title": "House Cleaners Billericay CM11 and CM12 | 5★ Rated", "metaDescription": "House cleaners in Billericay, South Green and Great Burstead (CM11 and CM12). Weekly or one off visits by our own DBS checked team. Book online.", "h1": "Domestic Cleaners in Billericay", "leadFirst": "SN Cleaning Services provides domestic cleaners in Billericay, South Green and Great Burstead from £23 an hour, with a 3 hour minimum.", "leadKeepOriginal": true},
  "after-builders-cleaning/redbridge": {"title": "After Builders Cleaning Redbridge & Ilford | 5★ Rated", "metaDescription": "After builders cleaning in Redbridge: Ilford, Woodford and Wanstead, IG1 to IG8. HEPA fine dust removal by our own insured team. 7 day re clean.", "h1": "After Builders Cleaning in Redbridge", "leadFirst": "SN Cleaning Services provides after builders cleaning in Redbridge, Ilford, Woodford and Wanstead from £179, with a 7 day re clean on an empty home.", "leadKeepOriginal": true},
  "end-of-tenancy-cleaning/basildon": {"title": "End of Tenancy Cleaning Basildon | 5★ Rated", "metaDescription": "End of tenancy cleaning in Basildon, Pitsea and Laindon. Deposit back guarantee and a 7 day re clean by our own DBS checked cleaners. Get a quote.", "h1": "End of Tenancy Cleaning in Basildon", "leadFirst": "SN Cleaning Services provides end of tenancy cleaning in Basildon, Pitsea and Laindon from £179.", "leadKeepOriginal": true},
  "end-of-tenancy-cleaning/havering/upminster": {"title": "End of Tenancy Cleaning Upminster RM14 | 5★ Rated", "metaDescription": "End of tenancy cleaning in Upminster, RM14, Essex. Our own DBS checked cleaners, a deposit back guarantee and a 7 day re clean. Get a quote.", "h1": "End of Tenancy Cleaning in Upminster", "leadFirst": "SN Cleaning Services provides end of tenancy cleaning in Upminster, RM14, from £179.", "leadKeepOriginal": true},
  "end-of-tenancy-cleaning/redbridge/woodford": {"title": "End of Tenancy Cleaning Woodford | 5★ Rated", "metaDescription": "End of tenancy cleaning in Woodford and South Woodford (E18, IG8). Deposit back guarantee and a 7 day re clean by our own DBS checked team. Get a quote.", "h1": "End of Tenancy Cleaning in Woodford and South Woodford", "leadFirst": "SN Cleaning Services provides end of tenancy cleaning in Woodford and South Woodford, Redbridge, from £179.", "leadKeepOriginal": true},
  "domestic-cleaning/basildon": {"title": "House Cleaners Basildon | 5★ Rated, Book Online", "metaDescription": "House cleaning services in Basildon, Pitsea, Laindon and Langdon Hills. Weekly, fortnightly or one off visits by our own DBS checked team. Book online.", "h1": "Domestic Cleaners in Basildon", "leadFirst": "SN Cleaning Services provides regular domestic cleaning in Basildon, Pitsea, Laindon and Langdon Hills from £23 an hour, with a 3 hour minimum.", "leadKeepOriginal": true},
  "domestic-cleaning/kingston": {"title": "Domestic Cleaners Kingston upon Thames | 5★ Rated", "metaDescription": "Domestic cleaners in Kingston upon Thames, Surbiton, New Malden and Tolworth. Weekly or fortnightly visits by our own DBS checked team. Book online.", "h1": "Domestic Cleaners in Kingston upon Thames", "leadFirst": "SN Cleaning Services provides regular domestic cleaning in Kingston upon Thames, Surbiton, New Malden and Tolworth from £23 an hour, with a 3 hour minimum.", "leadKeepOriginal": true},
  "domestic-cleaning/romford": {"title": "Cleaners in Romford, RM1 to RM7 | 5★ Rated", "metaDescription": "Cleaners in Romford, RM1 to RM7, for weekly, fortnightly or one off house cleaning by our own DBS checked team. 24 hour re clean. Book online.", "h1": "Domestic Cleaners in Romford", "leadFirst": "SN Cleaning Services provides domestic cleaners in Romford, RM1 to RM7, from £23 an hour, with a 3 hour minimum.", "leadKeepOriginal": true},
  "after-builders-cleaning/ingatestone": {"title": "After Builders Cleaning Ingatestone CM4 | 5★ Rated", "metaDescription": "After builders cleaning in Ingatestone, Fryerning and Margaretting, CM4. Fine dust removed by our own insured team, with a 7 day re clean. Book online.", "h1": "After Builders Cleaning in Ingatestone", "leadFirst": "SN Cleaning Services provides after builders cleaning in Ingatestone, Fryerning and Margaretting from £179, with a 7 day re clean on an empty home.", "leadKeepOriginal": true},
  "deep-house-cleaning/billericay": {"title": "Deep House Cleaning Billericay CM11 | 5★ Rated", "metaDescription": "Deep house cleaning in Billericay, Queen's Park and South Green, CM11, CM12. One off clean by our own DBS checked team. 24 hour re clean. Book online.", "h1": "Deep House Cleaning in Billericay", "leadFirst": "SN Cleaning Services provides deep house cleaning in Billericay, Queen's Park and South Green from £27 an hour.", "leadKeepOriginal": true},
  "after-builders-cleaning/shenfield": {"title": "After Builders Cleaning Shenfield | 5★ Rated", "metaDescription": "After builders cleaning in Shenfield, Hutton Mount and Ingrave, CM15 and CM13. HEPA dust removal by our own insured team. 7 day re clean. Book online.", "h1": "After Builders Cleaning in Shenfield", "leadFirst": "SN Cleaning Services provides after builders cleaning in Shenfield, Hutton Mount and Ingrave from £179, with a 7 day re clean on an empty home.", "leadKeepOriginal": true},
  "end-of-tenancy-cleaning/havering/hornchurch": {"title": "End of Tenancy Cleaning Hornchurch | 5★ Rated", "metaDescription": "End of tenancy cleaning in Hornchurch, RM11 and RM12. Cleaned to the inventory, with a deposit back guarantee and a 7 day re clean. Get a quote.", "h1": "End of Tenancy Cleaning in Hornchurch", "leadFirst": "SN Cleaning Services provides end of tenancy cleaning in Hornchurch, RM11 and RM12, from £179.", "leadKeepOriginal": true},
  "end-of-tenancy-cleaning/havering": {"title": "End of Tenancy Cleaning Havering & Romford | 5★ Rated", "metaDescription": "End of tenancy cleaning in Havering: Romford, Hornchurch, Upminster and Rainham. Deposit back guarantee and a 7 day re clean. Get a quote.", "h1": "End of Tenancy Cleaning in Havering", "leadFirst": "SN Cleaning Services provides end of tenancy cleaning in Havering from £179, including Romford, Hornchurch, Upminster and Rainham.", "leadKeepOriginal": true},
  // Page 2/3 batch 8 (27 Nov 2026). New keys only. Delete a key to roll that page back.
  "deep-house-cleaning/waltham-forest": {"title": "Deep & Spring Cleaning Waltham Forest | 5★ Rated", "metaDescription": "Deep and spring cleaning in Walthamstow, Leyton, Leytonstone, Chingford and Highams Park by our own DBS checked team. 24 hour re clean. Book online.", "h1": "Deep and Spring Cleaning in Waltham Forest", "leadFirst": "SN Cleaning Services provides deep and spring cleaning in Waltham Forest from £27 an hour, including Walthamstow, Leyton, Leytonstone, Chingford and Highams Park.", "leadKeepOriginal": true},
  "mattress-cleaning/basildon": {"title": "Mattress Cleaning Basildon, Pitsea | 5★ Rated", "metaDescription": "Mattress cleaning in Basildon, Pitsea, Laindon and Wickford, SS13 to SS16. Stains and odours treated by our own DBS checked team. Book online.", "h1": "Mattress Cleaning in Basildon", "leadFirst": "SN Cleaning Services provides mattress cleaning in Basildon, Pitsea, Laindon and Wickford from £39, with a £120 minimum visit charge.", "leadKeepOriginal": true},
  "end-of-tenancy-cleaning/newham": {"title": "End of Tenancy Cleaning Newham | 5★ Rated", "metaDescription": "End of tenancy cleaning in Newham: Stratford, East Ham, Forest Gate and Canning Town. Inventory standard clean, deposit back guarantee, 7 day re clean.", "h1": "End of Tenancy Cleaning in Newham", "leadFirst": "SN Cleaning Services provides end of tenancy cleaning in Newham from £179, including Stratford, East Ham, Forest Gate and Canning Town.", "leadKeepOriginal": true},
  "after-builders-cleaning/hutton": {"title": "After Builders Cleaning Hutton CM13 | 5★ Rated", "metaDescription": "After builders cleaning in Hutton and Hutton Mount, CM13. Fine dust and paint marks cleared room by room by our own insured team. Book online.", "h1": "After Builders Cleaning in Hutton", "leadFirst": "SN Cleaning Services provides after builders cleaning in Hutton and Hutton Mount, CM13, from £179.", "leadKeepOriginal": true},
  "after-builders-cleaning/lewisham": {"title": "After Builders Cleaning Lewisham | 5★ Rated", "metaDescription": "After builders cleaning in Lewisham, Brockley and Deptford, SE4, SE8 and SE13. Fine dust removed by our own insured, DBS checked cleaners. Book online.", "h1": "After Builders Cleaning in Lewisham", "leadFirst": "SN Cleaning Services provides after builders cleaning in Lewisham, Brockley and Deptford from £179.", "leadKeepOriginal": true},
  "domestic-cleaning/waltham-forest": {"title": "Domestic Cleaners Waltham Forest | 5★ Rated", "metaDescription": "Domestic cleaning in Walthamstow, Leyton, Leytonstone and Chingford. Weekly, fortnightly or one off, by our own DBS checked team. 24 hour re clean.", "h1": "Domestic Cleaners in Waltham Forest", "leadFirst": "SN Cleaning Services provides domestic cleaning in Walthamstow, Leyton, Leytonstone and Chingford from £23 an hour, with a 3 hour minimum.", "leadKeepOriginal": true},
  "after-builders-cleaning/sutton": {"title": "After Builders Cleaning Sutton | 5★ Rated", "metaDescription": "After builders cleaning in Sutton, Cheam, Carshalton, Wallington and Worcester Park. Fine building dust cleared by our own DBS checked team.", "h1": "After Builders Cleaning in Sutton", "leadFirst": "SN Cleaning Services provides after builders cleaning in Sutton, Cheam, Carshalton, Wallington and Worcester Park from £179.", "leadKeepOriginal": true},
  "end-of-tenancy-cleaning/essex": {"title": "End of Tenancy Cleaning Essex | 5★ Rated", "metaDescription": "End of tenancy cleaning in Essex: Brentwood, Chelmsford, Basildon and Southend. Deposit back guarantee and a 7 day re clean by our own DBS checked team.", "h1": "End of Tenancy Cleaning in Essex", "leadFirst": "SN Cleaning Services provides end of tenancy cleaning across Essex from £179, including Brentwood, Chelmsford, Basildon and Southend.", "leadKeepOriginal": true},
  "after-builders-cleaning/hillingdon": {"title": "After Builders Cleaning Hillingdon | 5★ Rated", "metaDescription": "After builders cleaning in Hillingdon, Ruislip, Hayes and Uxbridge. Fine dust removed by our own insured team, with a 7 day re clean for empty homes.", "h1": "After Builders Cleaning in Hillingdon", "leadFirst": "SN Cleaning Services provides after builders cleaning in Hillingdon, Ruislip, Hayes and Uxbridge from £179.", "leadKeepOriginal": true},
  "end-of-tenancy-cleaning/redbridge/woodford-green": {"title": "End of Tenancy Cleaning Woodford Green | 5★ Rated", "metaDescription": "End of tenancy cleaning in Woodford Green, IG8. An inventory standard clean, with a deposit back guarantee and a 7 day re clean by our own team.", "h1": "End of Tenancy Cleaning in Woodford Green", "leadFirst": "SN Cleaning Services provides end of tenancy cleaning in Woodford Green, IG8, from £179.", "leadKeepOriginal": true},
  "domestic-cleaning/wickford": {"title": "Domestic Cleaners Wickford, Essex | 5★ Rated", "metaDescription": "Domestic cleaners in Wickford, Shotgate and Runwell. Weekly or fortnightly cleans by our own trained, insured, DBS checked team. 24 hour re clean.", "h1": "Domestic Cleaners in Wickford", "leadFirst": "SN Cleaning Services provides domestic cleaners in Wickford, Shotgate and Runwell from £23 an hour, with a 3 hour minimum.", "leadKeepOriginal": true},
  "upholstery-cleaning/basildon": {"title": "Sofa & Upholstery Cleaning Basildon | 5★ Rated", "metaDescription": "Upholstery cleaning in Basildon, Pitsea, Laindon and Wickford. Sofas and armchairs cleaned in your home by our own DBS checked team. Book online.", "h1": "Sofa and Upholstery Cleaning in Basildon", "leadFirst": "SN Cleaning Services provides upholstery cleaning in Basildon, Pitsea, Laindon and Wickford from £69, with a £120 minimum visit charge you can reach by combining sofas, carpets and mattresses.", "leadKeepOriginal": true},
  "upholstery-cleaning/essex/brentwood": {"title": "Upholstery Cleaning Brentwood, Essex | 5★ Rated", "metaDescription": "Upholstery cleaning in Brentwood, Shenfield, Hutton and Warley, CM13 to CM15. Sofas and armchairs cleaned at home by our own DBS checked team.", "h1": "Upholstery Cleaning in Brentwood, Essex", "leadFirst": "SN Cleaning Services provides upholstery cleaning in Brentwood, Shenfield, Hutton and Warley from £69, with a £120 minimum visit charge you can reach by combining sofas, carpets and mattresses.", "leadKeepOriginal": true},
  "after-builders-cleaning/waltham-forest": {"title": "After Builders Cleaning Waltham Forest | 5★ Rated", "metaDescription": "After builders cleaning in Walthamstow, Leyton, Leytonstone and Chingford, E4, E10, E11 and E17. Fine dust cleared by our own insured team. Book online.", "h1": "After Builders Cleaning in Waltham Forest", "leadFirst": "SN Cleaning Services provides after builders cleaning in Walthamstow, Leyton, Leytonstone and Chingford from £179.", "leadKeepOriginal": true},
  "airbnb-cleaning/waltham-forest": {"title": "Airbnb Cleaning Waltham Forest | 5★ Rated", "metaDescription": "Airbnb cleaning in Walthamstow, Leyton and Leytonstone, E10, E11 and E17. Short let turnovers timed around guest check out and check in. Book online.", "h1": "Airbnb Cleaning in Waltham Forest", "leadFirst": "SN Cleaning Services provides Airbnb and short let cleaning in Walthamstow, Leyton and Leytonstone from £25 an hour.", "leadKeepOriginal": true},
  // Page 2/3 batch 9 (27 Nov 2026). New keys only. Delete a key to roll that page back.
  "end-of-tenancy-cleaning/havering/chase-cross": {"title": "End of Tenancy Cleaning Chase Cross RM5 | 5★ Rated", "metaDescription": "End of tenancy cleaning in Chase Cross, Romford RM5. Our own DBS checked team, a deposit back guarantee and a 7 day re clean. Get a quote.", "h1": "End of Tenancy Cleaning in Chase Cross RM5", "leadFirst": "SN Cleaning Services provides end of tenancy cleaning in Chase Cross, Romford RM5, from £179, with a deposit back guarantee and a 7 day re clean by our own DBS checked team.", "leadKeepOriginal": true},
  "after-builders-cleaning/hounslow": {"title": "After Builders Cleaning Hounslow & Chiswick | 5★ Rated", "metaDescription": "After builders cleaning in Hounslow, Chiswick, Brentford, Isleworth and Feltham. HEPA fine dust removal by our own team. 7 day re clean on empty homes.", "h1": "After Builders Cleaning in Hounslow", "leadFirst": "SN Cleaning Services provides after builders cleaning in Hounslow, Chiswick, Brentford, Isleworth and Feltham from £179. Our own insured team removes fine dust with HEPA filtration, with a 7 day re clean on an empty home.", "leadKeepOriginal": true},
  "deep-house-cleaning/redbridge": {"title": "Deep & Spring Cleaning Redbridge & Ilford | 5★ Rated", "metaDescription": "Deep and spring cleaning in Redbridge: Ilford, Gants Hill, Wanstead and Woodford. Our own DBS checked team and a 24 hour re clean. Book online.", "h1": "Deep and Spring Cleaning in Redbridge", "leadFirst": "SN Cleaning Services provides deep and spring cleaning in Redbridge from £27 an hour, including Ilford, Gants Hill, Wanstead and Woodford, with a 24 hour re clean.", "leadKeepOriginal": true},
  "end-of-tenancy-cleaning/havering/cranham": {"title": "End of Tenancy Cleaning Cranham RM14 | 5★ Rated", "metaDescription": "End of tenancy cleaning in Cranham, RM14, near Upminster. Deposit back guarantee and a 7 day re clean by our own DBS checked team. Get a quote.", "h1": "End of Tenancy Cleaning in Cranham RM14", "leadFirst": "SN Cleaning Services provides end of tenancy cleaning in Cranham, RM14, near Upminster, from £179, with a deposit back guarantee and a 7 day re clean.", "leadKeepOriginal": true},
  "end-of-tenancy-cleaning/ingatestone": {"title": "End of Tenancy Cleaning Ingatestone CM4 | 5★ Rated", "metaDescription": "End of tenancy cleaning in Ingatestone and Fryerning, CM4. A thorough move out clean, with a deposit back guarantee and a 7 day re clean. Get a quote.", "h1": "End of Tenancy Cleaning in Ingatestone", "leadFirst": "SN Cleaning Services provides end of tenancy cleaning in Ingatestone and Fryerning, CM4, from £179. It is a thorough move out clean, with a deposit back guarantee and a 7 day re clean.", "leadKeepOriginal": true},
  "after-builders-cleaning/billericay": {"title": "After Builders Cleaning Billericay CM11 | 5★ Rated", "metaDescription": "After builders cleaning in Billericay, Queen's Park and South Green, CM11 and CM12. Fine dust cleared by our own team. 7 day re clean on empty homes.", "h1": "After Builders Cleaning in Billericay", "leadFirst": "SN Cleaning Services provides after builders cleaning in Billericay, Queen's Park and South Green from £179. Our own insured team clears the fine dust, with a 7 day re clean on an empty home.", "leadKeepOriginal": true},
  "domestic-cleaning/southend-on-sea": {"title": "Domestic Cleaners in Southend on Sea | 5★ Rated", "metaDescription": "House cleaning in Southend on Sea, Westcliff, Thorpe Bay and Shoebury. Weekly, fortnightly or one off visits by our own DBS checked team. Book online.", "h1": "Domestic Cleaners in Southend on Sea", "leadFirst": "SN Cleaning Services provides domestic cleaning in Southend on Sea, Westcliff, Thorpe Bay and Shoebury from £23 an hour, with a 3 hour minimum. Visits are weekly, fortnightly or one off, by our own DBS checked team, with a 24 hour re clean.", "leadKeepOriginal": true},
  "deep-house-cleaning/barking-and-dagenham": {"title": "Deep House Cleaning Barking & Dagenham | 5★ Rated", "metaDescription": "Deep cleaning in Barking, Becontree, Dagenham and Chadwell Heath. Kitchens, bathrooms and behind appliances, with no judgement. 24 hour re clean.", "h1": "Deep House Cleaning in Barking and Dagenham", "leadFirst": "SN Cleaning Services provides deep house cleaning in Barking, Becontree, Dagenham and Chadwell Heath from £27 an hour, including kitchens, bathrooms and behind appliances, with no judgement and a 24 hour re clean.", "leadKeepOriginal": true},
  "end-of-tenancy-cleaning/custom-house": {"title": "End of Tenancy Cleaning Custom House E16 | 5★ Rated", "metaDescription": "End of tenancy cleaning in Custom House, E16, and Canning Town, Newham. An inventory standard clean, deposit back guarantee and a 7 day re clean.", "h1": "End of Tenancy Cleaning in Custom House E16", "leadFirst": "SN Cleaning Services provides end of tenancy cleaning in Custom House, E16, and Canning Town, Newham, from £179, to inventory standard, with a deposit back guarantee and a 7 day re clean.", "leadKeepOriginal": true},
  "carpet-cleaning-services/essex/brentwood": {"title": "Carpet Cleaning Brentwood CM13 to CM15 | 5★ Rated", "metaDescription": "Carpet cleaning in Brentwood, Shenfield and Hutton, CM13 to CM15. Stains pre treated, hot water extraction, stairs and landings. 24 hour re clean.", "h1": "Carpet Cleaning in Brentwood, Essex", "leadFirst": "SN Cleaning Services provides carpet cleaning in Brentwood, Shenfield and Hutton, CM13 to CM15, from £49. Stains are pre treated and the carpet is cleaned with hot water extraction, with a 24 hour re clean.", "leadKeepOriginal": true},
  "upholstery-cleaning/southend-on-sea": {"title": "Upholstery Cleaning Southend on Sea | 5★ Rated", "metaDescription": "Upholstery cleaning in Southend on Sea and Westcliff, SS0 to SS3. Fabric sofas and armchairs tested first, fast dry finish, by our own DBS checked team.", "h1": "Upholstery Cleaning in Southend on Sea", "leadFirst": "SN Cleaning Services provides upholstery cleaning in Southend on Sea and Westcliff, SS0 to SS3, from £69, with a £120 minimum visit charge you can reach by combining sofas, carpets and mattresses. A 24 hour re clean is included.", "leadKeepOriginal": true},
  "end-of-tenancy-cleaning/hutton": {"title": "End of Tenancy Cleaning Hutton CM13 | 5★ Rated", "metaDescription": "End of tenancy cleaning in Hutton and Hutton Mount, Brentwood, Essex CM13. Deposit back guarantee and a 7 day re clean by our own DBS checked team.", "h1": "End of Tenancy Cleaning in Hutton, Brentwood", "leadFirst": "SN Cleaning Services provides end of tenancy cleaning in Hutton and Hutton Mount, Brentwood, Essex CM13, from £179, with a deposit back guarantee and a 7 day re clean.", "leadKeepOriginal": true},
  "end-of-tenancy-cleaning/wickford": {"title": "End of Tenancy Cleaning Wickford SS11 | 5★ Rated", "metaDescription": "End of tenancy cleaning in Wickford, SS11 and SS12. Deposit back guarantee, a 7 day re clean and a cleaning certificate for your agent. Get a quote.", "h1": "End of Tenancy Cleaning in Wickford", "leadFirst": "SN Cleaning Services provides end of tenancy cleaning in Wickford, SS11 and SS12, from £179, with a deposit back guarantee, a 7 day re clean and a cleaning certificate for your agent.", "leadKeepOriginal": true},
  "after-builders-cleaning/langdon-hills": {"title": "After Builders Cleaning Langdon Hills | 5★ Rated", "metaDescription": "After builders cleaning in Langdon Hills, SS16, Essex. Plaster dust, paint and grout haze cleared by our own team. 7 day re clean on empty homes.", "h1": "After Builders Cleaning in Langdon Hills", "leadFirst": "SN Cleaning Services provides after builders cleaning in Langdon Hills, SS16, Essex, from £179. Our own insured team clears plaster dust, paint and grout haze, with a 7 day re clean on an empty home.", "leadKeepOriginal": true},
  "airbnb-cleaning/doddinghurst": {"title": "Airbnb Cleaning Doddinghurst CM15 | 5★ Rated", "metaDescription": "Airbnb and short let cleaning in Doddinghurst, Hook End and Kelvedon Hatch, CM15. Reliable changeovers by our own DBS checked team. Get a quote.", "h1": "Airbnb Cleaning in Doddinghurst", "leadFirst": "SN Cleaning Services provides Airbnb and short let cleaning in Doddinghurst, Hook End and Kelvedon Hatch, CM15, from £25 an hour, with changeovers by our own DBS checked team.", "leadKeepOriginal": true},
  // Page 2/3 batch 10 (27 Nov 2026). New keys only. Delete a key to roll that page back.
  "carpet-cleaning-services/chelmsford": {"title": "Carpet Cleaning Chelmsford, CM1 to CM3 | 5★ Rated", "metaDescription": "Carpet cleaning in Chelmsford, Moulsham, Springfield, Great Baddow and Beaulieu Park, CM1 to CM3. Hot water extraction, stains pre treated. Book online.", "h1": "Carpet Cleaning in Chelmsford", "leadFirst": "SN Cleaning Services provides carpet cleaning in Chelmsford, Moulsham, Springfield, Great Baddow and Beaulieu Park, CM1 to CM3, from £49 per room, with a £120 minimum visit charge. Stains are pre treated, and carpets, stairs and landings are cleaned with hot water extraction by our own trained, insured, DBS checked team, with a 24 hour re clean.", "leadKeepOriginal": true},
  "end-of-tenancy-cleaning/chelmsford": {"title": "End of Tenancy Cleaning Chelmsford | 5★ Rated", "metaDescription": "End of tenancy cleaning in Chelmsford, CM1 to CM3. Deposit back guarantee, a 7 day re clean and a cleaning certificate for your agent. Get a quote.", "h1": "End of Tenancy Cleaning in Chelmsford", "leadFirst": "SN Cleaning Services provides end of tenancy cleaning in Chelmsford, CM1 to CM3, from £179, with a deposit back guarantee, a 7 day re clean and a cleaning certificate for your agent.", "leadKeepOriginal": true},
  "airbnb-cleaning/barking-and-dagenham": {"title": "Airbnb Cleaning Barking and Dagenham | 5★ Rated", "metaDescription": "Airbnb and short let cleaning in Barking and Dagenham, IG11, RM6 to RM10. Reliable changeovers and photo proof by our own DBS checked team. Get a quote.", "h1": "Airbnb Cleaning in Barking and Dagenham", "leadFirst": "SN Cleaning Services provides Airbnb and short let cleaning in Barking and Dagenham, IG11 and RM6 to RM10, from £25 an hour. Reliable changeovers include photo proof on request and are done by our own trained, insured, DBS checked team, with a 24 hour re clean.", "leadKeepOriginal": true},
  "end-of-tenancy-cleaning/redbridge/seven-kings": {"title": "End of Tenancy Cleaning Seven Kings | 5★ Rated", "metaDescription": "End of tenancy cleaning in Seven Kings, Redbridge IG3, near Ilford. Corbett terraces and flats, deposit back guarantee and a 7 day re clean.", "h1": "End of Tenancy Cleaning in Seven Kings", "leadFirst": "SN Cleaning Services provides end of tenancy cleaning in Seven Kings, Redbridge IG3, near Ilford, from £179, for Corbett terraces and flats, with a deposit back guarantee and a 7 day re clean.", "leadKeepOriginal": true},
  "carpet-cleaning-services/rayleigh": {"title": "Carpet Cleaning Rayleigh, Essex | 5★ Rated", "metaDescription": "Carpet cleaning in Rayleigh, SS6, Essex. Hot water extraction, stains pre treated and fast drying, by our own trained, DBS checked team. Book online.", "h1": "Carpet Cleaning in Rayleigh", "leadFirst": "SN Cleaning Services provides carpet cleaning in Rayleigh, SS6, Essex, from £49 per room, with a £120 minimum visit charge. Stains are pre treated and cleaned with hot water extraction and a fast dry finish by our own DBS checked team, with a 24 hour re clean.", "leadKeepOriginal": true},
  "after-builders-cleaning/mountnessing": {"title": "After Builders Cleaning Mountnessing | 5★ Rated", "metaDescription": "After builders cleaning in Mountnessing, CM15 and CM13. HEPA fine dust removal by our own DBS checked team. 7 day re clean on empty homes. Book online.", "h1": "After Builders Cleaning in Mountnessing", "leadFirst": "SN Cleaning Services provides after builders cleaning in Mountnessing, CM15 and CM13, from £179. Our own insured, DBS checked team removes fine dust with HEPA filtration, with a 7 day re clean on an empty home.", "leadKeepOriginal": true},
  "carpet-cleaning-services/leigh-on-sea": {"title": "Carpet Cleaning Leigh on Sea, SS9 | 5★ Rated", "metaDescription": "Carpet cleaning in Leigh on Sea, SS9. Carpets, stairs and rugs, hot water extraction, stains pre treated, by our own DBS checked team. Book online.", "h1": "Carpet Cleaning in Leigh on Sea", "leadFirst": "SN Cleaning Services provides carpet cleaning in Leigh on Sea, SS9, from £49 per room, with a £120 minimum visit charge. Carpets, stairs and rugs are cleaned with hot water extraction, stains pre treated, by our own DBS checked team, with a 24 hour re clean.", "leadKeepOriginal": true},
  "after-builders-cleaning/broomfield": {"title": "After Builders Cleaning Broomfield CM1 | 5★ Rated", "metaDescription": "After builders cleaning in Broomfield, CM1, Chelmsford. Fine plaster dust, paint and grout haze cleared by our own team. 7 day re clean on empty homes.", "h1": "After Builders Cleaning in Broomfield", "leadFirst": "SN Cleaning Services provides after builders cleaning in Broomfield, CM1, Chelmsford, from £179. Fine plaster dust, paint and grout haze are cleared by our own insured team, with a 7 day re clean on an empty home.", "leadKeepOriginal": true},
  "end-of-tenancy-cleaning/little-ilford": {"title": "End of Tenancy Cleaning Little Ilford | 12 Years in Business", "metaDescription": "End of tenancy cleaning in Little Ilford, Newham E12: Victorian terraces and flats cleaned to the inventory by our own team, 7 day re clean. Get a quote.", "h1": "End of Tenancy Cleaning in Little Ilford", "leadFirst": "SN Cleaning Services provides end of tenancy cleaning in Little Ilford, Newham E12, from £179, for Victorian terraces and flats, with a deposit back guarantee and a 7 day re clean.", "leadKeepOriginal": true},
  "after-builders-cleaning/wickford": {"title": "After Builders Cleaning Wickford | 5★ Rated", "metaDescription": "After builders cleaning in Wickford, SS11 and SS12. Fine dust cleared after renovations by our own insured team, with a 7 day re clean on empty homes.", "h1": "After Builders Cleaning in Wickford", "leadFirst": "SN Cleaning Services provides after builders cleaning in Wickford, SS11 and SS12, from £179. Fine dust is cleared after renovations by our own insured team, with a 7 day re clean on an empty home.", "leadKeepOriginal": true},
  "end-of-tenancy-cleaning/redbridge/woodford-bridge": {"title": "End of Tenancy Cleaning Woodford Bridge | 5★ Rated", "metaDescription": "End of tenancy cleaning in Woodford Bridge, IG8, Repton Park. An inventory standard move out clean, deposit back guarantee and a 7 day re clean.", "h1": "End of Tenancy Cleaning in Woodford Bridge", "leadFirst": "SN Cleaning Services provides end of tenancy cleaning in Woodford Bridge, IG8, including Repton Park, from £179. It is an inventory standard move out clean, with a deposit back guarantee and a 7 day re clean.", "leadKeepOriginal": true},
  "carpet-cleaning-services/romford": {"title": "Carpet Cleaning Romford, RM1 to RM7 | 5★ Rated", "metaDescription": "Carpet cleaning in Romford, Gidea Park, Collier Row and Harold Wood, RM1 to RM7. Hot water extraction, stains pre treated, by our own DBS checked team.", "h1": "Carpet Cleaning in Romford", "leadFirst": "SN Cleaning Services provides carpet cleaning in Romford, Gidea Park, Collier Row and Harold Wood, RM1 to RM7, from £49 per room. Stains are pre treated and cleaned with hot water extraction by our own DBS checked team, with a 24 hour re clean.", "leadKeepOriginal": true},
  "after-builders-cleaning/pilgrims-hatch": {"title": "After Builders Cleaning Pilgrims Hatch | 5★ Rated", "metaDescription": "After builders cleaning in Pilgrims Hatch, CM15. Extensions and loft conversions, HEPA fine dust removal. 7 day re clean on empty homes. Book online.", "h1": "After Builders Cleaning in Pilgrims Hatch", "leadFirst": "SN Cleaning Services provides after builders cleaning in Pilgrims Hatch, CM15, from £179, for extensions and loft conversions. Our own insured team removes fine dust with HEPA filtration, with a 7 day re clean on an empty home.", "leadKeepOriginal": true},
  "after-builders-cleaning/kelvedon-hatch": {"title": "After Builders Cleaning Kelvedon Hatch | 5★ Rated", "metaDescription": "After builders cleaning in Kelvedon Hatch, CM15. Fine dust cleared after extensions, lofts and new kitchens. 7 day re clean on empty homes. Book online.", "h1": "After Builders Cleaning in Kelvedon Hatch", "leadFirst": "SN Cleaning Services provides after builders cleaning in Kelvedon Hatch, CM15, from £179. Fine dust is cleared after extensions, lofts and new kitchens, with a 7 day re clean on an empty home.", "leadKeepOriginal": true},
  "mattress-cleaning/herongate": {"title": "Mattress Cleaning Herongate, CM13 | 5★ Rated", "metaDescription": "Mattress cleaning in Herongate and Ingrave, CM13. Steam sanitising, stain and odour treatment, fast drying. Combine with carpets or sofas. Book online.", "h1": "Mattress Cleaning in Herongate and Ingrave", "leadFirst": "SN Cleaning Services provides mattress cleaning in Herongate and Ingrave, CM13, from £39, with a £120 minimum visit charge you can reach by combining mattresses, carpets or sofas. The clean covers steam sanitising, stain and odour treatment and fast drying, with a 24 hour re clean.", "leadKeepOriginal": true},
};

// Ahrefs audit fixes (Dana, 24 Nov 2026), kept in their own block so other PRs editing `pages` above don't conflict.
Object.assign(pages, {
  "domestic-cleaning/ilford": {"metaDescription": "Domestic cleaning in Ilford: weekly, fortnightly or one off house cleaning in IG1, Gants Hill and Seven Kings by our own DBS checked team. Book online."},
});

// clusters: groups of neighbouring areas per service (area_pages.slug values). Every page in `pages` is linked first,
// in the existing "near" link block, from the other members of its cluster, and links first to them (max 7). Slugs that are
// not published pages for that service are ignored by server.js.
const clusters = {
  "end-of-tenancy-cleaning": [["havering/gidea-park", "havering/collier-row", "havering/harold-hill", "romford", "havering/harold-wood", "havering/chase-cross", "havering/havering-atte-bower"], ["havering/elm-park", "havering/emerson-park", "havering/hornchurch", "havering/rainham", "havering/upminster", "havering/cranham", "havering/upminster-bridge"], ["redbridge/gants-hill", "redbridge/seven-kings", "redbridge/goodmayes", "redbridge/newbury-park", "redbridge/wanstead", "redbridge/hainault", "redbridge"], ["manor-park", "beckton", "east-ham", "upton-park", "west-ham", "custom-house", "north-woolwich", "little-ilford", "newham"], ["barking-and-dagenham/becontree", "barking-and-dagenham/dagenham", "barking-and-dagenham/marks-gate", "barking-and-dagenham"], ["essex/brentwood", "shenfield", "hutton", "warley", "pilgrims-hatch"], ["london", "newham", "redbridge", "havering", "barking-and-dagenham"]],
  "domestic-cleaning": [["newham", "tower-hamlets", "waltham-forest"], ["broomfield", "chelmsford", "great-baddow", "springfield", "writtle"], ["gidea-park", "romford", "harold-wood", "emerson-park", "hornchurch", "upminster"], ["hutton", "shenfield", "warley", "pilgrims-hatch", "essex/brentwood"], ["sutton", "merton", "croydon", "kingston"]],
  "airbnb-cleaning": [["greenwich", "lewisham", "bexley", "southwark"], ["croydon", "sutton", "bromley", "lambeth", "merton"], ["wandsworth", "lambeth", "merton", "richmond", "kingston", "hammersmith-and-fulham"], ["kingston", "richmond", "sutton", "merton", "wandsworth"], ["ealing", "hounslow", "hillingdon", "harrow", "brent", "hammersmith-and-fulham"]],
  "after-builders-cleaning": [["hammersmith-and-fulham", "kensington-and-chelsea", "richmond", "wandsworth", "ealing"], ["richmond", "kingston", "hounslow", "wandsworth"], ["kensington-and-chelsea", "westminster", "wandsworth"], ["barnet", "brent", "harrow", "enfield", "haringey", "camden"], ["kingston", "richmond", "sutton", "merton", "croydon"]],
  "carpet-cleaning-services": [["sutton", "croydon", "merton", "kingston"], ["hutton", "essex/brentwood", "shenfield", "warley"]],
  "mattress-cleaning": [["chelmsford", "great-baddow", "springfield", "writtle", "broomfield"]],
  "upholstery-cleaning": [["billericay", "wickford", "basildon", "mountnessing"]],
};

const nearbyFirst = {};
for (const [service, groups] of Object.entries(clusters)) {
  const targets = new Set(Object.keys(pages).filter((k) => k.startsWith(service + '/')).map((k) => k.slice(service.length + 1)));
  const add = (a, b) => { const k = service + '/' + a; (nearbyFirst[k] = nearbyFirst[k] || []); if (a !== b && !nearbyFirst[k].includes(b)) nearbyFirst[k].push(b); };
  for (const g of groups) for (const a of g) for (const b of g) if (a !== b && (targets.has(a) || targets.has(b))) add(a, b);
}
for (const [k, v] of Object.entries(nearbyFirst)) {
  const targets = new Set(Object.keys(pages));
  const s = k.slice(0, k.indexOf('/'));
  v.sort((x, y) => (targets.has(s + '/' + x) ? 0 : 1) - (targets.has(s + '/' + y) ? 0 : 1)); // stable: targets first
  v.length = Math.min(v.length, 7);
}

// Extra guide heading and FAQ for one area page. Kept out of `pages` so it does not change titles, metas or nearby links.
// After builders from price is data/prices.js. The dependency and the quote sentence are the after builders FAQ in data/service-seo.js.
const AFTER_BUILDERS_LONDON_COST_Q = 'How much does after builders cleaning cost?';
const AFTER_BUILDERS_LONDON_COST_A = 'After builders cleaning starts from £179. The price depends on the size of the property and the work that was done. Tell us about the job using the form on this page and we will send you a quote.';
const contentExtras = {
  'after-builders-cleaning/london': {
    sections: [{ heading: AFTER_BUILDERS_LONDON_COST_Q, body: [AFTER_BUILDERS_LONDON_COST_A] }],
    faqs: [{ question: AFTER_BUILDERS_LONDON_COST_Q, answer: AFTER_BUILDERS_LONDON_COST_A }]
  },
  // London end of tenancy only. Size table stays on the prices page (data/eot-prices.js).
  'end-of-tenancy-cleaning/london': {
    sections: [
      {
        heading: 'What happened on our recent end of tenancy cleans in London?',
        body: [
          'Our team writes up real jobs as short reports, with how long the clean took and what was added. Read about the full day [end of tenancy clean in Woodford Green](/case-studies/end-of-tenancy-clean-woodford-green-ig8/), IG8, and the unfurnished two bedroom [end of tenancy clean in Enfield](/case-studies/end-of-tenancy-clean-enfield-en3/), EN3.'
        ]
      },
      {
        heading: 'Price by size',
        body: [
          'End of tenancy cleaning in London starts from £179. The same prices apply across London and Essex, and there is no VAT to add. In London the Congestion Charge, if the home is in the zone, and any parking fees are added on top. The exact price still comes from the quote form.',
          'The price for each property size, and for each extra, is on our [end of tenancy cleaning prices](/end-of-tenancy-cleaning/prices/) page.'
        ]
      },
      {
        heading: 'What is not included',
        body: [
          'Outside windows are not included. Inside windows and internal glass are.',
          'Carpets are vacuumed as standard. Professional carpet cleaning is separate, and it can be added from the [end of tenancy cleaning prices](/end-of-tenancy-cleaning/prices/) page.'
        ]
      },
      {
        heading: 'Paperwork for your agent',
        body: [
          'The clean is done to inventory standard. The deposit back guarantee covers everything related to the clean that was booked.',
          'If the agent says something is not clean enough, tell us through your account or on WhatsApp within 7 days, ideally with photos, and we come back at no extra cost. That is the 7 day re clean.'
        ]
      }
    ]
  },
  'deep-house-cleaning/havering': {
    faqs: [{
      question: 'Do you offer a spring clean in Havering?',
      answer: 'Yes. A deep clean is the usual booking for a spring clean in a Havering home: kitchens, bathrooms, built up grease and the corners a weekly visit does not reach. If you then want a regular visit, use our [domestic cleaning checklist](/domestic-cleaning-checklist/) as a guide, or book weekly or fortnightly [domestic cleaning in Havering](/domestic-cleaning/havering/).'
    }]
  },
  'deep-house-cleaning/hutton': {
    faqs: [{
      question: 'Can I use a checklist to keep my Hutton home tidy between deep cleans?',
      answer: 'Yes. After a deep clean in Hutton, a weekly or fortnightly visit follows our [domestic cleaning checklist](/domestic-cleaning-checklist/). We also provide [domestic cleaning in Hutton](/domestic-cleaning/hutton/).'
    }]
  },
  'mattress-cleaning/essex': {
    faqs: [{
      question: 'Do you offer a mattress washing service in Essex?',
      answer: 'We clean mattresses in your home, rather than taking them away to be washed. The cleaner vacuums the surface, sides and seams, treats visible stains, then applies a dust mite treatment and a sanitising clean that suits the mattress type. Most mattresses are ready for fresh sheets the same day. Carpet and upholstery on the same visit can use hot water extraction, and you can combine those with mattresses to reach the minimum visit charge. Get a quote with your postcode to see the price for your beds.'
    }]
  },
  'deep-house-cleaning/lambeth': {
    faqs: [{
      question: 'Do you offer a spring clean in Lambeth?',
      answer: 'Yes. A deep clean is the usual booking for a spring clean in a Lambeth home, including Brixton and Streatham. If you then want a regular visit, use our [domestic cleaning checklist](/domestic-cleaning-checklist/) as a guide, or book [domestic cleaning in Lambeth](/domestic-cleaning/lambeth/).'
    }]
  },
  'deep-house-cleaning/hammersmith-and-fulham': {
    faqs: [{
      question: 'Is a deep clean in Fulham the same as a regular domestic clean?',
      answer: 'No. A deep clean is a one off reset of kitchens, bathrooms, grout and hidden dust. A regular weekly or fortnightly visit is a different service and follows our [domestic cleaning checklist](/domestic-cleaning-checklist/). Many people book a deep clean first, then a regular visit afterwards, but there is no obligation to.'
    }]
  },
  'end-of-tenancy-cleaning/brent': {
    faqs: [{
      question: 'Do you also cover Brent Cross?',
      answer: 'Brent Cross sits on the Barnet side of the borough boundary. For flats around Brent Cross, use our [end of tenancy cleaning in Barnet](/end-of-tenancy-cleaning/barnet/) page. This page covers the London Borough of Brent, including Wembley, Wembley Park, Willesden, Harlesden and Kilburn. For a room by room list before the inventory, use our [end of tenancy cleaning checklist](/end-of-tenancy-cleaning-checklist/).'
    }]
  },
  'deep-house-cleaning/bexley': {
    faqs: [{
      question: 'Do you offer a spring clean in Bexley?',
      answer: 'Yes. A deep clean is the usual booking for a spring clean in a Bexley home: kitchens, bathrooms, built up grease and the corners a weekly visit does not reach. If you then want a regular visit, use our [domestic cleaning checklist](/domestic-cleaning-checklist/) as a guide. If you are moving out of a rental, book end of tenancy cleaning in Bexley instead.'
    }]
  },
  'end-of-tenancy-cleaning/barnet': {
    faqs: [{
      question: 'Do you cover Friern Barnet, Mill Hill and Brent Cross?',
      answer: 'Yes. We cover the whole of Barnet, including Friern Barnet, Mill Hill, Colindale, Finchley, Edgware, Hendon, Whetstone, New Barnet, Burnt Oak, West Hendon and Brent Cross. Work through our [end of tenancy cleaning checklist](/end-of-tenancy-cleaning-checklist/) before the inspection. If the property is in the London Borough of Brent rather than Barnet, use our [end of tenancy cleaning in Brent](/end-of-tenancy-cleaning/brent/) page.'
    }]
  },
  'airbnb-cleaning/redbridge': {
    faqs: [{
      question: 'Do you also offer regular or end of tenancy cleaning in Redbridge?',
      answer: 'Yes. An Airbnb changeover is for guest turnover. For a weekly or fortnightly visit, use our [domestic cleaning checklist](/domestic-cleaning-checklist/) as a guide, and see [domestic cleaning in Ilford](/domestic-cleaning/ilford/) for homes in and around Ilford. If you are handing back a rental, book [end of tenancy cleaning in Redbridge](/end-of-tenancy-cleaning/redbridge/), or the neighbourhood page for [Gants Hill](/end-of-tenancy-cleaning/redbridge/gants-hill/).'
    }]
  },
  'end-of-tenancy-cleaning/barking-and-dagenham/creekmouth': {
    faqs: [{
      question: 'Do you cover Barking and Dagenham as well as Creekmouth?',
      answer: 'Yes. Creekmouth is in the London Borough of Barking and Dagenham, and we also clean nearby Barking Riverside and Thames View. See our page for [end of tenancy cleaning in Becontree](/end-of-tenancy-cleaning/barking-and-dagenham/becontree/) if that is closer, and use our [end of tenancy cleaning checklist](/end-of-tenancy-cleaning-checklist/) before the inspection.'
    }]
  },
  // Page 2/3 batch 4 (26 Nov 2026). New keys only. Prices are the from prices and notes in data/prices.js.
  'carpet-cleaning-services/basildon': {
    faqs: [{
      question: 'What is the minimum visit charge for carpet cleaning in Basildon?',
      answer: 'Carpet cleaning in Basildon starts from £49. There is a minimum visit charge of £120, and carpets, sofas and mattresses can be combined in one visit to reach it. For the regular clean around the home, see our [domestic cleaning checklist](/domestic-cleaning-checklist/).'
    }]
  },
  'end-of-tenancy-cleaning/waltham-forest': {
    faqs: [{
      question: 'How should I plan an end of tenancy clean in Waltham Forest?',
      answer: 'End of tenancy cleaning in Waltham Forest starts from £179. The fridge and freezer are cleaned when they are empty and switched off, and the oven is included in the clean. Work through our [end of tenancy cleaning checklist](/end-of-tenancy-cleaning-checklist/) before the inspection, and use the [house cleaning time calculator](/house-cleaning-time-calculator/) for a guide to how long the visit may take.'
    }]
  },
  'end-of-tenancy-cleaning/east-ham': {
    faqs: [{
      question: 'Can I add carpet cleaning to an end of tenancy clean in East Ham?',
      answer: 'Yes. End of tenancy cleaning in East Ham starts from £179. The oven is included in our end of tenancy clean, and professional carpet cleaning can be added when the inventory asks for it. Use our [end of tenancy cleaning checklist](/end-of-tenancy-cleaning-checklist/) to see what a move out clean covers.'
    }]
  },
  'end-of-tenancy-cleaning/bexley': {
    faqs: [{
      question: 'What does a checklist led end of tenancy clean in Bexley cover?',
      answer: 'End of tenancy cleaning in Bexley starts from £179 and follows a room by room move out checklist, the same areas an inventory clerk checks. Use our [end of tenancy cleaning checklist](/end-of-tenancy-cleaning-checklist/) before the inspection, and the [house cleaning time calculator](/house-cleaning-time-calculator/) if you want a guide to how long the clean may take.'
    }]
  },
  'domestic-cleaning/kensington-and-chelsea': {
    faqs: [{
      question: 'How long is a regular domestic clean in Kensington and Chelsea?',
      answer: 'Regular domestic cleaning in Kensington and Chelsea starts from £23 an hour, with a 3 hour minimum, and the visit is done by our own vetted, DBS checked cleaners. Use the [house cleaning time calculator](/house-cleaning-time-calculator/) to judge the hours, and our [domestic cleaning checklist](/domestic-cleaning-checklist/) to see what a regular visit covers.'
    }]
  },
  // Page 2/3 batch 5 (26 Nov 2026). New keys only. Prices are the from prices in data/prices.js.
  'domestic-cleaning/upminster': {
    faqs: [{
      question: 'How long is a regular domestic clean in Upminster?',
      answer: 'Regular domestic cleaning in Upminster starts from £23 an hour, with a 3 hour minimum, and the visit is done by our own vetted cleaners. Use the [house cleaning time calculator](/house-cleaning-time-calculator/) to judge the hours, and our [domestic cleaning checklist](/domestic-cleaning-checklist/) to see what a regular visit covers.'
    }]
  },
  'end-of-tenancy-cleaning/billericay': {
    faqs: [{
      question: 'Is the fridge included in an end of tenancy clean in Billericay?',
      answer: 'End of tenancy cleaning in Billericay starts from £179. The fridge and freezer are included: please switch them off so they can be defrosted and cleaned. The oven is included in our end of tenancy clean. Estimate the clean with the [end of tenancy cost calculator](/end-of-tenancy-cleaning-cost-calculator/), and work through our [end of tenancy cleaning checklist](/end-of-tenancy-cleaning-checklist/) before the inspection.'
    }]
  },
  'end-of-tenancy-cleaning/havering/upminster-bridge': {
    faqs: [{
      question: 'What does a move out clean in Upminster Bridge include?',
      answer: 'End of tenancy cleaning in Upminster Bridge starts from £179. It is a checklist led move out clean, and you have a 7 day re clean guarantee if the agent flags anything from the clean. Use the [end of tenancy cost calculator](/end-of-tenancy-cleaning-cost-calculator/) to estimate the price for your home.'
    }]
  },
  'end-of-tenancy-cleaning/hounslow': {
    faqs: [{
      question: 'Are end of tenancy prices in Hounslow the same as in Essex?',
      answer: 'Yes. End of tenancy cleaning in Hounslow starts from £179, and the same base prices apply across London and Essex. The oven is included in our end of tenancy clean, and carpet cleaning can be added when you book. Use the [end of tenancy cost calculator](/end-of-tenancy-cleaning-cost-calculator/) for a guide total, and the [house cleaning time calculator](/house-cleaning-time-calculator/) for how long a visit may take.'
    }]
  },
  'after-builders-cleaning/doddinghurst': {
    faqs: [{
      question: 'What does after builders cleaning in Doddinghurst cover?',
      answer: 'After builders cleaning in Doddinghurst starts from £179. The visit removes post renovation dust and plaster dust left after building work. Cleaning inside the oven is an optional add on, not a standalone oven cleaning service. Use the [house cleaning time calculator](/house-cleaning-time-calculator/) for a guide to how long the clean may take.'
    }]
  },
  // Page 2/3 batch 6 (27 Nov 2026). New keys only. Prices are the from prices in data/prices.js.
  'deep-house-cleaning/croydon': {
    faqs: [{
      question: 'How is a deep clean in Croydon priced?',
      answer: 'Deep house cleaning in Croydon starts from £27 an hour. It is a thorough top to bottom clean, covering the areas a regular visit does not reach. Cleaning inside the oven is an optional add on, not a standalone oven cleaning service. Use the [house cleaning time calculator](/house-cleaning-time-calculator/) to judge the hours, and our [domestic cleaning checklist](/domestic-cleaning-checklist/) if you later want a regular visit.'
    }]
  },
  'end-of-tenancy-cleaning/redbridge/woodford-wells': {
    faqs: [{
      question: 'What does an end of tenancy clean in Woodford Wells include?',
      answer: 'End of tenancy cleaning in Woodford Wells starts from £179. The fridge, freezer and oven are included. If the agent flags anything from the clean, you have a 7 day free re clean guarantee. Estimate the price with the [end of tenancy cost calculator](/end-of-tenancy-cleaning-cost-calculator/), and work through our [end of tenancy cleaning checklist](/end-of-tenancy-cleaning-checklist/) before the inspection.'
    }]
  },
  'after-builders-cleaning/enfield': {
    faqs: [{
      question: 'What does after builders cleaning in Enfield cover?',
      answer: 'After builders cleaning in Enfield starts from £179. The visit removes post renovation dust and plaster dust left after building work. Cleaning inside the oven is an optional add on, not a standalone oven cleaning service. Use the [house cleaning time calculator](/house-cleaning-time-calculator/) for a guide to how long the clean may take.'
    }]
  },
  'domestic-cleaning/barnet': {
    faqs: [{
      question: 'How long is a regular domestic clean in Barnet?',
      answer: 'Regular domestic cleaning in Barnet starts from £23 an hour, with a 3 hour minimum, and the visit is done by our own vetted, DBS checked cleaners. Use the [house cleaning time calculator](/house-cleaning-time-calculator/) to judge the hours, and our [domestic cleaning checklist](/domestic-cleaning-checklist/) to see what a regular visit covers.'
    }]
  },
  'deep-house-cleaning/greenwich': {
    faqs: [{
      question: 'What does a deep clean in Greenwich include?',
      answer: 'Deep house cleaning in Greenwich starts from £27 an hour and covers kitchens, bathrooms, skirting and appliances. Cleaning inside the oven is an optional add on, not a standalone oven cleaning service. Use the [house cleaning time calculator](/house-cleaning-time-calculator/) to judge the hours, and our [domestic cleaning checklist](/domestic-cleaning-checklist/) to see what a regular visit covers.'
    }]
  },
  // Page 2/3 batch 7 (27 Nov 2026). New keys only. Prices are the from prices in data/prices.js.
  'deep-house-cleaning/basildon': {
    faqs: [{
      question: 'What does a deep clean in Basildon, Pitsea or Laindon include?',
      answer: 'Deep house cleaning in Basildon starts from £27 an hour and covers Pitsea, Laindon and Vange, SS13 to SS16. It is a one off reset of a lived in home, with a 24 hour re clean if something we cleaned is missed. Cleaning inside the oven is an optional add on, not a standalone oven cleaning service. Work through our [deep cleaning checklist](/deep-cleaning-checklist/) and use the [house cleaning time calculator](/house-cleaning-time-calculator/) to judge the hours.'
    }]
  },
  'domestic-cleaning/essex/brentwood': {
    faqs: [{
      question: 'Do you offer housekeeping in Brentwood from Shenfield Road?',
      answer: 'Yes. Domestic cleaning in Brentwood starts from £23 an hour, with a 3 hour minimum, and there is no VAT to add. We are based on Shenfield Road and cover CM14 and CM15 with our own trained, insured, DBS checked cleaners, never subcontractors. A lived in home has a 24 hour re clean. See our [domestic cleaning checklist](/domestic-cleaning-checklist/) for what a visit covers.'
    }]
  },
  'domestic-cleaning/billericay': {
    faqs: [{
      question: 'Do you cover South Green and Great Burstead as well as Billericay?',
      answer: 'Yes. Domestic cleaning in Billericay starts from £23 an hour, with a 3 hour minimum, and includes South Green, Great Burstead, CM11 and CM12. Visits can be weekly, fortnightly or one off, and the clean is done by our own DBS checked team. Use our [domestic cleaning checklist](/domestic-cleaning-checklist/) to see what a regular visit covers, and the [house cleaning time calculator](/house-cleaning-time-calculator/) to judge the hours.'
    }]
  },
  'after-builders-cleaning/redbridge': {
    faqs: [{
      question: 'How do you remove builder dust in Ilford, Woodford and Wanstead?',
      answer: 'After builders cleaning in Redbridge starts from £179 and covers Ilford, Woodford and Wanstead, IG1 to IG8. Our own insured, DBS checked team uses HEPA filtered vacuums for the fine dust. On an empty home the re clean is 7 days. If you already live in the property, tell us within 24 hours. Cleaning inside the oven is an optional add on, not a standalone oven cleaning service. The tasks are listed on our [after builders cleaning checklist](/after-builders-cleaning-checklist/).'
    }]
  },
  'end-of-tenancy-cleaning/basildon': {
    faqs: [{
      question: 'How does the deposit back guarantee work in Basildon?',
      answer: 'End of tenancy cleaning in Basildon, Pitsea and Laindon starts from £179. The deposit back guarantee covers the clean you booked, and if the agent flags anything you have a 7 day re clean. There is no VAT to add. The oven is included in our end of tenancy clean. Estimate the price with the [end of tenancy cost calculator](/end-of-tenancy-cleaning-cost-calculator/) and work through our [end of tenancy cleaning checklist](/end-of-tenancy-cleaning-checklist/) before the inspection.'
    }]
  },
  // Page 2/3 batch 8 (27 Nov 2026). New keys only. Prices are the from prices in data/prices.js.
  'deep-house-cleaning/waltham-forest': {
    faqs: [{
      question: 'Do you offer a spring clean in Waltham Forest?',
      answer: 'Yes. Deep and spring cleaning in Waltham Forest starts from £27 an hour and covers Walthamstow, Leyton, Leytonstone, Chingford and Highams Park. It is a one off reset of a lived in home, with a 24 hour re clean if something we cleaned is missed. Cleaning inside the oven is an optional add on, not a standalone oven cleaning service. The visit is done by our own trained, insured, DBS checked cleaners. Work through our [deep cleaning checklist](/deep-cleaning-checklist/) before you book.'
    }]
  },
  'mattress-cleaning/basildon': {
    faqs: [{
      question: 'How is mattress cleaning priced in Basildon, Pitsea and Laindon?',
      answer: 'Mattress cleaning in Basildon, Pitsea, Laindon and Wickford, SS13 to SS16, starts from £39. There is a minimum visit charge of £120, and mattresses, sofas and carpets can be combined in one visit to reach it. Stains and odours are treated in your home by our own trained, insured, DBS checked team, never subcontractors. If you are handing a rental back, the move out clean is a separate booking: use our [end of tenancy cleaning checklist](/end-of-tenancy-cleaning-checklist/).'
    }]
  },
  'end-of-tenancy-cleaning/newham': {
    faqs: [{
      question: 'What does an end of tenancy clean in Newham include?',
      answer: 'End of tenancy cleaning in Newham starts from £179 and covers Stratford, East Ham, Forest Gate and Canning Town. The clean is done to inventory standard by our own trained, insured, DBS checked cleaners, and the deposit back guarantee applies to the clean you booked. If the agent flags anything, you have a 7 day re clean. There is no VAT to add. The oven is included in our end of tenancy clean. Estimate the price with the [end of tenancy cost calculator](/end-of-tenancy-cleaning-cost-calculator/) and work through our [end of tenancy cleaning checklist](/end-of-tenancy-cleaning-checklist/) before the inspection.'
    }]
  },
  'after-builders-cleaning/hutton': {
    faqs: [{
      question: 'How do you clear fine dust and paint marks in Hutton and Hutton Mount?',
      answer: 'After builders cleaning in Hutton and Hutton Mount, CM13, starts from £179. Our own insured, DBS checked team works room by room, clearing fine dust and paint marks. On an empty home the re clean is 7 days. If you already live in the property, tell us within 24 hours. Cleaning inside the oven is an optional add on, not a standalone oven cleaning service. The tasks are on our [after builders cleaning checklist](/after-builders-cleaning-checklist/), and published from prices are on our [after builders cleaning prices](/after-builders-cleaning/prices/) page.'
    }]
  },
  'after-builders-cleaning/lewisham': {
    faqs: [{
      question: 'Do you cover Brockley, Deptford and SE4, SE8 and SE13?',
      answer: 'Yes. After builders cleaning in Lewisham starts from £179 and includes Brockley, Deptford, SE4, SE8 and SE13. Fine dust is removed by our own trained, insured, DBS checked cleaners, never subcontractors. On an empty home you have a 7 day re clean. If you already live in the property, tell us within 24 hours. See the [after builders cleaning checklist](/after-builders-cleaning-checklist/) for the room by room tasks.'
    }]
  },
  // Page 2/3 batch 9 (27 Nov 2026). New keys only. Prices are the from prices in data/prices.js.
  'end-of-tenancy-cleaning/havering/chase-cross': {
    faqs: [{
      question: 'What does an end of tenancy clean in Chase Cross, RM5, include?',
      answer: 'End of tenancy cleaning in Chase Cross, Romford RM5, starts from £179. Our own trained, insured, DBS checked cleaners work to the inventory, and the deposit back guarantee covers the clean you booked. If the agent flags anything, you have a 7 day re clean. There is no VAT to add. The oven is included in our end of tenancy clean. Estimate the price with the [end of tenancy cost calculator](/end-of-tenancy-cleaning-cost-calculator/) and work through our [end of tenancy cleaning checklist](/end-of-tenancy-cleaning-checklist/) before the inspection.'
    }]
  },
  'after-builders-cleaning/hounslow': {
    faqs: [{
      question: 'How do you clear fine builder dust in Hounslow, Chiswick and Brentford?',
      answer: 'After builders cleaning in Hounslow starts from £179 and also covers Chiswick, Brentford, Isleworth and Feltham. Our own insured, DBS checked team uses HEPA filtered vacuums and works room by room. On an empty home the re clean is 7 days. If you already live in the property, tell us within 24 hours. Cleaning inside the oven is an optional add on, not a standalone oven cleaning service. See the [after builders cleaning checklist](/after-builders-cleaning-checklist/) for the tasks, and the [after builders cleaning prices](/after-builders-cleaning/prices/) page for the published from price.'
    }]
  },
  'deep-house-cleaning/redbridge': {
    faqs: [{
      question: 'Do you cover a spring clean in Ilford, Gants Hill, Wanstead and Woodford?',
      answer: 'Yes. Deep and spring cleaning in Redbridge starts from £27 an hour and covers Ilford, Gants Hill, Wanstead and Woodford. It is a one off reset of a lived in home, with a 24 hour re clean if something we cleaned is missed. Cleaning inside the oven is an optional add on, not a standalone oven cleaning service. The visit is done by our own trained, insured, DBS checked cleaners, never subcontractors. Work through our [deep cleaning checklist](/deep-cleaning-checklist/) before you book.'
    }]
  },
  'end-of-tenancy-cleaning/havering/cranham': {
    faqs: [{
      question: 'Can I add carpet cleaning to a move out clean in Cranham?',
      answer: 'End of tenancy cleaning in Cranham, RM14, near Upminster, starts from £179. The oven is included in our end of tenancy clean. If the inventory asks for the carpets, you can add carpet cleaning and estimate it with the [carpet cleaning cost calculator](/carpet-cleaning-cost-calculator/). The deposit back guarantee covers the clean you booked, and you have a 7 day re clean if the agent flags anything. There is no VAT to add. Use the [end of tenancy cost calculator](/end-of-tenancy-cleaning-cost-calculator/) and our [end of tenancy cleaning checklist](/end-of-tenancy-cleaning-checklist/) before the inspection.'
    }]
  },
  'end-of-tenancy-cleaning/ingatestone': {
    faqs: [{
      question: 'How should I plan a move out clean in Ingatestone and Fryerning?',
      answer: 'End of tenancy cleaning in Ingatestone and Fryerning, CM4, starts from £179. It is a thorough move out clean by our own trained, insured, DBS checked cleaners, never subcontractors, and the deposit back guarantee covers the clean you booked. If the agent flags anything, you have a 7 day re clean. There is no VAT to add. The oven is included in our end of tenancy clean. Estimate the price with the [end of tenancy cost calculator](/end-of-tenancy-cleaning-cost-calculator/) and work through our [end of tenancy cleaning checklist](/end-of-tenancy-cleaning-checklist/) before the inspection.'
    }]
  },
  // Page 2/3 batch 10 (27 Nov 2026). New keys only. Prices are the from prices in data/prices.js.
  'carpet-cleaning-services/chelmsford': {
    faqs: [{
      question: 'How much does carpet cleaning cost in Chelmsford?',
      answer: 'Carpet cleaning in Chelmsford, including Moulsham, Springfield, Great Baddow, Beaulieu Park and CM1 to CM3, starts from £49 per room. There is a minimum visit charge of £120, and carpets, sofas and mattresses can be combined in one visit to reach it. Stains are pre treated, then carpets, stairs and landings are cleaned with hot water extraction. The visit is done by our own trained, insured, DBS checked team, never subcontractors, and you have a 24 hour re clean. There is no VAT to add. Estimate the visit with the [carpet cleaning cost calculator](/carpet-cleaning-cost-calculator/).'
    }]
  },
  'end-of-tenancy-cleaning/chelmsford': {
    faqs: [{
      question: 'What does an end of tenancy clean in Chelmsford include?',
      answer: 'End of tenancy cleaning in Chelmsford, CM1 to CM3, starts from £179. Our own trained, insured, DBS checked cleaners, never subcontractors, work to the inventory, and you can have a cleaning certificate for your agent. The deposit back guarantee covers the clean you booked. If the agent flags anything on an empty home, you have a 7 day re clean. There is no VAT to add. The oven is included in our end of tenancy clean. Estimate the price with the [end of tenancy cost calculator](/end-of-tenancy-cleaning-cost-calculator/) and work through our [end of tenancy cleaning checklist](/end-of-tenancy-cleaning-checklist/) before the inspection.'
    }]
  },
  'airbnb-cleaning/barking-and-dagenham': {
    faqs: [{
      question: 'How does a short let changeover work in Barking and Dagenham?',
      answer: 'Airbnb and short let cleaning in Barking and Dagenham, IG11 and RM6 to RM10, starts from £25 an hour, with a 2 hour minimum. Changeovers are timed around guest check out and check in, and photo proof is available on request. The clean is done by our own trained, insured, DBS checked team, never subcontractors, with a 24 hour re clean. There is no VAT to add. See what a turnover covers on our [Airbnb turnover cleaning checklist](/airbnb-turnover-cleaning-checklist/).'
    }]
  },
  'end-of-tenancy-cleaning/redbridge/seven-kings': {
    faqs: [{
      question: 'Do you clean Corbett terraces and flats in Seven Kings?',
      answer: 'Yes. End of tenancy cleaning in Seven Kings, Redbridge IG3, near Ilford, starts from £179 and covers Corbett terraces and flats. The clean is done to inventory standard by our own trained, insured, DBS checked cleaners, never subcontractors. The deposit back guarantee covers the clean you booked, and you have a 7 day re clean if the agent flags anything on an empty home. There is no VAT to add. The oven is included in our end of tenancy clean. Estimate the price with the [end of tenancy cost calculator](/end-of-tenancy-cleaning-cost-calculator/) and work through our [end of tenancy cleaning checklist](/end-of-tenancy-cleaning-checklist/) before the inspection.'
    }]
  },
  'carpet-cleaning-services/rayleigh': {
    faqs: [{
      question: 'How is carpet cleaning priced in Rayleigh?',
      answer: 'Carpet cleaning in Rayleigh, SS6, Essex, starts from £49 per room. There is a minimum visit charge of £120, and carpets, stairs, rugs, sofas and mattresses can be combined in one visit to reach it. Stains are pre treated, then the carpet is cleaned with hot water extraction and a fast dry finish. The visit is done by our own trained, insured, DBS checked team, never subcontractors, with a 24 hour re clean. There is no VAT to add. Estimate it with the [carpet cleaning cost calculator](/carpet-cleaning-cost-calculator/).'
    }]
  },
};

// Bot task 37 (Dana, 9 Dec 2026, 8 Dec packet and internal linking plan): approved metas and one linked body sentence per page.
// Merged into the keys above, so existing titles, H1s and lead overrides stay. Delete a key here to roll that change back.
const botTask37 = {
  'after-builders-cleaning/islington': { metaDescription: 'Builders gone, dust everywhere in Islington? We clear dust and paint from N1 to N19 homes, 12 years in business, weekend or same day starts. Get a quote.', introAppend: 'Building work elsewhere in the capital is covered on our page for [after builders cleaning in London](/after-builders-cleaning/london/).' },
  'after-builders-cleaning/richmond': { metaDescription: 'Builders left in Richmond, Twickenham, Kew or Barnes? We clear fine dust and paint, 12 years in business, weekend or same day starts. Get a quote.' },
  'after-builders-cleaning/hammersmith-and-fulham': { metaDescription: 'Builders gone, dust everywhere? Our own DBS checked team clears dust, paint and plaster in Hammersmith and Fulham. Urgent cleans available. Get a quote.' }, // Bot task 61 (Dana, 14 Dec 2026): title and meta replaced.
  'end-of-tenancy-cleaning/manor-park': { metaDescription: 'Moving out in Manor Park, E12? End of tenancy cleaning for 12 years, with weekend or same day starts and a free 7 day re clean. Get a quote.' },
  'end-of-tenancy-cleaning/little-ilford': { metaDescription: 'Moving out in Little Ilford, E12? End of tenancy cleaning for 12 years, with weekend or same day starts and a free 7 day re clean. Get a quote.' },
  'after-builders-cleaning/kensington-and-chelsea': { metaDescription: 'After builders cleaning in Kensington and Chelsea. We clear dust, paint and plaster, 12 years in business, weekend or same day starts. Get a quote.' },
  'end-of-tenancy-cleaning/london': { metaDescription: 'Moving out in London? End of tenancy cleaning for 12 years, with weekend or same day starts and a free 7 day re clean. Get a quote.' },
  'end-of-tenancy-cleaning/waltham-forest': { metaDescription: 'End of tenancy cleaning in Walthamstow, Leyton, Leytonstone, Chingford. 12 years in business, weekend or same day starts, free 7 day re clean. Get a quote.' },
  'after-builders-cleaning/london': { metaDescription: 'Builders left a London home full of dust? We clear fine dust, paint and plaster, with 12 years in business and weekend or same day starts. Get a quote.', introAppend: 'For a real example, read about our [after builders clean for a construction company](/case-studies/after-builders-cleaning-for-a-construction-company/) that booked our cleaners by the day for two homes in Essex.' },
  'deep-house-cleaning/london': { metaDescription: 'Grease, limescale and built up dirt in a London flat or house? One off deep cleaning, 12 years in business, and a free 24 hour re clean. Get a quote.' },
  'deep-house-cleaning/basildon': { metaDescription: 'One off deep cleaning in Basildon, Pitsea, Laindon or Vange. We reset grease and built up dirt, with 12 years in business and weekend starts. Get a quote.' },
  'domestic-cleaning/upminster': { metaDescription: 'Weekly or fortnightly domestic cleaners in Upminster, RM14. 12 years in business, with early morning, late afternoon or weekend starts. Book online.' },
  'mattress-cleaning/chelmsford': { metaDescription: 'Mattress cleaning in Chelmsford, Springfield and Great Baddow. Stains and odours treated at home, 12 years in business, weekends available. Book online.' },
  'airbnb-cleaning/croydon': { metaDescription: 'Airbnb cleaning in Croydon between guests. 12 years in business, weekend or same day starts, and a free 24 hour re clean. Book online.' },
  'end-of-tenancy-cleaning/billericay': { metaDescription: "End of tenancy cleaning in Billericay, Queen's Park and South Green. 12 years in business, weekend or same day starts, free 7 day re clean. Get a quote." },
  // Parent pages to their town pages (B10).
  'end-of-tenancy-cleaning/havering': { introAppend: 'Moving out of a flat near Romford station or a house in Collier Row or Harold Hill? Our page on [end of tenancy cleaning in Romford](/end-of-tenancy-cleaning/romford/) covers RM1 to RM7 in more detail.' },
  'end-of-tenancy-cleaning/redbridge': { introAppend: 'For the homes around the Central line station between Gants Hill and Barkingside, see our page on [end of tenancy cleaning in Newbury Park](/end-of-tenancy-cleaning/redbridge/newbury-park/).' },
  'end-of-tenancy-cleaning/barking-and-dagenham': { introAppend: 'At the northern tip of the borough, above Chadwell Heath, our page on [end of tenancy cleaning in Marks Gate](/end-of-tenancy-cleaning/barking-and-dagenham/marks-gate/) covers the post war estate around Rose Lane.' },
  'airbnb-cleaning/london': { introAppend: 'Hosts near Heathrow can read our page on [Airbnb cleaning in Hillingdon](/airbnb-cleaning/hillingdon/), which covers Hayes, West Drayton, Uxbridge and Ruislip.' },
  // Area pages up to their hub (B20).
  'airbnb-cleaning/kingston': { introAppend: 'If you also host in other boroughs, our page on [Airbnb cleaning in London](/airbnb-cleaning/london/) shows everywhere else we clean.' },
  'airbnb-cleaning/westminster': { introAppend: 'Hosts with homes outside Westminster can see the other boroughs we cover on our page for [Airbnb cleaning in London](/airbnb-cleaning/london/).' },
  'airbnb-cleaning/ealing': { introAppend: 'Our page on [Airbnb cleaning in London](/airbnb-cleaning/london/) covers the rest of the capital, for hosts with more than one listing.' },
  'domestic-cleaning/west-horndon': { introAppend: 'Our page on [domestic cleaning in Essex](/domestic-cleaning/essex/) lists the other towns and villages our cleaners visit.' },
  // Service pages to the case studies (B20).
  'end-of-tenancy-cleaning/enfield': { introAppend: 'To see how a real clean here went, read [this Enfield end of tenancy report](/case-studies/end-of-tenancy-clean-enfield-en3/) from an unfurnished two bedroom home in EN3.' },
  'end-of-tenancy-cleaning/redbridge/woodford-green': { introAppend: 'For a real example, read [this Woodford Green end of tenancy report](/case-studies/end-of-tenancy-clean-woodford-green-ig8/), a full day clean in IG8 with balcony cleaning and waste removal added.' },
  'end-of-tenancy-cleaning/essex': { introAppend: 'For a real example, read [this Shoeburyness end of tenancy report](/case-studies/end-of-tenancy-clean-shoeburyness-ss3/) from an empty property in SS3.' },
};
for (const [key, v] of Object.entries(botTask37)) pages[key] = Object.assign(pages[key] || {}, v);

// Bot task 127 (Dana, 18 Dec 2026, tracker 6dc6c3c66951): internal links pilot for "cleaners {area}".
// otherServicesNote: one plain paragraph (markdown internal links allowed) under the "Other services we offer in {area}" heading.
// Judge on 15 Jan 2027 before rolling out wider. Delete a key to remove the line from that page.
const botTask127 = {
  'deep-house-cleaning/basildon': { otherServicesNote: 'Looking for weekly or fortnightly home help? See our [regular cleaners in Basildon](/domestic-cleaning/basildon/).' },
  'end-of-tenancy-cleaning/billericay': { otherServicesNote: 'Looking for weekly or fortnightly home help? See our [regular cleaners in Billericay](/domestic-cleaning/billericay/).' },
  'deep-house-cleaning/ingatestone': { otherServicesNote: 'Looking for weekly or fortnightly home help? See our [regular cleaners in Ingatestone](/domestic-cleaning/ingatestone/).' },
  'end-of-tenancy-cleaning/havering/hornchurch': { otherServicesNote: 'Looking for weekly or fortnightly home help? See our [regular cleaners in Hornchurch](/domestic-cleaning/hornchurch/).' },
  'end-of-tenancy-cleaning/essex/brentwood': { otherServicesNote: 'Looking for weekly or fortnightly home help? See our [regular cleaners in Brentwood](/domestic-cleaning/essex/brentwood/).' }
};
for (const [key, v] of Object.entries(botTask127)) pages[key] = Object.assign(pages[key] || {}, v);

// Bot task 136 (Dana, 21 Dec 2026, task ba353ffe735c): deep cleaning London striking distance fix.
// ownSeo: this page uses the title and meta below instead of the deep cleaning area pattern (lib/area-seo-patterns.js).
// areasHeading: the map section heading, so it no longer repeats the local section's "Deep House Cleaning across London".
const botTask136 = {
  'deep-house-cleaning/london': {
    ownSeo: true,
    title: 'Deep Cleaning London | Thorough One Off House & Flat Clean',
    metaDescription: 'Book thorough deep cleaning in London for flats and houses. Trained, insured, DBS checked cleaners from SN Cleaning Services. Get a free quote online.',
    h1: 'Deep Cleaning in London',
    areasHeading: 'Deep cleaning by London borough',
    // Bot task 152 (Dana, 23 Dec 2026): the local section keeps its eyebrow and copy but loses the duplicate H2.
    hideLocalHeading: true
  }
};
for (const [key, v] of Object.entries(botTask136)) pages[key] = Object.assign(pages[key] || {}, v);

// Bot task 146 (Dana, 22 Dec 2026, task 47f4392d26fa): "carpet cleaning wickford" was splitting across the
// deep and domestic Wickford pages. The carpet page gets its own title and meta (ownSeo, wins over the carpet
// area pattern); the deep page gets a line under "Other services we offer in Wickford" pointing to it.
const botTask146 = {
  'carpet-cleaning-services/wickford': {
    ownSeo: true,
    title: 'Carpet Cleaning Wickford | Deep Steam Extraction',
    metaDescription: 'Carpet cleaning in Wickford by our own trained, insured and DBS checked team. Fast drying steam extraction for homes and rentals. Get a free quote.',
    h1: 'Carpet Cleaning in Wickford'
  },
  'deep-house-cleaning/wickford': {
    otherServicesNote: 'Your deep clean includes a thorough vacuum of every carpet. For hot water extraction that lifts ground in dirt and stains, book [carpet cleaning in Wickford](/carpet-cleaning-services/wickford/).'
  }
};
for (const [key, v] of Object.entries(botTask146)) pages[key] = Object.assign(pages[key] || {}, v);

// Bot task 161 (Dana, 25 Dec 2026, task b6ccd87b2e05): new page /after-builders-cleaning/westminster/.
// ownSeo: this page keeps the brief's meta and H1; the title follows the after builders area pattern
// (lib/after-builders-seo.js), fixed by bot task 168 (Dana, 25 Dec 2026).
// The London after builders page gets one sentence linking to it.
const botTask161 = {
  'after-builders-cleaning/westminster': {
    ownSeo: true,
    title: 'After Builders Clean Westminster | Dust Free Home',
    metaDescription: 'After builders cleaning in Westminster for flats and townhouses after renovation. Fine dust, plaster marks and paint splashes removed. Get a free quote.',
    h1: 'After Builders Cleaning in Westminster',
    quickAnswer: 'SN Cleaning Services provides specialist after builders cleaning in Westminster for renovated flats, mansion blocks and period townhouses across SW1, W1, W2, W9 and NW8. Our own trained, insured and DBS checked team removes fine plaster dust, grout haze, paint specks and builders residue, so your property is ready to move back into.'
  }
};
for (const [key, v] of Object.entries(botTask161)) pages[key] = Object.assign(pages[key] || {}, v);
// Added to the end of the London page's introAppend, so its case study link stays (bot task 162 fix).
{
  const london = pages['after-builders-cleaning/london'];
  const westminster = 'In central London, our page on [after builders cleaning in Westminster](/after-builders-cleaning/westminster/) covers renovated mansion flats in Marylebone and Maida Vale and period townhouses in Pimlico and Belgravia.';
  london.introAppend = london.introAppend ? `${london.introAppend} ${westminster}` : westminster;
}

// Bot task 162 (Dana, 25 Dec 2026, KPIs task 5c7fa15cb771): new page /after-builders-cleaning/merton/.
// ownSeo: this page keeps Dana's meta and H1; the title follows the after builders area pattern.
// Bot task 176 (Dana, 25 Dec 2026): title moved to the approved after builders pattern; the extra gallery photo was removed
// (Dilvon booking 14555 was an end of tenancy clean, so it must not appear on any after builders page).
// The London page gets a sentence linking to the new page, added to the end of its existing introAppend.
const botTask162 = {
  'after-builders-cleaning/merton': {
    ownSeo: true,
    title: 'After Builders Clean Merton & Wimbledon | Dust Free Home',
    metaDescription: 'After builders cleaning in Merton, Wimbledon and Raynes Park after extensions or loft work. Fine dust and builder residue cleared properly. Get a quote.',
    h1: 'After Builders Cleaning in Merton and Wimbledon',
    quickAnswer: 'SN Cleaning Services delivers thorough after builders cleaning across Merton, Wimbledon, Raynes Park, Colliers Wood, Mitcham and Morden. Whether you have just finished a rear kitchen extension, a loft conversion or a full flat refurbishment in SW19, SW20, CR4 or SM4, our own trained, insured and DBS checked team clears fine plaster dust and builders residue properly.',
    localHeading: 'Merton areas and postcodes we cover'
  }
};
for (const [key, v] of Object.entries(botTask162)) pages[key] = Object.assign(pages[key] || {}, v);
{
  const london = pages['after-builders-cleaning/london'];
  const merton = 'In south west London, see our page on [after builders cleaning in Merton and Wimbledon](/after-builders-cleaning/merton/).';
  london.introAppend = london.introAppend ? `${london.introAppend} ${merton}` : merton;
}

// Bot task 171 (Dana, 25 Dec 2026): new page /after-builders-cleaning/croydon/.
// ownSeo: Dana's title and meta win over the after builders area pattern (lib/after-builders-seo.js) for this page only.
// The London page gets a sentence linking to the new page, added to the end of its existing introAppend.
const botTask171 = {
  'after-builders-cleaning/croydon': {
    ownSeo: true,
    title: 'After Builders Clean Croydon | Dust Free Home',
    metaDescription: 'After builders cleaning in Croydon, Purley, Coulsdon and Crystal Palace after extensions or loft work. Fine plaster dust and residue cleared. Get a quote.',
    h1: 'After Builders Cleaning in Croydon',
    quickAnswer: 'SN Cleaning Services delivers thorough after builders cleaning across Croydon, including East Croydon, South Croydon, Purley, Coulsdon, Crystal Palace, Thornton Heath and Sanderstead. Whether you have just completed a kitchen extension, a loft conversion or a full flat refurbishment in CR0, CR2, CR5, CR7, CR8 or SE19, our own trained, insured and DBS checked team clears fine plaster dust and builders residue properly.',
    localHeading: 'Croydon areas and postcodes we cover'
  }
};
for (const [key, v] of Object.entries(botTask171)) pages[key] = Object.assign(pages[key] || {}, v);
{
  const london = pages['after-builders-cleaning/london'];
  const croydon = 'In south London, our page on [after builders cleaning in Croydon](/after-builders-cleaning/croydon/) covers extensions and loft conversions from Purley and Coulsdon up to Crystal Palace.';
  london.introAppend = london.introAppend ? `${london.introAppend} ${croydon}` : croydon;
}

// Bot task 173 (Dana, 25 Dec 2026): new page /after-builders-cleaning/tower-hamlets/.
// ownSeo: Dana's title and meta win over the after builders area pattern for this page only.
const botTask173 = {
  'after-builders-cleaning/tower-hamlets': {
    ownSeo: true,
    title: 'After Builders Clean Tower Hamlets | Dust Free Home',
    metaDescription: 'After builders cleaning in Tower Hamlets, Canary Wharf, Bow and Wapping after flat refurbishments or extensions. Fine plaster dust cleared. Get a quote.',
    h1: 'After Builders Cleaning in Tower Hamlets',
    quickAnswer: 'SN Cleaning Services delivers thorough after builders cleaning across Tower Hamlets, including Canary Wharf, Bow, Bethnal Green, Wapping, Limehouse, Poplar and Mile End. Whether you have just finished a riverside flat refurbishment, a new kitchen or bathroom fit, or a Victorian terrace extension in E1, E2, E3 or E14, our own trained, insured and DBS checked team clears fine plaster dust and builders residue properly.',
    localHeading: 'Tower Hamlets areas and postcodes we cover'
  }
};
for (const [key, v] of Object.entries(botTask173)) pages[key] = Object.assign(pages[key] || {}, v);
{
  const london = pages['after-builders-cleaning/london'];
  const th = 'In east London, see our page on [after builders cleaning in Tower Hamlets](/after-builders-cleaning/tower-hamlets/), covering Canary Wharf, Wapping, Bow and Bethnal Green.';
  london.introAppend = london.introAppend ? `${london.introAppend} ${th}` : th;
}

// Bot task 182 (Dana, 25 Dec 2026, KPIs task dcc0ede85eb6): new page /after-builders-cleaning/haringey/.
// ownSeo: Dana's title and meta win over the after builders area pattern for this page only.
const botTask182 = {
  'after-builders-cleaning/haringey': {
    ownSeo: true,
    title: 'After Builders Clean Haringey | Dust Free Home',
    metaDescription: 'After builders cleaning in Haringey, including Wood Green, Tottenham and Crouch End, after extensions or loft work. Fine plaster dust cleared. Get a quote.',
    h1: 'After Builders Cleaning in Haringey',
    quickAnswer: 'SN Cleaning Services delivers thorough after builders cleaning across Haringey, including Wood Green, Tottenham, Crouch End, Hornsey, Muswell Hill and Harringay. Whether you have just completed a kitchen extension, a loft conversion or a flat refurbishment in N4, N6, N8, N10, N15, N17 or N22, our own trained, insured and DBS checked team clears fine plaster dust and builders residue properly.',
    localHeading: 'Haringey areas and postcodes we cover'
  }
};
for (const [key, v] of Object.entries(botTask182)) pages[key] = Object.assign(pages[key] || {}, v);
{
  const london = pages['after-builders-cleaning/london'];
  const har = 'In north London, see our page on [after builders cleaning in Haringey](/after-builders-cleaning/haringey/), covering Wood Green, Tottenham, Crouch End and Muswell Hill.';
  london.introAppend = london.introAppend ? `${london.introAppend} ${har}` : har;
}

// Bot task 180 (Dana, 25 Dec 2026, KPIs task c50df25e9f29): new town page /end-of-tenancy-cleaning/sydenham/
// (Sydenham is a town under Lewisham in coverage_regions; the URL stays top level like East Ham and Beckton).
// ownSeo: Dana's meta wins over the end of tenancy area pattern for this page only.
// The Lewisham and London pages each get one sentence linking to it, added to the end of any existing introAppend.
const botTask180 = {
  'end-of-tenancy-cleaning/sydenham': {
    ownSeo: true,
    title: 'End of Tenancy Clean Sydenham | Inspection Ready',
    metaDescription: 'End of tenancy cleaning in Sydenham SE26 for flats and houses. Your whole home cleaned, including the oven and bathrooms, ready for inspection. Get a quote.',
    h1: 'End of Tenancy Cleaning in Sydenham',
    quickAnswer: 'SN Cleaning Services provides end of tenancy cleaning in Sydenham, SE26, in the London Borough of Lewisham. Handing back the keys is easier when someone else does the scrubbing. Our own trained, insured and DBS checked team cleans every room top to bottom, including the kitchen, oven and bathrooms, so the home is ready for the inspection.',
    localHeading: 'Sydenham and nearby postcodes'
  }
};
for (const [key, v] of Object.entries(botTask180)) pages[key] = Object.assign(pages[key] || {}, v);
{
  const add = (key, line) => {
    const p = pages[key] = pages[key] || {};
    p.introAppend = p.introAppend ? `${p.introAppend} ${line}` : line;
  };
  add('end-of-tenancy-cleaning/lewisham', 'Moving out near Sydenham station or Lower Sydenham? Our page on [end of tenancy cleaning in Sydenham](/end-of-tenancy-cleaning/sydenham/) covers SE26 in more detail.');
  add('end-of-tenancy-cleaning/london', 'In south east London, see our page on [end of tenancy cleaning in Sydenham](/end-of-tenancy-cleaning/sydenham/), next to Forest Hill and Crystal Palace.');
}

// Bot task 181 (Dana, 25 Dec 2026): new page /end-of-tenancy-cleaning/wood-green/ (Wood Green, N22, town under Haringey).
// ownSeo: Dana's meta wins over the end of tenancy area pattern for this page only. The Haringey and London pages link to it.
const botTask181 = {
  'end-of-tenancy-cleaning/wood-green': {
    ownSeo: true,
    title: 'End of Tenancy Clean Wood Green | Inspection Ready',
    metaDescription: 'End of tenancy cleaning in Wood Green N22 for flats and houses. Your whole home cleaned for inspection, including the oven and bathrooms. Get a quote.',
    h1: 'End of Tenancy Cleaning in Wood Green',
    quickAnswer: 'SN Cleaning Services provides end of tenancy cleaning in Wood Green, N22, in the London Borough of Haringey. Handing back the keys is easier when someone else does the scrubbing. Our own trained, insured and DBS checked team cleans every room top to bottom, including the kitchen, oven and bathrooms, so the home is ready for the inspection.',
    localHeading: 'Wood Green and nearby postcodes'
  }
};
for (const [key, v] of Object.entries(botTask181)) pages[key] = Object.assign(pages[key] || {}, v);
{
  const addIntro = (key, sentence) => {
    const p = pages[key] = pages[key] || {};
    p.introAppend = p.introAppend ? `${p.introAppend} ${sentence}` : sentence;
  };
  addIntro('end-of-tenancy-cleaning/haringey', 'For the Noel Park estate and the streets around Wood Green High Road, see our page on [end of tenancy cleaning in Wood Green](/end-of-tenancy-cleaning/wood-green/).');
  addIntro('end-of-tenancy-cleaning/london', 'In north London, our page on [end of tenancy cleaning in Wood Green](/end-of-tenancy-cleaning/wood-green/) covers Wood Green, Noel Park and Bounds Green in N22.');
}

// Bot task 186 (Dana, 25 Dec 2026): new page /end-of-tenancy-cleaning/south-kensington/ (South Kensington, SW7, town under Kensington and Chelsea).
// ownSeo: Dana's meta wins over the end of tenancy area pattern for this page only. The Kensington and Chelsea and London pages link to it.
const botTask186 = {
  'end-of-tenancy-cleaning/south-kensington': {
    ownSeo: true,
    title: 'End of Tenancy Clean South Kensington | Inspection Ready',
    metaDescription: 'End of tenancy cleaning in South Kensington SW7 for flats and houses. Your whole home cleaned, including the oven and bathrooms, ready for inspection.',
    h1: 'End of Tenancy Cleaning in South Kensington',
    quickAnswer: 'SN Cleaning Services provides end of tenancy cleaning in South Kensington, SW7, in the Royal Borough of Kensington and Chelsea. Handing back the keys is easier when someone else does the scrubbing. Our own trained, insured and DBS checked team cleans every room top to bottom, including the kitchen, oven and bathrooms, so the home is ready for the inspection.',
    localHeading: 'South Kensington and nearby postcodes'
  }
};
for (const [key, v] of Object.entries(botTask186)) pages[key] = Object.assign(pages[key] || {}, v);
{
  const addIntro = (key, sentence) => {
    const p = pages[key] = pages[key] || {};
    p.introAppend = p.introAppend ? `${p.introAppend} ${sentence}` : sentence;
  };
  addIntro('end-of-tenancy-cleaning/kensington-and-chelsea', 'For the stucco terraces and mansion flats around the museums in SW7, see our page on [end of tenancy cleaning in South Kensington](/end-of-tenancy-cleaning/south-kensington/).');
  addIntro('end-of-tenancy-cleaning/london', 'In west London, our page on [end of tenancy cleaning in South Kensington](/end-of-tenancy-cleaning/south-kensington/) covers SW7 and the streets near Chelsea, Knightsbridge and Earl\'s Court.');
}

// Bot task 189 (Dana, 25 Dec 2026): new page /deep-house-cleaning/south-kensington/ (South Kensington, SW7, town under Kensington and Chelsea).
// ownSeo: Dana's title and meta win over the deep house cleaning area pattern for this page only. The borough deep cleaning page links to it.
const botTask189 = {
  'deep-house-cleaning/south-kensington': {
    ownSeo: true,
    title: 'Deep House Clean South Kensington | Every Corner Done',
    metaDescription: 'Deep house cleaning in South Kensington SW7 for flats and houses. Grease, limescale and dust cleaned room by room by our own DBS checked team. Get a quote.',
    h1: 'Deep House Cleaning in South Kensington',
    quickAnswer: 'SN Cleaning Services provides deep house cleaning in South Kensington, SW7, in the Royal Borough of Kensington and Chelsea. Our deep clean gives the home you live in a proper reset, from the cornicing down to the skirting boards, done by our own trained, insured and DBS checked cleaners with professional products. If something is missed, we come back within 24 hours.',
    localHeading: 'South Kensington and nearby postcodes'
  }
};
for (const [key, v] of Object.entries(botTask189)) pages[key] = Object.assign(pages[key] || {}, v);
{
  const p = pages['deep-house-cleaning/kensington-and-chelsea'] = pages['deep-house-cleaning/kensington-and-chelsea'] || {};
  const sentence = 'For homes around the museums in SW7, see our page on [deep house cleaning in South Kensington](/deep-house-cleaning/south-kensington/).';
  p.introAppend = p.introAppend ? `${p.introAppend} ${sentence}` : sentence;
}

// Bot task 188 (Dana, 25 Dec 2026, KPIs task d497836af6d2): new page /end-of-tenancy-cleaning/brent-cross/
// (Brent Cross, town under Barnet). ownSeo: Dana's meta wins over the end of tenancy area pattern for this page only.
// The Barnet and Brent pages link to it from their nearby areas list (one link each, nothing else on them changes).
const botTask188 = {
  'end-of-tenancy-cleaning/brent-cross': {
    ownSeo: true,
    title: 'End of Tenancy Clean Brent Cross | Inspection Ready',
    metaDescription: 'End of tenancy cleaning in Brent Cross, Barnet, for flats and houses. Your whole home cleaned, including the oven and bathrooms, ready for inspection.',
    h1: 'End of Tenancy Cleaning in Brent Cross',
    quickAnswer: 'SN Cleaning Services provides end of tenancy cleaning in Brent Cross, in the London Borough of Barnet. Handing back the keys is easier when someone else does the scrubbing. Our own trained, insured and DBS checked team cleans every room top to bottom, including the kitchen, oven and bathrooms, so the home is ready for the inspection.',
    localHeading: 'Brent Cross and nearby areas',
    faqHeading: 'Frequently asked questions about end of tenancy cleaning in Brent Cross',
    ctaHeading: 'Ready to hand back your Brent Cross home?'
  }
};
for (const [key, v] of Object.entries(botTask188)) pages[key] = Object.assign(pages[key] || {}, v);
for (const k of ['end-of-tenancy-cleaning/barnet', 'end-of-tenancy-cleaning/brent']) {
  const list = nearbyFirst[k] = nearbyFirst[k] || [];
  if (!list.includes('brent-cross')) list.unshift('brent-cross');
}

// Bot task 197 (Dana, 25 Dec 2026, KPIs task 1e7d323c24ce): new page /end-of-tenancy-cleaning/south-woodford/
// (South Woodford, E18, town under Redbridge; the URL stays top level). The 301 from /end-of-tenancy-cleaning/redbridge/south-woodford/
// to the Redbridge page stays as it is. ownSeo: Dana's meta wins for this page only. The Redbridge and London pages link to it.
const botTask197 = {
  'end-of-tenancy-cleaning/south-woodford': {
    ownSeo: true,
    title: 'End of Tenancy Clean South Woodford | Inspection Ready',
    metaDescription: 'End of tenancy cleaning in South Woodford E18 for flats and houses. Your whole home cleaned, including the oven and bathrooms, ready for inspection.',
    h1: 'End of Tenancy Cleaning in South Woodford',
    quickAnswer: 'SN Cleaning Services provides end of tenancy cleaning in South Woodford, E18, in the London Borough of Redbridge. Handing back the keys is easier when someone else does the scrubbing. Our own trained, insured and DBS checked team cleans every room top to bottom, including the kitchen, oven and bathrooms, so the home is ready for the inspection.',
    localHeading: 'South Woodford and nearby postcodes',
    faqHeading: 'Frequently asked questions about end of tenancy cleaning in South Woodford',
    ctaHeading: 'Ready to hand back your South Woodford home?'
  }
};
for (const [key, v] of Object.entries(botTask197)) pages[key] = Object.assign(pages[key] || {}, v);
{
  const addIntro = (key, sentence) => {
    const p = pages[key] = pages[key] || {};
    p.introAppend = p.introAppend ? `${p.introAppend} ${sentence}` : sentence;
  };
  addIntro('end-of-tenancy-cleaning/redbridge', 'Moving out near George Lane or South Woodford station? Our page on [end of tenancy cleaning in South Woodford](/end-of-tenancy-cleaning/south-woodford/) covers E18 in more detail.');
  addIntro('end-of-tenancy-cleaning/london', 'In east London, our page on [end of tenancy cleaning in South Woodford](/end-of-tenancy-cleaning/south-woodford/) covers E18, next to Woodford and Woodford Green.');
  const list = nearbyFirst['end-of-tenancy-cleaning/redbridge'] = nearbyFirst['end-of-tenancy-cleaning/redbridge'] || [];
  if (!list.includes('south-woodford')) list.unshift('south-woodford');
}


// Bot task 198 (Dana, 25 Dec 2026, KPIs task e896928245c9): new page /end-of-tenancy-cleaning/vauxhall/
// (Vauxhall, SW8, town under Lambeth). ownSeo: Dana's meta wins over the end of tenancy area pattern for this page only.
// The Lambeth and London pages each get one sentence linking to it; nothing else on them changes.
const botTask198 = {
  'end-of-tenancy-cleaning/vauxhall': {
    ownSeo: true,
    title: 'End of Tenancy Clean Vauxhall | Inspection Ready',
    metaDescription: 'End of tenancy cleaning in Vauxhall SW8 for flats and houses. Your whole home cleaned, including the oven and bathrooms, ready for inspection. Get a quote.',
    h1: 'End of Tenancy Cleaning in Vauxhall',
    quickAnswer: 'SN Cleaning Services provides end of tenancy cleaning in Vauxhall, SW8, in the London Borough of Lambeth. Handing back the keys is easier when someone else does the scrubbing. Our own trained, insured and DBS checked team cleans every room top to bottom, including the kitchen, oven and bathrooms, so the home is ready for the inspection.',
    localHeading: 'Vauxhall and nearby postcodes',
    faqHeading: 'Frequently asked questions about end of tenancy cleaning in Vauxhall',
    ctaHeading: 'Ready to hand back your Vauxhall home?'
  }
};
for (const [key, v] of Object.entries(botTask198)) pages[key] = Object.assign(pages[key] || {}, v);
{
  const addIntro = (key, sentence) => {
    const p = pages[key] = pages[key] || {};
    p.introAppend = p.introAppend ? `${p.introAppend} ${sentence}` : sentence;
  };
  addIntro('end-of-tenancy-cleaning/lambeth', 'Moving out of a flat near Vauxhall station or St George Wharf? See our page on [end of tenancy cleaning in Vauxhall](/end-of-tenancy-cleaning/vauxhall/) for SW8.');
  addIntro('end-of-tenancy-cleaning/london', 'South of the river, our page on [end of tenancy cleaning in Vauxhall](/end-of-tenancy-cleaning/vauxhall/) covers Vauxhall in SW8.');
}

// Bot task 195 (Dana, 25 Dec 2026, KPIs task a941e2139b69): new page /end-of-tenancy-cleaning/greenford/
// (Greenford, UB6, town under Ealing). ownSeo: Dana's meta wins over the end of tenancy area pattern for this page only.
// The Ealing page lists Greenford first in its nearby areas; the London page gets one intro sentence with the link.
const botTask195 = {
  'end-of-tenancy-cleaning/greenford': {
    ownSeo: true,
    title: 'End of Tenancy Clean Greenford | Inspection Ready',
    metaDescription: 'End of tenancy cleaning in Greenford UB6 for flats and houses. Your whole home cleaned, including the oven and bathrooms, ready for inspection. Get a quote.',
    h1: 'End of Tenancy Cleaning in Greenford',
    quickAnswer: 'SN Cleaning Services provides end of tenancy cleaning in Greenford, UB6, in the London Borough of Ealing. Handing back the keys is easier when someone else does the scrubbing. Our own trained, insured and DBS checked team cleans every room top to bottom, including the kitchen, oven and bathrooms, so the home is ready for the inspection.',
    localHeading: 'Greenford and nearby postcodes',
    faqHeading: 'Frequently asked questions about end of tenancy cleaning in Greenford',
    ctaHeading: 'Ready to hand back your Greenford home?'
  }
};
for (const [key, v] of Object.entries(botTask195)) pages[key] = Object.assign(pages[key] || {}, v);
{
  const list = nearbyFirst['end-of-tenancy-cleaning/ealing'] = nearbyFirst['end-of-tenancy-cleaning/ealing'] || [];
  if (!list.includes('greenford')) list.unshift('greenford');
  const p = pages['end-of-tenancy-cleaning/london'] = pages['end-of-tenancy-cleaning/london'] || {};
  const sentence = 'In the London Borough of Ealing, our page on [end of tenancy cleaning in Greenford](/end-of-tenancy-cleaning/greenford/) covers UB6, next to Perivale and Northolt.';
  p.introAppend = p.introAppend ? `${p.introAppend} ${sentence}` : sentence;
}

// Bot task 196 (Dana, 25 Dec 2026, KPIs task 5d1d9280df82): new page /after-builders-cleaning/poplar/
// (Poplar, E14, town under Tower Hamlets). ownSeo: Dana's title and meta win over the after builders area pattern for this page only.
// The Tower Hamlets page lists it first in its nearby areas; nothing else on that page changes.
const botTask196 = {
  'after-builders-cleaning/poplar': {
    ownSeo: true,
    title: 'After Builders Clean Poplar | Dust Free Home',
    metaDescription: 'After builders cleaning in Poplar E14, Tower Hamlets, after extensions or flat refurbishments. Fine plaster dust cleared from every room. Get a quote.',
    h1: 'After Builders Cleaning in Poplar',
    quickAnswer: 'SN Cleaning Services delivers thorough after builders cleaning in Poplar, E14, in the London Borough of Tower Hamlets. Whether you have just completed a kitchen extension, a loft conversion or a flat refurbishment, our own trained, insured and DBS checked team clears fine plaster dust and builders residue properly.',
    localHeading: 'Poplar and nearby areas we cover',
    faqHeading: 'Frequently asked questions about after builders cleaning in Poplar',
    ctaHeading: 'Ready to enjoy your newly renovated Poplar home?'
  }
};
for (const [key, v] of Object.entries(botTask196)) pages[key] = Object.assign(pages[key] || {}, v);
{
  const list = nearbyFirst['after-builders-cleaning/tower-hamlets'] = nearbyFirst['after-builders-cleaning/tower-hamlets'] || [];
  if (!list.includes('poplar')) list.unshift('poplar');
}

// Bot task 163 (Dana, 25 Dec 2026): /cleaner-for-a-day/essex/ is pinned in data/cleaner-for-a-day-essex.js and rendered
// by its own view; these lines keep the same title, meta, H1 and lead here for anything that reads the overrides.
{
  const cfdEssex = require('./cleaner-for-a-day-essex');
  pages[cfdEssex.KEY] = { title: cfdEssex.title, metaDescription: cfdEssex.metaDescription, h1: cfdEssex.h1, quickAnswer: cfdEssex.lead };
}

const shortMetas = require('./short-metas');
for (const [key, metaDescription] of Object.entries(shortMetas)) {
  if (!pages[key]) pages[key] = {};
  if (!pages[key].metaDescription || pages[key].metaDescription.length > 155) pages[key].metaDescription = metaDescription;
}

// Mike the Marketing Manager, weekly plan 28 Dec 2026, task 3: "deep cleaning kensington" (position 18.7).
// ownSeo: this title and meta win over the deep house cleaning area pattern for this page only.
// scopeBlock: the direct answer block shown right under the hero (views/area-v2.ejs). editedOn: the page's visible date.
// Prices from data/prices.js (from £27 per hour) and the Dilvon Deep Cleaning form (3 hour minimum when occupied, empty homes priced by size from £179).
Object.assign(pages['deep-house-cleaning/kensington-and-chelsea'] = pages['deep-house-cleaning/kensington-and-chelsea'] || {}, {
  ownSeo: true,
  title: 'Deep Cleaning Kensington and Chelsea | Every Corner Done',
  metaDescription: 'Deep cleaning in Kensington, South Kensington and Chelsea (SW7, SW3, W8, W11). Our own DBS checked team tackles grease, limescale and corners. Book now.',
  h1: 'Deep Cleaning in Kensington and Chelsea',
  editedOn: '2026-12-28',
  scopeBlock: {
    heading: 'What our deep cleaning covers in Kensington and Chelsea',
    answer: "SN Cleaning Services deep cleans mansion flats, stucco townhouses and mews homes across Kensington, South Kensington, Chelsea, Knightsbridge, Earl's Court and Notting Hill, in SW7, SW3, SW5, W8 and W11. Our own trained, DBS checked team works through every room and gets to the places a regular clean leaves for another day.",
    listHeading: 'What a regular clean usually leaves behind',
    points: [
      'Under the sofa and the cushions, with small furniture moved and put back',
      'Behind and on top of the radiators',
      'Skirting boards, door frames and light switches',
      'Grout, and limescale on taps, tiles and shower screens',
      'Grease on the hob, extractor, splashback and cupboard fronts'
    ],
    priceHeading: 'How the price works',
    price: [
      'For a home you live in, deep cleaning is booked by the hour, from £27 per hour with a 3 hour minimum.',
      'An empty property is priced by its size instead, from £179.',
      'Get a Free Quote at the top of the page shows the exact price for your home.'
    ]
  }
});

// Mike the Marketing Manager, weekly plan 28 Dec 2026, task 1: "after builders cleaning hammersmith" (position 6.5, 0 clicks).
// ownSeo: this title and meta win over the after builders area pattern (lib/after-builders-seo.js) for this page only.
// scopeBlock: the direct answer block under the hero (views/area-v2.ejs). editedOn: the page's visible date.
// Price: the one from price in data/prices.js; the exact price comes from the Dilvon form.
Object.assign(pages['after-builders-cleaning/hammersmith-and-fulham'] = pages['after-builders-cleaning/hammersmith-and-fulham'] || {}, {
  ownSeo: true,
  title: 'After Builders Cleaning Hammersmith | Dust and Paint Cleared',
  metaDescription: 'After builders cleaning in Hammersmith and Fulham (W6, SW6, W12, W14). Our own DBS checked team clears plaster dust and paint. Urgent cleans available.',
  h1: 'After Builders Cleaning in Hammersmith and Fulham',
  leadFirst: 'SN Cleaning Services provides after builders cleaning in Hammersmith and Fulham from £179.',
  leadKeepOriginal: false,
  editedOn: '2026-12-28',
  scopeBlock: {
    heading: 'What our after builders clean covers in Hammersmith and Fulham',
    answer: "SN Cleaning Services cleans up after building work in Victorian terraces, mansion flats and homes with a new loft extension across Hammersmith, Fulham, Brook Green, Shepherd's Bush and Parsons Green, in W6, SW6, W12 and W14. Our own trained, insured and DBS checked team clears the fine dust from every room it reached, not only the rooms the builders worked in.",
    listHeading: 'What the builders usually leave behind',
    points: [
      'Fine plaster dust on ledges, sills and every surface, from the ceiling down',
      'Paint spots on glass, floors and fittings',
      'Grout haze on new tiles',
      'Dust along skirting boards and door frames',
      'Dust inside cupboards and drawers, where it settles even with the doors shut'
    ],
    priceHeading: 'How the price works',
    price: [
      'After builders cleaning starts from £179.',
      'Your price depends on the size of the home and the work that was done.',
      'Get a Free Quote at the top of the page shows the exact price for your home.'
    ]
  }
});

// Mike the Marketing Manager, weekly plan 28 Dec 2026, task 4: "deep cleaning services enfield" (40 impressions, position 21.9).
// ownSeo: this title and meta win over the deep cleaning area pattern for this page only. scopeBlock: the direct answer
// block under the hero. editedOn: the page's visible date. Prices: data/prices.js and the Dilvon deep cleaning form
// (3 hour minimum on the hourly form; empty properties from £179 on the property based form).
Object.assign(pages['deep-house-cleaning/enfield'] = pages['deep-house-cleaning/enfield'] || {}, {
  ownSeo: true,
  title: 'Deep Cleaning Services Enfield | 5 Star Rated',
  metaDescription: 'Deep cleaning services in Enfield, Winchmore Hill, Southgate and Palmers Green (EN1, EN2, N21). Own DBS checked team, urgent cleans. Get a quote.',
  h1: 'Deep Cleaning Services in Enfield',
  leadFirst: 'SN Cleaning Services provides deep cleaning services in Enfield, covering homes from EN1 to N21.',
  editedOn: '2026-12-28',
  scopeBlock: {
    heading: 'What is included in our Enfield deep clean',
    answer: 'SN Cleaning Services deep cleans flats and houses in Enfield Town, Winchmore Hill, Southgate, Palmers Green, Oakwood and Bush Hill Park, across EN1, EN2, EN3, N13, N14 and N21. Our own trained, DBS checked team works through your home from top to bottom and does the bits you would normally have to point out.',
    listHeading: 'Room by room',
    points: [
      'Kitchen degreased: hob, extractor, splashback and cupboard fronts',
      'Bathroom descaled: taps, tiles, grout and the shower screen',
      'Skirting boards, door frames and light switches washed',
      'Internal windowsills and glass wiped clean',
      'Behind furniture and under the sofa, with small furniture moved and put back'
    ],
    priceHeading: 'How the price works',
    price: [
      'For a home you live in, deep cleaning is booked by the hour, from £27 per hour with a 3 hour minimum.',
      'An empty property is priced by its size instead, from £179.',
      'Get a Free Quote at the top of the page shows the exact price for your home.'
    ]
  }
});

// Weekly plan 28 Dec 2026, task 2 of 7: "after builders cleaning richmond" (position 9.4, 179 impressions, 0 clicks).
// ownSeo: this title and meta win over the after builders area pattern and the older Richmond metas above, for this page only.
// scopeBlock: the direct answer block under the hero (views/area-v2.ejs). editedOn: the page's visible date and sitemap lastmod.
// Price: the one from price in data/prices.js; hourly booking for lived in homes as on /after-builders-cleaning/prices/.
Object.assign(pages['after-builders-cleaning/richmond'] = pages['after-builders-cleaning/richmond'] || {}, {
  ownSeo: true,
  title: 'After Builders Cleaning Richmond | 5 Star Rated',
  metaDescription: 'After builders cleaning in Richmond, Twickenham, Kew and Barnes (TW9, TW10). Our own DBS checked team clears plaster dust and paint. Get a free quote.',
  h1: 'After Builders Cleaning in Richmond upon Thames',
  editedOn: '2026-12-28',
  scopeBlock: {
    heading: 'How our after builders clean works in Richmond',
    answer: 'SN Cleaning Services sends its own trained, insured and DBS checked cleaners in once the builders have gone. We clear the fine builders dust, paint splashes, adhesive and plaster residue left in period homes, kitchen extensions and loft conversions across Richmond, Kew, Barnes, Twickenham and Teddington, in TW9, TW10, TW1, TW11 and SW13.',
    listHeading: 'What we clear after the work',
    points: [
      'Fine builders dust on every surface, from the ceiling down, lifted with HEPA filtered vacuums',
      'Paint splashes on glass, floors and new fittings',
      'Adhesive and sticker residue on new windows, tiles and units',
      'Plaster residue along skirting boards, sills and door frames',
      'Dust inside cupboards and drawers, where it settles even with the doors shut'
    ],
    priceHeading: 'How the price works',
    price: [
      'An empty property is priced by its size, from £179.',
      'If you live in the home and only one room or area was done, you book our cleaners by the hour.',
      'Get a Free Quote at the top of the page shows the exact price for your home.'
    ]
  }
});


// Mike the Marketing Manager, weekly plan 28 Dec 2026, task 5: "deep cleaning brentwood" plus two cannibalisation fixes.
// Brentwood: ownSeo (wins over the deep house cleaning area pattern), H1 and a scopeBlock answer under the hero.
// Prices from data/prices.js (from £27 per hour) and the Dilvon Deep Cleaning form (empty homes priced by size from £179).
// Basildon and Brent: one contextual link each to the page that should own the query
// ("cleaners basildon" to domestic, "end of tenancy cleaning brent" to end of tenancy). editedOn: the page's visible date.
Object.assign(pages['deep-house-cleaning/essex/brentwood'] = pages['deep-house-cleaning/essex/brentwood'] || {}, {
  ownSeo: true,
  title: 'Deep Cleaning Brentwood, Essex | 5 Star Rated',
  metaDescription: 'Deep cleaning in Brentwood, Shenfield, Warley and Hutton (CM13, CM14, CM15). Our own DBS checked team based in Brentwood. Urgent cleans. Get a quote.',
  h1: 'Deep Cleaning in Brentwood, Essex',
  leadFirst: 'SN Cleaning Services provides deep cleaning in Brentwood, Shenfield and Hutton from £27 an hour.',
  leadKeepOriginal: false,
  editedOn: '2026-12-28',
  scopeBlock: {
    heading: 'What our deep cleaning covers in Brentwood',
    answer: 'SN Cleaning Services does one off deep cleans in Brentwood town centre, Shenfield, Warley, Hutton, Pilgrims Hatch and Ingrave, across CM13, CM14 and CM15. Our office is on Shenfield Road, so our own trained, DBS checked cleaners are close by, and they work through every room to reach the places a weekly tidy skips.',
    listHeading: 'What a deep clean gets to',
    points: [
      'Behind and under furniture, with small pieces moved and put back',
      'Under the sofa and the cushions',
      'Skirting boards, door frames and light switches',
      'Grout, and limescale on taps, tiles and shower screens',
      'Grease on the hob, extractor, splashback and cupboard fronts'
    ],
    priceHeading: 'How the price works',
    price: [
      'For a home you live in, deep cleaning is booked by the hour, from £27 per hour.',
      'An empty property is priced by its size instead, from £179.',
      'Get a Free Quote at the top of the page shows the exact price for your home.'
    ]
  }
});
Object.assign(pages['deep-house-cleaning/basildon'] = pages['deep-house-cleaning/basildon'] || {}, {
  introAppend: 'Looking for regular weekly or fortnightly home cleaners instead? See our [domestic cleaning in Basildon](/domestic-cleaning/basildon/) page.',
  editedOn: '2026-12-28'
});
Object.assign(pages['deep-house-cleaning/brent'] = pages['deep-house-cleaning/brent'] || {}, {
  introAppend: 'Moving out of a rented home? Book our [end of tenancy cleaning in Brent](/end-of-tenancy-cleaning/brent/) for a full check out clean against your inventory.',
  editedOn: '2026-12-28'
});

// Dana, task 7be1041dfa9e (1 Jan 2027, Islington part only): a direct answer under the hero for
// "end of tenancy cleaning islington". Heading and paragraph only (no cards). The title is in
// lib/area-seo-patterns.js PAGE_TITLES, so the pattern meta and the H1 stay as they are.
// The guarantee wording is the hero's own line, word for word. editedOn: visible date and sitemap lastmod.
Object.assign(pages['end-of-tenancy-cleaning/islington'] = pages['end-of-tenancy-cleaning/islington'] || {}, {
  editedOn: '2027-01-01',
  scopeBlock: {
    heading: 'End of tenancy cleaning in Islington by our own team',
    answer: 'SN Cleaning Services sends its own trained, DBS checked cleaners to end of tenancy cleans across Islington, from Angel and Barnsbury to Canonbury and Highbury. They clean the whole empty home, including the kitchen, oven and bathrooms, working against your check in report so it is ready for the inspection. You get a deposit back guarantee, a 7 day re clean and easy online booking.'
  }
});

// Dana, KPIs task f922e7f9a0c5 (1 Jan 2027): a direct answer under the hero for "domestic cleaning essex".
// Heading and paragraph only (no cards). The 24 hour re clean matches the hero line. editedOn: visible date and sitemap lastmod.
Object.assign(pages['domestic-cleaning/essex'] = pages['domestic-cleaning/essex'] || {}, {
  editedOn: '2027-01-01',
  scopeBlock: {
    heading: 'Regular home cleaning across Essex',
    answer: 'SN Cleaning Services sends its own trained, insured and DBS checked cleaners to homes across Essex, from Brentwood, Shenfield and Billericay to Chelmsford, Basildon and Southend. Book weekly, fortnightly or a one off visit, and your cleaner works to the same checklist in the kitchen, bathrooms, bedrooms and living areas. Regular cleaning starts from £23 an hour, and if anything is missed, tell us within 24 hours and we come back to put it right.'
  }
});

// Dana, task 7bb9ece36dd4 (2 Jan 2027): a direct answer under the hero for "who offers Airbnb cleaning in Southend on Sea".
// Heading and paragraph only, no price (the page's price answer stays as it is). editedOn: visible date and sitemap lastmod.
Object.assign(pages['airbnb-cleaning/southend-on-sea'] = pages['airbnb-cleaning/southend-on-sea'] || {}, {
  editedOn: '2027-01-02',
  scopeBlock: {
    heading: 'Airbnb cleaning in Southend on Sea by our own team',
    answer: 'SN Cleaning Services sends its own trained, insured and DBS checked cleaners, never subcontractors, to Airbnb homes in Southend on Sea, Westcliff, Clifftown and Thorpe Bay. Between guests we change the linen, make the beds hotel style, reset the bathrooms and kitchen, restock essentials on request and report any damage. We clean at weekends and do urgent cleans when a team is free. If anything is missed, tell us within 24 hours and we come back to put it right.'
  }
});

module.exports = { pages, nearbyFirst, contentExtras };
