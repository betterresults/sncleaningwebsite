// Same day and urgent cleaning: a hub at /same-day-cleaning/ and one page per
// service under it (Dana's brief, bot tasks 26 and 27, built 8 Dec 2026).
// Wording approved by Silvia on 8 Dec 2026: same day cleans when a team is
// free, urgent cleans usually within 24 to 48 hours, no extra charge named on
// these pages (same day pricing is agreed when the team is confirmed). Only
// the one from price per service (data/prices.js) appears here, through the
// template. Every fact below is from public/llms-full.txt.
const { servicePrice } = require('./prices');

const HUB_URL = '/same-day-cleaning';
const WORDING = 'Same day cleans when a team is free, and urgent cleans usually within 24 to 48 hours, depending on availability.';
const PUBLISHED = '2026-12-08';

const ASK = 'The quickest way to check is to book online, which works at any time, or to message us on WhatsApp or the website chat, open Monday to Friday 7am to 10pm and at weekends 8am to 5pm. Our phone team answers Monday to Friday 9am to 5pm, and an AI phone assistant answers the phone 24 hours a day for prices, availability and bookings.';

const PRICE_FAQ = {
  question: 'How is a same day clean priced?',
  answer: 'We confirm the price with you when we confirm the team and the time, before anything is booked, so there are no surprises on the day. Every service has a published from price on its own page, and the exact figure depends on the size of the home and what you add.'
};

const WEEKEND_FAQ = {
  question: 'Can you come at the weekend or outside office hours?',
  answer: 'Yes. We clean at weekends and can start early in the morning or late in the afternoon. Tell us the window you need and we will tell you what we can do for that date.'
};

const AREA_FAQ = {
  question: 'Which areas do you cover for same day cleaning?',
  answer: 'All of London inside the M25 and all of Essex, from our base on Shenfield Road in Brentwood. We do not cover Kent. A team free near you is what makes a same day clean possible, so the sooner you ask, the better the chance.'
};

