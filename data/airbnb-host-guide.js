// Airbnb host guide (public page, /airbnb-host-guide/).
// Silvia's own advice for hosts: cleaning, linen, smell, basics, the welcome,
// the welcome book, presentation and choosing a cleaning partner.
// Prose lives in views/airbnb-host-guide.ejs. FAQs live here so the page and
// the FAQPage schema share one copy. The only price is the Airbnb from price,
// read from data/prices.js at render. Never put a price in the title, meta
// description or H1. Do not claim a linen hire or laundry service here: what
// the team does with linen is the wording on the turnover checklist.

const { servicePrice } = require('./prices');

const PUBLISHED = '2026-12-02';
const PUBLISHED_LABEL = '2 December 2026';

// Layout appends " | SN Cleaning Services" when the result is 60 characters or under.
const TITLE = 'Airbnb Host Guide for Better Reviews';
const H1 = 'Airbnb host guide: more bookings, better reviews and a higher nightly rate';
const META_DESCRIPTION = 'Airbnb host guide by Silvia at SN Cleaning Services: the cleaning, linen, smell, welcome book and basics that win reviews. Free PDF template included.';

const PATH = '/airbnb-host-guide/';
const PDF_PATH = '/downloads/sn-cleaning-airbnb-host-checklist-and-welcome-book.pdf';
const CALCULATOR_PATH = '/airbnb-bad-review-cost-calculator/';
const BLOG_PATH = '/blog/why-we-said-no-to-cheap-airbnb-changeovers/';

const RENDERED_TITLE = TITLE + ' | SN Cleaning Services';
if (RENDERED_TITLE.length > 60 || RENDERED_TITLE.length < 38) {
  throw new Error('Airbnb host guide title renders at ' + RENDERED_TITLE.length + ' characters');
}
if (META_DESCRIPTION.length > 155 || META_DESCRIPTION.length < 140) {
  throw new Error('Airbnb host guide meta description is ' + META_DESCRIPTION.length + ' characters');
}
if (/£/.test(TITLE + META_DESCRIPTION + H1)) {
  throw new Error('Airbnb host guide title, H1 and meta description must not contain a price');
}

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

// Host checklist for the PDF (pages 1 and 2). Basics and partner questions are shared with the page.
function hostChecklist() {
  return [
    {
      name: 'The cleaning standard',
      items: [
        'Every turnover treated like a full clean: check everything and move everything',
        'Shower, bath, sink and taps free of hair, marks and limescale',
        'Fridge cleared of guest leftovers, bins emptied and relined',
        'Under beds and inside wardrobes checked for anything left behind',
        'Washing machine and dishwasher checked',
        'Damage, stains or maintenance issues reported before the next guest'
      ]
    },
    {
      name: 'Linen and towels',
      items: [
        'Fresh linen on every bed after every stay, including one night stays',
        'Linen washed, fully dried and ironed',
        'Beds made hotel style, the same way every time',
        'Fresh towels for every guest',
        'Stained or thin linen and towels replaced',
        'Clean sets stored somewhere dry, away from the bathroom'
      ]
    },
    {
      name: 'A fresh smell',
      items: [
        'Bins, fridge, drains, washing machine seal and dishwasher filter checked',
        'Windows opened during the clean',
        'Floors finished with a cleaning product that smells really good',
        'Towels and linen completely dry before they go back'
      ]
    },
    {
      name: 'The basics',
      items: basics.reduce((all, group) => all.concat(group.items), [])
    },
    {
      name: 'The welcome',
      items: [
        'A small treat: welcome coffee, a choice of teas or something sweet',
        'A short personal note',
        'The welcome book out where guests will see it'
      ]
    },
    {
      name: 'Local gift idea',
      items: [
        'A deal agreed with a really well rated local pub or restaurant',
        'A voucher such as "drinks on us": two free drinks when guests order lunch or dinner',
        'Presented as a gift from you, the host'
      ]
    },
    {
      name: 'Choosing a cleaning partner',
      items: partnerQuestions
    }
  ];
}

function faqs() {
  const hourly = airbnbHourly();
  const priceAnswer = hourly
    ? 'Our Airbnb turnovers start from ' + hourly + ', per cleaner, with a 2 hour minimum and cleaning products included. You see the exact price in the booking form before you confirm. We cover London inside the M25 and Essex, but not Kent, and the clean is done by our own trained, insured, DBS checked team.'
    : 'You see the exact price in the booking form before you confirm. We cover London inside the M25 and Essex, but not Kent, and the clean is done by our own trained, insured, DBS checked team.';
  return [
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
  hostChecklist,
  faqs
};
