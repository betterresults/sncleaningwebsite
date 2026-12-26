// Tenancy deposit deduction risk scanner (Dana, bot task 164, 25 Dec 2026).
// Page: /deposit-deduction-risk-scanner/. Maths: public/js/deposit-deduction-risk-scanner.js.
//
// Home, bathroom and oven prices are read from data/eot-prices.js (the live end of
// tenancy price list). The steam cleaning items below are read from the same file: they
// are the end of tenancy tables in Dilvon (carpet, sofa and mattress cleaning added to an
// end of tenancy clean), checked 26 Dec 2026 (Dana, bot task 207). They are not the
// standalone carpet and mattress service prices. Change them only in data/eot-prices.js.
//
// Deposit scheme figures: each scheme stays separate. Never invent a deduction in pounds.

const eot = require('./eot-prices');

const PUBLISHED = '2026-12-25';
const PUBLISHED_LABEL = '25 December 2026';
// Last real change: steam prices moved to the end of tenancy tables (bot task 207).
const UPDATED = '2026-12-26';
const UPDATED_LABEL = '26 December 2026';
const PATH = '/deposit-deduction-risk-scanner/';

// Layout appends " | SN Cleaning Services" (53 characters in total).
const TITLE = 'Deposit Deduction Risk Scanner';
const H1 = 'Tenancy Deposit Deduction Risk Scanner';
const META_DESCRIPTION = 'Check which cleaning issues put your UK tenancy deposit at risk before check out. Compare your risk with live London and Essex end of tenancy quotes.';
const HERO_LINE = 'Check which rooms and cleaning jobs put your UK tenancy deposit at risk before check out, then compare your risk with an exact London and Essex end of tenancy quote.';

const DEFAULT_DEPOSIT = 1175;
const SHARE_URL = 'https://sncleaningservices.co.uk' + PATH;

