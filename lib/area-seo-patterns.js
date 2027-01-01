// One title and meta pattern per service for every AREA page (Dana, bot task 65, approved by Silvia 14 Dec 2026).
// After builders has its own pattern in lib/after-builders-seo.js (bot task 63).
// Service hubs, the prices page, same day pages, case studies, blog and guides never reach this.
// {Area} is the area as shown in the H1. In the title "and" becomes "&"; in the meta it stays "and".
// Over 60 characters: the part after "|" is shortened first (short form, then dropped), then the area wording is trimmed.
const PATTERNS = {
  'domestic-cleaning': {
    lead: 'Domestic Cleaners', suffixes: ['Your Weekends Back', 'Weekends Back'],
    meta: (a) => `Housework eating your evenings? Our own DBS checked cleaners keep your ${a} home clean weekly, fortnightly or monthly. Get a quote.`
  },
  'end-of-tenancy-cleaning': {
    lead: 'End of Tenancy Clean', suffixes: ['Inspection Ready'],
    meta: (a) => `Moving out? Our own DBS checked team cleans your whole ${a} home, including the oven and bathrooms, ready for inspection. Get a quote.`
  },
  'deep-house-cleaning': {
    lead: 'Deep House Clean', suffixes: ['Every Corner Done'],
    meta: (a) => `Kitchen grease, limescale, dusty corners? Our own DBS checked team deep cleans your ${a} home. Urgent cleans available. Get a quote.`
  },
  'airbnb-cleaning': {
    lead: 'Airbnb Cleaning', suffixes: ['Guest Ready Turnovers', 'Guest Ready'],
    meta: (a) => `Guests arriving soon? Our own DBS checked team turns your ${a} let around between stays, ready for the next check in. Get a quote.`
  },
  'carpet-cleaning-services': {
    lead: 'Carpet Cleaning', suffixes: ['Fresh Clean Carpets', 'Fresh Carpets'],
    meta: (a) => `Tired, marked carpets? Our own trained team cleans carpets in ${a} with professional kit. Urgent cleans available. Get a quote.`
  },
  'upholstery-cleaning': {
    lead: 'Upholstery Cleaning', suffixes: ['Fresh Clean Sofa', 'Fresh Sofa'],
    meta: (a) => `Tired sofa? Our own trained team cleans sofas and upholstery in ${a} with professional kit. Urgent cleans available. Get a quote.`
  },
  'mattress-cleaning': {
    lead: 'Mattress Cleaning', suffixes: ['Fresher Sleep'],
    meta: (a) => `Want a fresher bed? Our own trained team deep cleans mattresses in ${a} with professional kit. Urgent cleans available. Get a quote.`
  }
};

// Page titles that win over the pattern, keyed "service/area slug". Only for a cannibalisation fix
// a bot brief asked for; keep each one 60 characters or fewer, no prices, no hyphens.
const PAGE_TITLES = {
  // Dana, bot task 139 (21 Dec 2026): split "carpet cleaning upminster" between the two pages.
  'carpet-cleaning-services/havering/upminster-bridge': 'Carpet Cleaning Upminster Bridge | Deep Steam Extraction',
  'carpet-cleaning-services/havering/upminster': 'Carpet Cleaning Upminster | Local Hot Water Extraction',
  // Dana, task 7be1041dfa9e (1 Jan 2027): the words people search ("end of tenancy cleaning islington").
  'end-of-tenancy-cleaning/islington': 'End of Tenancy Cleaning Islington | Inspection Ready'
};

const words = (s) => s.toLowerCase().split(/[\s,&]+/).filter((w) => w && w !== 'and').sort().join(' ');

// Area as written in the H1 ("End of Tenancy Cleaning in Harold Hill RM3" gives "Harold Hill RM3").
function areaFromH1(h1, place) {
  const m = h1 ? String(h1).match(/^.*?\s+in\s+(.+)$/i) : null;
  const fromH1 = m ? m[1].replace(/^the\s+/i, '').trim() : '';
  if (!fromH1) return place;
  // Same words in another order: keep the area name as written.
  return words(fromH1) === words(place) ? place : fromH1;
}

// Shorter area wordings, longest first: drop ", Essex" style tails, then "upon Thames", then postcodes.
function areaWordings(area) {
  const list = [area, area.replace(/,.*$/, '')];
  list.push(list[1].replace(/\s+upon\s+Thames$/i, ''));
  list.push(list[2].replace(/(\s+[A-Z]{1,2}\d[\dA-Z]?)+(\s+(to|and|&)\s+[A-Z]{1,2}\d[\dA-Z]?)*$/, ''));
  return [...new Set(list.map((s) => s.trim()).filter(Boolean))];
}

function patternTitle(slug, area) {
  const p = PATTERNS[slug];
  const amp = area.replace(/\s+and\s+/gi, ' & ');
  const areas = areaWordings(amp);
  for (const a of areas) {
    for (const s of [...p.suffixes, null]) {
      const t = s ? `${p.lead} ${a} | ${s}` : `${p.lead} ${a}`;
      if (t.length <= 60) return t;
    }
  }
  return `${p.lead} ${areas[areas.length - 1]}`;
}

function patternMeta(slug, area) {
  const p = PATTERNS[slug];
  const plain = area.replace(/\s*&\s*/g, ' and ');
  const areas = areaWordings(plain);
  return areas.map((a) => p.meta(a)).find((m) => m.length <= 155) || p.meta(areas[areas.length - 1]);
}

module.exports = { PATTERNS, PAGE_TITLES, areaFromH1, patternTitle, patternMeta };
