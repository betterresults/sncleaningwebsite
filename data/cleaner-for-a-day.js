// Cleaner for a day page (/cleaner-for-a-day/). Bot task 159 (Dana, KPIs task 7256e1e46842, 25 Dec 2026).
// Service approved by the manager on 29 Nov 2026. Title, meta, H1, lead and all page text are pinned here,
// so the daily CMS rewrite of service_pages never changes them. Rendered by views/cleaner-for-a-day.ejs.
// No price anywhere on this page or in its schema: Dilvon holds no rate for this service yet.
// "Get a Free Quote" goes to the CHOOSE A SERVICE form (main-landing).

const SLUG = 'cleaner-for-a-day';
const QUOTE_URL = 'https://app.sncleaningservices.co.uk/book/sn-cleaning-services/main-landing';

module.exports = {
  SLUG,
  QUOTE_URL,
  // The layout adds " | SN Cleaning Services" (58 characters in all).
  title: 'Cleaner for a Day in London & Essex',
  metaDescription: 'Hire a cleaner for a day in London and Essex. One of our own DBS checked cleaners works through your list for a full day of 8 hours. Get a free quote.',
  h1: 'Hire a Cleaner for a Day in London and Essex',
  lead: 'A cleaner for a day from SN Cleaning Services is one of our own insured, DBS checked cleaners for one full day of 8 hours, working through the list you set, in the order you choose. The day includes an unpaid 30 minute break, so a cleaner who starts at 8am finishes at 4:30pm. You choose how many cleaners come.',
  heroImage: '/images/our-work/open-plan-kitchen-after-an-end-of-tenancy-clean-567d18.jpg',
  heroAlt: 'Kitchen and wooden floor cleaned by our own team',
  // The hero card: how one day runs, from the facts in the lead.
  day: [
    ['8am', 'Your cleaner starts on the first job on your list'],
    ['Break', 'An unpaid 30 minute break during the day'],
    ['All day', 'Your list, worked through in the order you chose'],
    ['4:30pm', 'Finished after a full 8 hours of cleaning']
  ],
  does: {
    h: 'What does a cleaner for a day do?',
    p: 'A cleaner for a day from SN Cleaning Services spends the whole day on the jobs you choose. You set the list and the order, and the cleaner works through it at a steady, thorough pace. A typical day covers:',
    list: [
      'The kitchen, including worktops, cupboard fronts, tiles, the hob and the outside of appliances',
      'Bathrooms and en suites, including limescale on taps, showers and screens',
      'Skirting boards, doors, frames, light switches and radiators',
      'Inside cupboards, wardrobes and drawers, if they are empty or you tell us what to move',
      'Inside the fridge and microwave',
      'Floors in every room, vacuumed and mopped',
      'A spare room or a room that has been left for a while',
      'Ironing, done within your booked hours'
    ],
    close: "Our cleaners do the bits you'd normally have to point out."
  },
  when: {
    h: 'When do people book a whole day?',
    list: [
      'Before family or friends come to stay, or before a birthday or the holidays',
      'After a party, when the whole home needs putting back together',
      'Before photos for a listing or a sale viewing',
      'A spring clean done in one visit',
      'A big catch up after a busy few months',
      "A parent's or relative's home that needs a thorough clean. We clean only. We do not provide care."
    ]
  },
  compare: {
    h: 'Cleaner for a day, deep clean or regular cleaning?',
    columns: ['', 'Cleaner for a day', 'Deep house cleaning', 'Regular domestic cleaning'],
    rows: [
      ['Who sets the list', 'You set the list and the order', 'We follow our top to bottom checklist', 'A regular visit that keeps your home clean'],
      ['How it is booked', 'One day of 8 hours per cleaner', 'By the hour', 'Weekly or fortnightly, by the hour']
    ],
    after: [
      'Want us to follow a checklist instead? See [deep house cleaning](/deep-house-cleaning/). Looking for weekly or fortnightly help? See [regular domestic cleaning](/domestic-cleaning/).',
      'Moving out of a rented home? Book [end of tenancy cleaning](/end-of-tenancy-cleaning/) instead. After building work, book [after builders cleaning](/after-builders-cleaning/).'
    ]
  },
  cost: {
    h: 'How much does a cleaner for a day cost?',
    p: [
      'You can have the cleaner use your own products and equipment, or we bring our professional products, or our products and equipment. Our equipment means a hoover, a mop and similar cleaning kit. For a home that needs much more than a normal clean, a different rate applies, and it includes our products and equipment. We tell you before you book.',
      'Tell us what is on your list and how many cleaners you would like, and we will confirm your price before you book. Not sure which option suits your home? Send us a few photos on WhatsApp.'
    ],
    options: [
      ['Your products and equipment', 'The cleaner uses what you have at home.'],
      ['Our professional products', 'We bring the products, you provide the hoover and mop.'],
      ['Our products and equipment', 'We bring the products, a hoover, a mop and similar cleaning kit.']
    ],
    notes: [
      'Parking, and the London congestion charge, is added only if your cleaner drives and there is no free parking.',
      'Oven cleaning and carpet cleaning are separate services. For carpets, see our [carpet cleaning](/carpet-cleaning-services/) service.',
      'Homes that need specialist cleaning are quoted separately.'
    ]
  },
  steps: {
    h: 'How does booking a cleaner for a day work?',
    list: [
      ['Tell us about your day', 'Your postcode, the date, how many cleaners you would like and what is on your list. Photos on WhatsApp help.'],
      ['We confirm the price', 'We confirm your price and the start time before you book.'],
      ['Your cleaner works your list', 'On the day, your cleaner works through your list in your order.']
    ]
  },
  why: {
    h: 'Why book your day with SN Cleaning Services',
    list: [
      ['Our own cleaners', 'Our own trained, insured and DBS checked cleaners, never subcontractors.'],
      ['Professional products', 'We bring professional products, so you can see the difference in the bathroom and kitchen straight away.'],
      ['We come back if needed', "If you're not happy with anything, tell us and we'll come back and fix it. No charge."]
    ]
  },
  areas: {
    h: 'Where do we send a cleaner for a day?',
    p: 'We send our own cleaners across London inside the M25 and across Essex, including Brentwood, Shenfield, Basildon, Chelmsford, Romford, Hornchurch, Upminster, Ilford, Epping, Loughton, Southend, Colchester, Harlow and Ongar. For London access, parking and borough details, see [cleaner for a day in London](/cleaner-for-a-day/london/). For Essex towns and postcodes, see [cleaner for a day in Essex](/cleaner-for-a-day/essex/).'
  },
  faqs: [
    { question: 'What is a cleaner for a day?', answer: 'It is one of our own cleaners from SN Cleaning Services, booked for one day of 8 hours, working through the list you set. You choose the rooms, the jobs and the order.' },
    { question: 'How long is a cleaner for a day?', answer: 'Always one day of 8 hours per cleaner, including an unpaid 30 minute break, so a cleaner who starts at 8am finishes at 4:30pm. If you need more done in the day, you can book more than one cleaner.' },
    { question: 'How much does it cost to hire a cleaner for a day?', answer: 'The price is per cleaner and depends on whether the cleaner uses your products and equipment or we bring ours, and on the condition of the home. Use Get a Free Quote and we will confirm your price before you book.' },
    { question: 'Do your cleaners bring their own products and equipment?', answer: 'You choose. The cleaner can use your products and equipment, or we bring our professional cleaning products, or our products and equipment, which means a hoover, a mop and similar cleaning kit.' },
    { question: 'Do I pay for parking or the congestion charge?', answer: 'Only if your cleaner drives and there is no free parking. Cleaners usually drive when they bring our equipment. Otherwise they normally come by public transport.' },
    { question: 'Is oven or carpet cleaning included?', answer: 'No. Oven cleaning and carpet cleaning are separate services. Ask about them when you request your quote.' },
    { question: 'Can ironing be included?', answer: 'Yes. Ironing can be done within your booked hours.' },
    { question: 'Can I book a cleaner for a day at short notice?', answer: 'Ask us. We do urgent cleans when a cleaner is free.' },
    { question: 'Do I need to be at home?', answer: 'No. Many customers let us in with a key, a key box or a door code. Tell us how to get in when you book.' },
    { question: 'What if I am not happy with something?', answer: "Tell us and we'll come back and fix it. No charge." }
  ],
  finalTitle: 'Ready to plan your day?',
  finalText: 'Tell us what is on your list.',
  // Short line used on /prices/ and in llms.txt.
  summary: 'One of our own cleaners for a full day of 8 hours, working through the list you set, in the order you choose. You choose how many cleaners come and whether they use your products and equipment or ours. We confirm your price before you book.'
};
