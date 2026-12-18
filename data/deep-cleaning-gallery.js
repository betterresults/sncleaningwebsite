// Before and after photo gallery for the deep house cleaning pages (Dana, bot task 122, 18 Dec 2026).
// Text copied exactly from the brief. Files live in public/images/deep-cleaning-gallery/
// under these exact names (full 1440x1920, thumbnails 600x800, WebP with embedded XMP).
// The gallery stays hidden until all 32 files are in that folder (lib/before-after-gallery.js).

const HEADING = 'Before and after photos from our deep cleans';
const INTRO = 'Real photos from deep cleans by SN Cleaning Services in Southwark and Chingford in London, and in Brentwood in Essex.';

const PAIRS = [
  {
    before: {
      file: 'deep-cleaning-southwark-cooker-hood-before.webp',
      thumbnail: 'deep-cleaning-southwark-cooker-hood-before-thumb.webp',
      alt: 'Underside of a stainless steel cooker hood above the hob before the deep clean by SN Cleaning Services in Southwark, London. Grease and grime cover the mesh filters and dull the steel.',
      title: 'Stainless steel cooker hood before a deep clean in Southwark, London',
      caption: 'Before: stainless steel cooker hood with greasy filters, Southwark, London',
      location: 'Southwark, London'
    },
    after: {
      file: 'deep-cleaning-southwark-cooker-hood-after.webp',
      thumbnail: 'deep-cleaning-southwark-cooker-hood-after-thumb.webp',
      alt: 'The same stainless steel cooker hood above the hob after the deep clean by SN Cleaning Services in Southwark, London. The mesh filters and the steel are clean.',
      title: 'Stainless steel cooker hood after a deep clean in Southwark, London',
      caption: 'After: the same cooker hood with clean filters, Southwark, London',
      location: 'Southwark, London'
    }
  },
  {
    before: {
      file: 'deep-cleaning-southwark-kitchen-sink-before.webp',
      thumbnail: 'deep-cleaning-southwark-kitchen-sink-before-thumb.webp',
      alt: 'Stainless steel kitchen sink and drainer under the window before the deep clean by SN Cleaning Services in Southwark, London. Food residue and marks sit in the bowl and around the waste.',
      title: 'Stainless steel kitchen sink before a deep clean in Southwark, London',
      caption: 'Before: kitchen sink with food residue and marks, Southwark, London',
      location: 'Southwark, London'
    },
    after: {
      file: 'deep-cleaning-southwark-kitchen-sink-after.webp',
      thumbnail: 'deep-cleaning-southwark-kitchen-sink-after-thumb.webp',
      alt: 'The same stainless steel kitchen sink and drainer after the deep clean by SN Cleaning Services in Southwark, London. The bowl, the drainer and the waste are clean.',
      title: 'Stainless steel kitchen sink after a deep clean in Southwark, London',
      caption: 'After: the same kitchen sink cleaned, Southwark, London',
      location: 'Southwark, London'
    }
  },
  {
    before: {
      file: 'deep-cleaning-chingford-toilet-before.webp',
      thumbnail: 'deep-cleaning-chingford-toilet-before-thumb.webp',
      alt: 'White toilet with the seat and lid raised before the deep clean by SN Cleaning Services in Chingford, London. Stains and marks show inside the bowl.',
      title: 'Toilet bowl before a deep clean in Chingford, London',
      caption: 'Before: toilet bowl with stains and marks, Chingford, London',
      location: 'Chingford, London'
    },
    after: {
      file: 'deep-cleaning-chingford-toilet-after.webp',
      thumbnail: 'deep-cleaning-chingford-toilet-after-thumb.webp',
      alt: 'The same white toilet with the seat and lid raised after the deep clean by SN Cleaning Services in Chingford, London. The bowl is clean.',
      title: 'Toilet bowl after a deep clean in Chingford, London',
      caption: 'After: the same toilet bowl cleaned, Chingford, London',
      location: 'Chingford, London'
    }
  },
  {
    before: {
      file: 'deep-cleaning-brentwood-toilet-before.webp',
      thumbnail: 'deep-cleaning-brentwood-toilet-before-thumb.webp',
      alt: 'White toilet with the lid raised, beside a glass shower screen, before the deep clean by SN Cleaning Services in Brentwood, Essex. Stains and marks show inside the bowl and on the rim.',
      title: 'Toilet bowl before a deep clean in Brentwood, Essex',
      caption: 'Before: toilet bowl with stains and marks, Brentwood, Essex',
      location: 'Brentwood, Essex'
    },
    after: {
      file: 'deep-cleaning-brentwood-toilet-after.webp',
      thumbnail: 'deep-cleaning-brentwood-toilet-after-thumb.webp',
      alt: 'The same white toilet with the lid raised after the deep clean by SN Cleaning Services in Brentwood, Essex. The bowl and rim are clean and the floor around it is tidy.',
      title: 'Toilet bowl after a deep clean in Brentwood, Essex',
      caption: 'After: the same toilet bowl and rim cleaned, Brentwood, Essex',
      location: 'Brentwood, Essex'
    }
  },
  {
    before: {
      file: 'deep-cleaning-brentwood-bathroom-basin-before.webp',
      thumbnail: 'deep-cleaning-brentwood-bathroom-basin-before-thumb.webp',
      alt: 'White bathroom basin with a chrome tap before the deep clean by SN Cleaning Services in Brentwood, Essex. Hair, soap marks and grime cover the basin and the area around the waste.',
      title: 'Bathroom basin before a deep clean in Brentwood, Essex',
      caption: 'Before: bathroom basin with hair, soap marks and grime, Brentwood, Essex',
      location: 'Brentwood, Essex'
    },
    after: {
      file: 'deep-cleaning-brentwood-bathroom-basin-after.webp',
      thumbnail: 'deep-cleaning-brentwood-bathroom-basin-after-thumb.webp',
      alt: 'The same white bathroom basin and chrome tap after the deep clean by SN Cleaning Services in Brentwood, Essex. The basin is clean and the tap is shiny.',
      title: 'Bathroom basin after a deep clean in Brentwood, Essex',
      caption: 'After: the same bathroom basin and tap cleaned, Brentwood, Essex',
      location: 'Brentwood, Essex'
    }
  },
  {
    before: {
      file: 'deep-cleaning-brentwood-bathroom-basin-tap-before.webp',
      thumbnail: 'deep-cleaning-brentwood-bathroom-basin-tap-before-thumb.webp',
      alt: 'Chrome basin tap on a white bathroom basin before the deep clean by SN Cleaning Services in Brentwood, Essex. Limescale and water marks dull the tap and the basin around it.',
      title: 'Bathroom basin tap before a deep clean in Brentwood, Essex',
      caption: 'Before: basin tap dulled by limescale, Brentwood, Essex',
      location: 'Brentwood, Essex'
    },
    after: {
      file: 'deep-cleaning-brentwood-bathroom-basin-tap-after.webp',
      thumbnail: 'deep-cleaning-brentwood-bathroom-basin-tap-after-thumb.webp',
      alt: 'The same chrome basin tap on the white bathroom basin after the deep clean by SN Cleaning Services in Brentwood, Essex. The limescale is gone and the tap is shiny.',
      title: 'Bathroom basin tap after a deep clean in Brentwood, Essex',
      caption: 'After: the same basin tap cleaned and shiny, Brentwood, Essex',
      location: 'Brentwood, Essex'
    }
  },
  {
    before: {
      file: 'deep-cleaning-brentwood-bathroom-basin-waste-before.webp',
      thumbnail: 'deep-cleaning-brentwood-bathroom-basin-waste-before-thumb.webp',
      alt: 'Waste outlet of a white bathroom basin before the deep clean by SN Cleaning Services in Brentwood, Essex. Hair, soap scum and grime clog the waste and stain the basin around it.',
      title: 'Bathroom basin waste before a deep clean in Brentwood, Essex',
      caption: 'Before: basin waste clogged with hair and grime, Brentwood, Essex',
      location: 'Brentwood, Essex'
    },
    after: {
      file: 'deep-cleaning-brentwood-bathroom-basin-waste-after.webp',
      thumbnail: 'deep-cleaning-brentwood-bathroom-basin-waste-after-thumb.webp',
      alt: 'The same bathroom basin waste after the deep clean by SN Cleaning Services in Brentwood, Essex. The waste is clear and the basin around it is clean.',
      title: 'Bathroom basin waste after a deep clean in Brentwood, Essex',
      caption: 'After: the same basin waste cleared and cleaned, Brentwood, Essex',
      location: 'Brentwood, Essex'
    }
  },
  {
    before: {
      file: 'deep-cleaning-southwark-shower-tray-and-screen-before.webp',
      thumbnail: 'deep-cleaning-southwark-shower-tray-and-screen-before-thumb.webp',
      alt: 'White shower tray with a glass shower screen and grey tiled walls before the deep clean by SN Cleaning Services in Southwark, London. Soap scum and grime cover the tray and the bottom of the screen.',
      title: 'Shower tray and glass screen before a deep clean in Southwark, London',
      caption: 'Before: shower tray and screen with soap scum, Southwark, London',
      location: 'Southwark, London'
    },
    after: {
      file: 'deep-cleaning-southwark-shower-tray-and-screen-after.webp',
      thumbnail: 'deep-cleaning-southwark-shower-tray-and-screen-after-thumb.webp',
      alt: 'The same white shower tray, glass shower screen and grey tiled walls after the deep clean by SN Cleaning Services in Southwark, London. The tray, the screen and the bath tap are clean.',
      title: 'Shower tray and glass screen after a deep clean in Southwark, London',
      caption: 'After: the same shower tray and screen cleaned, Southwark, London',
      location: 'Southwark, London'
    }
  }
];

module.exports = { HEADING, INTRO, PAIRS, DIR: '/images/deep-cleaning-gallery/' };
