// Same day and urgent cleaning pages (Dana's brief, bot tasks 26, 27, 29 and 30, approved by
// Silvia on 8 Dec 2026). Hub /same-day-cleaning/ plus one page per service under it.
// Rendered by views/same-day.ejs with the existing service page components. No prices on
// these pages: they link to the price pages and calculators instead. The timing wording is
// fixed (TIMING) and sits beside Silvia's 28 Nov availability line, which stays everywhere else.
const { SITE_URL } = require('../lib/site-config');

const GO_LIVE = '2026-12-08';
const TIMING = 'Same day cleans when a team is free, and urgent cleans usually within 24 to 48 hours, depending on availability.';
const PHONE = '020 3835 5033';
const TEL = '<a href="tel:02038355033">020 3835 5033</a>';
const WHATSAPP = '<a href="https://wa.me/442038355033" target="_blank" rel="noopener">WhatsApp</a>';
const BOOK_LANDING = 'https://app.sncleaningservices.co.uk/book/sn-cleaning-services/main-landing';

const HUB_PATH = '/same-day-cleaning';
const HUB_NAME = 'Same day cleaning';

// London boroughs and Essex towns named in the llms files (same list, no extra places).
const LONDON_BOROUGHS = [
  'Barking and Dagenham', 'Barnet', 'Bexley', 'Brent', 'Bromley', 'Camden', 'Croydon', 'Ealing', 'Enfield', 'Greenwich',
  'Hackney', 'Hammersmith and Fulham', 'Haringey', 'Harrow', 'Havering', 'Hillingdon', 'Hounslow', 'Islington',
  'Kensington and Chelsea', 'Kingston upon Thames', 'Lambeth', 'Lewisham', 'Merton', 'Newham', 'Redbridge',
  'Richmond upon Thames', 'Southwark', 'Sutton', 'Tower Hamlets', 'Waltham Forest', 'Wandsworth', 'Westminster',
  'the City of London'
];
const ESSEX_TOWNS = [
  'Basildon', 'Benfleet', 'Billericay', 'Brentwood', 'Canvey Island', 'Chelmsford', 'Cranham', 'Emerson Park', 'Gidea Park',
  'Harold Hill', 'Harold Wood', 'Hornchurch', 'Ingatestone', 'Leigh on Sea', 'Rayleigh', 'Romford', 'Shenfield',
  'Southend on Sea', 'Upminster'
];

function listWords(items) {
  if (items.length < 2) return items.join('');
  return items.slice(0, -1).join(', ') + ' and ' + items[items.length - 1];
}

