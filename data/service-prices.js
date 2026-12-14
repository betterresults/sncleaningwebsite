// Prices pages for the services without their own calculator page (Silvia, 12 Dec 2026):
// /domestic-cleaning/prices/, /airbnb-cleaning/prices/, /carpet-cleaning-services/prices/,
// /upholstery-cleaning/prices/ and /mattress-cleaning/prices/.
// Every amount is copied from the live Dilvon booking forms and price tables (read 12 Dec 2026).
// Carpet, upholstery and mattress match data/carpet-cleaning-cost-calculator.js exactly.
// Deep cleaning is left out until the manager confirms its hourly rates (the Dilvon tables conflict).
const calc = require('./carpet-cleaning-cost-calculator');

const PUBLISHED = '2026-12-12';
const MACHINE_MINIMUM = 120;

const equipmentNote = 'The first rate is when you have a hoover and mop we can use. The second is when we bring our own equipment. Cleaning products are included in both.';

function itemRows(groupKey) {
  const group = calc.groups.find((g) => g.key === groupKey);
  return group.items.map((i) => [i.label, i.priceLabel]);
}

const machineFaqs = (thing) => [
  { q: 'Is there a minimum charge?', a: `Yes. A visit for carpets, sofas or mattresses has a £${MACHINE_MINIMUM} minimum, because the same machine cleans all three. You can combine ${thing} with carpets, sofas and mattresses in one visit to reach it. The minimum does not apply when carpet cleaning is added to an end of tenancy clean.` },
  { q: 'How do I see my exact price?', a: 'Click Get a quote, enter your postcode and email, choose your items and the booking form shows the total before you confirm. You can also try our carpet, sofa and mattress calculator first.' },
  { q: 'Do your prices include VAT?', a: 'SN Cleaning Services is not VAT registered, so there is no VAT to add.' },
  { q: 'Are the prices the same in London and Essex?', a: 'Yes, the item prices are the same across London and Essex.' }
];

