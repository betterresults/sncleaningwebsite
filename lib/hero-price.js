// No prices in service and area heroes (Silvia, 12 Dec 2026; Dana bot task 55 and 57).
// The hero lead on area pages is area_pages.quick_answer, which the daily CMS rewrite and
// seo-overrides can fill with a "from £..." clause. This removes the price clause only, so the
// sentence still reads naturally; a sentence that is only about the price is dropped.
// The "from" price lower on the page (price section, FAQ, schema Offer) is not touched.
// scripts/check-seo.js fails the build if any hero lead still shows "£".

const AMOUNT = '£\\d+(?:\\.\\d\\d)?';
const UNIT = '(?: (?:an|per|a) (?:hour|item|mattress|room)| by size)?';
const PRICE = `${AMOUNT}${UNIT}`;
const MIN = '(?:with )?(?:a (?:3|three|2|two) hour minimum(?: visit| each visit| per visit| a visit)?|a minimum of (?:3|three|2|two) hours a visit)';
const ITEM = '(?:carpets|rugs|sofas|a sofa|mattresses|a mattress)';
const ITEMS = `${ITEM}(?:(?:,| and| or) ${ITEM})*`;
const MIN120 = `(?:with|subject to) a £120 (?:minimum visit charge|minimum visit|visit minimum|minimum)(?: (?:that )?you can (?:make up with|reach by combining) ${ITEMS}| that can include ${ITEMS})?`;

function rx(s) { return new RegExp(s, 'g'); }

// Minimum charge clauses go first, so what is left is a plain "from £N" phrase.
const MINIMUMS = [
  [rx(`,? ${MIN120}`), ''],
  [rx(`(${PRICE}),? ${MIN} and `), '$1, with '],
  [rx(`(${PRICE}),? ${MIN}(?=[,.;])`), '$1']
];

// Applied in order to one sentence, after MINIMUMS.
const RULES = [
  // Whole "Subject starts from £N" clause at the end, joined by "and" or ";".
  [rx(`,? and prices start from ${PRICE}, with `), ', with '],
  [rx(`,? and [^,;]*?\\b(?:starts|start|is|are) from ${PRICE}(?=\\.)`), '\u0001'],
  [rx(`; [^,;]*?\\b(?:starts|start|is|are) from ${PRICE}(?=\\.)`), ''],
  [rx(`,? and charges? from ${PRICE}(?=\\.)`), '\u0001'],
  // "Subject starts from £N, with X." / ", backed by X." / ", quoted ..." / ", priced ..."
  [rx(`^Prices start from ${PRICE} for `), 'You get '],
  [rx(`\\b(?:starts|start|is|are) from ${PRICE}, with `), 'comes with '],
  [rx(`\\b(?:starts|start|is|are) from ${PRICE}, backed by `), 'is backed by '],
  [rx(`\\b(?:starts|start|is|are) from ${PRICE}, (quoted|priced|booked) `), 'is $1 '],
  [rx(`, starts from ${PRICE} and `), ' and '],
  // "Mattress cleaning in X starts from £39 and happens in ..."
  [rx(`\\b(?:starts|start) from ${PRICE} and (?=(?:happens|takes|is|books) )`), ''],
  [rx(`\\b(?:charges?|costs?) from ${PRICE} and `), ''],
  [rx(`\\bwork from ${PRICE}, with `), 'work with '],
  [rx(`\\bdo it from ${PRICE}, and `), 'do it, with '],
  [rx(`, from ${PRICE}, (?=[a-z]+s )`), ' '],
  [rx(`, with [A-Za-z ]+? cleaning from ${PRICE}`), ''],
  [rx(`,? with prices from ${PRICE} and `), ', with '],
  // Trailing price clauses joined with a comma.
  [rx(`,? (?:with )?(?:prices|the service|visits|weekly visits|regular visits|deep cleaning|mattress cleaning|carpet cleaning) (?:start|starts) (?:from|at) ${PRICE}(?=[,;])`), ''],
  [rx(`,? (?:and )?(?:prices|the service|visits|weekly visits|regular visits|deep cleaning|mattress cleaning|carpet cleaning) (?:start|starts) (?:from|at) ${PRICE}(?=\\.)`), '\u0001'],
  [rx(`,? (?:with|and) (?:prices|price) from ${PRICE}`), ''],
  [rx(`,? (?:and )?(?:charges?|costs?) from ${PRICE}`), ''],
  [rx(`(,?) booked by the hour from ${PRICE}`), '$1 booked by the hour'],
  [rx(`, quoted from ${PRICE}`), ', booked by the hour'],
  [rx(`,? starting at ${PRICE}`), ''],
  [rx(`,? from ${PRICE}`), ''],
  [rx(` (?:by the hour )?from ${PRICE}`), '']
];

// A sentence that says only the price ("After builders cleaning starts from £179.").
const PRICE_ONLY = [
  new RegExp(`^[^,;]*?\\b(?:starts|start|is|are|costs?) (?:from|at) ${PRICE}(?: with SN Cleaning Services)?[.!]?$`),
  // "Prices start from £179, with a 7 day re clean." and "From £179, with ..." read as fragments without the price.
  new RegExp(`^(?:Prices (?:start )?from|From) ${PRICE}(?:, (?:with|booked) [^;]*)?[.!]?$`)
];
// "Carpet cleaning starts from £49, and you can book online." -> "You can book online."
const PRICE_LEAD = new RegExp(`^[^,;]*?\\b(?:starts|start|is|are) from ${PRICE}(?:,| and|;)\\s*(?:and |so )?(.+)$`);
const KEEP_SUBJECT = /^(?:with|backed by|happens|takes|is|books|quoted|priced|booked)\b/;

function capitalise(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }

function tidy(s) {
  return s
    .replace(/\s+,/g, ',')
    .replace(/,\s*,/g, ',')
    .replace(/,\s*([.;!?])/g, '$1')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function stripSentence(s) {
  if (s.indexOf('£') === -1) return s;
  let out = s.trim();
  for (const [re, rep] of MINIMUMS) out = out.replace(re, rep);
  if (PRICE_ONLY.some((re) => re.test(out))) return '';
  const lead = out.match(PRICE_LEAD);
  if (lead && !KEEP_SUBJECT.test(lead[1])) out = capitalise(lead[1]);
  for (const [re, rep] of RULES) out = out.replace(re, rep);
  // A dropped ", and prices start from £N" at the end: join the last two clauses with "and".
  if (out.indexOf('\u0001') !== -1) {
    out = out.replace('\u0001', '');
    const i = out.lastIndexOf(', ');
    if (i !== -1 && !/^, and /.test(out.slice(i))) out = out.slice(0, i) + ', and ' + out.slice(i + 2);
  }
  out = tidy(out);
  if (out.indexOf('£') !== -1) return ''; // still a price: drop the sentence rather than show it
  if (!/[.!?]$/.test(out)) out += '.';
  return out;
}

function stripHeroPrice(text) {
  if (typeof text !== 'string' || text.indexOf('£') === -1) return text;
  return text
    .split(/(?<=[.!?])\s+/)
    .map(stripSentence)
    .filter(Boolean)
    .join(' ');
}

module.exports = { stripHeroPrice, stripSentence };
