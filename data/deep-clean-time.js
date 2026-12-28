// Answer page: /how-long-does-a-deep-clean-take/ (bot task, weekly plan 28 Dec 2026).
// Hours come from the house cleaning time calculator engine, so this page and
// the calculator can never disagree. Do not hard code an hour table here.
// Deep cleaning is booked by the hour; the from rate comes from data/prices.js.

const { estimate } = require('../public/js/house-cleaning-time-calculator');
const { rateInputs } = require('./house-cleaning-time-calculator');

const PUBLISHED = '2026-12-28';
const PUBLISHED_LABEL = '28 December 2026';
const PATH = '/how-long-does-a-deep-clean-take/';

// Layout appends " | SN Cleaning Services" (55 characters in all). No prices.
const TITLE = 'How Long Does a Deep Clean Take?';
const H1 = 'How Long Does a Deep Clean Take?';
const META_DESCRIPTION = 'Find out how long a deep house clean takes by home size, condition and team size in London and Essex, plus how to estimate hours for your own home.';

const rates = rateInputs();
const DEEP_RATE = rates.deepHourly;

function half(n) {
  return Math.round(n * 2) / 2;
}

function hrs(n) {
  const v = half(n);
  return Number.isInteger(v) ? String(v) : v.toFixed(1);
}

function hoursFor(state) {
  return estimate(Object.assign({ service: 'deep', pets: 'none' }, state), rates).mid;
}

// low: well kept, one bathroom, no add ons. high: needs extra attention,
// typical bathroom count for the size, pets.
const SIZES = [
  { label: 'Studio flat', beds: 'studio', baths: '1' },
  { label: '1 bedroom flat', beds: '1', baths: '1' },
  { label: '2 bedroom flat or house', beds: '2', baths: '1' },
  { label: '3 bedroom house', beds: '3', baths: '2' },
  { label: '4 bedroom house', beds: '4', baths: '2' }
];

const rows = SIZES.map((s) => {
  const low = hoursFor({ bedrooms: s.beds, bathrooms: '1', condition: 'well' });
  const high = hoursFor({ bedrooms: s.beds, bathrooms: s.baths, condition: 'extra', pets: 'pets' });
  return {
    label: s.label,
    low: hrs(low),
    high: hrs(high),
    bathNote: s.baths === '1' ? '1 bathroom' : s.baths + ' bathrooms'
  };
});

const RANGE_LOW = hrs(hoursFor({ bedrooms: '1', bathrooms: '1', condition: 'well' }));
const RANGE_HIGH = hrs(hoursFor({ bedrooms: '4', bathrooms: '2', condition: 'extra', pets: 'pets' }));
const SIX = 6;

const BOOK_TOKEN = '{{book}}';

const answer = [
  'Most deep cleans take between ' + RANGE_LOW + ' and ' + RANGE_HIGH + ' cleaner hours. Where your home sits in that range depends on the number of bedrooms and bathrooms, how much grease is in the kitchen, how much limescale is in the bathrooms, and whether the home is lived in or empty. Cleaner hours are shared across the team, so two cleaners finish a 6 cleaner hour deep clean in about 3 hours on the clock. The booking form has a 3 hour minimum.'
];

const tableIntro = 'These are typical ranges from our house cleaning time calculator, not fixed quotes. The lower figure is a well kept home with one bathroom. The higher figure is a home that needs extra attention, with the usual number of bathrooms for its size and pets. A home with five bedrooms or more usually starts at around ' + hrs(hoursFor({ bedrooms: '5', bathrooms: '1', condition: 'well' })) + ' cleaner hours.';

const tableHeads = ['Home', 'Well kept', 'Needs extra attention'];

const addsTime = {
  h: 'What makes a deep clean take longer?',
  lead: 'Six things add the most time, and most of them come down to build up. None of them is a problem for the team, they just need planning into the hours you book.',
  items: [
    ['Kitchen grease', 'Grease on the hob, extractor, tiles and cupboard fronts has to be softened and lifted, not wiped. A kitchen that is cooked in every day takes longer than one that is not.'],
    ['Inside the oven', 'Cleaning inside the oven is an add on you choose when you book. It adds roughly half an hour in our time guide, and more if the oven is heavily carbonised.'],
    ['Limescale in more than one bathroom', 'Each extra bathroom adds about 45 minutes, because taps, shower screens, tiles and grout are descaled by hand with our own Limescale Remover.'],
    ['Pet hair', 'Hair settles on skirting boards, sofas, stairs and under beds. Homes with pets usually need about half an hour more.'],
    ['Busy surfaces', 'The team cleans around and under your things, so shelves, worktops and floors that are full take longer to do properly. Clearing them before we arrive saves time.'],
    ['Blinds and inside cupboards', 'Slatted blinds take time, because each slat is wiped. Inside cupboards and the fridge are cleaned when they are empty or you can make room, and each one adds time.']
  ]
};

