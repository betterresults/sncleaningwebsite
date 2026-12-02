// Airbnb host guide (public page, /airbnb-host-guide/).
// How hosts grow the business: the poor cleaning cost calculator at the top
// (maths in public/js/airbnb-host-guide-calculator.js, shared with the server),
// then Silvia's advice on cleaning, linen, smell, basics, the welcome, the
// welcome book, presentation and choosing a cleaning partner.
// Prose lives in views/airbnb-host-guide.ejs. FAQs live here so the page and
// the FAQPage schema share one copy. The only price is the Airbnb from price,
// read from data/prices.js at render. Never put a price in the title, meta
// description or H1. Do not claim a linen hire or laundry service here: what
// the team does with linen is the wording on the turnover checklist.

const { servicePrice } = require('./prices');

const PUBLISHED = '2026-12-02';
const PUBLISHED_LABEL = '2 December 2026';

// Rendered as is (over 37 characters, so the layout adds no brand suffix). 50 to 60 characters.
const TITLE = 'How to Get More Airbnb Bookings and Higher Nightly Rates';
const H1 = 'How to get more Airbnb bookings and a higher nightly rate';
const META_DESCRIPTION = 'How to get more Airbnb bookings and a higher nightly rate: see what poor cleaning costs you, then get the linen, smell and welcome right. Free PDF guide.';

const PATH = '/airbnb-host-guide/';
const PDF_PATH = '/downloads/sn-cleaning-services-airbnb-host-guide.pdf';
const CALCULATOR_PATH = '/airbnb-host-guide/#calculator';
const BLOG_PATH = '/blog/why-we-said-no-to-cheap-airbnb-changeovers/';

if (TITLE.length > 60 || TITLE.length < 50) {
  throw new Error('Airbnb host guide title is ' + TITLE.length + ' characters');
}
if (META_DESCRIPTION.length > 155 || META_DESCRIPTION.length < 140) {
  throw new Error('Airbnb host guide meta description is ' + META_DESCRIPTION.length + ' characters');
}
if (/£/.test(TITLE + META_DESCRIPTION + H1)) {
  throw new Error('Airbnb host guide title, H1 and meta description must not contain a price');
}

// Calculator (Silvia, 2 Dec 2026). Defaults are example figures for the host to change.
const CALC_DEFAULTS = { nightly: 120, turnovers: 5, stay: 3, badReviews: 1, refund: 45, level: '' };

const CALC_FIELDS = [
  { name: 'nightly', label: 'Price per night', unit: '£', min: 0, max: 5000, step: 1, hint: 'Your average nightly rate.' },
  { name: 'turnovers', label: 'Turnovers per month', unit: 'stays', min: 0, max: 100, step: 1, hint: 'How many guests check out in a typical month.' },
  { name: 'stay', label: 'Average stay length', unit: 'nights', min: 1, max: 31, step: 0.5, hint: 'Nights per booking, on average.' },
  { name: 'badReviews', label: 'Bad cleaning reviews per month', unit: 'reviews', min: 0, max: 100, step: 0.5, hint: 'Reviews or messages that complain about the cleaning.' },
  { name: 'refund', label: 'Refund or discount per complaint', unit: '£', min: 0, max: 5000, step: 1, hint: 'Hosts often give around £40 to £50.' }
];

// The drop for each level lives in the calculator engine (DROPS). Wording here.
const CALC_LEVELS = [
  { key: 'low', name: 'Low', text: 'Lots of good reviews, and just the odd bad one about cleaning', effect: 'bookings 10% lower by month 12' },
  { key: 'medium', name: 'Medium', text: 'Plenty of good cleaning reviews, but a couple of bad ones', effect: 'bookings 20% lower by month 12' },
  { key: 'high', name: 'High', text: 'Around 40 to 50% of guests say the cleaning wasn\'t good', effect: 'bookings 40% lower by month 12' }
];

// "From £26/hour" in data/prices.js becomes "£26 an hour". Null if the label changes shape.
function airbnbHourly() {
  const label = servicePrice('airbnb-cleaning') || '';
  const match = label.match(/£(\d+(?:\.\d+)?)\/hour/);
  return match ? '£' + match[1] + ' an hour' : null;
}

