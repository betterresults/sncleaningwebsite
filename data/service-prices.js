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
    title: 'Mattress Cleaning Prices London & Essex | By Size',
    metaDescription: 'Mattress cleaning prices in London and Essex for single, double, king and super king mattresses, with a minimum visit charge. Book online.',
    answer: 'Mattress cleaning with SN Cleaning Services is priced by the size of the mattress. A visit has a £120 minimum, and you can combine mattresses with carpets and sofas to reach it.',
    tables: [{ caption: 'Mattresses', columns: ['Size', 'Price'], rows: itemRows('mattresses') }],
    facts: ['Priced by size', `£${MACHINE_MINIMUM} minimum visit`, 'Combine with carpets and sofas', 'No VAT added'],
    faqs: machineFaqs('mattresses'),
    calculator: true
  }
};

module.exports = { PUBLISHED, PAGES };
