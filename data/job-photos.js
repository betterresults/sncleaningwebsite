// Real photos from completed jobs, sent by Dana with the booking they come from.
// Each photo is checked before it goes in: no person, document, customer name,
// street address or full postcode. `pages` are the URLs it shows on (no trailing
// slash). `text` is the line shown next to it; `pageText` overrides it on one page.
// Partial: views/partials/job-photo.ejs. Styles: .jp-photo in public/css/home.css.
module.exports = [
  {
    file: '/images/job-photos/end-of-tenancy-clean-bathroom-after-26-december-2026.webp',
    width: 750,
    height: 1000,
    alt: 'Clean bathroom after an end of tenancy clean by SN Cleaning Services on 26 December 2026.',
    date: '2026-12-26',
    service: 'end-of-tenancy-cleaning',
    booking: 15415, // Dana, KPIs task 9a35eb314985 photo 1 of 4, 1 Jan 2027. After only: the before photo shows another room.
    text: 'The bathroom after an end of tenancy clean on 26 December 2026.',
    pages: ['/end-of-tenancy-cleaning/prices', '/end-of-tenancy-cleaning']
  },
  {
    file: '/images/job-photos/domestic-clean-kitchen-sink-after-29-december-2026.webp',
    width: 900,
    height: 1200,
    alt: 'Clean kitchen sink after a domestic clean by SN Cleaning Services on 29 December 2026.',
    date: '2026-12-29',
    service: 'domestic-cleaning',
    booking: 14612, // Dana, KPIs task 9a35eb314985, photo 3 of 4, 1 Jan 2027
    text: 'The kitchen sink after a three hour domestic clean on 29 December 2026.',
    pages: ['/prices', '/domestic-cleaning']
  },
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
  },
  {
    file: '/images/job-photos/airbnb-clean-london-rug-after-28-december-2026.webp',
    width: 480,
    height: 360,
    alt: 'Clean rug after an Airbnb clean by SN Cleaning Services in London on 28 December 2026.',
    date: '2026-12-28',
    service: 'airbnb-cleaning',
    town: 'London',
    booking: 14683, // Dana, KPIs task 9a35eb314985, photo 4 of 4, 1 Jan 2027
    text: 'The rug after a four hour Airbnb clean in London on 28 December 2026.',
    pageText: {
      '/airbnb-cleaning/london': 'On 28 December 2026, SN Cleaning Services spent four hours cleaning an Airbnb in London.'
    },
    pages: ['/airbnb-cleaning/prices', '/airbnb-cleaning/london']
  }
];