// The eight service pages under the hub, in card order.
const CHILDREN = [
  {
    slug: 'end-of-tenancy-cleaning',
    service: 'end-of-tenancy-cleaning',
    formSlug: 'end-of-tenancy-cleaning',
    name: 'Same day end of tenancy cleaning',
    serviceType: 'Same day end of tenancy cleaning',
    cardLine: 'Keys back soon.',
    title: 'Same Day End of Tenancy Cleaning',
    metaDescription: 'Keys due back soon? Same day cleans when a team is free, and urgent cleans usually within 24 to 48 hours, depending on availability. Call or book online.',
    h1: 'Same Day End of Tenancy Cleaning in London and Essex',
    lead: 'Need an end of tenancy clean at short notice? Same day cleans when a team is free, and urgent cleans usually within 24 to 48 hours, depending on availability. We clean to the checklist letting agents inspect against, with a 7 day re clean on empty homes.',
    sections: [
      {
        h: 'Keys back tomorrow? How a short notice move out clean works',
        p: [
          'Most short notice end of tenancy cleans come from three people: a tenant handing back the keys tomorrow, a landlord with a new tenant moving in, and a letting agent with a check out already booked. In every case the clock is the inspection, so that is what we plan around.',
          'Tell us the postcode, the number of bedrooms and bathrooms, whether the property is furnished or not, and the date and time you need. We tell you whether a team is available. If it is, we clean every room to the inspection checklist and you get a receipt or cleaning certificate for the agent. ' + TIMING + ' Our <a href="/end-of-tenancy-cleaning/">end of tenancy cleaning</a> page explains the full service, and the <a href="/end-of-tenancy-cleaning/faq/">end of tenancy cleaning FAQ</a> answers the detailed questions.'
        ]
      },
      {
        h: 'What we clean to the inspection checklist',
        p: [
          'Agents check the same things every time, so that is where we spend the most time. Inside the oven is cleaned only if you add it when you book. Our <a href="/end-of-tenancy-cleaning-checklist/">end of tenancy cleaning checklist</a> lists every room if you want to see the detail.'
        ],
        list: [
          'Hob, extractor and microwave degreased',
          'Inside the fridge, freezer, and all cupboards and drawers',
          'Bathrooms descaled, with limescale removed from tiles and fittings',
          'Skirting boards, doors, frames, light switches and radiators',
          'Windowsills and internal glass',
          'Carpets vacuumed and hard floors washed'
        ]
      },
      {
        h: 'How long it takes and what to have ready',
        p: [
          'Usually 3 to 6 hours for the team, depending on the size of the property. Have the electricity on, the boiler working for hot water, and the fridge and freezer switched off. The property should be empty of belongings. You do not need to be there if we can get in.',
          'We can collect and return the keys. Tell us about keys when you ask, so we can plan the timing around the agent or the key safe.'
        ]
      },
      {
        h: 'Prices and add ons',
        p: [
          'For every size and add on, see our <a href="/end-of-tenancy-cleaning/prices/">end of tenancy cleaning prices</a> page. The booking form shows your full quote before you confirm.',
          'Inside oven cleaning is an add on only, chosen when you book. Professional carpet cleaning can be added too: carpets are often checked at move out, so see <a href="/same-day-cleaning/carpet-cleaning/">same day carpet cleaning</a> if yours need more than a vacuum. Not included: outside windows and washing whole walls. If the home needs a reset rather than a move out clean, <a href="/same-day-cleaning/deep-cleaning/">same day deep cleaning</a> is the better fit.'
        ]
      },
      {
        h: 'If the agent is not happy',
        p: [
          'Tell us within 7 days through your customer account or on WhatsApp and we come back and re clean anything cleaning related that the agent flagged, free of charge. Our deposit back guarantee covers everything related to the cleaning you booked.',
          'Our show up guarantee: if something outside our control stops the clean on the booked day, it is done within 12 hours or it is free. We clean across <a href="/end-of-tenancy-cleaning/london/">London</a> and <a href="/end-of-tenancy-cleaning/essex/">Essex</a>, and you can reach us through the <a href="/contact/">contact page</a> at any time.'
        ]
      }
    ],
    faqs: [
      { question: 'Can I book an end of tenancy clean for tomorrow?', answer: 'Often, yes. Same day cleans when a team is free, and urgent cleans usually within 24 to 48 hours, depending on availability. Next day slots are often free. Tell us your postcode, the property size and your check out time and we will confirm what we can do.' },
      { question: 'Do you do same day end of tenancy cleaning?', answer: 'Same day cleans when a team is free, and urgent cleans usually within 24 to 48 hours, depending on availability. Call or WhatsApp to check today first. For prices and any add ons, see our end of tenancy cleaning prices page.' },
      { question: 'How long does a short notice end of tenancy clean take?', answer: 'Usually 3 to 6 hours for the team, depending on the size of the property. Tell us your inspection time when you ask, so we can plan the start time around it.' },
      { question: 'Can you clean at the weekend or start early?', answer: 'Yes. We have weekend availability and can start early morning or late afternoon, subject to availability. If your keys are due back that day, ask for the earliest start when you get in touch.' },
      { question: 'What should be ready before the team arrives?', answer: 'Electricity on, the boiler working for hot water, and the fridge and freezer switched off. The property should be empty of belongings. You do not need to be there as long as we can get in.' },
      { question: 'What if the agent is not happy after a rushed clean?', answer: 'Tell us within 7 days through your customer account or on WhatsApp. We come back and re clean anything cleaning related that the agent flagged, free of charge. The deposit back guarantee covers everything related to the cleaning you booked.' },
      { question: 'Is oven cleaning included in a same day end of tenancy clean?', answer: 'No. Oven cleaning is an add on only, and you choose it when you book. Professional carpet cleaning can be added too. The booking form shows your total before you confirm.' }
    ],
    finalTitle: 'Keys due back soon?',
    finalText: 'Tell us the postcode, the size and the time you need. If a team is free we confirm it straight away, and the booking form shows your full quote before you commit.'
  },
  {
    slug: 'deep-cleaning',
    service: 'deep-house-cleaning',
    formSlug: 'deep-house-cleaning',
    name: 'Same day deep cleaning',
    serviceType: 'Same day deep cleaning',
    cardLine: 'A reset before guests or an event.',
    title: 'Same Day Deep Cleaning London',
    metaDescription: 'Guests coming? Same day deep cleans when a team is free, and urgent cleans usually within 24 to 48 hours, depending on availability, in London and Essex.',
    h1: 'Same Day Deep Cleaning in London and Essex',
    lead: 'Need a deep clean at short notice? Same day cleans when a team is free, and urgent cleans usually within 24 to 48 hours, depending on availability. We clean top to bottom, including grout, limescale, skirting boards and behind furniture, with our own DBS checked team.',
    sections: [
      {
        h: 'When a deep clean cannot wait',
        p: [
          'Guests or a family visit this weekend, a party or event, a home that has been left a while, a fresh start before a regular cleaner begins, or a new home you are moving into. These are the same situations our <a href="/deep-house-cleaning/">deep house cleaning</a> page is built around: before an event, after a busy spell, a new season, and before regular cleans.',
          TIMING + ' The sooner you tell us, the more choice of start times we have.'
        ]
      },
      {
        h: 'What a deep clean covers that a regular clean does not',
        p: [
          'A regular visit keeps a tidy home on top. A deep clean goes after what builds up underneath, and inside oven cleaning is an add on only, chosen when you book. It is never a standalone service.'
        ],
        list: [
          'Hob and extractor degreased, and inside the fridge and cupboards on request',
          'Behind and underneath appliances and furniture where accessible',
          'Tiles, grout and fittings descaled, with mould treatment where present',
          'Skirting boards, doors and frames washed, and light switches cleaned',
          'Cobwebs removed, windowsills and internal glass cleaned',
          'Bins emptied and cleaned'
        ]
      },
      {
        h: 'Fit it to the time you have: whole home or just the rooms that matter',
        p: [
          'You can book the whole home or only the rooms that need it most. Kitchens and bathrooms are the most popular, and a smaller scope is easier to fit at short notice.',
          'As a guide, not a quote, our <a href="/house-cleaning-time-calculator/">house cleaning time calculator</a> gives about 5 hours for a well kept 2 bed flat with one bathroom, and about 6.5 hours for a well kept 3 bed house with one bathroom. A home that needs extra attention takes longer.'
        ]
      },
      {
        h: 'How to ask for a same day deep clean',
        p: [
          'Tell us your postcode, the rooms, anything that needs extra attention, and how we get in. Call ' + TEL + ', ' + WHATSAPP + ' us, or use the <a href="/contact/">contact page</a>. The booking form shows your full quote before you confirm, and our <a href="/prices/">prices</a> page explains how deep cleaning is charged.'
        ]
      },
      {
        h: 'After the clean',
        p: [
          'A home you live in has a 24 hour re clean guarantee: tell us within 24 hours and we come back and put it right, free of charge. Products are professional, and pet and child safe as standard.',
          'Want the room by room list? See our <a href="/deep-cleaning-checklist/">deep cleaning checklist</a>. Once the reset is done, many customers keep it that way with <a href="/same-day-cleaning/domestic-cleaning/">same day domestic cleaning</a> or a regular visit. Moving out rather than settling in? That is a job for <a href="/same-day-cleaning/end-of-tenancy-cleaning/">same day end of tenancy cleaning</a>. We cover <a href="/deep-house-cleaning/london/">London</a> and <a href="/deep-house-cleaning/essex/">Essex</a>.'
        ]
      }
    ],
    faqs: [
      { question: 'Can I get a deep clean tomorrow?', answer: 'Often, yes. Same day cleans when a team is free, and urgent cleans usually within 24 to 48 hours, depending on availability. Next day slots are often free. Tell us your postcode, the rooms and your preferred start time and we will confirm.' },
      { question: 'Do you do same day deep cleaning?', answer: 'Yes, when a team is available. Call or WhatsApp with your postcode and what needs doing so we can check today. A smaller scope, such as the kitchen and bathrooms, is easier to fit at short notice.' },
      { question: 'How long does a deep clean take?', answer: 'Our time calculator guides about 5 hours for a well kept 2 bed flat with one bathroom and about 6.5 hours for a well kept 3 bed house with one bathroom. These are guides, not quotes. The booking form shows your full quote.' },
      { question: 'Can you deep clean only the kitchen and bathrooms?', answer: 'Yes. You can book a deep clean for the whole home or only the rooms that need it. Kitchens and bathrooms are the most popular choices, and you say which when you book.' },
      { question: 'Is the oven included in a deep clean?', answer: 'No. Inside oven cleaning is an add on only, not part of the standard deep clean. You choose it, or no oven, when you book, and the booking form shows the add on in your quote before you confirm.' },
      { question: 'What is the difference between a deep clean and a regular clean?', answer: 'A regular clean keeps a tidy home on top. A deep clean goes further: grout, limescale, skirting boards, behind furniture and the edges where dust collects, and it takes longer.' }
    ],
    finalTitle: 'Need the home reset before the weekend?',
    finalText: 'Tell us the rooms and your postcode. If a team is free we confirm the start time, and the booking form shows your full quote before you commit.'
  },
  {
    slug: 'carpet-cleaning',
    service: 'carpet-cleaning-services',
    formSlug: 'carpet-cleaning-services',
    name: 'Same day carpet cleaning',
    serviceType: 'Same day carpet cleaning',
    cardLine: 'A spill, pets, or carpets checked at move out.',
    title: 'Same Day Carpet Cleaning London',
    metaDescription: 'Spill, pets or a move out check? Same day carpet cleans when a team is free, and urgent cleans usually within 24 to 48 hours, depending on availability.',
    h1: 'Same Day Carpet Cleaning in London and Essex',
    lead: 'Same day cleans when a team is free, and urgent cleans usually within 24 to 48 hours, depending on availability. We offer same day carpet cleaning in London and Essex. We check the carpet first, pre treat stains and use a fast dry method, so most carpets can be walked on within a few hours.',
    sections: [
      {
        h: 'When carpets need cleaning fast',
        p: [
          'A spill or pet accident before guests arrive, carpets about to be checked at an <a href="/same-day-cleaning/end-of-tenancy-cleaning/">end of tenancy inspection</a>, a rental between tenants, or a home you are moving into and want fresh before the furniture goes down. Our <a href="/carpet-cleaning-services/">carpet cleaning</a> page covers the full service across <a href="/carpet-cleaning-services/london/">London</a> and <a href="/carpet-cleaning-services/essex/">Essex</a>.',
          TIMING + ' Call ' + TEL + ' or ' + WHATSAPP + ' us with your postcode, the rooms and any stains, and we tell you what we can do.'
        ]
      },
      {
        h: 'What happens on the day',
        p: ['The same steps as every carpet clean we do, just booked at shorter notice.'],
        list: [
          'Pre inspection of the carpet type and condition',
          'Pre treatment of visible stains',
          'Vacuum to remove loose dirt and debris',
          'Hot water extraction or dry clean, whichever suits the carpet',
          'Full fibre deep clean across the carpet area',
          'Odour neutralising treatment',
          'Fast dry technique and grooming of the pile',
          'Furniture pads placed to protect the carpet while it dries, on request'
        ]
      },
      {
        h: 'Drying time and planning your day',
        p: [
          'With our fast dry method most carpets can be walked on within a few hours. Full drying can take up to 24 hours depending on the carpet and how well the room is ventilated. Keep pets and young children off until it is fully dry. If you need the room back sooner, ask for an early morning start when you get in touch, or write to us through the <a href="/contact/">contact page</a>.'
        ]
      },
      {
        h: 'Rooms, stairs and rugs',
        p: [
          'You can book one room or the whole property. Stairs, rugs and runners can be added in the booking form. See how carpet cleaning is priced with our <a href="/carpet-cleaning-cost-calculator/">carpet cleaning cost calculator</a>.',
          'The same visit can take in a sofa or a bed: see <a href="/same-day-cleaning/upholstery-cleaning/">same day sofa and upholstery cleaning</a> and <a href="/same-day-cleaning/mattress-cleaning/">same day mattress cleaning</a>.'
        ]
      }
    ],
    faqs: [
      { question: 'Can you clean my carpets today or tomorrow?', answer: 'Same day cleans when a team is free, and urgent cleans usually within 24 to 48 hours, depending on availability. Call or WhatsApp with your postcode, the rooms and any stains, and we will tell you what we can do.' },
      { question: 'How long do carpets take to dry after a short notice clean?', answer: 'With our fast dry method most carpets can be walked on within a few hours. Full drying can take up to 24 hours depending on the carpet and how well the room is ventilated.' },
      { question: 'Can I book one room, or stairs and rugs too?', answer: 'Yes. You can book one room or the whole property, and stairs, rugs and runners can be added in the booking form.' },
      { question: 'Can you remove a fresh spill or an old stain?', answer: 'We can significantly improve most stains. Very old or previously treated stains may not lift completely, and we give an honest assessment before starting.' },
      { question: 'Can I add carpet cleaning to a same day end of tenancy clean?', answer: 'Yes. Carpets are often checked at the end of a tenancy, so many customers book carpet cleaning with their end of tenancy clean. Add it as an extra when you get your quote.' },
      { question: 'Are the products safe for pets and children?', answer: 'Yes, our products are pet and child safe once the carpet has dried. We recommend keeping pets and young children off until it is fully dry.' }
    ],
    finalTitle: 'A spill before guests?',
    finalText: 'Tell us the rooms, the stains and your postcode. If a team is free we confirm the start, and the booking form shows your full quote before you commit.'
  },
  {
    slug: 'domestic-cleaning',
    service: 'domestic-cleaning',
    formSlug: 'domestic-cleaning',
    name: 'Same day domestic cleaning',
    serviceType: 'Same day domestic cleaning',
    cardLine: 'A one off visit at short notice.',
    title: 'Same Day Domestic Cleaning London',
    metaDescription: 'One off clean at short notice? Same day domestic cleans when a team is free, and urgent cleans usually within 24 to 48 hours, depending on availability.',
    h1: 'Same Day Domestic Cleaning in London and Essex',
    lead: 'Same day cleans when a team is free, and urgent cleans usually within 24 to 48 hours, depending on availability. We offer same day domestic cleaning in London and Essex. Book a one off visit or start a regular clean. Our own insured, DBS checked cleaners bring professional products, with a 3 hour minimum visit.',
    sections: [
      {
        h: 'A cleaner at short notice, for a one off or to start regular visits',
        p: [
          'Guests arriving, a busy few weeks, a regular cleaner who cannot come, or a weekly or fortnightly clean you want to start as soon as possible. Weekly, fortnightly, monthly and one off visits are all available, and our <a href="/domestic-cleaning/">domestic cleaning</a> page explains how each works.',
          TIMING + ' Call ' + TEL + ' or ' + WHATSAPP + ' us with your postcode and how many rooms, and we tell you what is free.'
        ]
      },
      {
        h: 'What a visit covers',
        p: [
          'Every visit works to a checklist, so nothing is left to memory. Inside the oven is an add on only. The full list is on our <a href="/domestic-cleaning-checklist/">domestic cleaning checklist</a>.'
        ],
        list: [
          'Worktops and surfaces wiped, appliance exteriors cleaned',
          'Hob and inside the microwave',
          'Toilet, sink and bath or shower cleaned and disinfected',
          'Dusting of surfaces and skirting boards',
          'Beds made and linen tidied on request',
          'Floors vacuumed and mopped',
          'Any maintenance issues reported, and the home locked up securely on departure'
        ]
      },
      {
        h: 'How booking and access work',
        p: [
          'Cleaning products are provided, and you can choose for us to bring the equipment too, such as the vacuum and mop. You do not need to be home: give us a key, a code or a key safe and we lock up on leaving. To estimate the hours for your home, use the <a href="/house-cleaning-time-calculator/">house cleaning time calculator</a>, or ask us through the <a href="/contact/">contact page</a>.'
        ]
      },
      {
        h: 'The same cleaner, where we can',
        p: [
          'For regular bookings we try to send the same cleaner each time, so they get to know your home. If they are unavailable we send an equally vetted replacement. We have been in business for 12 years and we clean across <a href="/domestic-cleaning/london/">London</a> and <a href="/domestic-cleaning/essex/">Essex</a>.',
          'When a home needs more than a regular clean, start with <a href="/same-day-cleaning/deep-cleaning/">same day deep cleaning</a>. Hosts with a guest on the way should look at <a href="/same-day-cleaning/airbnb-cleaning/">same day Airbnb cleaning</a>.'
        ]
      }
    ],
    faqs: [
      { question: 'Can I book a cleaner for tomorrow?', answer: 'Often, yes. Same day cleans when a team is free, and urgent cleans usually within 24 to 48 hours, depending on availability. Next day slots are often free. Tell us your postcode and how many rooms and we will confirm what is free.' },
      { question: 'Do you do same day domestic cleaning?', answer: 'Same day cleans when a team is free, and urgent cleans usually within 24 to 48 hours, depending on availability. Call or WhatsApp with your postcode and what you need so we can check today.' },
      { question: 'Is there a minimum number of hours?', answer: 'Yes. A visit has a 3 hour minimum. The booking form works out your quote as you go and shows the total before you confirm.' },
      { question: 'Do I need to be home during the clean?', answer: 'No. Many customers give us a key, code or keysafe and go about their day. We follow your access notes and lock up securely when we leave.' },
      { question: 'Do you bring cleaning products and equipment?', answer: 'Our cleaners bring professional products as standard, and you can choose for us to bring the equipment too, such as the vacuum and mop. If you prefer we use yours, tell us when you book.' },
      { question: 'What if I am not happy with the clean?', answer: 'Tell us within 24 hours and we will send a cleaner back to put it right, free of charge. That is our re clean guarantee for homes people live in.' }
    ],
    finalTitle: 'Need a cleaner this week?',
    finalText: 'Tell us your postcode and the rooms. If a cleaner is free we confirm the visit, and the booking form shows your full quote before you commit.'
  },
  {
    slug: 'after-builders-cleaning',
    service: 'after-builders-cleaning',
    formSlug: 'after-builders-cleaning',
    name: 'Same day after builders cleaning',
    serviceType: 'Same day after builders cleaning',
    cardLine: 'The trades have left, the dust has not.',
    title: 'Same Day After Builders Cleaning',
    metaDescription: 'Trades finished and dust everywhere? Same day cleans when a team is free, and urgent cleans usually within 24 to 48 hours, depending on availability.',
    h1: 'Same Day After Builders Cleaning in London and Essex',
    lead: 'Same day cleans when a team is free, and urgent cleans usually within 24 to 48 hours, depending on availability. We offer same day after builders cleaning in London and Essex. Many customers book the day after the last tradesperson leaves. We use HEPA filtered vacuums to lift fine building dust from every surface.',
    sections: [
      {
        h: 'The builders have gone, the dust has not',
        p: [
          'A kitchen extension or new bathroom just finished, a full flat renovation before a handover, a landlord who needs a property ready for new tenants, or a developer with a completion date. Many customers book us for the day after the last tradesperson leaves, so the dust has settled and we can reach every surface. Our <a href="/after-builders-cleaning/">after builders cleaning</a> page covers the full service in <a href="/after-builders-cleaning/london/">London</a> and <a href="/after-builders-cleaning/essex/">Essex</a>.'
        ]
      },
      {
        h: 'What we remove',
        p: ['Large waste removal, such as skips and bulky materials, is arranged separately with a waste removal company. Everything below is part of the clean.'],
        list: [
          'Dust from walls, skirting boards, light fittings, vents and sills',
          'Kitchen and bathroom fixtures, with cabinets and drawers cleaned inside and out',
          'Floors vacuumed and mopped',
          'Internal windows and frames',
          'Paint splashes and tape residue where possible',
          'Packaging and small debris cleared'
        ]
      },
      {
        h: 'Why HEPA filtered vacuums matter',
        p: [
          'Fine building dust settles on every surface and inside cupboards, and a normal clean does not shift it. It just moves. HEPA filtered vacuums and specialist techniques lift it rather than spreading it around, which is why the finish lasts.'
        ]
      },
      {
        h: 'Handover or completion deadline? Tell us first',
        p: [
          'Tell us the deadline when you ask. With enough advance notice we prioritise fixed handover, move in or sale completion dates. For urgent jobs we tell you what we can do. ' + TIMING + ' Call ' + TEL + ', ' + WHATSAPP + ' us or use the <a href="/contact/">contact page</a>.',
          'Doing some of it yourself first? Work through the <a href="/after-builders-cleaning-checklist/">after builders cleaning checklist</a>. Carpets full of dust after the work are a job for <a href="/same-day-cleaning/carpet-cleaning/">same day carpet cleaning</a>, and a lived in home that needs a reset rather than a builders clean suits <a href="/same-day-cleaning/deep-cleaning/">same day deep cleaning</a>.'
        ]
      },
      {
        h: 'How it is priced',
        p: [
          'There are different ways to price an empty home, one room, or cleaners by the day, all set out on our <a href="/after-builders-cleaning/prices/">after builders cleaning prices</a> page. The booking form shows your full quote before you confirm.'
        ]
      }
    ],
    faqs: [
      { question: 'How soon after the builders finish can you clean?', answer: 'As soon as the trades have finished and the space is clear to access. Many customers book us for the day after the last tradesperson leaves. Same day cleans when a team is free, and urgent cleans usually within 24 to 48 hours, depending on availability.' },
      { question: 'Do you do same day after builders cleaning?', answer: 'Yes, when a team is available. Call or WhatsApp with your postcode, the size of the property and the work that was done so we can check today.' },
      { question: 'Can you work to a handover or completion date?', answer: 'Yes. With enough advance notice we prioritise fixed handover, move in or sale completion dates. Tell us the date and time when you ask and we will say what we can do.' },
      { question: 'Can you remove large building waste?', answer: 'We clear general debris and packaging as part of the clean. Large scale waste such as skips and bulky materials is best arranged separately with a waste removal company.' },
      { question: 'How is an after builders clean priced?', answer: 'It depends on the size of the property and the work that was done. See our after builders cleaning prices page, and the booking form shows your full quote.' },
      { question: 'What if dust is left after the clean?', answer: 'Tell us within 7 days if the home is empty, or within 24 hours if somebody lives there. We come back and re clean it free of charge.' }
    ],
    finalTitle: 'Builders just finished?',
    finalText: 'Tell us the postcode, the size of the property and the work that was done. If a team is free we confirm the day, and the booking form shows your full quote before you commit.'
  },
  {
    slug: 'airbnb-cleaning',
    service: 'airbnb-cleaning',
    formSlug: 'airbnb-cleaning',
    name: 'Same day Airbnb cleaning',
    serviceType: 'Same day Airbnb cleaning',
    cardLine: 'Check out and check in on the same day.',
    title: 'Same Day Airbnb Cleaning London',
    metaDescription: 'Guest out, another in? Same day Airbnb turnovers when a team is free, and urgent cleans usually within 24 to 48 hours, depending on availability.',
    h1: 'Same Day Airbnb Cleaning in London and Essex',
    lead: 'Same day check out to check in turnovers are what our Airbnb cleaning is built for, around your guest times. Same day cleans when a team is free, and urgent cleans usually within 24 to 48 hours, depending on availability. Beds are made, bathrooms and kitchens reset, and the property is guest ready.',
    sections: [
      {
        h: 'One guest out, the next one in',
        p: [
          'A same day changeover, a booking that came in late, a guest arriving tomorrow, a property that has stood empty and needs freshening, or a co host who needs cover. Tell us your usual check out and check in times and we plan the clean around them. Our <a href="/airbnb-cleaning/">Airbnb cleaning</a> page covers the full service for hosts in <a href="/airbnb-cleaning/london/">London</a> and <a href="/airbnb-cleaning/essex/">Essex</a>.',
          TIMING + ' Call ' + TEL + ', ' + WHATSAPP + ' us or write through the <a href="/contact/">contact page</a> with your postcode and your guest check in time.'
        ]
      },
      {
        h: 'What a turnover includes',
        p: ['Every turnover covers the whole property, not a quick tidy. We change the bed linen and towels with the fresh ones you leave for us.'],
        list: [
          'Full clean and disinfection of the bathroom, with fresh towels laid out',
          'Kitchen surfaces and appliances wiped, used dishes washed and put away',
          'Beds made with fresh linen, hotel style',
          'Floors vacuumed and mopped, bins emptied and recycling cleared',
          'A check for anything guests left behind, and any damage reported to you',
          'Thermostat and lights reset to your house rules'
        ]
      },
      {
        h: 'Pick the right clean for the situation',
        p: [
          'Four types of visit, all with professional products included: a check in and check out clean, which is the turnover between guests; a mid stay clean while guests are still staying; a refresh clean for a property that has stood empty or had work done; and a deep clean after a long stay. The rates for each are on the <a href="/airbnb-cleaning/">Airbnb cleaning</a> page, and the booking form shows your quote before you confirm.',
          'A long stay that left the place tired may need <a href="/same-day-cleaning/deep-cleaning/">same day deep cleaning</a> first. For your own home rather than a listing, see <a href="/same-day-cleaning/domestic-cleaning/">same day domestic cleaning</a>.'
        ]
      },
      {
        h: 'Proof for your next guest',
        p: [
          'On request we send a photo checklist of the key areas straight after the clean, so you can check before your next guest arrives. Hosts who clean themselves can work through our <a href="/airbnb-turnover-cleaning-checklist/">Airbnb turnover cleaning checklist</a>.'
        ]
      }
    ],
    faqs: [
      { question: 'Can you do a same day Airbnb turnover?', answer: 'Yes. Same day check out to check in turnovers are what this service is built for. Tell us your check out and check in times and we plan the clean around them, subject to a team being available.' },
      { question: 'A guest arrives tomorrow. Can you clean in time?', answer: 'Often, yes. Same day cleans when a team is free, and urgent cleans usually within 24 to 48 hours, depending on availability. Next day slots are often free. Call or WhatsApp with your postcode and your guest check in time and we will confirm.' },
      { question: 'What is the minimum booking?', answer: 'Two hours a visit, per cleaner. The booking form shows the exact hours and your quote before you confirm.' },
      { question: 'Can I get proof the clean was done?', answer: 'Yes. We offer an optional photo checklist covering key areas, sent to you after the clean, so you can check before your next guest arrives.' },
      { question: 'Do you clean several properties for the same host?', answer: 'Yes. We regularly coordinate cleans across several listings for hosts and property managers, and we can plan cleans for several listings together.' },
      { question: 'Which clean suits a property that has stood empty?', answer: 'A refresh clean. We dust, do the floors and wipe down the bathroom and kitchen so the property is fresh and ready for the next guest.' }
    ],
    finalTitle: 'Guest arriving soon?',
    finalText: 'Tell us the postcode, the check out and the check in time. If a team is free we confirm the turnover, and the booking form shows your quote before you commit.'
  },
  {
    slug: 'mattress-cleaning',
    service: 'mattress-cleaning',
    formSlug: 'carpet-cleaning-services',
    name: 'Same day mattress cleaning',
    serviceType: 'Same day mattress cleaning',
    cardLine: 'Stains, odours and dust mites.',
    title: 'Same Day Mattress Cleaning London',
    metaDescription: 'Spill, stain or allergies? Same day mattress cleans when a team is free, and urgent cleans usually within 24 to 48 hours, depending on availability.',
    h1: 'Same Day Mattress Cleaning in London and Essex',
    lead: 'Same day cleans when a team is free, and urgent cleans usually within 24 to 48 hours, depending on availability. We offer same day mattress cleaning in London and Essex. We treat stains and odours and target dust mites, on both sides where the mattress can be turned. Most mattresses are dry within a few hours.',
    sections: [
      {
        h: 'When a mattress cannot wait',
        p: [
          'A spill or accident, a recent illness, an allergy flare up, a child\'s bed, or moving in or out when the mattress may be checked at an end of tenancy inspection. Clean sheets sit on top of a mattress that builds up dust, sweat and spills over time, and a professional clean deals with that at the source. Our <a href="/mattress-cleaning/">mattress cleaning</a> page covers the full service, with a local page for <a href="/mattress-cleaning/essex/">Essex</a>.',
          TIMING + ' Call ' + TEL + ' or ' + WHATSAPP + ' us with your postcode and the mattress size.'
        ]
      },
      {
        h: 'What we do',
        p: ['If your mattress cannot be turned, for example one sided memory foam, tell us and we clean the accessible side thoroughly.'],
        list: [
          'Spot treatment of visible stains',
          'Dust mite treatment across the full surface',
          'Deep sanitising clean on both sides where accessible',
          'Odour neutralising treatment',
          'Fast dry technique, then a final inspection and spot check'
        ]
      },
      {
        h: 'Drying and making the bed up',
        p: [
          'Most mattresses are dry within a few hours with our fast dry technique. Use a protector, or wait the full drying time, before making the bed up. Ask for an early morning start if the bed is needed that night. Products are safe for regular use once fully dry, including on children\'s beds.'
        ]
      },
      {
        h: 'Sizes and booking',
        p: [
          'Mattress cleaning is priced by size, from single to super king. For prices, use our <a href="/carpet-cleaning-cost-calculator/">carpet, sofa and mattress calculator</a>, then choose your size in the booking form and it shows your full quote before you confirm. Questions first? Use the <a href="/contact/">contact page</a>.',
          'The same visit can cover the bedroom carpet or the sofa downstairs: see <a href="/same-day-cleaning/carpet-cleaning/">same day carpet cleaning</a> and <a href="/same-day-cleaning/upholstery-cleaning/">same day sofa and upholstery cleaning</a>.'
        ]
      }
    ],
    faqs: [
      { question: 'Can you clean my mattress today or tomorrow?', answer: 'Same day cleans when a team is free, and urgent cleans usually within 24 to 48 hours, depending on availability. Call or WhatsApp with your postcode and the mattress size and we will tell you what we can do.' },
      { question: 'How long does a mattress take to dry?', answer: 'Most mattresses are dry within a few hours using our fast dry technique. We recommend a protector, or waiting the full drying time, before making the bed up.' },
      { question: 'Can you clean both sides of the mattress?', answer: 'Yes, where the mattress can be safely turned. If yours cannot be turned, such as one sided memory foam, tell us and we clean the accessible side thoroughly.' },
      { question: 'Is mattress cleaning safe for a child\'s bed?', answer: 'Yes. Our products are safe for regular use once fully dry, including on children\'s mattresses.' },
      { question: 'How is mattress cleaning priced?', answer: 'By size, from single to super king. Choose yours in the booking form and it shows your full quote before you confirm.' },
      { question: 'Should I clean a mattress after a spill or illness?', answer: 'Yes, sooner is better. A professional clean treats stains and odours at the source and targets dust mites and allergens. Otherwise once or twice a year keeps it fresh.' }
    ],
    finalTitle: 'Need the bed fresh by tonight?',
    finalText: 'Tell us the mattress size and your postcode. If a team is free we confirm the visit, and the booking form shows your full quote before you commit.'
  },
  {
    slug: 'upholstery-cleaning',
    service: 'upholstery-cleaning',
    formSlug: 'carpet-cleaning-services',
    name: 'Same day sofa and upholstery cleaning',
    serviceType: 'Same day sofa and upholstery cleaning',
    cardLine: 'Fabric sofas, armchairs and dining chairs.',
    title: 'Same Day Sofa Cleaning London',
    metaDescription: 'Sofa stain or guests coming? Same day sofa cleans when a team is free, and urgent cleans usually within 24 to 48 hours, depending on availability.',
    h1: 'Same Day Sofa and Upholstery Cleaning in London and Essex',
    lead: 'Same day cleans when a team is free, and urgent cleans usually within 24 to 48 hours, depending on availability. We offer same day sofa and upholstery cleaning in London and Essex. We clean fabric sofas, armchairs and dining chairs with fabric safe products, testing a hidden area first so colours and textures stay as they are.',
    sections: [
      {
        h: 'When a sofa cannot wait',
        p: [
          'Guests or a party this weekend, a spill on the sofa, dining chairs after a family gathering, or a rental where the furniture is checked at move out. Our <a href="/upholstery-cleaning/">sofa and upholstery cleaning</a> page covers the full service, with a local page for <a href="/upholstery-cleaning/essex/">Essex</a>.',
          TIMING + ' Call ' + TEL + ' or ' + WHATSAPP + ' us with your postcode and the pieces you need cleaned.'
        ]
      },
      {
        h: 'What we can clean',
        p: [
          'This service is for fabric upholstery. For leather, tell us when you book and we advise the right approach. Ask about delicate or antique pieces before the visit.'
        ],
        list: [
          'Sofas: two seaters, three seaters and corner sofas',
          'Armchairs and matching pairs',
          'Dining chair seats and backs',
          'Headboards and curtains'
        ]
      },
      {
        h: 'How a sofa is cleaned',
        p: ['Every piece gets the same care, whatever the notice.'],
        list: [
          'Fabric type identification and a test on a hidden area',
          'Pre treatment of visible stains',
          'Full fabric deep clean with a fabric safe solution',
          'Attention to seams, piping and crevices',
          'Fast dry technique and grooming of the pile where applicable'
        ]
      },
      {
        h: 'Dry time and what to plan',
        p: [
          'Most upholstery is dry enough to sit on within a few hours, with full drying usually complete within 24 hours. Ask for an early morning start if you need the sofa for the evening.'
        ]
      },
      {
        h: 'Priced per item',
        p: [
          'A single chair, a sofa or a whole suite, priced per item. For prices, use our <a href="/carpet-cleaning-cost-calculator/">carpet, sofa and mattress calculator</a>, then add each piece in the booking form and it shows your full quote before you confirm. A home you live in has a 24 hour re clean guarantee. Questions first? Use the <a href="/contact/">contact page</a>.',
          'Carpets and beds can be done on the same visit: see <a href="/same-day-cleaning/carpet-cleaning/">same day carpet cleaning</a> and <a href="/same-day-cleaning/mattress-cleaning/">same day mattress cleaning</a>.'
        ]
      }
    ],
    faqs: [
      { question: 'Can you clean my sofa tomorrow?', answer: 'Often, yes. Same day cleans when a team is free, and urgent cleans usually within 24 to 48 hours, depending on availability. Call or WhatsApp with your postcode and the pieces you need cleaned and we will confirm.' },
      { question: 'How long before I can sit on the sofa again?', answer: 'Most upholstery is dry enough to sit on within a few hours thanks to our fast dry technique, with full drying typically complete within 24 hours.' },
      { question: 'Will cleaning change the colour or texture of my furniture?', answer: 'We test on a hidden area first and use fabric appropriate, colour safe solutions. We flag any risk in advance for delicate or unusual fabrics.' },
      { question: 'Can you clean leather furniture?', answer: 'This service is focused on fabric upholstery. For leather furniture, tell us when you book and we will advise on the right approach.' },
      { question: 'Do you clean a single chair or only full suites?', answer: 'Either. We price per item, so you can book one chair, a sofa or a whole suite of furniture.' },
      { question: 'How is sofa cleaning priced?', answer: 'Per item, based on the size of the sofa or chair. Add each piece in the booking form and it shows your full quote before you confirm.' }
    ],
    finalTitle: 'Sofa needed for the weekend?',
    finalText: 'Tell us the pieces and your postcode. If a team is free we confirm the visit, and the booking form shows your full quote before you commit.'
  }
];