const PAGES = {
  'domestic-cleaning': {
    name: 'Domestic cleaning',
    title: 'Domestic Cleaning Prices London & Essex | Hourly Rates',
    metaDescription: 'Domestic cleaning prices in London and Essex: hourly rates for weekly, fortnightly, monthly and one off cleans, with a 3 hour minimum. Book online.',
    answer: 'Domestic cleaning with SN Cleaning Services is charged by the hour, per cleaner, with a 3 hour minimum a visit. The rate depends on how often we come and whether we use your hoover and mop or bring our own. Weekly cleans cost the least per hour.',
    tables: [
      {
        caption: 'Hourly rates per cleaner',
        columns: ['How often', 'Your hoover and mop', 'We bring equipment'],
        rows: [['Weekly', '£23', '£25'], ['Fortnightly', '£24', '£27'], ['Monthly', '£27', '£29'], ['One off', '£27', '£29']],
        note: equipmentNote
      }
    ],
    facts: ['3 hour minimum a visit', 'Cleaning products included', '24 hour re clean guarantee', 'No VAT added'],
    faqs: [
      { q: 'How much is a 3 hour weekly clean?', a: 'A 3 hour weekly clean is £69 when we use your hoover and mop, or £75 when we bring our own equipment.' },
      { q: 'Why is a weekly clean cheaper per hour?', a: 'Regular visits keep the home under control, so the same cleaner can work through it at a steady pace. That is why weekly and fortnightly visits cost less per hour than a monthly or one off clean.' },
      { q: 'Is there a minimum number of hours?', a: 'Yes, every domestic visit is at least 3 hours. You choose the hours on the booking form, up to 10 hours a visit.' },
      { q: 'What if something is missed?', a: 'Tell us within 24 hours and we come back to clean it again at no extra cost.' },
      { q: 'Do your prices include VAT?', a: 'SN Cleaning Services is not VAT registered, so there is no VAT to add.' }
    ]
  },
  'airbnb-cleaning': {
    name: 'Airbnb cleaning',
    title: 'Airbnb Cleaning Prices London & Essex | Hourly Rates',
    metaDescription: 'Airbnb cleaning prices in London and Essex: hourly rates for changeovers, mid stay, refresh and one off cleans, with a 2 hour minimum. Book online.',
    answer: 'Airbnb cleaning with SN Cleaning Services is charged by the hour, per cleaner, with a 2 hour minimum a visit, so a studio only pays for the time it needs. The rate depends on the type of clean and whether we use your hoover and mop or bring our own.',
    tables: [
      {
        caption: 'Hourly rates per cleaner',
        columns: ['Type of clean', 'Your hoover and mop', 'We bring equipment'],
        rows: [['Check in and check out', '£26', '£28'], ['Mid stay', '£24', '£26'], ['Refresh clean', '£23', '£25'], ['One off clean', '£29', '£35']],
        note: equipmentNote
      }
    ],
    facts: ['2 hour minimum a visit', 'Cleaning products included', 'Beds made and bathrooms reset', 'No VAT added'],
    faqs: [
      { q: 'How much is a changeover for a one bedroom flat?', a: 'Most one bedroom changeovers take 2 to 3 hours. At £26 an hour with your hoover and mop, 2 hours is £52 and 3 hours is £78. The booking form shows the exact total before you confirm.' },
      { q: 'What is the difference between a changeover and a refresh clean?', a: 'A check in and check out clean gets the whole property ready for the next guest. A refresh clean is for a property that was already cleaned but has stood empty for a while, so it only needs dusting, floors and a wipe of the kitchen and bathroom.' },
      { q: 'Is there a minimum number of hours?', a: 'Yes, every Airbnb visit is at least 2 hours.' },
      { q: 'Do your prices include VAT?', a: 'SN Cleaning Services is not VAT registered, so there is no VAT to add.' }
    ]
  },
  'carpet-cleaning-services': {
    name: 'Carpet cleaning',
    title: 'Carpet Cleaning Prices London & Essex | Rooms and Rugs',
    metaDescription: 'Carpet cleaning prices in London and Essex for each room, stairs, hallway and rug, with a minimum visit charge. See the list and book online.',
    answer: 'Carpet cleaning with SN Cleaning Services is priced per room, staircase, hallway or rug, so you only pay for what you need cleaned. A visit has a £120 minimum, and you can combine carpets with sofas and mattresses to reach it.',
    tables: [{ caption: 'Carpets and rugs', columns: ['Item', 'Price'], rows: itemRows('carpets') }],
    facts: ['Priced per room or rug', `£${MACHINE_MINIMUM} minimum visit`, 'Stains pre treated', 'No VAT added'],
    faqs: machineFaqs('carpets'),
    calculator: true
  },
  'upholstery-cleaning': {
    name: 'Upholstery cleaning',
    title: 'Sofa and Upholstery Cleaning Prices London & Essex',
    metaDescription: 'Sofa and upholstery cleaning prices in London and Essex for sofas, armchairs, dining chairs, headboards and curtains. See the list and book online.',
    answer: 'Upholstery cleaning with SN Cleaning Services is priced per item: sofas, armchairs, dining chairs, ottomans, headboards and curtains. A visit has a £120 minimum, and you can combine sofas with carpets and mattresses to reach it.',
    tables: [{ caption: 'Sofas and upholstery', columns: ['Item', 'Price'], rows: itemRows('sofas') }],
    facts: ['Priced per item', `£${MACHINE_MINIMUM} minimum visit`, 'Combine with carpets and mattresses', 'No VAT added'],
    faqs: machineFaqs('sofas'),
    calculator: true
  },
  'mattress-cleaning': {
    name: 'Mattress cleaning',
    // Rebuilt 14 Dec 2026 (Silvia): sizes shown, no repeated company facts, booking close to the prices.
    layout: 'sizes',
    title: 'Mattress Cleaning Prices in London and Essex by Size',
    metaDescription: 'Mattress cleaning prices in London and Essex for single, double, king and super king sizes, cleaned on one side or both. Total shown before you book.',
    h1: 'Mattress cleaning prices in London and Essex',
    answer: 'Cleaning one side of a mattress with SN Cleaning Services costs £39 for a single, £59 for a double, £69 for a king and £89 for a super king. Both sides cost £59, £89, £99 and £119. Prices are the same in London and Essex, with a £120 minimum visit.',
    proof: '5 star rating on Google',
    // Standard UK mattress sizes, Which? mattress size guide (checked 14 Dec 2026).
    sizes: [
      { key: 'single', label: 'Single', cm: [90, 190], ft: '3ft x 6ft 3in', price: 39, both: 59 },
      { key: 'double', label: 'Double', cm: [135, 190], ft: '4ft 6in x 6ft 3in', price: 59, both: 89 },
      { key: 'king', label: 'King', cm: [150, 200], ft: '5ft x 6ft 6in', price: 69, both: 99 },
      { key: 'super-king', label: 'Super king', cm: [180, 200], ft: '6ft x 6ft 6in', price: 89, both: 119 }
    ],
    tables: [{ caption: 'Mattresses', columns: ['Size', 'Price'], rows: itemRows('mattresses') }],
    minimum: {
      h2: 'How does the £120 minimum work?',
      answer: `Every carpet, sofa and mattress visit from SN Cleaning Services has a £${MACHINE_MINIMUM} minimum, because the same machine cleans all three and our team drives it to you. If your items come to less than £${MACHINE_MINIMUM}, you pay £${MACHINE_MINIMUM} and can add more items up to that amount at no extra cost.`,
      examples: [
        { title: 'One double mattress', lines: [['Double mattress, one side', 59], ['Double bedroom carpet', 59]], pay: 120 },
        { title: 'Two singles, both sides', lines: [['Single mattress, both sides', 59], ['Single mattress, both sides', 59], ['Hallway carpet', 22]], pay: 140 },
        { title: 'King and sofa', lines: [['King mattress, both sides', 99], ['3 seater sofa', 89]], pay: 188 }
      ]
    },
    steps: {
      h2: 'What does a mattress clean include?',
      lead: 'The SN Cleaning Services team cleans every mattress in the same order:',
      items: [
        'We check the material, so we use the right method for it.',
        'We treat stains.',
        'We treat for dust mites.',
        'We give it a sanitising clean on one side, or on both sides if you booked both and the mattress can be turned.',
        'We treat odours.',
        'We dry it as quickly as possible.',
        'We do a final check before we leave.'
      ]
    },
    howToBook: {
      h2: 'How do I book a mattress clean?',
      items: [
        "Click Get a Free Quote and choose your mattresses, plus anything else you'd like cleaned.",
        'Pick a day that suits you and see your total before you confirm.',
        'Our team arrives with the machine and products and cleans everything on your list.'
      ]
    },
    faqs: [
      { q: 'Should I clean one side or both sides?', a: "One side cleans the top you sleep on. Both sides means the team turns the mattress and cleans the underside too, so the whole mattress is done. Both sides only works if the mattress can be turned: one sided memory foam is cleaned on the top only." },
      { q: 'How long until I can sleep on it?', a: "Most mattresses dry within a few hours. Put a mattress protector on, or wait until it's fully dry, before you make the bed." },
      { q: 'Will every stain come out?', a: 'Not always. Old stains, or ones treated before with other products, may not lift completely. The SN Cleaning Services team tells you honestly what to expect before starting.' },
      { q: 'Is it safe for children and pets?', a: "Yes, once it's dry. Keep children and pets off the mattress until then." },
      { q: 'What should I tell you before the visit?', a: "Tell us about any stains, pets, parking or stairs, and whether a mattress can't be turned, so the team can plan the clean." },
      { q: "What if I'm not happy with the result?", a: 'Tell us within 24 hours through your customer account or WhatsApp, and we come back and clean it again at no extra cost.' }
    ],
    related: [
      { href: '/mattress-cleaning/', text: 'mattress cleaning service' },
      { href: '/carpet-cleaning-services/prices/', text: 'carpet cleaning prices' },
      { href: '/upholstery-cleaning/prices/', text: 'sofa and upholstery cleaning prices' }
    ],
    closing: {
      h2: 'Get your exact price online',
      text: "Choose your mattresses, add anything else you'd like cleaned, and see your total before you book. Questions first? Message us on WhatsApp, Monday to Friday 7am to 10pm and weekends 8am to 5pm."
    },
    calculator: true
  }
};

module.exports = { PUBLISHED, PAGES };
