// Before and after photo galleries: which pairs a page shows, and their ImageObject schema.
// After builders (bot task 121): a pair shows only when all four of its files are in its folder.
// Deep house cleaning (bot task 122) and end of tenancy (bot task 124): the whole gallery stays hidden until every one of its files is in its folder.
// Airbnb cleaning (bot task 125): the same, hidden until all 24 files are in its folder.
// Either way no placeholder or missing image is ever published.
// Image sizes come from the data file per image (default portrait: full 1440x1920, thumbnail 600x800).
const fs = require('fs');
const path = require('path');
const { SITE_URL } = require('./site-config');

const IMAGES = path.join(__dirname, '..', 'public', 'images');
const LICENSE_URL = `${SITE_URL}/terms-and-conditions/`;

const GALLERIES = {
  'after-builders-cleaning': { data: require('../data/after-builders-gallery'), requireAll: false },
  'deep-house-cleaning': { data: require('../data/deep-cleaning-gallery'), requireAll: true },
  'end-of-tenancy-cleaning': { data: require('../data/end-of-tenancy-gallery'), requireAll: true },
  'airbnb-cleaning': { data: require('../data/airbnb-cleaning-gallery'), requireAll: true }
};

const cache = {};
function readyPairs(serviceSlug) {
  if (cache[serviceSlug]) return cache[serviceSlug];
  const { data, requireAll } = GALLERIES[serviceSlug];
  const root = path.join(IMAGES, data.DIR.replace(/^\/images\//, ''));
  const has = (name) => fs.existsSync(path.join(root, name));
  const complete = (p) => [p.before, p.after].every((img) => has(img.file) && has(img.thumbnail));
  const withUrls = (img) => ({
    width: 1440, height: 1920, thumbWidth: 600, thumbHeight: 800,
    ...img, src: data.DIR + img.file, thumb: data.DIR + img.thumbnail
  });
  const ready = requireAll ? (data.PAIRS.every(complete) ? data.PAIRS : []) : data.PAIRS.filter(complete);
  cache[serviceSlug] = ready.map((p) => {
    const before = withUrls(p.before);
    return { before, after: withUrls(p.after), landscape: before.width > before.height };
  });
  return cache[serviceSlug];
}

// Extra single photos for one page (data/seo-overrides.js galleryExtra, Dana bot task 162): real job photos
// shown under the pairs. Each shows only when its full file and thumbnail are both in the gallery folder.
function readyExtras(data, extras) {
  if (!Array.isArray(extras) || !extras.length) return [];
  const root = path.join(IMAGES, data.DIR.replace(/^\/images\//, ''));
  // Images that already carry their own src (lib/job-photos.js) pass straight through.
  const own = extras.filter((img) => img && img.src);
  return own.concat(extras
    .filter((img) => img && !img.src && img.file && img.thumbnail && fs.existsSync(path.join(root, img.file)) && fs.existsSync(path.join(root, img.thumbnail)))
    .map((img) => ({ width: 1440, height: 1920, thumbWidth: 600, thumbHeight: 800, ...img, src: data.DIR + img.file, thumb: data.DIR + img.thumbnail })));
}

// Section data for a page, or null when the service has no gallery or its photos are not ready.
function forService(serviceSlug, extras) {
  if (!GALLERIES[serviceSlug]) return null;
  const pairs = readyPairs(serviceSlug);
  const { data } = GALLERIES[serviceSlug];
  return pairs.length ? { heading: data.HEADING, intro: data.INTRO, pairs, extras: readyExtras(data, extras) } : null;
}

function buildImageSchema(gallery) {
  if (!gallery) return [];
  return imageObjects((gallery.pairs || []).flatMap((p) => [p.before, p.after]).concat(gallery.extras || []));
}

function imageObjects(images) {
  const business = { '@type': 'Organization', '@id': `${SITE_URL}/#business`, name: 'SN Cleaning Services' };
  return images.map((img) => ({
    '@context': 'https://schema.org',
    '@type': 'ImageObject',
    name: img.title,
    description: img.alt,
    caption: img.caption,
    contentUrl: SITE_URL + img.src,
    thumbnailUrl: SITE_URL + img.thumb,
    encodingFormat: 'image/webp',
    width: img.width,
    height: img.height,
    ...(img.location ? { contentLocation: { '@type': 'Place', name: img.location } } : {}),
    ...(img.date ? { dateCreated: img.date } : {}),
    creator: business,
    copyrightHolder: business,
    copyrightNotice: 'Copyright SN Cleaning Services',
    creditText: 'SN Cleaning Services',
    license: LICENSE_URL,
    acquireLicensePage: LICENSE_URL
  }));
}

module.exports = { forService, buildImageSchema, imageObjects };
