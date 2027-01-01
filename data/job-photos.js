// Real photos from completed jobs, sent by Dana with the booking they come from.
// Each photo is checked before it goes in: no person, document, customer name,
// street address or full postcode. `pages` are the URLs it shows on (no trailing
// slash). `text` is the line shown next to it; `pageText` overrides it on one page.
// Partial: views/partials/job-photo.ejs. Styles: .jp-photo in public/css/home.css.
module.exports = [
  {
    file: '/images/job-photos/domestic-clean-hornchurch-bath-after-29-december-2026.webp',
    width: 900,
    height: 1200,
    alt: 'Clean bath and shower after a domestic clean by SN Cleaning Services in Hornchurch on 29 December 2026.',
    date: '2026-12-29',
    service: 'domestic-cleaning',
    town: 'Hornchurch',
    booking: 14311, // Dana, KPIs task 9a35eb314985, 1 Jan 2027
    text: 'The bath and shower after a three hour domestic clean in Hornchurch on 29 December 2026.',
    pageText: {
      '/domestic-cleaning/hornchurch': 'On 29 December 2026, SN Cleaning Services spent three hours cleaning a home in Hornchurch.'
    },
    pages: ['/domestic-cleaning/prices', '/domestic-cleaning/hornchurch']
  }
];
