// Cleaner for a day in London (/cleaner-for-a-day/london/). Bot task 165 (Dana, KPIs task e29672bcf6c5, 25 Dec 2026).
// London hub under /cleaner-for-a-day/. Title, meta, H1, lead and all page text are pinned here and rendered by
// views/cleaner-for-a-day-london.ejs. No price anywhere on this page or in its schema (Mike, 24 Dec 2026:
// Dilvon holds no rate for this service yet). "Get a Free Quote" goes to the CHOOSE A SERVICE form (main-landing).
// Proof photos are real end of tenancy jobs in London postcodes from /our-work (empty homes, so they may be shown).

const parent = require('./cleaner-for-a-day');

module.exports = {
  URL: '/cleaner-for-a-day/london',
  QUOTE_URL: parent.QUOTE_URL,
  // The layout adds " | SN Cleaning Services" (50 characters in all).
  title: 'Cleaner for a Day in London',
  metaDescription: 'Hire a cleaner for a day in London. One of our own DBS checked cleaners works through your list for 8 hours across London inside the M25. Get a quote.',
  h1: 'Cleaner for a Day in London',
  lead: 'A cleaner for a day in London from SN Cleaning Services is one of our own insured, DBS checked cleaners for a full day of 8 hours, working through the list you set, in the order you choose. We cover London inside the M25, from inner London flats to outer London family houses.',
  heroImage: parent.heroImage,
  heroAlt: 'Kitchen and wooden floor cleaned by our own team',
  day: parent.day,
  why: {
    h: 'Why do London homes book a cleaner for a day?',
    p: [
      'London weeks are long, and a two or three hour visit rarely reaches the jobs that build up in the background: inside cupboards, the fridge, limescale on the shower glass, skirting boards in every room. A cleaner for a day gives you 8 hours of one of our own cleaners on exactly those jobs, in the order you set.',
      'Homes differ a lot across the city, and a full day suits both kinds.'
    ],
    places: [
      {
        h: 'Inner London flats',
        boroughs: 'Lambeth, Southwark, Greenwich, Islington, Westminster, Kensington and Chelsea',
        p: 'Many homes here are period conversion flats or flats in modern blocks, often with a concierge desk or a fob entry. In a one or two bedroom flat, a full day usually means every room cleaned properly, with time left for inside cupboards, the fridge, skirting boards and limescale.'
      },
      {
        h: 'Outer London houses',
        boroughs: 'Richmond, Merton, Barnet, Bromley, Redbridge, Havering',
        p: 'Homes are more often terraced or semi detached family houses, with stairs, a garden and more than one bathroom. Your cleaner starts with the kitchen and bathrooms and works steadily down your list. For a bigger house, you can book a second cleaner for the same day.'
      }
    ],
    // Dana, 25 Dec 2026: the one link from this page to the Essex page, just after the areas.
    note: 'Booking for a home outside London? We also send a [cleaner for a day in Essex](/cleaner-for-a-day/essex/), in towns such as Brentwood, Chelmsford and Basildon.'
  },
  covers: {
    h: 'What does a cleaner for a day in London cover?',
    p: 'You decide the priorities and the order on the day. Typical jobs on a London list:',
    list: [
      'Kitchen worktops, cupboard fronts, tiles, the hob and the outside of appliances',
      'Bathrooms and en suites, including limescale on taps, shower glass and tiles',
      'Skirting boards, doors, door frames, light switches and radiators',
      'Inside cupboards, wardrobes and drawers, when they are empty or cleared',
      'Inside the fridge and the microwave',
      'Floors vacuumed and mopped throughout, including under sofas and small furniture',
      'Changing beds and ironing, done within your booked hours'
    ],
    note: 'Oven cleaning, and carpet or upholstery machine cleaning, are separate specialist services. See [carpet cleaning in London](/carpet-cleaning-services/london/) for carpets.'
  },
  steps: {
    h: 'How does booking a cleaner for a day in London work?',
    list: [
      ['Ask for a quote', 'Click Get a Free Quote and give us your London postcode, your preferred date and what is on your list.'],
      ['Tell us how to get in', 'Say whether you want one cleaner or more, and add any entry code, fob, key safe or parking details.'],
      ['We confirm in advance', 'We confirm your price and booking before the day. Payment is secured in advance by a card hold or bank transfer.'],
      ['Your cleaner works your list', 'Your cleaner works through your list for 8 hours, with an unpaid 30 minute break.']
    ]
  },
  access: {
    h: 'Do I pay for parking or the London Congestion Charge?',
    p: [
      'Only if your cleaner drives. Across London, our cleaners normally travel by public transport when they do not need to bring heavy equipment, so there is usually no parking or Congestion Charge to pay. If your cleaner drives because they are bringing our equipment, and there is no free parking, the parking cost is added, along with the Congestion Charge when your home is inside the zone.',
      'If your building has a concierge, a key safe, a fob or an entry code, add those notes when you ask for your quote, so your cleaner gets straight in and the full day goes on cleaning.'
    ]
  },
  proof: {
    h: 'Real results from our London cleans',
    p: 'Photos taken by our cleaners on real jobs in London postcodes. They come from end of tenancy cleans, because those homes are empty and we never publish photos of the homes people live in.',
    pairs: [
      {
        before: '/images/our-work/shower-screen-before-cleaning-ig11-543342.jpg',
        after: '/images/our-work/shower-screen-after-cleaning-ig11-8dbb42.jpg',
        alt: 'Shower screen',
        h: 'Shower screen in Barking, IG11',
        p: 'Limescale cleared from the en suite shower glass.'
      },
      {
        before: '/images/our-work/kitchen-sink-before-cleaning-ig8-b02b3e.jpg',
        after: '/images/our-work/kitchen-sink-after-cleaning-ig8-c73c2d.jpg',
        alt: 'Kitchen sink',
        h: 'Kitchen sink in Woodford Green, IG8',
        p: 'Water marks and grime cleaned off the sink and draining board.'
      },
      {
        before: '/images/our-work/glass-hob-before-cleaning-en3-5ea2b7.jpg',
        after: '/images/our-work/glass-hob-after-cleaning-en3-fe2095.jpg',
        alt: 'Glass hob',
        h: 'Glass hob in Enfield, EN3',
        p: 'Burnt rings and spills cleared from a ceramic hob.'
      }
    ],
    more: 'See more [before and after photos from our cleans](/our-work/).'
  },
  related: {
    h: 'Other cleaning in London',
    links: [
      ['/cleaner-for-a-day/', 'Cleaner for a day', 'How a full day works, when people book one and how it compares with a deep clean.'],
      ['/domestic-cleaning/london/', 'Regular domestic cleaning in London', 'Weekly or fortnightly visits that keep your home on top.'],
      ['/deep-house-cleaning/london/', 'Deep house cleaning in London', 'A top to bottom clean that follows our checklist.']
    ]
  },
  faqs: [
    { question: 'How many hours is a cleaner for a day in London?', answer: 'A cleaner for a day with SN Cleaning Services is 8 hours of cleaning, plus an unpaid 30 minute break. A cleaner who starts at 8am finishes at 4:30pm. You can book one cleaner, or more than one for a larger London home.' },
    { question: 'Do you cover my London borough?', answer: 'SN Cleaning Services covers London inside the M25. That includes inner boroughs such as Westminster, Lambeth, Southwark, Islington, Greenwich, Hammersmith and Fulham and Kensington and Chelsea, and outer boroughs such as Richmond, Merton, Barnet, Redbridge and Havering.' },
    { question: 'Do I need to provide cleaning products?', answer: 'You choose. The cleaner can use your products and equipment, or we bring our professional products, or our products and equipment, which means a hoover, a mop and similar kit. Tell us when you ask for your quote, so we know whether your cleaner travels by public transport or drives.' },
    { question: 'Do I need to be at home on the day?', answer: 'No. Many London customers let us in with a key, a key safe, a fob or a door code, or through the concierge. Add the access details when you ask for your quote.' },
    { question: 'What if something is missed after my clean?', answer: 'Tell SN Cleaning Services within 24 hours and we will come back and clean the missed areas at no extra cost.' }
  ],
  finalTitle: 'Ready to hand over your cleaning list for the day?',
  finalText: 'Tell us your London postcode, your date and what is on your list.'
};
