// Sitemap lastmod for pages built from code and data files (Dana, bot task 95, 16 Dec 2026).
//
// Area, service, blog and question pages take their date from their Supabase row.
// Static pages (prices pages, calculators, checklists, About and so on) are built
// from files in this repo, so their date comes from a fingerprint of what each page
// is built from: its EJS view, its route in server.js and the data it shows. Only
// the data a page really shows is hashed (for example only the Airbnb part of
// data/service-prices.js for /airbnb-cleaning/prices), so a change on one page does
// not move the date of its neighbours.
//
// data/content-dates.json keeps one { hash, date } per URL. `npm run build` on a
// normal machine writes the new date (today) when a page's fingerprint changes:
// commit data/content-dates.json with the change. On Netlify the file is only read;
// if a fingerprint changed and the file was not committed, the date falls back to
// the last commit that touched that page's files.
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const MANIFEST = path.join(ROOT, 'data', 'content-dates.json');
const ON_CI = Boolean(process.env.NETLIFY || process.env.CI);

const view = (name) => ({ file: `views/${name}.ejs` });
const file = (rel) => ({ file: rel });
const route = (url) => ({ route: `'${url}'` });
// A route written with an expression in server.js, for example app.get(sameDay.HUB_URL, ...).
const routeExpr = (expr) => ({ route: expr });
const data = (label, get) => ({ data: label, get });
const mod = (name) => data(name, () => require(`../data/${name}`));

// Every static page in the sitemap and what it is built from.
function pageSources() {
  const pages = {
    '/': [view('index'), route('/')],
    '/our-services': [view('services'), route('/our-services')],
    '/about': [view('about'), route('/about')],
    '/about/silvia-nedeva': [view('silvia'), route('/about/silvia-nedeva')],
    '/end-of-tenancy-cleaning/faq': [view('service-faq'), route('/:serviceSlug/faq'), mod('faq-end-of-tenancy')],
    '/end-of-tenancy-cleaning/prices': [view('eot-prices'), route('/end-of-tenancy-cleaning/prices'), mod('eot-prices'), mod('job-photos')],
    '/after-builders-cleaning/prices': [view('ab-prices'), route('/after-builders-cleaning/prices'), mod('after-builders-prices')],
    '/end-of-tenancy-cleaning-cost-calculator': [
      view('end-of-tenancy-cleaning-cost-calculator'),
      route('/end-of-tenancy-cleaning-cost-calculator'),
      mod('end-of-tenancy-cleaning-cost-calculator'),
      data('calculator prices', () => require('../data/end-of-tenancy-cleaning-cost-calculator').catalogue()),
      file('public/js/end-of-tenancy-cleaning-cost-calculator.js')
    ],
    '/carpet-cleaning-cost-calculator': [view('carpet-cleaning-cost-calculator'), route('/carpet-cleaning-cost-calculator'), mod('carpet-cleaning-cost-calculator')],
    '/deposit-deduction-risk-scanner': [
      view('deposit-deduction-risk-scanner'),
      route('/deposit-deduction-risk-scanner'),
      mod('deposit-deduction-risk-scanner'),
      data('scanner prices', () => require('../data/deposit-deduction-risk-scanner').catalogue()),
      file('public/js/deposit-deduction-risk-scanner.js'),
      file('public/css/deposit-deduction-risk-scanner.css')
    ],
    '/house-cleaning-time-calculator': [view('house-cleaning-time-calculator'), route('/house-cleaning-time-calculator'), mod('house-cleaning-time-calculator')],
    '/end-of-tenancy-cleaning-checklist': [view('eot-checklist'), route('/end-of-tenancy-cleaning-checklist'), mod('eot-checklist')],
    '/domestic-cleaning-checklist': [view('domestic-checklist'), route('/domestic-cleaning-checklist'), mod('domestic-checklist')],
    '/airbnb-turnover-cleaning-checklist': [view('airbnb-turnover-checklist'), route('/airbnb-turnover-cleaning-checklist'), mod('airbnb-turnover-checklist')],
    '/after-builders-cleaning-checklist': [view('after-builders-checklist'), route('/after-builders-cleaning-checklist'), mod('after-builders-checklist')],
    '/deep-cleaning-checklist': [view('deep-cleaning-checklist'), route('/deep-cleaning-checklist'), mod('deep-cleaning-checklist')],
    '/how-long-does-a-deep-clean-take': [view('deep-clean-time'), route('/how-long-does-a-deep-clean-take'), mod('deep-clean-time'), mod('house-cleaning-time-calculator'), file('public/css/deep-clean-time.css')],
    '/clean-home-report': [view('clean-home-report'), route('/clean-home-report')],
    '/prices': [view('prices-index'), route('/prices'), mod('price-pages'), mod('job-photos')],
    '/cleaner-for-a-day/london': [view('cleaner-for-a-day-london'), route('/cleaner-for-a-day/london'), mod('cleaner-for-a-day-london'), mod('cleaner-for-a-day')],
    '/london-essex-moving-partners': [view('london-essex-moving-partners'), route('/london-essex-moving-partners'), mod('london-essex-moving-partners'), file('public/css/london-essex-moving-partners.css')],
    '/areas': [view('areas'), route('/areas')],
    '/reviews': [view('reviews'), route('/reviews'), mod('testimonials')],
    '/our-work': [view('our-work'), route('/our-work')],
    '/blog': [view('blog/index'), route('/blog')],
    '/contact': [view('contact'), route('/contact')],
    '/legal': [view('legal-index'), route('/legal')]
  };

  const servicePrices = require('../data/service-prices');
  for (const slug of Object.keys(servicePrices.PAGES)) {
    pages[`/${slug}/prices`] = [view('service-prices'), routeExpr('`/${slug}/prices`'), data(`service-prices ${slug}`, () => servicePrices.PAGES[slug])];
  }

  const legal = require('../data/legal');
  for (const slug of ['privacy-policy', 'terms-and-conditions', 'cookies-policy']) {
    pages[`/${slug}`] = [view('legal'), data(`legal ${slug}`, () => legal[slug])];
  }

  const whyUs = require('../data/why-us');
  pages['/why-us'] = [view('why-us-index'), route('/why-us')];
  for (const p of whyUs.all()) pages[p.url] = [view('why-us'), data(`why-us ${p.url}`, () => p)];

  const sameDay = require('../data/same-day');
  pages[sameDay.HUB_URL] = [view('same-day-index'), routeExpr('sameDay.HUB_URL')];
  for (const p of sameDay.all()) pages[p.url] = [view('same-day'), routeExpr('`${sameDay.HUB_URL}/:slug`'), data(`same-day ${p.url}`, () => p)];

  return pages;
}

