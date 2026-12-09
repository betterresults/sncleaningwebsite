// Every place SN Cleaning Services covers, town by town, built from the published
// area pages (Silvia, 9 Dec 2026: AI tools and search need each town named, not only
// "London and Essex"). Used for llms.txt, llms-full.txt and the business schema areaServed.
const content = require('../data/content');

const SERVICE_NAMES = {
  'end-of-tenancy-cleaning': 'end of tenancy cleaning',
  'domestic-cleaning': 'domestic cleaning',
  'deep-house-cleaning': 'deep cleaning',
  'airbnb-cleaning': 'Airbnb cleaning',
  'carpet-cleaning-services': 'carpet cleaning',
  'after-builders-cleaning': 'after builders cleaning',
  'upholstery-cleaning': 'upholstery cleaning',
  'mattress-cleaning': 'mattress cleaning'
};
const SERVICE_ORDER = ['end-of-tenancy-cleaning', 'domestic-cleaning', 'deep-house-cleaning', 'airbnb-cleaning', 'carpet-cleaning-services', 'after-builders-cleaning', 'upholstery-cleaning', 'mattress-cleaning'];

// Essex towns we cover that have no page of their own yet (all of Essex is covered).
const MORE_ESSEX = ['Colchester', 'Harlow', 'Loughton', 'Epping', 'Grays', 'Maldon', 'Witham', 'Braintree'];

// Official place names keep their hyphens (Leigh-on-Sea, Havering-atte-Bower).
const clean = (name) => String(name).replace(/^Essex - /, '').replace(/\s*\/.*$/, '').trim();

async function getAreaGroups() {
  const [pages, regions] = await Promise.all([content.getAreaPages(), content.getAllCoverageRegions()]);
  const byId = new Map(regions.map((r) => [r.id, r]));
  const places = new Map(); // region id -> { name, url, rank, postcodes:Set, parentId }
  for (const p of pages) {
    const r = p.coverage_regions && byId.get(p.coverage_regions.id);
    const svc = p.services && p.services.slug;
    if (!r || !svc || r.level === 'region') continue;
    const rank = SERVICE_ORDER.indexOf(svc) === -1 ? 99 : SERVICE_ORDER.indexOf(svc);
    const cur = places.get(r.id) || { name: clean(r.name), url: null, rank: 999, services: [], postcodes: new Set(), parentId: r.level === 'borough' ? null : r.parent_id, region: r };
    if (rank < cur.rank) { cur.rank = rank; cur.url = `/${svc}/${p.slug}/`; }
    if (SERVICE_NAMES[svc]) cur.services.push({ slug: svc, rank, url: `/${svc}/${p.slug}/` });
    (Array.isArray(p.postcodes) ? p.postcodes : []).forEach((pc) => { if (/^[A-Z]{1,2}\d{1,2}[A-Z]?$/.test(pc)) cur.postcodes.add(pc); });
    places.set(r.id, cur);
  }
  const groups = new Map(); // borough id -> { name, county, url, postcodes, towns: [] }
  const countyOf = (r) => { const parent = r && r.parent_id && byId.get(r.parent_id); return parent && parent.name === 'Essex' ? 'Essex' : 'London'; };
  for (const [id, pl] of places) {
    const boroughId = pl.parentId || id;
    const b = byId.get(boroughId);
    if (!b) continue;
    if (!groups.has(boroughId)) groups.set(boroughId, { name: clean(b.name), county: countyOf(b), url: null, services: [], postcodes: new Set(), towns: [] });
    const g = groups.get(boroughId);
    pl.postcodes.forEach((pc) => g.postcodes.add(pc));
    pl.services.sort((a, b) => a.rank - b.rank);
    if (pl.parentId) g.towns.push({ name: pl.name, url: pl.url, services: pl.services, postcodes: [...pl.postcodes] });
    else { g.url = pl.url; g.services = pl.services; }
  }
  const sortPc = (a, b) => a.localeCompare(b, 'en', { numeric: true });
  return [...groups.values()]
    .map((g) => ({ ...g, postcodes: [...g.postcodes].sort(sortPc), towns: g.towns.sort((a, b) => a.name.localeCompare(b.name)) }))
    .sort((a, b) => a.county.localeCompare(b.county) || a.name.localeCompare(b.name));
}

// One line per place, naming every service we have a page for there, so an AI tool
// answering "Airbnb cleaning in Brentwood" finds the business and the right page.
function markdown(groups, siteUrl) {
  const sortPc = (a, b) => a.localeCompare(b, 'en', { numeric: true });
  const serviceLinks = (place, services) => services.map((s) => `[${SERVICE_NAMES[s.slug]} in ${place}](${siteUrl}${s.url})`).join(', ');
  const lines = ['SN Cleaning Services cleans homes in every place listed here. Each line links to the local page for every service we offer there.', ''];
  for (const county of ['Essex', 'London']) {
    lines.push(`### ${county}`, '');
    for (const g of groups.filter((x) => x.county === county)) {
      const pcs = g.postcodes.length ? ` (${g.postcodes.join(', ')})` : '';
      lines.push(`#### ${g.name}${pcs}`);
      if (g.services.length) lines.push(`- ${g.name}: ${serviceLinks(g.name, g.services)}`);
      for (const t of g.towns) {
        const tpc = t.postcodes && t.postcodes.length ? ` (${t.postcodes.sort(sortPc).join(', ')})` : '';
        lines.push(`- ${t.name}${tpc}: ${serviceLinks(t.name, t.services)}`);
      }
      lines.push('');
    }
    if (county === 'Essex') lines.push(`Every other town in Essex is covered too, for example ${MORE_ESSEX.join(', ')}.`, '');
    else lines.push('Every London borough inside the M25 is covered, including the City of London. Not Kent.', '');
  }
  return lines.join('\n').trim();
}

// Schema.org places for areaServed: each town inside its borough or district.
function schemaPlaces(groups) {
  const out = [];
  for (const g of groups) {
    const county = g.county === 'Essex' ? { '@type': 'AdministrativeArea', name: 'Essex' } : { '@type': 'City', name: 'London' };
    for (const t of g.towns) {
      if (t.name === g.name) continue;
      out.push({ '@type': 'Place', name: t.name, containedInPlace: { '@type': 'AdministrativeArea', name: g.name, containedInPlace: county } });
    }
  }
  return out;
}

module.exports = { getAreaGroups, markdown, schemaPlaces, MORE_ESSEX };