CHILDREN.forEach((c) => {
  c.path = `${HUB_PATH}/${c.slug}`;
  c.url = `${SITE_URL}${c.path}/`;
  c.crumbs = [{ name: 'Home', url: '/' }, { name: HUB_NAME, url: HUB_PATH }, { name: c.name, url: c.path }];
});

const childLink = (slug, text) => `<a href="${HUB_PATH}/${slug}/">${text}</a>`;

const HUB = {
  slug: '',
  service: null,
  formSlug: 'main-landing',
  name: 'Same day and urgent cleaning',
  serviceType: 'Same day and urgent cleaning',
  title: 'Same Day Cleaning London and Essex',
  metaDescription: 'Need a cleaner fast? Same day cleans when a team is free, and urgent cleans usually within 24 to 48 hours, depending on availability, in London and Essex.',
  h1: 'Same Day and Urgent Cleaning in London and Essex',
  lead: 'Same day cleans when a team is free, and urgent cleans usually within 24 to 48 hours, depending on availability. We can often do next day slots and have weekend availability. Call, WhatsApp or book online and we will tell you what we can do for your dates.',
  path: HUB_PATH,
  url: `${SITE_URL}${HUB_PATH}/`,
  crumbs: [{ name: 'Home', url: '/' }, { name: HUB_NAME, url: HUB_PATH }],
  heroImage: '/images/hero-living-room.jpg',
  sections: [
    {
      h: 'How fast can we clean?',
      p: [
        TIMING + ' We can often do next day slots, so a cleaner for tomorrow in London or Essex is a normal request, not a special one.',
        'We have weekend availability, and we can start early morning or late afternoon. Every same day or urgent clean depends on availability: we tell you what we can do for your dates before you commit, so last minute cleaning in London never means guessing.'
      ]
    }
  ],
  cards: CHILDREN,
  cardsNote: 'Inside oven cleaning is an add on to an end of tenancy or deep clean, chosen when you book. It is not a separate service.',
  afterCards: [
    {
      h: 'How to ask for a same day clean',
      ol: [
        'Call ' + TEL + ' or ' + WHATSAPP + ' us with your postcode and the type of clean.',
        'Tell us the size of the home or the items, how we get in, and the start time you need. Photos on WhatsApp help.',
        'We tell you whether a team is free for your date. If you are happy, book online and the booking form shows your full quote before you confirm.'
      ],
      p: [
        'Our phone team works Monday to Friday 9am to 5pm. Outside those hours our AI phone assistant answers 24 hours a day and can give prices, check availability and take bookings. WhatsApp and website chat run Monday to Friday 7am to 10pm, and Saturday and Sunday 8am to 5pm. Online booking is open any time, and every way to reach us is on the <a href="/contact/">contact page</a>.'
      ]
    },
    {
      h: 'Who books us at short notice',
      p: [
        'A tenant handing back keys tomorrow books ' + childLink('end-of-tenancy-cleaning', 'same day end of tenancy cleaning') +
          ', a landlord with a new tenant moving in books ' + childLink('deep-cleaning', 'same day deep cleaning') +
          ', a host with a guest arriving books ' + childLink('airbnb-cleaning', 'same day Airbnb cleaning') +
          ', a family with visitors books ' + childLink('domestic-cleaning', 'same day domestic cleaning') +
          ', and a homeowner whose builders finished yesterday books ' + childLink('after-builders-cleaning', 'same day after builders cleaning') + '.',
        'A spill on the stairs, a child\'s bed after an accident or a sofa before a party bring in ' + childLink('carpet-cleaning', 'same day carpet cleaning') +
          ', ' + childLink('mattress-cleaning', 'same day mattress cleaning') + ' and ' + childLink('upholstery-cleaning', 'same day sofa and upholstery cleaning') +
          '. Each one is the short notice version of a service we have run for years: <a href="/end-of-tenancy-cleaning/">end of tenancy cleaning</a>, <a href="/deep-house-cleaning/">deep house cleaning</a>, <a href="/carpet-cleaning-services/">carpet cleaning</a>, <a href="/domestic-cleaning/">domestic cleaning</a>, <a href="/after-builders-cleaning/">after builders cleaning</a>, <a href="/airbnb-cleaning/">Airbnb cleaning</a>, <a href="/mattress-cleaning/">mattress cleaning</a> and <a href="/upholstery-cleaning/">sofa and upholstery cleaning</a>.'
      ]
    },
    {
      h: 'Where we clean',
      p: [
        'All of London inside the M25 and all of Essex. We do not cover Kent. Same day cleaning in Essex and urgent cleaning in London both come from the same team, based in Brentwood. See every area on our <a href="/areas/">areas</a> page.',
        'London boroughs on the site: ' + listWords(LONDON_BOROUGHS) + '.',
        'Essex and Havering towns: ' + listWords(ESSEX_TOWNS) + '.'
      ]
    },
    {
      h: 'Why book SN Cleaning Services',
      p: [
        '12 years in business. Our own trained, insured and DBS checked team, never subcontractors. Rated 5.0 on Google, and you can read the reviews word for word on our <a href="/reviews/">reviews</a> page.',
        'Re clean guarantee: 7 days for empty properties, 24 hours for homes people live in. Every price is a from price, explained on our <a href="/prices/">prices</a> page, and the booking form shows your exact quote before you confirm.'
      ]
    }
  ],
  faqs: [
    { question: 'Do you offer same day cleaning in London and Essex?', answer: 'Same day cleans when a team is free, and urgent cleans usually within 24 to 48 hours, depending on availability. Next day slots are often free. Call or WhatsApp with your postcode and the type of clean and we will tell you what we can do today.' },
    { question: 'How quickly can you send a cleaner?', answer: 'Same day cleans when a team is free, and urgent cleans usually within 24 to 48 hours, depending on availability. We confirm what we can do for your dates before you commit.' },
    { question: 'Which cleaning services can I book at short notice?', answer: 'End of tenancy, deep, carpet, domestic, after builders, Airbnb, mattress and upholstery cleaning. Each has its own same day page on this site. Oven cleaning is an add on to an end of tenancy or deep clean, not a separate service.' },
    { question: 'Can I book a cleaner for tomorrow?', answer: 'Often, yes. We can often do next day slots, subject to availability. Tell us your postcode, the type of clean and your preferred start time, and we will confirm what is free.' },
    { question: 'What is the fastest way to check availability?', answer: 'Call 020 3835 5033 or WhatsApp us with your postcode and what you need. Our AI phone assistant answers 24 hours a day and can check availability, and you can also book online at any time.' },
    { question: 'Do you clean at weekends and at early or late times?', answer: 'Yes. We have weekend availability, and we can start early morning or late afternoon, subject to availability. Ask for the earliest or latest start you need when you get in touch.' },
    { question: 'Is a same day clean guaranteed?', answer: 'It depends on availability: same day cleans when a team is free, and urgent cleans usually within 24 to 48 hours, depending on availability. If we cannot do today we say so straight away, and we tell you what we can do for your dates, including next day slots.' },
    { question: 'Which areas do you cover for urgent cleans?', answer: 'All of London inside the M25 and all of Essex, including Brentwood, Chelmsford, Romford, Basildon and Southend on Sea. We do not cover Kent. Enter your postcode in the booking form to check your address.' }
  ],
  finalTitle: 'Need a cleaner fast?',
  finalText: 'Call, WhatsApp or book online with your postcode and the type of clean. We tell you what we can do for your dates, and the booking form shows your full quote before you commit.'
};

