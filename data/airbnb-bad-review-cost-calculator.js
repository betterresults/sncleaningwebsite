// Airbnb bad review cost calculator (public page, /airbnb-bad-review-cost-calculator/).
// The maths lives in public/js/airbnb-bad-review-cost-calculator.js (estimate).
// The route calls it for the first paint; the browser calls it on each input.
// Defaults are example figures for the host to replace with their own. They are
// not research, averages or statistics, and the page must say so. The only
// cleaning price is the Airbnb from price, read from data/prices.js.

const guide = require('./airbnb-host-guide');

const PUBLISHED = '2026-12-02';
const PUBLISHED_LABEL = '2 December 2026';

const TITLE = 'Airbnb Bad Review Cost Calculator';
const H1 = 'Airbnb bad review cost calculator';
const META_DESCRIPTION = 'Airbnb bad review cost calculator: use your own figures to see what cleaning complaints, refunds and lost bookings could cost your short let each year.';

const PATH = '/airbnb-bad-review-cost-calculator/';

const RENDERED_TITLE = TITLE + ' | SN Cleaning Services';
if (RENDERED_TITLE.length > 60 || RENDERED_TITLE.length < 38) {
  throw new Error('Airbnb calculator title renders at ' + RENDERED_TITLE.length + ' characters');
}
if (META_DESCRIPTION.length > 155 || META_DESCRIPTION.length < 140) {
  throw new Error('Airbnb calculator meta description is ' + META_DESCRIPTION.length + ' characters');
}
if (/£/.test(TITLE + META_DESCRIPTION + H1)) {
  throw new Error('Airbnb calculator title, H1 and meta description must not contain a price');
}

// Example figures only (the host's own estimates go here). Kept modest on purpose.
const DEFAULT_STATE = {
  nightly: 90,
  nights: 15,
  stay: 3,
  complaintPct: 5,
  lostPct: 5,
  refund: 20
};

const FIELDS = [
  { name: 'nightly', label: 'Price per night', unit: '£', min: 0, max: 5000, step: 1, hint: 'Your average nightly rate.' },
  { name: 'nights', label: 'Nights booked per month', unit: 'nights', min: 0, max: 31, step: 1, hint: 'On average across the year.' },
  { name: 'stay', label: 'Average stay length', unit: 'nights', min: 1, max: 31, step: 0.5, hint: 'Each stay ends with one turnover.' },
  { name: 'complaintPct', label: 'Stays that end with a cleaning complaint or low cleanliness rating', unit: '%', min: 0, max: 100, step: 0.5, hint: 'Your own estimate from your reviews and messages.' },
  { name: 'lostPct', label: 'Bookings you think you lose because of those reviews', unit: '%', min: 0, max: 100, step: 0.5, hint: 'Your own estimate. Nobody can measure this exactly.' },
  { name: 'refund', label: 'Average refund or discount per complaint', unit: '£', min: 0, max: 5000, step: 1, hint: 'What you usually give back when a guest complains.' }
];

function faqs() {
  const hourly = guide.airbnbHourly();
  const price = hourly
    ? 'Our Airbnb turnovers start from ' + hourly + ', per cleaner, with a 2 hour minimum and cleaning products included. The booking form shows your exact price before you confirm.'
    : 'The booking form shows your exact price before you confirm.';
  return [
    {
      q: 'How does the Airbnb bad review cost calculator work?',
      a: 'It multiplies your nightly rate by the nights you book to get your yearly booking income, and divides those nights by your average stay to count turnovers. Your complaint rate and average refund give the refunds and discounts. Your estimate of lost bookings, as a share of your yearly income, gives the income lost. The two are added together for the yearly total.'
    },
    {
      q: 'Where do the starting figures come from?',
      a: 'They are example figures to show how the calculator works. They are not research, averages or statistics about Airbnb hosts. Replace every one of them with your own numbers from your listing, your reviews and your messages.'
    },
    {
      q: 'How do I estimate the bookings I lose to bad reviews?',
      a: 'Nobody can measure it exactly, so treat it as your honest guess. Look at your own booking calendar in the weeks after a poor cleanliness review, and at enquiries that went quiet after a guest read your reviews. If you are unsure, try a low figure and a higher one to see the range.'
    },
    {
      q: 'Can bad cleaning reviews really hurt an Airbnb listing?',
      a: 'In our experience, yes. Guests rate cleanliness on its own, and reviews about cleaning, smell or linen are the ones that put the next guest off. Bad cleaning reviews can reduce your revenue, and some properties even get taken off the market because of them.'
    },
    {
      q: 'How can I cut cleaning complaints?',
      a: 'Treat every turnover like a full clean: check everything and move everything, change every bed and towel after every stay, make sure the property smells fresh and have the basics ready. Our Airbnb host guide and turnover checklist go through it step by step.'
    },
    {
      q: 'How much does Airbnb cleaning cost with SN Cleaning Services?',
      a: price + ' We cover London inside the M25 and Essex, but not Kent. If something we cleaned is missed, our 24 hour re clean guarantee means we come back at no extra cost.'
    }
  ];
}

module.exports = {
  PUBLISHED,
  PUBLISHED_LABEL,
  TITLE,
  H1,
  META_DESCRIPTION,
  PATH,
  DEFAULT_STATE,
  FIELDS,
  GUIDE_PATH: guide.PATH,
  BLOG_PATH: guide.BLOG_PATH,
  PDF_PATH: guide.PDF_PATH,
  faqs
};
