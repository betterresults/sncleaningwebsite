// Wording swaps for the main end of tenancy page (/end-of-tenancy-cleaning/) only.
// Bot task 39, approved by the manager on 9 Dec 2026: on this page the oven is
// part of the whole home clean (the price comes from bedrooms, bathrooms and
// oven type) and there is no same day or Sunday surcharge. Bot task 40 (9 Dec
// 2026, approved by the manager) widened this to every end of tenancy page, so
// the shared sources (data/urgency-copy.js, data/answer-capsules.js,
// data/service-seo.js, data/faq-end-of-tenancy.js, data/area-map-copy.js and the
// included_tasks row) now carry the same wording and most swaps below are no
// ops. They are kept as a safety net for the main page. Free re clean wording is
// not touched.

const SLUG = 'end-of-tenancy-cleaning';

const SWAPS = [
  // A3: same day FAQ (the hero and quote card drop EOT_PRICE in the route).
  [' Same day or Sunday is £50 extra. Saturdays and weekdays are the normal price.', ''],
  // B1: answer capsule. Furnishing still changes the price (see the worked examples), so it stays named.
  [/The price depends on bedrooms and whether the home is furnished\. Cleaning inside the oven is an optional add on, not a standalone oven cleaning service\. A single oven add on is £[\d.,]+\./,
    'The price depends on bedrooms, bathrooms, oven type and whether the home is furnished. Our end of tenancy clean covers your whole home, including the kitchen, oven and bathrooms.'],
  // B2: capsule fact chip.
  [/^Oven cleaning is an add on only$/, 'Oven cleaned inside'],
  // B3: Kitchen card in "What's included".
  [/^Oven cleaning is an optional extra \(professional internal kitchen appliance cleaning\)$/, 'Inside the oven cleaned'],
  // B4: "How much does end of tenancy cleaning cost?" section.
  ['The exact price depends on the number of bedrooms and bathrooms and what you choose to add, such as professional internal kitchen appliance cleaning for the oven, which is an optional extra priced by the size of the oven.',
    'The exact price depends on the number of bedrooms and bathrooms and your oven type.'],
  // B5: "How is the price worked out" FAQ.
  ['depends on the number of bedrooms and bathrooms and any extras you add, such as the oven, which is optional.',
    'depends on the number of bedrooms and bathrooms and your oven type.'],
  // B6: "Is oven cleaning included?" FAQ.
  [/^No\. Oven cleaning is an optional add on, not part of the from price\.[\s\S]*$/,
    'Yes. Our end of tenancy clean covers your whole home, including the kitchen, oven and bathrooms. Your price is based on what your home has, like the number of bedrooms and bathrooms and your oven type, so you only pay for what you actually have.'],
  // B6 link label: same URL, wording that no longer suggests a separate oven charge.
  [/^Oven prices$/, 'Prices by oven type'],
  // B7: "How much does an end of tenancy clean cost?" FAQ.
  ['mainly the number of bedrooms and bathrooms, and what you need. You see it before you book through Get a quote. Extras such as oven cleaning and carpet cleaning are added only if you choose them.',
    'mainly the number of bedrooms and bathrooms, and your oven type. You see it before you book through Get a quote. Carpet and upholstery steam cleaning can be added if you choose it when you book.']
];

const SKIP_KEYS = new Set(['url', 'href', 'slug', 'src', 'id']);

function swapText(text) {
  let out = text;
  for (const [from, to] of SWAPS) {
    out = typeof from === 'string' ? out.split(from).join(to) : out.replace(from, to);
  }
  return out;
}

// Returns a copy with every string swapped; the original object is never changed.
function apply(value) {
  if (typeof value === 'string') return swapText(value);
  if (Array.isArray(value)) return value.map(apply);
  if (value && typeof value === 'object' && !(value instanceof Date) && !(value instanceof RegExp)) {
    const next = {};
    for (const [key, item] of Object.entries(value)) next[key] = SKIP_KEYS.has(key) ? item : apply(item);
    return next;
  }
  return value;
}

module.exports = { SLUG, apply, swapText };
