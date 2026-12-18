// Before and after photo gallery for the Airbnb cleaning pages (Dana, bot task 125, 18 Dec 2026).
// Text copied exactly from the brief. Files live in public/images/airbnb-cleaning-gallery/
// under these exact names (WebP with embedded XMP). Sizes are per image: pairs 3 and 4 are
// landscape (full 1600x1200, thumbnails 600x450), the rest portrait (full 1440x1920, thumbnails 600x800).
// The gallery stays hidden until all 24 files are in that folder (lib/before-after-gallery.js).

const HEADING = 'Before and after photos from our Airbnb cleans';
const INTRO = 'Real photos from Airbnb cleans by SN Cleaning Services in Clapham and Hackney in London, and in Southend on Sea in Essex.';

const PORTRAIT = { width: 1440, height: 1920, thumbWidth: 600, thumbHeight: 800 };
const LANDSCAPE = { width: 1600, height: 1200, thumbWidth: 600, thumbHeight: 450 };

const PAIRS = [
  {
    before: {
      ...PORTRAIT,
      file: 'airbnb-cleaning-clapham-double-bed-before.webp',
      thumbnail: 'airbnb-cleaning-clapham-double-bed-before-thumb.webp',
      alt: 'Double bed with white bedding and a dark headboard before the Airbnb clean by SN Cleaning Services in Clapham, London. The duvet and pillows are rumpled and the throw is bunched up at the foot of the bed.',
      title: 'Double bed before an Airbnb clean in Clapham, London',
      caption: 'Before: double bed with rumpled bedding, Clapham, London',
      location: 'Clapham, London'
    },
    after: {
      ...PORTRAIT,
      file: 'airbnb-cleaning-clapham-double-bed-after.webp',
      thumbnail: 'airbnb-cleaning-clapham-double-bed-after-thumb.webp',
      alt: 'The same double bed with white bedding and a dark headboard after the Airbnb clean by SN Cleaning Services in Clapham, London. The bed is freshly made with a neat throw and folded towels, ready for the next guests.',
      title: 'Double bed after an Airbnb clean in Clapham, London',
      caption: 'After: the same double bed freshly made with folded towels, Clapham, London',
      location: 'Clapham, London'
    }
  },
  {
    before: {
      ...PORTRAIT,
      file: 'airbnb-cleaning-hackney-double-bed-before.webp',
      thumbnail: 'airbnb-cleaning-hackney-double-bed-before-thumb.webp',
      alt: 'Double bed with yellow bedding and a colourful bird patterned wall before the Airbnb clean by SN Cleaning Services in Hackney, London. The duvet is creased and the pillows are out of place.',
      title: 'Double bed with yellow bedding before an Airbnb clean in Hackney, London',
      caption: 'Before: double bed with creased yellow bedding, Hackney, London',
      location: 'Hackney, London'
    },
    after: {
      ...PORTRAIT,
      file: 'airbnb-cleaning-hackney-double-bed-after.webp',
      thumbnail: 'airbnb-cleaning-hackney-double-bed-after-thumb.webp',
      alt: 'The same double bed with yellow bedding and a colourful bird patterned wall after the Airbnb clean by SN Cleaning Services in Hackney, London. The bed is freshly made with the pillows lined up and folded towels on top, ready for the next guests.',
      title: 'Double bed with yellow bedding after an Airbnb clean in Hackney, London',
      caption: 'After: the same double bed freshly made with folded towels, Hackney, London',
      location: 'Hackney, London'
    }
  },
  {
    before: {
      ...LANDSCAPE,
      file: 'airbnb-cleaning-clapham-kitchen-sink-and-worktop-before.webp',
      thumbnail: 'airbnb-cleaning-clapham-kitchen-sink-and-worktop-before-thumb.webp',
      alt: 'Stainless steel kitchen sink and wooden worktop under the window before the Airbnb clean by SN Cleaning Services in Clapham, London. Used pans, cups and a cloth are left around the sink and the worktop is cluttered.',
      title: 'Kitchen sink and wooden worktop before an Airbnb clean in Clapham, London',
      caption: 'Before: kitchen sink and worktop cluttered with used pans and cups, Clapham, London',
      location: 'Clapham, London'
    },
    after: {
      ...LANDSCAPE,
      file: 'airbnb-cleaning-clapham-kitchen-sink-and-worktop-after.webp',
      thumbnail: 'airbnb-cleaning-clapham-kitchen-sink-and-worktop-after-thumb.webp',
      alt: 'The same stainless steel kitchen sink and wooden worktop under the window after the Airbnb clean by SN Cleaning Services in Clapham, London. The sink is clean and the worktop is clear and tidy.',
      title: 'Kitchen sink and wooden worktop after an Airbnb clean in Clapham, London',
      caption: 'After: the same kitchen sink cleaned and worktop cleared, Clapham, London',
      location: 'Clapham, London'
    }
  },
  {
    before: {
      ...LANDSCAPE,
      file: 'airbnb-cleaning-clapham-gas-hob-and-worktop-before.webp',
      thumbnail: 'airbnb-cleaning-clapham-gas-hob-and-worktop-before-thumb.webp',
      alt: 'Gas hob set into a wooden worktop with grey kitchen units before the Airbnb clean by SN Cleaning Services in Clapham, London. Pans and kitchen items are left on and around the hob and the worktop is cluttered.',
      title: 'Gas hob and wooden worktop before an Airbnb clean in Clapham, London',
      caption: 'Before: gas hob and worktop cluttered with pans, Clapham, London',
      location: 'Clapham, London'
    },
    after: {
      ...LANDSCAPE,
      file: 'airbnb-cleaning-clapham-gas-hob-and-worktop-after.webp',
      thumbnail: 'airbnb-cleaning-clapham-gas-hob-and-worktop-after-thumb.webp',
      alt: 'The same gas hob set into the wooden worktop with grey kitchen units after the Airbnb clean by SN Cleaning Services in Clapham, London. The hob and the worktop around it are clean and clear.',
      title: 'Gas hob and wooden worktop after an Airbnb clean in Clapham, London',
      caption: 'After: the same gas hob and worktop cleaned and cleared, Clapham, London',
      location: 'Clapham, London'
    }
  },
  {
    before: {
      ...PORTRAIT,
      file: 'airbnb-cleaning-southend-on-sea-bathroom-basin-before.webp',
      thumbnail: 'airbnb-cleaning-southend-on-sea-bathroom-basin-before-thumb.webp',
      alt: 'White bathroom basin with a chrome tap and a mirror above before the Airbnb clean by SN Cleaning Services in Southend on Sea, Essex. Toiletries and toothbrushes are crowded around the basin and the surface looks cluttered.',
      title: 'Bathroom basin before an Airbnb clean in Southend on Sea, Essex',
      caption: 'Before: bathroom basin crowded with toiletries, Southend on Sea, Essex',
      location: 'Southend on Sea, Essex'
    },
    after: {
      ...PORTRAIT,
      file: 'airbnb-cleaning-southend-on-sea-bathroom-basin-after.webp',
      thumbnail: 'airbnb-cleaning-southend-on-sea-bathroom-basin-after-thumb.webp',
      alt: 'The same white bathroom basin with a chrome tap and a mirror above after the Airbnb clean by SN Cleaning Services in Southend on Sea, Essex. The basin and tap are clean and the toiletries are tidied onto a tray.',
      title: 'Bathroom basin after an Airbnb clean in Southend on Sea, Essex',
      caption: 'After: the same bathroom basin cleaned and tidied, Southend on Sea, Essex',
      location: 'Southend on Sea, Essex'
    }
  },
  {
    before: {
      ...PORTRAIT,
      file: 'airbnb-cleaning-hackney-gas-hob-before.webp',
      thumbnail: 'airbnb-cleaning-hackney-gas-hob-before-thumb.webp',
      alt: 'White gas hob with black pan supports before the Airbnb clean by SN Cleaning Services in Hackney, London. Brown stains and marks show on the enamel around the burners.',
      title: 'Gas hob before an Airbnb clean in Hackney, London',
      caption: 'Before: gas hob with brown stains on the enamel, Hackney, London',
      location: 'Hackney, London'
    },
    after: {
      ...PORTRAIT,
      file: 'airbnb-cleaning-hackney-gas-hob-after.webp',
      thumbnail: 'airbnb-cleaning-hackney-gas-hob-after-thumb.webp',
      alt: 'The same white gas hob with black pan supports after the Airbnb clean by SN Cleaning Services in Hackney, London. Most of the brown stains are gone and the enamel around the burners is clean.',
      title: 'Gas hob after an Airbnb clean in Hackney, London',
      caption: 'After: the same gas hob cleaned, Hackney, London',
      location: 'Hackney, London'
    }
  }
];

module.exports = { DIR: '/images/airbnb-cleaning-gallery/', HEADING, INTRO, PAIRS };