let serverSource = null;
// The route handler's text in server.js (titles, metas and page data live there).
function routeText(expr) {
  if (serverSource === null) serverSource = fs.readFileSync(path.join(ROOT, 'server.js'), 'utf8');
  const start = serverSource.indexOf(`app.get(${expr}`);
  if (start < 0) throw new Error(`route app.get(${expr} not found in server.js`);
  const next = serverSource.indexOf('\napp.get(', start + 1);
  return serverSource.slice(start, next < 0 ? undefined : next);
}

function stable(value) {
  return JSON.stringify(value, (key, v) => (typeof v === 'function' ? undefined : v));
}

function fingerprint(sources) {
  const hash = crypto.createHash('sha256');
  for (const s of sources) {
    if (s.file) hash.update(`file ${s.file}\n` + fs.readFileSync(path.join(ROOT, s.file), 'utf8').replace(/\r\n/g, '\n'));
    else if (s.route) hash.update(`route ${s.route}\n` + routeText(s.route));
    else hash.update(`data ${s.data}\n` + stable(s.get()));
    hash.update('\n\0\n');
  }
  return hash.digest('hex').slice(0, 20);
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

function git(args) {
  try {
    return execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  } catch (e) {
    return '';
  }
}

// Fallback on Netlify when a page changed but data/content-dates.json was not committed.
function lastCommitDay(sources) {
  const files = [...new Set(sources.map((s) => s.file).filter(Boolean))];
  const day = git(['log', '-1', '--format=%cs', '--', ...files, 'server.js', 'data']);
  return /^\d{4}-\d{2}-\d{2}$/.test(day) ? day : today();
}

function readManifest() {
  try {
    return JSON.parse(fs.readFileSync(MANIFEST, 'utf8'));
  } catch (e) {
    return {};
  }
}

let cached = null;
// { url: 'YYYY-MM-DD' } for every static page. Writes the manifest when it changed (not on Netlify).
// Worked out once per process, so the sitemap and the page's own dates agree.
function contentDates({ write = !ON_CI } = {}) {
  if (cached) return cached;
  const manifest = readManifest();
  const next = {};
  const dates = {};
  let changed = [];
  for (const [url, sources] of Object.entries(pageSources())) {
    let hash;
    try {
      hash = fingerprint(sources);
    } catch (e) {
      console.warn(`content-dates: could not fingerprint ${url}: ${e.message}`);
      if (manifest[url]) { next[url] = manifest[url]; dates[url] = manifest[url].date; }
      continue;
    }
    const known = manifest[url];
    if (known && known.hash === hash) {
      next[url] = known;
    } else {
      const date = write ? today() : lastCommitDay(sources);
      next[url] = { hash, date };
      changed.push(url);
    }
    dates[url] = next[url].date;
  }
  if (changed.length) {
    console.log(`content-dates: content changed on ${changed.length} page(s): ${changed.join(', ')}`);
    if (write) {
      const sorted = Object.fromEntries(Object.keys(next).sort().map((k) => [k, next[k]]));
      fs.writeFileSync(MANIFEST, JSON.stringify(sorted, null, 2) + '\n');
      console.log('content-dates: updated data/content-dates.json, commit it with the change');
    } else {
      console.warn('content-dates: data/content-dates.json is out of date; used the last commit date of those pages');
    }
  }
  cached = dates;
  return dates;
}

// The code and data date of one static page, or null.
function codeDate(urlPath) {
  const key = !urlPath || urlPath === '/' ? '/' : String(urlPath).replace(/\/$/, '');
  try {
    return contentDates()[key] || null;
  } catch (e) {
    console.warn(`content-dates: ${e.message}`);
    return null;
  }
}

module.exports = { contentDates, codeDate, pageSources, fingerprint };
