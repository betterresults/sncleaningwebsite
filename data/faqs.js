const urgency = require('./urgency-copy');

const faqs = [
  {
    question: 'What areas do you cover?',
    answer:
      "London and Essex. If you're just outside the list on this page, still get in touch, we often can."
  },
  {
    question: 'Are SN Cleaning Services and SN Clean the same company?',
    answer:
      'SN Cleaning Services and SN Clean are sister companies, not the same business. SN Cleaning Services handles domestic homes across London, inside the M25, and Essex, while SN Clean handles commercial offices and premises.'
  },
  {
    question: 'How much does a cleaning cost?',
    answer:
      "Domestic cleaning starts from £23 an hour, deep cleaning from £27 an hour and end of tenancy cleaning from £179. The final price depends on the size of the property and the type of clean. Send your postcode and what you need, or WhatsApp us, and we'll quote you, usually the same weekday. No hidden add on fees after that."
  },
  {
    question: 'Are your cleaners insured and background checked?',
    answer:
      'Yes. Every cleaner is DBS checked, trained and insured before they visit a property. We do not use subcontractors.'
  },
  {
    question: 'Do I need to provide cleaning supplies or equipment?',
    answer:
      "For end of tenancy, after builders and carpet cleaning, no: we bring all the products and equipment. For hourly cleans (domestic cleaning, deep cleaning and Airbnb cleaning) we bring professional products, and we ask you to have a vacuum and a mop at the property. If you don't have them, we can bring them on request for a small extra charge per hour."
  },
  {
    question: "What if I'm not happy with the clean?",
    answer:
      "Tell us within 24 hours and we'll come back and re clean the area free of charge. For end of tenancy cleans, and after builders cleans in an empty property, it's 7 days, so your agent or landlord has time to inspect."
  },
  {
    question: 'How do I book?',
    answer:
      'Request a quote online, call, or WhatsApp. We can often do next day and weekend slots.'
  },
  ...urgency.faqsFor('home'),
  {
    question: 'Can I get a discount for recurring cleaning?',
    answer:
      'Yes, weekly, fortnightly and monthly visits are discounted, and we try to send the same cleaner each time.'
  },
  {
    question: 'Can I cancel or reschedule a booking?',
    answer:
      "Yes, give us as much notice as you can and we'll move it, free of charge."
  }
];

module.exports = faqs;
