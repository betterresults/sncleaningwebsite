// Airbnb changeover price guard (Dana, 24 Nov 2026). The Dilvon booking form is the source of truth:
// check in / check out cleans are £25 per hour (since 15 Dec 2026) with cleaning products, 2 hour minimum (refresh cleans are £23).
// Older CMS text on Airbnb area pages (area_pages) says "Airbnb cleaning starts from £23", and the daily CMS
// rewrite of quick_answer can bring it back, so the text is corrected here, after the CMS row is read.
// Only sentences about Airbnb/changeover pricing change; sentences about domestic, regular, deep or refresh
// cleans keep their own prices. Remove this file's use in server.js once the CMS text is clean for good.
const { servicePrice } = require('../data/prices');
const SKIP = /domestic|regular|refresh|deep clean|house clean/i;
const AIRBNB_PRICE = /(Airbnb cleaning(?: is)?(?: starts)? from )£23\b/g;

function fixText(t) {
  if (typeof t !== 'string' || t.indexOf('£23') === -1) return t;
  return t.split(/(?<=[.!?])(\s+)/).map((s) => {
    if (s.indexOf('£23') === -1) return s;
    if (SKIP.test(s)) return s.replace(AIRBNB_PRICE, '$1£25');
    return s.replace(', the lowest rate on our Airbnb price list,', ',').replace(/£23\b/g, '£25');
  }).join('');
}

// "No set rate" lines on six Airbnb area pages (Dana, monthly audit 2 Jan 2027): the CMS text said rates are
// not published, but the from price is in data/prices.js. Each listed sentence is swapped for one that gives the
// from price, in the visible text and (through page.faqs) the FAQ schema. An empty replacement removes the sentence.
const FROM = ((servicePrice('airbnb-cleaning') || '').match(/£\d+(?:\.\d+)?/) || [''])[0];
const PAGE_SWAPS = FROM ? {
  sutton: [
    ['We do not publish set rates for short let cleaning, because a studio flat in Sutton and a four bed house in Cheam are very different jobs.',
      `Airbnb cleaning in Sutton starts from ${FROM} an hour. Get a Free Quote to see the price for your home. A studio flat in Sutton and a four bed house in Cheam are very different jobs, so the total depends on the size of the property.`],
    ['The price depends on the size of your Sutton property and how often it turns over.',
      `Airbnb cleaning in Sutton starts from ${FROM} an hour, and the total depends on the size of your property and how often it turns over.`],
    ['There is no fixed published rate.', '']
  ],
  ealing: [
    ['Prices for short let cleaning in Ealing depend on the number of bedrooms and bathrooms and how often guests change over, so there is no set rate.',
      `Airbnb cleaning in Ealing starts from ${FROM} an hour, and the total depends on the number of bedrooms and bathrooms and how often guests change over.`]
  ],
  'havering/hornchurch': [
    ['Airbnb cleaning is charged by the hour per cleaner, with a 2 hour minimum, and the from price is shown at the top of this page.',
      `Airbnb cleaning in Hornchurch is charged by the hour per cleaner, from ${FROM} an hour, with a 2 hour minimum.`]
  ],
  harrow: [
    ['The hourly rate depends on the type of clean: a check in and check out clean, a mid stay clean, a refresh clean or a deep clean after a long stay.',
      `Check in and check out cleans in Harrow start from ${FROM} an hour. For other visits the hourly rate depends on the type of clean: a mid stay clean, a refresh clean or a deep clean after a long stay.`]
  ],
  havering: [
    ["We don't publish an exact price for Airbnb cleaning, because it depends on the size of the home, how many beds are made up and how often you need us.",
      `Airbnb cleaning in Havering starts from ${FROM} an hour, and the total depends on the size of the home, how many beds are made up and how often you need us.`],
    ["There's no set price list, because turnovers vary with the number of bedrooms and bathrooms, how many beds are made up and how often you host.",
      `Airbnb cleaning in Havering starts from ${FROM} an hour, and the total varies with the number of bedrooms and bathrooms, how many beds are made up and how often you host.`]
  ],
  greenwich: [
    ['We do not have an exact price list for Airbnb cleaning.', `Airbnb cleaning in Greenwich starts from ${FROM} an hour.`],
    ['The price depends on the size of your Greenwich property, how many bathrooms it has and how often you need turnovers.',
      `Airbnb cleaning in Greenwich starts from ${FROM} an hour, and the total depends on the size of your property, how many bathrooms it has and how often you need turnovers.`],
    ['We do not publish a set rate.', '']
  ]
} : {};
// Curly and straight apostrophes are treated the same, so CMS text typed either way matches.
const norm = (t) => t.replace(/[\u2018\u2019]/g, "'");
function swapText(t, swaps) {
  if (typeof t !== 'string' || !swaps) return t;
  let out = norm(t);
  let changed = false;
  swaps.forEach(([from, to]) => {
    if (out.indexOf(from) === -1) return;
    out = out.split(from).join(to);
    changed = true;
  });
  return changed ? out.replace(/ {2,}/g, ' ').replace(/ +([.,])/g, '$1').trim() : t;
}

function guardAirbnbPrices(page) {
  if (!page || !page.services || page.services.slug !== 'airbnb-cleaning') return page;
  const next = { ...page };
  // Visible copy only. meta_description is not rewritten: a price must not be written into a meta tag.
  const swaps = PAGE_SWAPS[page.slug];
  const fix = (t) => swapText(fixText(t), swaps);
  ['intro', 'local_intro', 'quick_answer'].forEach((k) => { next[k] = fix(page[k]); });
  if (Array.isArray(page.content_sections)) {
    next.content_sections = page.content_sections.map((c) => ({ ...c, body: Array.isArray(c.body) ? c.body.map(fix) : c.body }));
  }
  if (Array.isArray(page.faqs)) next.faqs = page.faqs.map((f) => ({ ...f, answer: fix(f.answer) }));
  return next;
}

module.exports = { guardAirbnbPrices, fixText, PAGE_SWAPS };