function gbp(n) {
  const pennies = Math.round(Number(n) * 100);
  if (!isFinite(pennies)) return '';
  if (pennies % 100 === 0) return '£' + (pennies / 100).toLocaleString('en-GB');
  return '£' + (pennies / 100).toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function eotExtra(group, label) {
  const g = eot.extras.find((x) => x.group === group);
  const item = g && g.items.find((x) => x.label === label);
  if (!item) throw new Error('End of tenancy price list has no ' + group + ': ' + label);
  return item.price;
}
const CARPET = 'Carpet cleaning, added to your end of tenancy clean';
const SOFA = 'Sofas and soft furnishings';
const MATTRESS = 'Mattresses';

const steam = {
  carpet: [
    { key: 'carpet-single', label: 'Single bedroom carpet', price: eotExtra(CARPET, 'Single bedroom') },
    { key: 'carpet-double', label: 'Double bedroom carpet', price: eotExtra(CARPET, 'Double bedroom') },
    { key: 'carpet-living', label: 'Living room carpet', price: eotExtra(CARPET, 'Living room') }
  ],
  sofa: [
    { key: 'sofa-2', label: '2 seater sofa', price: eotExtra(SOFA, '2 seater sofa') },
    { key: 'sofa-3', label: '3 seater sofa', price: eotExtra(SOFA, '3 seater sofa') }
  ],
  mattress: [
    { key: 'mattress-single', label: 'Single mattress, one side', price: eotExtra(MATTRESS, 'Single') },
    { key: 'mattress-double', label: 'Double mattress, one side', price: eotExtra(MATTRESS, 'Double') }
  ]
};

// high: on the list of what letting agents check at check out (knowledge base).
const rooms = [
  {
    key: 'kitchen',
    title: 'Kitchen',
    areas: [
      { key: 'oven', label: 'Baked oven grease', high: true, note: 'Part of your end of tenancy clean. Your price follows your oven type.' },
      { key: 'extractor', label: 'Extractor hood grease', high: true, note: 'Covered in the standard end of tenancy clean.' },
      { key: 'fridge', label: 'Fridge and freezer residue', high: true, note: 'Covered in the standard end of tenancy clean.' },
      { key: 'sink', label: 'Limescale on kitchen sink and taps', high: true, note: 'Covered in the standard end of tenancy clean.' }
    ]
  },
  {
    key: 'bathroom',
    title: 'Bathroom',
    areas: [
      { key: 'glass', label: 'Cloudy shower glass', high: true, note: 'Covered in the standard end of tenancy clean.' },
      { key: 'limescale', label: 'Limescale on taps and tiles', high: true, note: 'Covered in the standard end of tenancy clean.' },
      { key: 'mould', label: 'Mould on sealant and grout', high: false, note: 'Covered in the standard end of tenancy clean.' }
    ]
  },
  {
    key: 'living',
    title: 'Living areas and bedrooms',
    areas: [
      { key: 'skirting', label: 'Dusty skirting boards and window sills', high: true, note: 'Covered in the standard end of tenancy clean.' },
      { key: 'carpet', label: 'Carpet marks or pet hair', high: false, steam: 'carpet', note: 'Carpets are vacuumed as standard. Add steam cleaning for marks.' },
      { key: 'sofa', label: 'Sofa stains', high: false, steam: 'sofa', note: 'Optional steam cleaning, added to your clean.' },
      { key: 'mattress', label: 'Mattress marks', high: false, steam: 'mattress', note: 'Optional steam cleaning, added to your clean.' }
    ]
  }
];

const RISK = {
  low: {
    label: 'Low inventory risk',
    text: 'The check out inspection still compares every room with your check in inventory, so the whole home has to match it.'
  },
  medium: {
    label: 'Medium inventory risk',
    text: 'You have flagged several areas that can be noted on the check out report if they do not match your check in inventory.'
  },
  high: {
    label: 'High inventory risk',
    text: 'You have flagged many areas, including ones agents look at closely. Any of them can end up on the check out report and in a cleaning claim.'
  }
};

const STATS_LINE = 'In the TDS Annual Review 2025 to 2026, cleaning featured in 53% of TDS Insured and 63% of TDS Custodial disputes in England and Wales, and formal adjudications took an average of 17 days. The DPS says cleaning was the top cause of its 2025 deposit claims, at 29.38%.';

const HONESTY_LINE = 'A landlord can only claim the reasonable, actual cost of putting the home back to its check in standard, so this scanner does not guess a deduction. It shows your deposit next to our price to put those areas right first.';

const CHARGES_NOTE = 'Same prices across London and Essex, no VAT added. Urgent, Sunday or bank holiday bookings carry a ' + gbp(eot.sameDayFee) + ' booking fee. London Congestion Charge and parking are added only when they apply.';

const CARPET_CAVEAT = 'Carpets are vacuumed in every end of tenancy clean. If your agent asks for professional carpet cleaning and it was not booked, the deposit back guarantee cannot cover it.';

const GUARANTEE = {
  title: '7 day re clean guarantee',
  text: 'Your home will be empty, so you have 7 days. Tell us through your customer account or on WhatsApp, and we come back and re clean anything cleaning related that the letting agent flagged, at no extra cost. Our deposit back guarantee covers everything related to the cleaning you booked. The work is done by our own trained, insured and DBS checked team, never subcontractors.'
};

const trust = [
  '5.0 on Google reviews',
  '12 years in business',
  'Own trained, insured and DBS checked team, never subcontractors',
  '7 day re clean guarantee'
];

const disputes = {
  heading: 'Why does cleaning cause more UK deposit disputes than anything else?',
  answer: 'Cleaning is the issue deposit schemes see most. A landlord compares the check out report with the check in inventory, and grease, limescale and dust are not fair wear and tear. Every protected deposit sits in a government approved scheme, and the schemes publish their own figures. SN Cleaning Services keeps each one separate below.',
  schemes: [
    {
      id: 'tds-review',
      name: 'TDS Annual Review 2025 to 2026',
      period: 'Published December 2026, England and Wales',
      stat: '53%',
      caption: 'of TDS Insured disputes featured cleaning',
      facts: ['63% of TDS Custodial disputes featured cleaning', 'Cleaning was the top cause of disputes', 'Formal adjudications took an average of 17 days'],
      url: 'https://www.tenancydepositscheme.com/article/TDS-Annual-Review-2025-26-Protecting-2-7-billion-in-tenancy-deposits-and-raising-standards-across-the-UK',
      sourceName: 'TDS Annual Review 2025 to 2026'
    },
    {
      id: 'dps',
      name: 'The DPS, 2025 claims',
      period: 'Official release, June 2026',
      stat: '29.38%',
      caption: 'of 2025 DPS deposit claims involved cleaning',
      facts: ['The top cause for the fifth year running', 'Rising every year from 24.57% in 2021'],
      url: 'https://www.depositprotection.com/news-insights/cleaning-main-cause-of-tenancy-deposit-deductions-for-a-fifth-year-running',
      sourceName: 'The DPS, June 2026'
    },
    {
      id: 'tds-briefing',
      name: 'TDS Statistical Briefing',
      period: 'Year to March 2025, England and Wales',
      stat: '£1,175',
      caption: 'is the average protected tenancy deposit',
      facts: ['This scanner starts with this amount', 'Change it to your own deposit'],
      url: 'https://7fb334f1-4cb2-487c-a4bf-6cbf5bf762cb.usrfiles.com/ugd/7fb334_0e2b37ea7946459b93512a57d5904ca0.pdf',
      sourceName: 'TDS Statistical Briefing (PDF)'
    }
  ],
  law: 'Your landlord must protect your deposit in one of the government approved schemes (DPS, mydeposits or TDS), and if you disagree with a deduction the scheme can settle it.',
  lawUrl: 'https://www.gov.uk/tenancy-deposit-protection',
  lawName: 'GOV.UK tenancy deposit protection'
};

const checks = {
  heading: 'What do letting agents and inventory clerks check room by room?',
  answer: 'They check the places dirt hides: inside cupboards and appliances, limescale on taps and shower screens, grease on the extractor, and dust on skirting boards, door frames and switches, all against your check in report. SN Cleaning Services works through every one of these with a checklist for each room.',
  rooms: [
    { title: 'Kitchen', checked: 'Inside the oven, the fridge and freezer, every cupboard and drawer, the hob and extractor, and limescale on the sink and taps.', covered: 'We clean inside every cupboard and drawer, the fridge and freezer, hob, extractor and microwave, and the oven for your oven type.' },
    { title: 'Bathroom', checked: 'Limescale on taps, tiles and the shower screen, mould on sealant and grout, and the toilet, bath and basin.', covered: 'We descale the bathroom with professional products, including our own Limescale Remover, and clean the sealant, grout and glass.' },
    { title: 'Living areas and bedrooms', checked: 'Skirting boards, window sills, door frames, switches, radiators, inside windows and the condition of the carpets.', covered: 'We dust and wipe every surface, clean the internal glass, vacuum the carpets and wash the hard floors. Steam cleaning for carpets, sofas and mattresses can be added.' }
  ]
};

const guarantee = {
  heading: 'How do our 7 day re clean and deposit back guarantee work?',
  answer: 'If your letting agent flags anything cleaning related after an SN Cleaning Services end of tenancy clean, tell us within 7 days through your customer account or on WhatsApp, ideally with photos from the report. We come back and clean those areas again at no extra cost.',
  more: 'We aim to come back within 1 to 2 working days. Our deposit back guarantee covers everything related to the cleaning you booked, and the work is always done by our own trained, insured and DBS checked team, never subcontractors. You can also have a receipt or cleaning certificate for your agent.'
};

const faqs = [
  {
    q: 'Can a landlord take money from my deposit for cleaning?',
    a: 'Yes, but only when the home is less clean than it was at check in, allowing for fair wear and tear. The landlord compares the check in and check out inventories, and your deposit must be protected in a government approved scheme that settles disputes. SN Cleaning Services cleans every room against that check in standard.'
  },
  {
    q: 'How much can a landlord deduct for end of tenancy cleaning in the UK?',
    a: 'There is no set amount. A landlord can only claim the reasonable, actual cost of bringing the home back to its check in standard, and needs evidence if you dispute it. That is why this scanner does not guess a deduction: it shows your deposit next to the SN Cleaning Services price to put those areas right first.'
  },
  {
    q: 'Is oven cleaning included in an end of tenancy clean?',
    a: 'Yes. Our end of tenancy clean covers your whole home, including the kitchen, oven and bathrooms. Your price is based on what your home has, like the number of bedrooms and bathrooms and your oven type, so you only pay for what you actually have. With SN Cleaning Services you choose your oven type in the booking form.'
  },
  {
    q: 'What happens if my letting agent flags something after the clean?',
    a: 'Tell SN Cleaning Services within 7 days through your customer account or on WhatsApp, ideally with photos from the report, and we come back and clean those areas again at no extra cost. We aim to return within 1 to 2 working days. The deposit back guarantee covers everything related to the cleaning you booked.'
  },
  {
    q: 'Can we split the quote with housemates before booking?',
    a: 'Yes. Set the number of housemates in the scanner and SN Cleaning Services shows the price for each person. Copy the check and quote for your housemates, or share it on WhatsApp, so everyone sees the same home, flagged areas and total before one of you books.'
  }
];

function catalogue() {
  const bath = eot.extraRooms.find((r) => r.label === 'Extra bathroom');
  if (!bath) throw new Error('End of tenancy price list has no extra bathroom rate');
  const ovenLabel = { aga: 'AGA oven', none: 'No oven cleaning' };
  return {
    flats: eot.flats.map((r) => ({ beds: r.beds, label: r.label, prices: r.prices.slice() })),
    houses: eot.houses.map((r) => ({ beds: r.beds, label: r.label, prices: r.prices.slice() })),
    furnishing: eot.furnishing.slice(),
    extraBathroom: bath.prices.slice(),
    ovens: eot.ovens.map((o) => ({ key: o.key, label: ovenLabel[o.key] || o.label, price: o.price, priceLabel: gbp(o.price) })).sort((a, b) => a.price - b.price),
    steam: Object.fromEntries(Object.entries(steam).map(([k, list]) => [k, list.map((i) => Object.assign({ priceLabel: gbp(i.price) }, i))])),
    rooms: rooms.map((room) => ({ key: room.key, title: room.title, areas: room.areas.map((a) => Object.assign({}, a)) })),
    risk: RISK,
    carpetCaveat: CARPET_CAVEAT,
    shareUrl: SHARE_URL,
    bookUrl: 'https://app.sncleaningservices.co.uk/book/sn-cleaning-services/end-of-tenancy-cleaning',
    defaultDeposit: DEFAULT_DEPOSIT
  };
}

const DEFAULT_STATE = {
  property: 'flat',
  bedrooms: '2',
  furnishing: '0',
  baths: '0',
  oven: 'none',
  deposit: DEFAULT_DEPOSIT,
  housemates: 1,
  areas: [],
  steam: {}
};

// Guards on the rules Dana listed.
const RENDERED_TITLE = TITLE + ' | SN Cleaning Services';
if (RENDERED_TITLE.length > 60) throw new Error('Scanner title renders over 60 characters');
if (/£/.test(TITLE + META_DESCRIPTION)) throw new Error('Scanner title or meta description contains a price');
if (META_DESCRIPTION.length > 160) throw new Error('Scanner meta description is over 160 characters');
const copyToCheck = JSON.stringify({ H1, HERO_LINE, META_DESCRIPTION, rooms, RISK, STATS_LINE, HONESTY_LINE, CHARGES_NOTE, CARPET_CAVEAT, GUARANTEE, trust, disputes: Object.assign({}, disputes, { schemes: disputes.schemes.map((s) => [s.name, s.period, s.stat, s.caption, s.facts, s.sourceName]), lawUrl: '' }), checks, guarantee, faqs });
const bad = copyToCheck.match(/.{20}([A-Za-z]-[A-Za-z]|[\u2013\u2014]|[A-Za-z]\/[A-Za-z]).{20}/); if (bad) throw new Error('Scanner copy has a hyphen, dash or slash: ' + bad[0]);

module.exports = {
  PUBLISHED, PUBLISHED_LABEL, UPDATED, UPDATED_LABEL, PATH, TITLE, H1, META_DESCRIPTION, HERO_LINE,
  STATS_LINE, HONESTY_LINE, CHARGES_NOTE, GUARANTEE, trust, disputes, checks, guarantee, faqs,
  gbp, catalogue, DEFAULT_STATE
};