// One body sentence on each existing page that points at the new pages (brief section 3).
// Keyed by the page path without a trailing slash. Rendered as HTML.
const LINK_SENTENCES = {
  '/': 'Need it fast? See our <a href="/same-day-cleaning/">same day and urgent cleaning</a> for every service.',
  '/end-of-tenancy-cleaning': 'Keys due back soon? See <a href="/same-day-cleaning/end-of-tenancy-cleaning/">same day end of tenancy cleaning</a> for short notice move out cleans.',
  '/end-of-tenancy-cleaning/london': 'Moving out of a London flat at short notice? Read about <a href="/same-day-cleaning/end-of-tenancy-cleaning/">same day end of tenancy cleaning</a> across London.',
  '/end-of-tenancy-cleaning/essex': 'Moving out of an Essex home at short notice? Read about <a href="/same-day-cleaning/end-of-tenancy-cleaning/">same day end of tenancy cleaning</a>.',
  '/deep-house-cleaning': 'Guests coming? See <a href="/same-day-cleaning/deep-cleaning/">same day deep cleaning</a> for a short notice reset.',
  '/deep-house-cleaning/london': 'Need a London deep clean at short notice? Read about <a href="/same-day-cleaning/deep-cleaning/">same day deep cleaning</a>.',
  '/deep-house-cleaning/essex': 'Need an Essex deep clean at short notice? Read about <a href="/same-day-cleaning/deep-cleaning/">same day deep cleaning</a>.',
  '/domestic-cleaning': 'Need a cleaner fast? See <a href="/same-day-cleaning/domestic-cleaning/">same day domestic cleaning</a> for short notice visits.',
  '/domestic-cleaning/london': 'Looking for a cleaner at short notice in London? See <a href="/same-day-cleaning/domestic-cleaning/">same day domestic cleaning</a>.',
  '/domestic-cleaning/essex': 'Looking for a cleaner at short notice in Essex? See <a href="/same-day-cleaning/domestic-cleaning/">same day domestic cleaning</a>.',
  '/carpet-cleaning-services': 'A spill before guests? See <a href="/same-day-cleaning/carpet-cleaning/">same day carpet cleaning</a> for short notice carpet cleans.',
  '/mattress-cleaning': 'Need it sooner? See <a href="/same-day-cleaning/mattress-cleaning/">same day mattress cleaning</a> for short notice mattress cleans.',
  '/upholstery-cleaning': 'Guests arriving? See <a href="/same-day-cleaning/upholstery-cleaning/">same day sofa and upholstery cleaning</a> for short notice sofa cleans.',
  '/after-builders-cleaning': 'Builders just finished? See <a href="/same-day-cleaning/after-builders-cleaning/">same day after builders cleaning</a> for short notice cleans after the work.',
  '/airbnb-cleaning': 'Guest arriving soon? See <a href="/same-day-cleaning/airbnb-cleaning/">same day Airbnb cleaning</a> and same day turnovers.'
};

function linkSentence(path) {
  const key = !path || path === '/' ? '/' : String(path).replace(/\/$/, '');
  return LINK_SENTENCES[key] || null;
}

// Pages that gained the link sentence on the go live day (sitemap lastmod and dateModified).
const EDITED_PATHS = Object.keys(LINK_SENTENCES);

function pageBySlug(slug) {
  if (!slug) return HUB;
  return CHILDREN.find((c) => c.slug === slug) || null;
}

module.exports = {
  GO_LIVE,
  TIMING,
  PHONE,
  BOOK_LANDING,
  HUB_PATH,
  HUB_NAME,
  HUB,
  CHILDREN,
  LINK_SENTENCES,
  EDITED_PATHS,
  linkSentence,
  pageBySlug,
  allPaths: () => [HUB_PATH, ...CHILDREN.map((c) => c.path)]
};