const team = {
  h: 'How does the number of cleaners change the time?',
  lead: 'You book cleaner hours, and the team shares them. The total work stays the same whichever way you book it. More cleaners only shorten the time you wait on the clock.',
  rows: [
    { who: '1 cleaner', clock: String(SIX) },
    { who: '2 cleaners', clock: String(SIX / 2) },
    { who: '3 cleaners', clock: String(SIX / 3) }
  ],
  rowsCaption: 'A 6 cleaner hour deep clean',
  close: 'Most hourly deep cleans are done by one cleaner. For a longer clean you can ask for two or three cleaners when you book, so the home is finished in a morning instead of a whole day. Tell us if you need to be out of the house by a certain time and we plan the team around it.'
};

const estimateYours = {
  h: 'How do I work out the hours for my own home?',
  paras: [
    'Start with your size in the table above, then move towards the higher figure for each thing on the list that applies to you. If you are not sure, the /house-cleaning-time-calculator/ does the sums for you: pick deep clean, your bedrooms, bathrooms, condition and pets, and it shows a time guide.',
    'To see exactly what the team works through, room by room, use our /deep-cleaning-checklist/. Then open the booking form, choose your hours in half hour steps, and the price shows before you confirm.'
  ]
};

const areas = {
  h: 'Where do we do deep cleans?',
  paras: [
    'SN Cleaning Services does deep cleans across London inside the M25 and all of Essex, with our own trained, insured and DBS checked team. See /deep-house-cleaning/ for what the clean covers, or go straight to /deep-house-cleaning/london/ or /deep-house-cleaning/essex/.'
  ]
};

const ctaLine = 'Know roughly how long your home needs? Book it online and you see the price before you confirm.';

const faqs = [
  {
    q: 'What is the minimum booking for a deep clean?',
    a: 'The booking form has a 3 hour minimum for a deep clean, and you choose the total time in half hour steps. A well kept studio usually needs a little more than the minimum.'
  },
  {
    q: 'How much does a deep clean cost per hour?',
    a: 'Deep cleaning starts from £' + DEEP_RATE + ' per hour. Your total depends on the hours your home needs and any add ons, such as inside the oven, and the booking form shows the exact price before you confirm.'
  },
  {
    q: 'Is a deep clean quicker in an empty home?',
    a: 'Usually, yes. With no furniture or belongings to clean around, the team reaches every surface straight away. A lived in home takes longer because surfaces, shelves and floors have to be cleared and put back as the team works.'
  },
  {
    q: 'Do I need to be at home during the clean?',
    a: 'No. You can leave a key or arrange access and come back to a finished home. If you are in, the team works around you.'
  },
  {
    q: 'Do I need to provide a vacuum and mop?',
    a: 'Deep cleans booked by the hour come with professional products. You provide the vacuum and mop, or we can bring them on request once we know the property.'
  },
  {
    q: 'What if something is missed?',
    a: 'Tell us within 24 hours through your account or on WhatsApp, ideally with a photo, and a cleaner comes back to put it right at no extra cost.'
  }
];

const LINK_LABELS = {
  '/house-cleaning-time-calculator/': 'house cleaning time calculator',
  '/deep-cleaning-checklist/': 'deep cleaning checklist',
  '/deep-house-cleaning/london/': 'deep cleaning in London',
  '/deep-house-cleaning/essex/': 'deep cleaning in Essex',
  '/deep-house-cleaning/': 'deep house cleaning'
};

// Guard the copy: no compound hyphens, dashes or slashes in prose.
function check(label, text) {
  const prose = String(text).replace(/\/[a-z0-9\-\/]+\//g, '');
  if (/[\u2013\u2014]/.test(prose)) throw new Error(label + ': dash in copy');
  if (/[a-z]-[a-z]/i.test(prose)) throw new Error(label + ': hyphen joining words');
  if (/[a-z]\/[a-z]/i.test(prose)) throw new Error(label + ': slash joining words');
  if (/eco friendly|fixed price|subcontract|72 hour/i.test(prose)) throw new Error(label + ': banned wording');
}
[TITLE, META_DESCRIPTION, tableIntro, ctaLine, addsTime.lead, team.lead, team.close].concat(answer, estimateYours.paras, areas.paras)
  .forEach((t, i) => check('copy ' + i, t));
addsTime.items.forEach((it) => { check('adds ' + it[0], it[0]); check('adds ' + it[0], it[1]); });
faqs.forEach((f) => { check('faq', f.q); check('faq', f.a); });
if (/£/.test(TITLE + META_DESCRIPTION)) throw new Error('No prices in title or meta');
if (!DEEP_RATE) throw new Error('Deep cleaning hourly rate missing from data/prices.js');

module.exports = {
  PUBLISHED,
  PUBLISHED_LABEL,
  PATH,
  TITLE,
  H1,
  META_DESCRIPTION,
  BOOK_TOKEN,
  LINK_LABELS,
  answer,
  tableIntro,
  tableHeads,
  rows,
  addsTime,
  team,
  estimateYours,
  areas,
  ctaLine,
  faqs
};