const PAGES = [
  {
    slug: 'end-of-tenancy-cleaning',
    serviceSlug: 'end-of-tenancy-cleaning',
    serviceName: 'End of tenancy cleaning',
    short: 'end of tenancy cleaning',
    navLabel: 'End of tenancy',
    recleanWindow: '7 days',
    metaTitle: 'Same Day End of Tenancy Cleaning',
    metaDescription: 'Same day end of tenancy cleaning in London and Essex when a team is free, urgent cleans usually within 24 to 48 hours. Own team, deposit back guarantee.',
    h1: 'Same day end of tenancy cleaning in London and Essex',
    intro: 'The check out is tomorrow, the keys go back this week, and the flat is not clean. We can often help. Our own trained, insured and DBS checked team does same day end of tenancy cleans when a team is free, and urgent cleans usually within 24 to 48 hours, depending on availability.',
    answerHeading: 'Can you do an end of tenancy clean today or tomorrow?',
    answer: 'Yes, when a team is free. ' + WORDING + ' Tell us the postcode, the size of the property and the time the agent is due, and we will tell you straight away what we can do. The clean itself is the same full move out clean we do every day, with a checklist for every room.',
    sections: [
      {
        h: 'What is included in a same day end of tenancy clean?',
        p: [
          'The same move out clean we do with a week of notice. Every room is cleaned top to bottom: inside all kitchen cupboards and drawers, the fridge and freezer, hob, extractor and microwave, bathrooms descaled, internal glass, skirting boards, doors, switches and radiators, carpets vacuumed and hard floors washed. We work to the checklist letting agents and inventory clerks inspect against, and you get a receipt for the agent.',
          'Oven cleaning is an optional extra, priced by the size of the oven and chosen when you book. Professional carpet cleaning can be added too. Outside windows and washing whole walls are not part of an end of tenancy clean, although we remove marks where we can.'
        ]
      },
      {
        h: 'How long does the clean take at short notice?',
        p: [
          'Usually 3 to 6 hours for the team, depending on the size of the property. A short notice booking does not change that, because we send the number of cleaners the property needs rather than rushing a smaller team. If the agent is due the same afternoon, say so and we will plan the start time around it.'
        ]
      },
      {
        h: 'What do I need to have ready?',
        p: [
          'The property should be empty of belongings, with the electricity on, the boiler working for hot water, and the fridge and freezer switched off and defrosting. You do not need to be there. We collect and return keys free within one mile of the property, and further afield for a small charge agreed with you first.'
        ]
      },
      {
        h: 'Are the guarantees the same on a same day booking?',
        p: [
          'Yes. The show up guarantee means the clean happens on the day we agree, and if something outside our control stops it, it is done within 12 hours or it is free. The deposit back guarantee covers everything related to the cleaning you booked: if the agent or landlord says an area is not clean enough, we come back and clean it free within 7 days.'
        ]
      }
    ],
    faqs: [
      PRICE_FAQ,
      {
        question: 'My check out inspection is this afternoon. Is that too late?',
        answer: 'Not always. If a team is free near you and the property is a size they can finish in time, we can do it. Message us on WhatsApp with the postcode, the number of bedrooms and bathrooms and the inspection time, and we will give you a straight answer within our support hours.'
      },
      {
        question: 'Can you add carpet or oven cleaning to a same day end of tenancy clean?',
        answer: 'Usually yes. Inside oven cleaning is an optional extra priced by the oven size, and professional carpet cleaning can be booked for the same visit when the carpet team is free. Both are chosen when you book, so the price is clear before we start.'
      },
      WEEKEND_FAQ,
      AREA_FAQ,
      {
        question: 'Do I need to be at the property?',
        answer: 'No. Most customers are not there. Arrange the keys with us, make sure the electricity and hot water are on, and we send you the receipt for your agent when we finish.'
      }
    ]
  },
  {
    slug: 'deep-cleaning',
    serviceSlug: 'deep-house-cleaning',
    serviceName: 'Deep cleaning',
    short: 'deep cleaning',
    navLabel: 'Deep cleaning',
    recleanWindow: '24 hours',
    metaTitle: 'Same Day Deep Cleaning London & Essex',
    metaDescription: 'Same day deep cleaning in London and Essex when a team is free, urgent cleans usually within 24 to 48 hours. Kitchens, bathrooms or the whole home.',
    h1: 'Same day deep cleaning in London and Essex',
    intro: 'Guests arriving tonight, a viewing tomorrow, or a home that simply got away from you. Our own trained, insured and DBS checked team does same day deep cleans when a team is free, and urgent deep cleans usually within 24 to 48 hours, depending on availability.',
    answerHeading: 'Can you deep clean my home today or tomorrow?',
    answer: 'Yes, when a team is free. ' + WORDING + ' A deep clean goes top to bottom through what a regular clean does not reach: grout and tiles, limescale, skirting boards, door frames, and behind and under furniture. Tell us which rooms matter most and we plan the visit around them.',
    sections: [
      {
        h: 'What does a same day deep clean cover?',
        p: [
          'Everything a regular clean skips. In the kitchen that means grease on the extractor, hob and tiles, inside cupboards where you ask for it, and the fronts and tops of appliances. In the bathroom it means limescale on taps, shower screens and tiles, grout, and behind the toilet. Across the home we do skirting boards, door frames, switches, radiators, and behind and under furniture we can move.',
          'Inside oven cleaning is an optional add on, never included by default and never a standalone service. You choose the oven type when you book and the form shows that price before you confirm.'
        ]
      },
      {
        h: 'Can you deep clean just the kitchen and bathroom at short notice?',
        p: [
          'Yes, and it is the most common short notice request. Those two rooms carry most of the grease and limescale, and a team can give them a thorough clean in one visit. If the whole home needs doing, say so and we size the team for it.'
        ]
      },
      {
        h: 'How do you fit a deep clean in at short notice?',
        p: [
          'By checking which of our own teams has space near you that day. We do not pass the job to a subcontractor to make it happen. If no team is free the same day, we usually can within 24 to 48 hours, and we tell you honestly which it is before you book.'
        ]
      },
      {
        h: 'What happens if something is missed?',
        p: [
          'Tell us within 24 hours and we come back and re clean that area free. If the home is empty, a missed spot is a free return. The guarantee is the same whether you booked a week ahead or that morning.'
        ]
      }
    ],
    faqs: [
      PRICE_FAQ,
      {
        question: 'Do I need to tidy before a same day deep clean?',
        answer: 'Clearing surfaces and floors of belongings helps the team spend the time on cleaning rather than moving things, but it is not a condition. Whatever state the home is in, we are there to help, not to judge.'
      },
      {
        question: 'Is the inside of the oven included?',
        answer: 'No. Inside oven cleaning is an optional add on chosen when you book, priced by the size and type of oven. A deep clean does cover the outside of the oven, the hob and the extractor.'
      },
      WEEKEND_FAQ,
      AREA_FAQ,
      {
        question: 'Do you bring the products and equipment?',
        answer: 'Yes. Our team arrives with professional products and equipment, including our own Limescale Remover. Say if you would rather we used yours.'
      }
    ]
  },
  {
    slug: 'carpet-cleaning',
    serviceSlug: 'carpet-cleaning-services',
    serviceName: 'Carpet cleaning',
    short: 'carpet cleaning',
    navLabel: 'Carpet cleaning',
    recleanWindow: '24 hours',
    metaTitle: 'Same Day Carpet Cleaning Near You',
    metaDescription: 'Same day carpet cleaning in London and Essex when a team is free, urgent visits usually within 24 to 48 hours. Stains pre treated, fast dry, our own team.',
    h1: 'Same day carpet cleaning in London and Essex',
    intro: 'A spill before guests arrive, or a check out inspection where the carpets let the flat down. Our own trained, insured and DBS checked carpet team does same day carpet cleaning when a team is free, and urgent visits usually within 24 to 48 hours, depending on availability.',
    answerHeading: 'Can you clean my carpets today or tomorrow?',
    answer: 'Yes, when the carpet team is free. ' + WORDING + ' We check the fibre first, pre treat stains and spillages, then deep clean with a fast dry method, so most carpets can be walked on within a few hours. Tell us the rooms and the postcode and we will tell you what is possible.',
    sections: [
      {
        h: 'How does a same day carpet clean work?',
        p: [
          'The same way as any carpet clean we do. The cleaner checks the carpet type and any problem areas, treats stains before the main clean, then deep cleans the fibres with professional equipment. We use a fast dry method, so most carpets are ready to walk on within a few hours rather than the next day.',
          'Carpet, upholstery and mattress cleaning use the same machine, so a visit has a minimum charge of 120 pounds. You can combine carpets, sofas and mattresses in one visit to reach it, which often makes sense when a team is already coming at short notice.'
        ]
      },
      {
        h: 'Can carpets be cleaned the same day as an end of tenancy clean?',
        p: [
          'Yes, when the carpet team is free. Agents and inventory clerks look closely at carpets, so many tenants add professional carpet cleaning to the move out clean. Book both and we plan the carpet clean after the main clean so the floors are finished last.'
        ]
      },
      {
        h: 'Will a fresh stain come out if you come quickly?',
        p: [
          'Often a stain treated the same day lifts better than one that has had time to set, but we never promise a result before the cleaner has seen the carpet. Blot the spill with a clean dry cloth, do not rub it, and avoid supermarket stain removers until we arrive.'
        ]
      }
    ],
    faqs: [
      PRICE_FAQ,
      {
        question: 'How long will the carpets take to dry?',
        answer: 'Most carpets can be walked on within a few hours thanks to the fast dry method. Open a window or keep the heating on and they dry faster. Put furniture back once they are fully dry.'
      },
      {
        question: 'Do you clean rugs and stairs as well?',
        answer: 'Yes. Rugs, runners, stairs and landings are all part of carpet cleaning. Tell us what you have when you book so the right time is set aside.'
      },
      WEEKEND_FAQ,
      AREA_FAQ
    ]
  },
  {
    slug: 'domestic-cleaning',
    serviceSlug: 'domestic-cleaning',
    serviceName: 'Domestic cleaning',
    short: 'domestic cleaning',
    navLabel: 'Domestic cleaning',
    recleanWindow: '24 hours',
    metaTitle: 'Same Day Domestic Cleaning Near You',
    metaDescription: 'Same day domestic cleaning in London and Essex when a cleaner is free, urgent one off cleans usually within 24 to 48 hours. Own DBS checked cleaners.',
    h1: 'Same day domestic cleaning in London and Essex',
    intro: 'Family arriving, a landlord visit, or a week that left no time for the house. Our own trained, insured and DBS checked cleaners do same day domestic cleans when a cleaner is free, and urgent one off cleans usually within 24 to 48 hours, depending on availability.',
    answerHeading: 'Can I get a cleaner today or tomorrow?',
    answer: 'Yes, when a cleaner is free. ' + WORDING + ' A domestic clean covers the kitchen, bathrooms, living areas and bedrooms to a checklist, with a minimum of 3 hours a visit and professional products provided. Tell us the postcode and the size of the home and we will tell you who is free.',
    sections: [
      {
        h: 'What does a same day domestic clean include?',
        p: [
          'A proper clean of the rooms you live in: kitchen worktops, hob and sink, the outside of appliances, bathrooms, dusting, vacuuming and mopping throughout, and bedrooms and living areas tidied and cleaned to a checklist. It is the same visit our regular customers get, booked for one day rather than every week.',
          'Each visit is a minimum of 3 hours, which is what a typical flat or small house needs for one cleaner. Larger homes get more hours or a second cleaner, and the booking form shows the exact price before you confirm.'
        ]
      },
      {
        h: 'Is a one off clean different from a regular clean?',
        p: [
          'The clean is the same. The difference is price and continuity: a regular weekly or fortnightly visit can cost less per hour than a one off, and we try to send the same cleaner each time so you never explain your home twice. Many customers start with an urgent one off and then set up a regular visit.'
        ]
      },
      {
        h: 'Do I need to be home?',
        p: [
          'No, as long as the cleaner can get in. Many customers leave a key or let the cleaner in and head out. Every cleaner is our own trained, insured and DBS checked team member, never a subcontractor, so you know exactly who is in your home.'
        ]
      }
    ],
    faqs: [
      PRICE_FAQ,
      {
        question: 'Do you bring cleaning products?',
        answer: 'Yes. Professional products and equipment are included in the visit. If you would rather we used your own products, just say when you book.'
      },
      {
        question: 'Can the cleaner do the inside of the oven?',
        answer: 'A domestic visit includes wiping the outside of the oven. Inside oven cleaning is an optional add on chosen when you book, not a standalone service.'
      },
      WEEKEND_FAQ,
      AREA_FAQ,
      {
        question: 'What if I am not happy with the clean?',
        answer: 'Tell us within 24 hours and we come back and re clean that area free. Photos in the customer app or on WhatsApp help us put it right fast.'
      }
    ]
  },
  {
    slug: 'after-builders-cleaning',
    serviceSlug: 'after-builders-cleaning',
    serviceName: 'After builders cleaning',
    short: 'after builders cleaning',
    navLabel: 'After builders',
    recleanWindow: '7 days',
    metaTitle: 'Same Day After Builders Cleaning',
    metaDescription: 'Same day after builders cleaning in London and Essex when a team is free, urgent cleans usually within 24 to 48 hours. Fine dust cleared with HEPA vacuums.',
    h1: 'Same day after builders cleaning in London and Essex',
    intro: 'The trades finished late, the tenants move in tomorrow, and every surface is coated in fine dust. Our own trained, insured and DBS checked team does same day after builders cleans when a team is free, and urgent cleans usually within 24 to 48 hours, depending on availability.',
    answerHeading: 'Can you clean up after the builders today or tomorrow?',
    answer: 'Yes, when a team is free and the trades have finished. ' + WORDING + ' We remove fine building dust with HEPA filtered vacuums, clean every surface and fitting, and leave the space ready to live in or hand over. Tell us the postcode, the rooms affected and your deadline.',
    sections: [
      {
        h: 'What is included in a same day after builders clean?',
        p: [
          'Dust removed from walls, skirting boards, light fittings, vents and sills, kitchen and bathroom fixtures cleaned, cabinets and drawers cleaned inside and out, floors vacuumed with HEPA filters and mopped, internal windows and frames cleaned, and paint splashes and tape residue removed where possible. Packaging and small debris are cleared. Large waste is arranged separately.'
        ]
      },
      {
        h: 'When should the clean happen?',
        p: [
          'Once the trades have completely finished, including snagging. A clean before the last fitting goes in means dust lands on clean surfaces again. If a handover or move in date cannot move, tell us and we plan the team around it, including weekends.'
        ]
      },
      {
        h: 'Who books an urgent after builders clean?',
        p: [
          'Homeowners after a kitchen, bathroom or extension, landlords with tenants due after works, and builders and developers who need a finished look for a handover. For an empty property the clean is priced by size, and builders can book our cleaners by the day. The booking form or a quick message gives you the exact price.'
        ]
      },
      {
        h: 'What is the re clean guarantee?',
        p: [
          'If the property is empty, tell us within 7 days of anything missed and we come back free, which gives the owner or agent time to inspect. If somebody already lives there, it is 24 hours.'
        ]
      }
    ],
    faqs: [
      PRICE_FAQ,
      {
        question: 'Do you remove rubble and large waste?',
        answer: 'We clear packaging and small debris as part of the clean. Rubble, skips and large waste are arranged separately, so tell us what is on site and we will say what the team can take.'
      },
      {
        question: 'Can you clean one room, or does it have to be the whole property?',
        answer: 'Either. One room or one area in a lived in home is a common request after a kitchen or bathroom refit, and an empty property after a full renovation is priced by size.'
      },
      WEEKEND_FAQ,
      AREA_FAQ
    ]
  },
  {
    slug: 'airbnb-cleaning',
    serviceSlug: 'airbnb-cleaning',
    serviceName: 'Airbnb cleaning',
    short: 'Airbnb cleaning',
    navLabel: 'Airbnb',
    recleanWindow: '24 hours',
    metaTitle: 'Same Day Airbnb Cleaning & Turnovers',
    metaDescription: 'Same day Airbnb cleaning in London and Essex: check out to check in turnovers when a team is free, urgent cleans usually within 24 to 48 hours. Own team.',
    h1: 'Same day Airbnb cleaning and turnovers in London and Essex',
    intro: 'A guest checks out at 11 and the next one arrives at 3, or your usual cleaner has let you down. Our own trained, insured and DBS checked team does same day Airbnb turnovers when a team is free, and urgent cleans usually within 24 to 48 hours, depending on availability.',
    answerHeading: 'Can you turn my Airbnb round today?',
    answer: 'Yes, when a team is free. ' + WORDING + ' Same day check out to check in turnovers are part of what we do: beds made, bathroom and kitchen reset, bins emptied, and a check for anything left behind or damaged. Send the postcode, the check out and check in times and the number of beds.',
    sections: [
      {
        h: 'What does a same day turnover include?',
        p: [
          'Everything the next guest will notice. Beds stripped and made, the bathroom and kitchen reset and cleaned, floors vacuumed and mopped, bins emptied, surfaces wiped, and a check of each room for damage or items the last guest left behind. Guest essentials such as toilet roll, toiletries, tea and coffee are restocked on request.',
          'A visit is a minimum of 2 hours per cleaner with cleaning products included. Equipment such as a vacuum and mop can be added on request if the property has none. On request we send a photo checklist of the key areas when we finish, so you can see the property is ready from your phone.'
        ]
      },
      {
        h: 'How do you fit a turnover between check out and check in?',
        p: [
          'We plan the start from the check out time and size the team to finish before check in. A two bedroom flat with a four hour gap is a normal turnover for us. Tell us the exact times, how the cleaner gets in and where the linen is, and we handle the rest.'
        ]
      },
      {
        h: 'Can you cover my regular cleaner at short notice?',
        p: [
          'Yes, that is one of the most common urgent calls we get. One visit is fine, and if it works well many hosts move their regular changeovers to us. Hosts with several properties get a slightly lower hourly rate, shown on the Airbnb cleaning page.'
        ]
      }
    ],
    faqs: [
      PRICE_FAQ,
      {
        question: 'Do you bring linen and towels?',
        answer: 'We make the beds and lay out towels with the linen you provide at the property. Tell us where clean linen is kept and what to do with the used set.'
      },
      {
        question: 'What if a guest left the place in a bad state?',
        answer: 'Tell us when you book and we allow more time. We take photos on request and let you know about damage or anything left behind, so you have what you need for the booking platform.'
      },
      WEEKEND_FAQ,
      AREA_FAQ,
      {
        question: 'What if something is missed before the guest arrives?',
        answer: 'Tell us within 24 hours and we come back and put it right free. Photos on WhatsApp or in the customer app help us act fast.'
      }
    ]
  },
  {
    slug: 'mattress-cleaning',
    serviceSlug: 'mattress-cleaning',
    serviceName: 'Mattress cleaning',
    short: 'mattress cleaning',
    navLabel: 'Mattress',
    recleanWindow: '24 hours',
    metaTitle: 'Same Day Mattress Cleaning Near You',
    metaDescription: 'Same day mattress cleaning in London and Essex when a team is free, urgent visits usually within 24 to 48 hours. Stains, odours and dust mites treated.',
    h1: 'Same day mattress cleaning in London and Essex',
    intro: 'A night time accident, a spill, or a mattress that an inventory clerk will look at tomorrow. Our own trained, insured and DBS checked team does same day mattress cleaning when a team is free, and urgent visits usually within 24 to 48 hours, depending on availability.',
    answerHeading: 'Can you clean a mattress today or tomorrow?',
    answer: 'Yes, when the team is free. ' + WORDING + ' We clean the mattress at your home, treating stains, odours and dust mites on both sides where the mattress can be turned, and it is safe for regular use once dry. Tell us the size and what has happened to it.',
    sections: [
      {
        h: 'What happens during a same day mattress clean?',
        p: [
          'The cleaner checks the mattress, treats stains and odours at the source, and deep cleans both sides where it can be turned. Dust mites and allergens are targeted as part of the clean. Prices are by mattress size, and carpet, upholstery and mattress cleaning share one machine, so a visit has a minimum charge of 120 pounds that you can reach by combining items.'
        ]
      },
      {
        h: 'How soon can the bed be used again?',
        p: [
          'Once the mattress is dry, usually within a few hours with a window open or the heating on. Keep the bedding off until then. If you need the bed that night, book the earliest slot available and say so, and the team plans the clean so it dries in time.'
        ]
      },
      {
        h: 'Is this useful before a check out inspection?',
        p: [
          'Yes. Mattresses are often checked at end of tenancy inspections, especially in furnished lets. A same day mattress clean can be booked on its own or alongside carpet cleaning or the end of tenancy clean when the teams are free.'
        ]
      }
    ],
    faqs: [
      PRICE_FAQ,
      {
        question: 'Will the stain come out completely?',
        answer: 'Many fresh stains lift well, especially when treated the same day, but old or set stains may lighten rather than disappear. The cleaner tells you honestly what to expect once they have seen the mattress.'
      },
      {
        question: 'Is the clean safe for children and people with allergies?',
        answer: 'Yes. The products are safe for regular use once the mattress is dry, and the clean targets dust mites and allergens, which is why many customers book it for allergies in the first place.'
      },
      WEEKEND_FAQ,
      AREA_FAQ
    ]
  },
  {
    slug: 'upholstery-cleaning',
    serviceSlug: 'upholstery-cleaning',
    serviceName: 'Upholstery cleaning',
    short: 'sofa and upholstery cleaning',
    navLabel: 'Sofa and upholstery',
    recleanWindow: '24 hours',
    metaTitle: 'Same Day Sofa & Upholstery Cleaning',
    metaDescription: 'Same day sofa and upholstery cleaning in London and Essex when a team is free, urgent visits within 24 to 48 hours. Fabric safe products, tested first.',
    h1: 'Same day sofa and upholstery cleaning in London and Essex',
    intro: 'A spill on the sofa before the weekend, or armchairs that need to look right for a viewing. Our own trained, insured and DBS checked team does same day sofa and upholstery cleaning when a team is free, and urgent visits usually within 24 to 48 hours, depending on availability.',
    answerHeading: 'Can you clean my sofa today or tomorrow?',
    answer: 'Yes, when the team is free. ' + WORDING + ' We deep clean fabric sofas, armchairs and dining chairs at your home with a fabric safe product, tested on a hidden area first so colours and textures stay as they are. Tell us what the items are and what has happened.',
    sections: [
      {
        h: 'How is a sofa cleaned at short notice?',
        p: [
          'The same careful way as any booking. The cleaner checks the fabric and tests the product on a hidden area, treats stains and marks, then deep cleans the seats, backs, arms and cushions. Upholstery is priced per item, and because carpet, upholstery and mattress cleaning share one machine, a visit has a minimum charge of 120 pounds that you can reach by combining a sofa with carpets or a mattress.'
        ]
      },
      {
        h: 'How long before the sofa can be used?',
        p: [
          'Usually a few hours. Air flow and warmth speed it up. If guests are due that evening, book the earliest slot and say so, and the team cleans in an order that lets the main seats dry first.'
        ]
      },
      {
        h: 'Which items can you clean?',
        p: [
          'Two seaters, three seaters and corner sofas, armchairs, dining chairs with fabric seats and backs, and other fabric furniture. Ask about delicate or antique pieces before you book so the cleaner can advise honestly on what is possible.'
        ]
      }
    ],
    faqs: [
      PRICE_FAQ,
      {
        question: 'Will the colours or texture change?',
        answer: 'The product is fabric safe and always tested on a hidden area first, so the cleaner knows how the fabric reacts before the main clean. If a fabric is not suitable, we tell you rather than risk it.'
      },
      {
        question: 'Can you clean a sofa and carpets in the same visit?',
        answer: 'Yes, and combining them is the easiest way to reach the minimum visit charge. Mattresses can be added too. Tell us everything you want done when you book so the right time is set aside.'
      },
      WEEKEND_FAQ,
      AREA_FAQ
    ]
  }
];

