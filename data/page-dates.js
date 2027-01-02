// One modification date per static page. scripts/prerender.js and server.js both
// read this map, so the visible "Last updated" line, the WebPage dateModified
// and the sitemap lastmod stay on the same day. Dates are real edits, not the
// build date. Dynamic pages (posts, areas, services) pass their own row date.
const eotPrices = require('./eot-prices');
const abPrices = require('./after-builders-prices');
const eotChecklist = require('./eot-checklist');
const domesticChecklist = require('./domestic-checklist');
const airbnbChecklist = require('./airbnb-turnover-checklist');
const abChecklist = require('./after-builders-checklist');
const deepChecklist = require('./deep-cleaning-checklist');
const timeCalc = require('./house-cleaning-time-calculator');
const deepCleanTime = require('./deep-clean-time');
const eotCost = require('./end-of-tenancy-cleaning-cost-calculator');
const carpetCost = require('./carpet-cleaning-cost-calculator');
const depositScanner = require('./deposit-deduction-risk-scanner');
const movingPartners = require('./london-essex-moving-partners');
const legal = require('./legal');

const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];

function isoDay(value) {
  if (!value) return null;
  const text = String(value).trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(text)) return text;
  const named = text.match(/^(\d{1,2}) ([A-Za-z]+) (\d{4})$/);
  if (named) {
    const month = MONTHS.indexOf(named[2].toLowerCase());
    if (month >= 0) return new Date(Date.UTC(Number(named[3]), month, Number(named[1]))).toISOString().slice(0, 10);
  }
  const d = new Date(text);
  if (Number.isNaN(d.getTime())) return null;
  return d.toISOString().slice(0, 10);
}

function laterDay(a, b) {
  const x = isoDay(a);
  const y = isoDay(b);
  if (!x) return y;
  if (!y) return x;
  return x >= y ? x : y;
}

// Area and service rows: the day the row was really last edited.
function recordedDate(value) {
  return isoDay(value);
}

const AI_SERVICE_MODIFIED = '2026-11-27';
const AI_SERVICES = new Set([
  'domestic-cleaning',
  'deep-house-cleaning',
  'airbnb-cleaning',
  'after-builders-cleaning',
  'end-of-tenancy-cleaning'
]);

// 28 Nov 2026: these pages gained the availability line and the two booking FAQs.
// 8 Dec 2026: reworded to "same day cleans or urgent cleans when a team is free".
const AVAILABILITY_EDITED = '2026-12-08';
const AVAILABILITY_SERVICES = new Set([
  'domestic-cleaning',
  'end-of-tenancy-cleaning',
  'deep-house-cleaning',
  'airbnb-cleaning',
  'after-builders-cleaning',
  'carpet-cleaning-services',
  'upholstery-cleaning',
  'mattress-cleaning'
]);

// 8 Dec 2026: the eight service pages gained a sentence linking to their same day page.
const SAME_DAY_LINK_EDITED = '2026-12-08';

// Days a service page's code built text (data/service-seo.js) last changed.
// 2 Jan 2027: /airbnb-cleaning/ guide links to Airbnb cleaning in Southend on Sea (Dana, task 7bb9ece36dd4).
const SERVICE_CODE_EDITED = {
  'airbnb-cleaning': '2027-01-02'
};

function serviceDate(page) {
  const cms = recordedDate(page && page.updated_at);
  let date = page && AI_SERVICES.has(page.slug) ? laterDay(AI_SERVICE_MODIFIED, cms) : cms;
  if (page && AVAILABILITY_SERVICES.has(page.slug)) date = laterDay(laterDay(date, AVAILABILITY_EDITED), SAME_DAY_LINK_EDITED);
  if (page && SERVICE_CODE_EDITED[page.slug]) date = laterDay(date, SERVICE_CODE_EDITED[page.slug]);
  return date;
}

function areaContentDate(updatedAt, serviceSlug) {
  const cms = recordedDate(updatedAt);
  if (serviceSlug && AVAILABILITY_SERVICES.has(serviceSlug)) return laterDay(cms, AVAILABILITY_EDITED);
  return cms;
}

function videoDate(slug, videos) {
  if (slug === 'end-of-tenancy-cleaning') return '2026-11-28';
  const newest = (videos || []).map((v) => v.recorded_on || v.created_at).filter(Boolean).sort().pop();
  return isoDay(newest);
}