// The basics a guest expects to find (Silvia). Ticked on the page and in the PDF.
const basics = [
  {
    name: 'Kitchen',
    items: ['Salt and pepper', 'Sugar', 'Cooking oil', 'Coffee', 'A selection of teas', 'Milk in the fridge for the first cup', 'Washing up liquid and a clean sponge', 'Dishwasher tablets', 'Bin bags', 'Kitchen roll']
  },
  {
    name: 'Bathroom',
    items: ['Toilet roll, with spares', 'Hand soap', 'Shower gel and shampoo', 'Clean towels for every guest', 'A hairdryer']
  },
  {
    name: 'Bedrooms and living areas',
    items: ['Fresh, ironed bed linen on every bed', 'Spare pillows and a spare blanket', 'Hangers in the wardrobe', 'Wifi name and password where guests can see it', 'The welcome book']
  }
];

// Questions to ask a cleaning company before you trust it with your listing.
const partnerQuestions = [
  'Are the cleaners your own team, trained and DBS checked, or subcontractors?',
  'Do you change every bed and every towel after every stay, including one night stays?',
  'How long do you plan for a turnover of this size, and why?',
  'What happens if a guest finds something you missed?',
  'What happens if a cleaner cannot make it on the day?',
  'Will you tell me about damage, stains or low supplies before the next guest arrives?'
];

const redFlags = [
  'A price per changeover that could not possibly cover a proper clean and a full linen change.',
  'A plan that gives a three bedroom property the time you would give a studio.',
  'Any suggestion that a bed can be made to look changed without fresh sheets.',
  'No clear answer about who the cleaner is, or a different stranger every time.',
  'No way to put things right if a guest complains.'
];

function faqs() {
  const hourly = airbnbHourly();
  const priceAnswer = hourly
    ? 'Our Airbnb turnovers start from ' + hourly + ', per cleaner, with a 2 hour minimum and cleaning products included. You see the exact price in the booking form before you confirm. We cover London inside the M25 and Essex, but not Kent, and the clean is done by our own trained, insured, DBS checked team.'
    : 'You see the exact price in the booking form before you confirm. We cover London inside the M25 and Essex, but not Kent, and the clean is done by our own trained, insured, DBS checked team.';
  return [
    {
      q: 'How does the poor cleaning cost calculator work?',
      a: 'Your income now is turnovers per month times average stay times price per night. The level you pick sets how far bookings fall by month 12: 10%, 20% or 40%. The fall is gradual, a twelfth more each month, and the gap between each month and your income now is added up over the year. Refunds are your bad cleaning reviews per month times the refund, times 12.'
    },
    {
      q: 'Are the Low, Medium and High levels based on research?',
      a: 'No. They are estimates to show the effect of cleaning reviews on a listing over a year, not research figures or Airbnb data. The calculator suggests a level from your own bad review rate, and you can choose a different one if you think it fits your listing better.'
    },
    {
      q: 'What matters most for good Airbnb reviews?',
      a: 'Location matters, but you cannot change it once you own the property. Of the things you can control, the cleaning matters most, then the presentation of the property and the welcome. A guest forgives a missing teabag. They do not forgive a dirty bathroom, a bad smell or sheets that are not fresh.'
    },
    {
      q: 'How often should Airbnb bed linen be changed?',
      a: 'After every stay, for every guest, even after a single night. Fresh linen should be washed, properly dried and ironed. A bed that has only been smoothed over is not a changed bed, and guests can tell.'
    },
    {
      q: 'What should I leave as a welcome for Airbnb guests?',
      a: 'Something small and personal is enough: good coffee, a choice of teas or something sweet. Some hosts also agree a gift with a well rated local pub or restaurant, such as two drinks on the house when guests order a meal, presented as a gift from you.'
    },
    {
      q: 'What should an Airbnb welcome book include?',
      a: 'Everything about the property in one place: the wifi, the heating and hot water and how to turn them on and off, the appliances, the bins, check in and check out, parking and the house rules. Then the area: restaurants, shops, bars and things to see, each with a postcode and a QR code for directions.'
    },
    {
      q: 'How do I choose a cleaner for my Airbnb?',
      a: 'Treat it as choosing a partner for your business. Ask whether the cleaners are their own trained team, whether they change every bed after every stay, how long they plan for your property and what happens if something is missed. Be wary of a price that cannot cover a proper clean and a full linen change.'
    },
    {
      q: 'How much does Airbnb cleaning cost with SN Cleaning Services?',
      a: priceAnswer
    }
  ];
}

module.exports = {
  PUBLISHED,
  PUBLISHED_LABEL,
  TITLE,
  H1,
  META_DESCRIPTION,
  PATH,
  PDF_PATH,
  CALCULATOR_PATH,
  BLOG_PATH,
  basics,
  partnerQuestions,
  redFlags,
  airbnbHourly,
  CALC_DEFAULTS,
  CALC_FIELDS,
  CALC_LEVELS,
  faqs
};