const pages = PAGES.map((p) => ({
  ...p,
  url: `${HUB_URL}/${p.slug}`,
  fromPrice: servicePrice(p.serviceSlug)
}));

const HUB = {
  url: HUB_URL,
  metaTitle: 'Same Day Cleaning London & Essex',
  metaDescription: 'Same day and urgent cleaning across London and Essex when a team is free, usually within 24 to 48 hours otherwise. Every service, our own DBS checked team.',
  h1: 'Same day and urgent cleaning in London and Essex',
  intro: 'When a clean cannot wait, we do our best to get a team to you. SN Cleaning Services does same day cleans when a team is free, and urgent cleans usually within 24 to 48 hours, depending on availability, with our own trained, insured and DBS checked cleaners across London inside the M25 and all of Essex.',
  answerHeading: 'Can you clean today or tomorrow?',
  answer: 'Often, yes. ' + WORDING + ' Pick the clean you need below, tell us the postcode and your deadline, and we tell you straight away whether a team is free today, tomorrow or within the next two days. We never pass an urgent job to a subcontractor to make it happen.',
  sections: [
    {
      h: 'How does a same day clean work?',
      p: [
        'You tell us what you need and where, we check which of our own teams has space near you, and we confirm the team, the time and the price with you before anything is booked. The clean itself is the same checklist clean we do with a week of notice. Nothing is shortened because it was booked that morning.',
        ASK
      ]
    },
    {
      h: 'Which cleans can be booked same day?',
      p: [
        'End of tenancy cleaning for a check out that is suddenly close. Deep cleaning before guests or a viewing. A one off domestic clean when the week got away from you. Airbnb turnovers between a check out and a check in on the same day. After builders cleaning once the trades have finished. Carpet, sofa and mattress cleaning after a spill or before an inspection. Each has its own page below with what is included and the questions people ask.'
      ]
    },
    {
      h: 'Do you clean at weekends and outside office hours?',
      p: [
        'Yes. We clean at weekends and can start early in the morning or late in the afternoon. If your deadline is a Saturday handover or a Sunday check in, say so and we plan around it.'
      ]
    },
    {
      h: 'Are urgent cleans done to the same standard?',
      p: [
        'Yes. Every clean is done by our own trained, insured and DBS checked team with professional products, to a checklist for every room, and every clean carries the same re clean guarantee: 7 days for empty properties such as end of tenancy and after builders cleans, 24 hours for homes people live in.'
      ]
    }
  ],
  faqs: [
    {
      question: 'How quickly can you get here?',
      answer: 'It depends on which of our teams is free near you. Same day when a team is free, and usually within 24 to 48 hours otherwise. Ask early in the day for the best chance of a same day slot.'
    },
    PRICE_FAQ,
    WEEKEND_FAQ,
    AREA_FAQ,
    {
      question: 'How do I ask for a same day clean?',
      answer: ASK
    },
    {
      question: 'Do you use subcontractors for urgent jobs?',
      answer: 'No. Every cleaner is our own trained, insured and DBS checked team member. If none of our teams is free, we say so and offer the next slot rather than send someone we do not know.'
    }
  ]
};

module.exports = {
  HUB_URL,
  WORDING,
  PUBLISHED,
  hub: () => HUB,
  all: () => pages,
  get: (slug) => pages.find((p) => p.slug === slug) || null,
  forService: (serviceSlug) => pages.find((p) => p.serviceSlug === serviceSlug) || null
};