// Monthly price check (Dana, 1 Jan 2027): the day the prices pages were last
// confirmed current. Sets their visible date, WebPage dateModified and sitemap lastmod.
const PRICES_REVIEWED = '2027-01-01';

const DATES = {
  '/': '2026-12-08',
  '/our-services': '2026-12-08',
  '/about': '2026-12-08',
  '/about/silvia-nedeva': '2026-11-27',
  '/end-of-tenancy-cleaning/faq': '2026-12-08',
  '/end-of-tenancy-cleaning/prices': laterDay(eotPrices.PRICES_LAST_UPDATED, PRICES_REVIEWED),
  '/end-of-tenancy-cleaning-checklist': isoDay(eotChecklist.PUBLISHED),
  '/domestic-cleaning-checklist': isoDay(domesticChecklist.PUBLISHED),
  '/airbnb-turnover-cleaning-checklist': isoDay(airbnbChecklist.PUBLISHED),
  '/after-builders-cleaning-checklist': isoDay(abChecklist.PUBLISHED),
  '/deep-cleaning-checklist': isoDay(deepChecklist.PUBLISHED),
  '/how-long-does-a-deep-clean-take': isoDay(deepCleanTime.PUBLISHED),
  '/clean-home-report': '2026-12-14',
  '/house-cleaning-time-calculator': isoDay(timeCalc.PUBLISHED),
  '/end-of-tenancy-cleaning-cost-calculator': isoDay(eotCost.PUBLISHED),
  '/carpet-cleaning-cost-calculator': isoDay(carpetCost.PUBLISHED),
  '/deposit-deduction-risk-scanner': isoDay(depositScanner.PUBLISHED),
  '/london-essex-moving-partners': isoDay(movingPartners.PUBLISHED),
  '/after-builders-cleaning/prices': isoDay(abPrices.MODIFIED),
  '/prices': PRICES_REVIEWED,
  '/areas': '2026-11-28',
  '/reviews': '2026-12-09',
  '/our-work': '2026-12-08',
  '/why-us': '2026-11-28',
  '/why-us/end-of-tenancy-cleaning': '2026-11-28',
  '/why-us/deep-house-cleaning': '2026-11-28',
  '/why-us/domestic-cleaning': '2026-11-24',
  '/why-us/airbnb-cleaning': '2026-11-24',
  '/why-us/after-builders-cleaning': '2026-11-28',
  '/why-us/carpet-cleaning-services': '2026-11-28',
  '/why-us/upholstery-cleaning': '2026-11-28',
  '/why-us/mattress-cleaning': '2026-11-28',
  '/blog': '2026-11-26',
  '/privacy-policy': isoDay(legal['privacy-policy'].updated),
  '/terms-and-conditions': isoDay(legal['terms-and-conditions'].updated),
  '/cookies-policy': isoDay(legal['cookies-policy'].updated),
  '/legal': '2026-12-12',
  '/domestic-cleaning/prices': PRICES_REVIEWED,
  '/airbnb-cleaning/prices': PRICES_REVIEWED,
  '/carpet-cleaning-services/prices': PRICES_REVIEWED,
  '/upholstery-cleaning/prices': PRICES_REVIEWED,
  '/mattress-cleaning/prices': PRICES_REVIEWED,
  '/contact': '2026-12-08'
};

// A why us page that stores its own date uses that, so the guide article and
// the visible date stay on the same day.
for (const page of require('./why-us').all()) {
  if (page.date_modified) DATES[page.url] = isoDay(page.date_modified);
}

// Same day cleaning hub and pages (data/same-day.js), published 8 Dec 2026.
const sameDay = require('./same-day');
DATES[sameDay.HUB_URL] = sameDay.PUBLISHED;
for (const page of sameDay.all()) DATES[page.url] = sameDay.PUBLISHED;

function staticDate(url) {
  const key = !url || url === '/' ? '/' : String(url).replace(/\/$/, '');
  return DATES[key] || null;
}

module.exports = {
  DATES,
  PRICES_REVIEWED,
  isoDay,
  laterDay,
  staticDate,
  recordedDate,
  serviceDate,
  areaContentDate,
  videoDate,
  AI_SERVICE_MODIFIED
};
