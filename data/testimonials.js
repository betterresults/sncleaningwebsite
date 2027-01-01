// Real Google reviews, copied word for word from the SN Cleaning Services
// Google Business Profile. Only add reviews that exist on Google.
module.exports = [
  {
    name: 'Sarah S.',
    location: 'Google review',
    rating: 5,
    quote:
      'Wonderful cleaners and excellent customer service! They’ve helped us do an end of tenancy clean and a deep clean as well as regular cleanings, and they’ve been great all around.'
  },
  {
    name: 'Lovanya',
    location: 'Google review',
    rating: 5,
    quote:
      "Happy with Emilia. Punctual and did an excellent job in my flat and I also used her for end of tenancy cleaning. Everything was spotless. She's also consistently good which is why I ask for specifically!"
  },
  {
    name: 'Qingzi J.',
    location: 'Google review',
    rating: 5,
    quote:
      'I had a great experience with SN Cleaning Services! They arrived right on time; the service was excellent—thorough and efficient. I’m happy with the results and would recommend!'
  },
  {
    name: 'Sally W.',
    location: 'Google review',
    rating: 5,
    quote:
      'Cleaning service is reliable and efficient. Excellent work from Amelia. Receive weekly confirmation by text of next cleaning date. Happy to recommend Silvia Nedeva and her team.'
  },
  {
    name: 'Lew B.',
    location: 'Google review',
    rating: 5,
    quote:
      'Fantastic service. My bathroom looks like new after a 2 hour " deep clean". I am very happy with the results and would recommend this company for friends and family.'
  },
  {
    name: 'V M',
    location: 'Google review',
    rating: 5,
    quote: 'Great service, pleasantly surprised. I was so worried but they did a really good job.'
  },
  // December 2026 Google reviews (Dana, monthly checks 1 Jan 2027). Shown with no customer name,
  // only as "Google review" and the date. `pages` lists where each one is placed next to the prices
  // and the booking button; these two are kept out of the automatic review picks elsewhere.
  {
    name: '',
    location: 'Google review',
    date: '2026-12-22',
    rating: 5,
    pages: ['/end-of-tenancy-cleaning/prices', '/domestic-cleaning/prices', '/prices', '/end-of-tenancy-cleaning', '/domestic-cleaning'],
    quote:
      'I’ve recently used SN Cleaning for end of tenancy cleaning, deep cleaning and regular domestic cleaning, and have been extremely happy with every experience. Both Emilia and Aleksandra did an excellent job, with great attention to detail, leaving everything spotless. Their customer service on WhatsApp is also fantastic, always helpful and quick to respond, even late in the evening.\n\nReliable, professional and consistently excellent service. Highly recommended!'
  },
  {
    name: '',
    location: 'Google review',
    date: '2026-12-07',
    rating: 5,
    pages: ['/after-builders-cleaning/prices', '/airbnb-cleaning/prices', '/carpet-cleaning-services/prices', '/upholstery-cleaning/prices', '/mattress-cleaning/prices'],
    quote: 'Highly recommend!!! Thank you so much for your hard work and amazing service. 10/10 for everything. Will be a long long client of yours. Thank you again!!'
  }
];
