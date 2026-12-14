// One title and meta pattern for every after builders AREA page (Dana, bot task 63, approved by Silvia 14 Dec 2026).
// The hub /after-builders-cleaning/ and the prices page are not area pages and never reach this.
// {Area} is the area as shown in the H1. In the title "and" becomes "&"; in the meta it stays "and".
const H1_PREFIX = /^After Builders Cleaning in\s+/i;

function areaFromH1(h1, place) {
  const fromH1 = h1 ? String(h1).replace(H1_PREFIX, '').trim() : '';
  if (!fromH1) return place;
  // Same words in another order (Fulham and Hammersmith): keep the borough name as written.
  const words = (s) => s.toLowerCase().split(/[\s,&]+/).filter((w) => w && w !== 'and').sort().join(' ');
  return words(fromH1) === words(place) ? place : fromH1;
}

function afterBuildersTitle(area) {
  const amp = area.replace(/\s+and\s+/gi, ' & ');
  // Shorter area wordings, longest first: drop ", Essex" style suffixes, then "upon Thames".
  const areas = [amp, amp.replace(/,.*$/, ''), amp.replace(/,.*$/, '').replace(/\s+upon\s+Thames$/i, '')];
  const options = [];
  for (const a of [...new Set(areas)]) {
    options.push(`After Builders Clean ${a} | Dust Free Home`, `After Builders Clean ${a} | Dust Free`);
  }
  return options.find((t) => t.length <= 60) || `After Builders Clean ${areas[areas.length - 1]}`;
}

function afterBuildersMeta(area) {
  const plain = area.replace(/\s*&\s*/g, ' and ');
  return `Builders gone, dust everywhere? Our own DBS checked team clears dust, paint and plaster in ${plain}. Urgent cleans available. Get a quote.`;
}

module.exports = { areaFromH1, afterBuildersTitle, afterBuildersMeta };
