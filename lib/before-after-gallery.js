// Before and after photo gallery (bot task 121): which pairs a page shows, and their ImageObject schema.
// A pair shows only when all four of its files are in public/images/after-builders-gallery/,
// so no placeholder or missing image is ever published.
const fs = require('fs');
const path = require('path');
const { SITE_URL } = require('./site-config');
const data = require('../data/after-builders-gallery');

const ROOT = path.join(__dirname, '..', 'public', 'images', 'after-builders-gallery');
const SERVICE_SLUG = 'after-builders-cleaning';
const LICENSE_URL = `${SITE_URL}/terms-and-conditions/`;

const has = (name) => fs.existsSync(path.join(ROOT, name));
const withUrls = (img) => ({ ...img, src: data.DIR + img.file, thumb: data.DIR + img.thumbnail });

let cached = null;
function readyPairs() {
  if (cached) return cached;
  cached = data.PAIRS
    .filter((p) => [p.before, p.after].every((img) => has(img.file) && has(img.thumbnail)))
    .map((p) => ({ before: withUrls(p.before), after: withUrls(p.after) }));
  return cached;
}

// Section data for a page, or null when the page is not an after builders page or no pair is ready.
function forService(serviceSlug) {
  if (serviceSlug !== SERVICE_SLUG) return null;
  const pairs = readyPairs();
  return pairs.length ? { heading: data.HEADING, intro: data.INTRO, pairs } : null;
}

function buildImageSchema(gallery) {
  if (!gallery) return [];
  const business = { '@type': 'Organization', '@id': `${SITE_URL}/#business`, name: 'SN Cleaning Services' };
  return gallery.pairs.flatMap((p) => [p.before, p.after]).map((img) => ({
    '@context': 'https://schema.org',
    '@type': 'ImageObject',
    name: img.title,
    description: img.alt,
    caption: img.caption,
    contentUrl: SITE_URL + img.src,
    thumbnailUrl: SITE_URL + img.thumb,
    encodingFormat: 'image/webp',
    width: 1440,
    height: 1920,
    contentLocation: { '@type': 'Place', name: img.location },
    creator: business,
    copyrightHolder: business,
    copyrightNotice: 'Copyright SN Cleaning Services',
    creditText: 'SN Cleaning Services',
    license: LICENSE_URL,
    acquireLicensePage: LICENSE_URL
  }));
}

module.exports = { forService, buildImageSchema };
