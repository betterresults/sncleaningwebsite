// Before and after photo gallery for the end of tenancy cleaning pages (Dana, bot task 124, 18 Dec 2026).
// Text copied exactly from the brief. Files live in public/images/end-of-tenancy-gallery/
// under these exact names (full 1440x1920, thumbnails 600x800, WebP with embedded XMP).
// The gallery stays hidden until all 36 files are in that folder (lib/before-after-gallery.js).

const HEADING = 'Before and after photos from our end of tenancy cleans';
const INTRO = 'Real photos from end of tenancy cleans by SN Cleaning Services in Enfield and Barking and Dagenham in London, and in Southend on Sea and Broomfield in Essex.';

const PAIRS = [
  {
    before: {
      file: 'end-of-tenancy-clean-enfield-patterned-kitchen-floor-before.webp',
      thumbnail: 'end-of-tenancy-clean-enfield-patterned-kitchen-floor-before-thumb.webp',
      alt: 'Patterned grey and white kitchen floor tiles beside the plinth of a kitchen unit before the end of tenancy clean by SN Cleaning Services in Enfield, London. Crumbs, dirt and a loose cable lie on the tiles.',
      title: 'Patterned kitchen floor tiles before an end of tenancy clean in Enfield, London',
      caption: 'Before: patterned kitchen floor with crumbs and dirt, Enfield, London',
      location: 'Enfield, London'
    },
    after: {
      file: 'end-of-tenancy-clean-enfield-patterned-kitchen-floor-after.webp',
      thumbnail: 'end-of-tenancy-clean-enfield-patterned-kitchen-floor-after-thumb.webp',
      alt: 'The same patterned grey and white kitchen floor tiles beside the kitchen unit after the end of tenancy clean by SN Cleaning Services in Enfield, London. The tiles are clean and the pattern is clear.',
      title: 'Patterned kitchen floor tiles after an end of tenancy clean in Enfield, London',
      caption: 'After: the same patterned kitchen floor cleaned, Enfield, London',
      location: 'Enfield, London'
    }
  },
  {
    before: {
      file: 'end-of-tenancy-clean-enfield-cooker-hood-filter-before.webp',
      thumbnail: 'end-of-tenancy-clean-enfield-cooker-hood-filter-before-thumb.webp',
      alt: 'Underside of a cooker hood with its mesh grease filter above the tiled splashback before the end of tenancy clean by SN Cleaning Services in Enfield, London. Grease has turned the filter yellow and brown.',
      title: 'Cooker hood mesh filter before an end of tenancy clean in Enfield, London',
      caption: 'Before: cooker hood filter yellow with grease, Enfield, London',
      location: 'Enfield, London'
    },
    after: {
      file: 'end-of-tenancy-clean-enfield-cooker-hood-filter-after.webp',
      thumbnail: 'end-of-tenancy-clean-enfield-cooker-hood-filter-after-thumb.webp',
      alt: 'The same cooker hood and mesh grease filter above the tiled splashback after the end of tenancy clean by SN Cleaning Services in Enfield, London. The filter is clean and back to its natural metal colour.',
      title: 'Cooker hood mesh filter after an end of tenancy clean in Enfield, London',
      caption: 'After: the same cooker hood filter cleaned, Enfield, London',
      location: 'Enfield, London'
    }
  },
  {
    before: {
      file: 'end-of-tenancy-clean-enfield-oven-interior-before.webp',
      thumbnail: 'end-of-tenancy-clean-enfield-oven-interior-before-thumb.webp',
      alt: 'Inside of an oven with the wire shelves in place before the end of tenancy clean by SN Cleaning Services in Enfield, London. Baked on grease and burnt marks cover the oven floor and the glass door.',
      title: 'Oven interior before an end of tenancy clean in Enfield, London',
      caption: 'Before: oven interior with baked on grease, Enfield, London',
      location: 'Enfield, London'
    },
    after: {
      file: 'end-of-tenancy-clean-enfield-oven-interior-after.webp',
      thumbnail: 'end-of-tenancy-clean-enfield-oven-interior-after-thumb.webp',
      alt: 'The same oven interior with the wire shelves in place after the end of tenancy clean by SN Cleaning Services in Enfield, London. The oven floor, the walls and the glass door are clean.',
      title: 'Oven interior after an end of tenancy clean in Enfield, London',
      caption: 'After: the same oven interior cleaned, Enfield, London',
      location: 'Enfield, London'
    }
  },
  {
    before: {
      file: 'end-of-tenancy-clean-enfield-ceramic-hob-before.webp',
      thumbnail: 'end-of-tenancy-clean-enfield-ceramic-hob-before-thumb.webp',
      alt: 'Black ceramic hob in front of a white, grey and yellow tiled splashback before the end of tenancy clean by SN Cleaning Services in Enfield, London. Burnt on food and grease marks cover the hob and the tiles behind it.',
      title: 'Black ceramic hob before an end of tenancy clean in Enfield, London',
      caption: 'Before: ceramic hob with burnt on food and grease, Enfield, London',
      location: 'Enfield, London'
    },
    after: {
      file: 'end-of-tenancy-clean-enfield-ceramic-hob-after.webp',
      thumbnail: 'end-of-tenancy-clean-enfield-ceramic-hob-after-thumb.webp',
      alt: 'The same black ceramic hob and tiled splashback after the end of tenancy clean by SN Cleaning Services in Enfield, London. The hob is clean and shiny and the tiles behind it are clean.',
      title: 'Black ceramic hob after an end of tenancy clean in Enfield, London',
      caption: 'After: the same ceramic hob and splashback cleaned, Enfield, London',
      location: 'Enfield, London'
    }
  },
  {
    before: {
      file: 'end-of-tenancy-clean-enfield-washing-machine-drum-before.webp',
      thumbnail: 'end-of-tenancy-clean-enfield-washing-machine-drum-before-thumb.webp',
      alt: 'Inside of a stainless steel washing machine drum before the end of tenancy clean by SN Cleaning Services in Enfield, London. Dirt and grime show on the drum and around the rubber door seal.',
      title: 'Washing machine drum before an end of tenancy clean in Enfield, London',
      caption: 'Before: washing machine drum with dirt and grime, Enfield, London',
      location: 'Enfield, London'
    },
    after: {
      file: 'end-of-tenancy-clean-enfield-washing-machine-drum-after.webp',
      thumbnail: 'end-of-tenancy-clean-enfield-washing-machine-drum-after-thumb.webp',
      alt: 'The same stainless steel washing machine drum after the end of tenancy clean by SN Cleaning Services in Enfield, London. The drum and the rubber door seal are clean.',
      title: 'Washing machine drum after an end of tenancy clean in Enfield, London',
      caption: 'After: the same washing machine drum cleaned, Enfield, London',
      location: 'Enfield, London'
    }
  },
  {
    before: {
      file: 'end-of-tenancy-clean-barking-and-dagenham-toilet-before.webp',
      thumbnail: 'end-of-tenancy-clean-barking-and-dagenham-toilet-before-thumb.webp',
      alt: 'White toilet with the seat and lid raised, beside pale green tiled walls, before the end of tenancy clean by SN Cleaning Services in Barking and Dagenham, London. Marks and stains show on the seat, the rim and inside the bowl.',
      title: 'Toilet before an end of tenancy clean in Barking and Dagenham, London',
      caption: 'Before: toilet with marks and stains, Barking and Dagenham, London',
      location: 'Barking and Dagenham, London'
    },
    after: {
      file: 'end-of-tenancy-clean-barking-and-dagenham-toilet-after.webp',
      thumbnail: 'end-of-tenancy-clean-barking-and-dagenham-toilet-after-thumb.webp',
      alt: 'The same white toilet with the seat and lid raised after the end of tenancy clean by SN Cleaning Services in Barking and Dagenham, London. The seat, the rim and the bowl are clean, and the floor tiles are clean.',
      title: 'Toilet after an end of tenancy clean in Barking and Dagenham, London',
      caption: 'After: the same toilet cleaned, Barking and Dagenham, London',
      location: 'Barking and Dagenham, London'
    }
  },
  {
    before: {
      file: 'end-of-tenancy-clean-southend-on-sea-toilet-before.webp',
      thumbnail: 'end-of-tenancy-clean-southend-on-sea-toilet-before-thumb.webp',
      alt: 'White toilet bowl seen from above before the end of tenancy clean by SN Cleaning Services in Southend on Sea, Essex. Stains and marks show inside the bowl and on the rim.',
      title: 'Toilet bowl before an end of tenancy clean in Southend on Sea, Essex',
      caption: 'Before: toilet bowl with stains and marks, Southend on Sea, Essex',
      location: 'Southend on Sea, Essex'
    },
    after: {
      file: 'end-of-tenancy-clean-southend-on-sea-toilet-after.webp',
      thumbnail: 'end-of-tenancy-clean-southend-on-sea-toilet-after-thumb.webp',
      alt: 'The same white toilet bowl seen from above after the end of tenancy clean by SN Cleaning Services in Southend on Sea, Essex. The bowl and the rim are clean.',
      title: 'Toilet bowl after an end of tenancy clean in Southend on Sea, Essex',
      caption: 'After: the same toilet bowl cleaned, Southend on Sea, Essex',
      location: 'Southend on Sea, Essex'
    }
  },
  {
    before: {
      file: 'end-of-tenancy-clean-southend-on-sea-shower-tray-before.webp',
      thumbnail: 'end-of-tenancy-clean-southend-on-sea-shower-tray-before-thumb.webp',
      alt: 'White square shower tray with a chrome waste, set in beige tiled walls, before the end of tenancy clean by SN Cleaning Services in Southend on Sea, Essex. Grime and marks dull the tray and the edges.',
      title: 'Shower tray before an end of tenancy clean in Southend on Sea, Essex',
      caption: 'Before: shower tray dulled by grime, Southend on Sea, Essex',
      location: 'Southend on Sea, Essex'
    },
    after: {
      file: 'end-of-tenancy-clean-southend-on-sea-shower-tray-after.webp',
      thumbnail: 'end-of-tenancy-clean-southend-on-sea-shower-tray-after-thumb.webp',
      alt: 'The same white square shower tray and beige tiled walls after the end of tenancy clean by SN Cleaning Services in Southend on Sea, Essex. The tray is clean and bright.',
      title: 'Shower tray after an end of tenancy clean in Southend on Sea, Essex',
      caption: 'After: the same shower tray cleaned, Southend on Sea, Essex',
      location: 'Southend on Sea, Essex'
    }
  },
  {
    before: {
      file: 'end-of-tenancy-clean-broomfield-shower-enclosure-before.webp',
      thumbnail: 'end-of-tenancy-clean-broomfield-shower-enclosure-before-thumb.webp',
      alt: 'Shower enclosure with glass doors, a white tray and dark brown tiled walls before the end of tenancy clean by SN Cleaning Services in Broomfield, Essex. Limescale and soap marks cloud the glass and dull the tray.',
      title: 'Shower enclosure before an end of tenancy clean in Broomfield, Essex',
      caption: 'Before: shower glass clouded by limescale, Broomfield, Essex',
      location: 'Broomfield, Essex'
    },
    after: {
      file: 'end-of-tenancy-clean-broomfield-shower-enclosure-after.webp',
      thumbnail: 'end-of-tenancy-clean-broomfield-shower-enclosure-after-thumb.webp',
      alt: 'The same shower enclosure with glass doors, white tray and dark brown tiled walls after the end of tenancy clean by SN Cleaning Services in Broomfield, Essex. The glass is clear and the tray and tiles are clean.',
      title: 'Shower enclosure after an end of tenancy clean in Broomfield, Essex',
      caption: 'After: the same shower enclosure cleaned, Broomfield, Essex',
      location: 'Broomfield, Essex'
    }
  }
];

module.exports = { HEADING, INTRO, PAIRS, DIR: '/images/end-of-tenancy-gallery/' };
