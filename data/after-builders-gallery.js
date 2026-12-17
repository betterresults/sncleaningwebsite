// Before and after photo gallery for the after builders pages (Dana, bot task 121, 17 Dec 2026).
// Text copied exactly from the brief. Files live in public/images/after-builders-gallery/
// under these exact names (full 1440x1920, thumbnails 600x800, WebP with embedded XMP).
// A pair only shows once both of its full files and both thumbnails are in that folder
// (lib/before-after-gallery.js), so the section stays hidden until the real photos arrive.

const HEADING = 'Before and after photos from our after builders cleans';
const INTRO = 'Real photos from after builders cleans by SN Cleaning Services in Maldon and Ingatestone in Essex, and in Waltham Cross.';

const PAIRS = [
  {
    before: {
      file: 'after-builders-clean-maldon-stairs-and-glass-balustrade-before.webp',
      thumbnail: 'after-builders-clean-maldon-stairs-and-glass-balustrade-before-thumb.webp',
      alt: 'Carpeted staircase with a timber handrail and glass balustrade before the after builders clean by SN Cleaning Services in Maldon, Essex. Builder dust and marks show on the glass panels and along the stair edges.',
      title: 'Carpeted stairs and glass balustrade before an after builders clean in Maldon, Essex',
      caption: 'Before: carpeted stairs and glass balustrade covered in builder dust, Maldon, Essex',
      location: 'Maldon, Essex'
    },
    after: {
      file: 'after-builders-clean-maldon-stairs-and-glass-balustrade-after.webp',
      thumbnail: 'after-builders-clean-maldon-stairs-and-glass-balustrade-after-thumb.webp',
      alt: 'The same carpeted staircase with timber handrail and glass balustrade after the after builders clean by SN Cleaning Services in Maldon, Essex. The glass panels are clear and the carpet looks freshly vacuumed.',
      title: 'Carpeted stairs and glass balustrade after an after builders clean in Maldon, Essex',
      caption: 'After: the same stairs and glass balustrade cleaned, Maldon, Essex',
      location: 'Maldon, Essex'
    }
  },
  {
    before: {
      file: 'after-builders-clean-maldon-bathroom-basin-and-tap-before.webp',
      thumbnail: 'after-builders-clean-maldon-bathroom-basin-and-tap-before-thumb.webp',
      alt: 'White bathroom basin with a chrome tap and dark grey tiled wall before the after builders clean by SN Cleaning Services in Maldon, Essex. Builder dust and residue cover the basin, the tap and the tiled surround.',
      title: 'Bathroom basin and chrome tap before an after builders clean in Maldon, Essex',
      caption: 'Before: bathroom basin and tap with builder dust, Maldon, Essex',
      location: 'Maldon, Essex'
    },
    after: {
      file: 'after-builders-clean-maldon-bathroom-basin-and-tap-after.webp',
      thumbnail: 'after-builders-clean-maldon-bathroom-basin-and-tap-after-thumb.webp',
      alt: 'The same white bathroom basin and chrome tap after the after builders clean by SN Cleaning Services in Maldon, Essex. The basin, tap and waste are clean and the chrome is shiny.',
      title: 'Bathroom basin and chrome tap after an after builders clean in Maldon, Essex',
      caption: 'After: bathroom basin and tap cleaned, Maldon, Essex',
      location: 'Maldon, Essex'
    }
  },
  {
    before: {
      file: 'after-builders-clean-maldon-bath-before.webp',
      thumbnail: 'after-builders-clean-maldon-bath-before-thumb.webp',
      alt: 'Corner of a white bath with dark grey wall tiles before the after builders clean by SN Cleaning Services in Maldon, Essex. Builder dust and marks cover the bath edge and the tiles.',
      title: 'Bath and grey tiled walls before an after builders clean in Maldon, Essex',
      caption: 'Before: bath and tiled walls with builder dust, Maldon, Essex',
      location: 'Maldon, Essex'
    },
    after: {
      file: 'after-builders-clean-maldon-bath-after.webp',
      thumbnail: 'after-builders-clean-maldon-bath-after-thumb.webp',
      alt: 'White bath with a chrome bath tap and shower hose against dark grey wall tiles after the after builders clean by SN Cleaning Services in Maldon, Essex. The bath, tap and tiles are clean.',
      title: 'Bath, bath tap and grey tiled walls after an after builders clean in Maldon, Essex',
      caption: 'After: bath, tap and tiled walls cleaned, Maldon, Essex',
      location: 'Maldon, Essex'
    }
  },
  {
    before: {
      file: 'after-builders-clean-ingatestone-cooker-hood-before.webp',
      thumbnail: 'after-builders-clean-ingatestone-cooker-hood-before-thumb.webp',
      alt: 'Stainless steel chimney cooker hood above the hob before the after builders clean by SN Cleaning Services in Ingatestone, Essex. A film of builder dust dulls the steel canopy and cover.',
      title: 'Stainless steel cooker hood before an after builders clean in Ingatestone, Essex',
      caption: 'Before: stainless steel cooker hood dulled by builder dust, Ingatestone, Essex',
      location: 'Ingatestone, Essex'
    },
    after: {
      file: 'after-builders-clean-ingatestone-cooker-hood-after.webp',
      thumbnail: 'after-builders-clean-ingatestone-cooker-hood-after-thumb.webp',
      alt: 'The same stainless steel chimney cooker hood above a black hob and green glass splashback after the after builders clean by SN Cleaning Services in Ingatestone, Essex. The steel is clean and reflects the light.',
      title: 'Stainless steel cooker hood after an after builders clean in Ingatestone, Essex',
      caption: 'After: stainless steel cooker hood cleaned, Ingatestone, Essex',
      location: 'Ingatestone, Essex'
    }
  },
  {
    before: {
      file: 'after-builders-clean-ingatestone-kitchen-sink-before.webp',
      thumbnail: 'after-builders-clean-ingatestone-kitchen-sink-before-thumb.webp',
      alt: 'White inset kitchen sink and drainer under the window before the after builders clean by SN Cleaning Services in Ingatestone, Essex. Builder dust and marks sit in the bowl and around the waste.',
      title: 'White kitchen sink before an after builders clean in Ingatestone, Essex',
      caption: 'Before: kitchen sink with builder dust and marks, Ingatestone, Essex',
      location: 'Ingatestone, Essex'
    },
    after: {
      file: 'after-builders-clean-ingatestone-kitchen-sink-after.webp',
      thumbnail: 'after-builders-clean-ingatestone-kitchen-sink-after-thumb.webp',
      alt: 'White double bowl kitchen sink with drainer after the after builders clean by SN Cleaning Services in Ingatestone, Essex. Both bowls, the drainer and the wastes are clean.',
      title: 'White double kitchen sink after an after builders clean in Ingatestone, Essex',
      caption: 'After: double kitchen sink cleaned, Ingatestone, Essex',
      location: 'Ingatestone, Essex'
    }
  },
  {
    before: {
      file: 'after-builders-clean-ingatestone-shower-enclosure-glass-before.webp',
      thumbnail: 'after-builders-clean-ingatestone-shower-enclosure-glass-before-thumb.webp',
      alt: 'Glass panel of a walk in shower enclosure with a chrome handle before the after builders clean by SN Cleaning Services in Ingatestone, Essex. The glass is cloudy with builder dust and residue.',
      title: 'Shower enclosure glass before an after builders clean in Ingatestone, Essex',
      caption: 'Before: shower enclosure glass cloudy with builder dust, Ingatestone, Essex',
      location: 'Ingatestone, Essex'
    },
    after: {
      file: 'after-builders-clean-ingatestone-shower-enclosure-glass-after.webp',
      thumbnail: 'after-builders-clean-ingatestone-shower-enclosure-glass-after-thumb.webp',
      alt: 'Walk in shower enclosure with clear glass panels and a white shower tray after the after builders clean by SN Cleaning Services in Ingatestone, Essex. The glass is clear and the tray and walls are clean.',
      title: 'Shower enclosure and tray after an after builders clean in Ingatestone, Essex',
      caption: 'After: shower enclosure glass and tray cleaned, Ingatestone, Essex',
      location: 'Ingatestone, Essex'
    }
  },
  {
    before: {
      file: 'after-builders-clean-ingatestone-kitchen-worktop-before.webp',
      thumbnail: 'after-builders-clean-ingatestone-kitchen-worktop-before-thumb.webp',
      alt: 'Green effect kitchen worktop beside the hob before the after builders clean by SN Cleaning Services in Ingatestone, Essex. Builder dust covers the worktop surface and gathers along the wall.',
      title: 'Kitchen worktop before an after builders clean in Ingatestone, Essex',
      caption: 'Before: kitchen worktop covered in builder dust, Ingatestone, Essex',
      location: 'Ingatestone, Essex'
    },
    after: {
      file: 'after-builders-clean-ingatestone-kitchen-worktop-after.webp',
      thumbnail: 'after-builders-clean-ingatestone-kitchen-worktop-after-thumb.webp',
      alt: 'The same green effect kitchen worktop beside the black hob and oven after the after builders clean by SN Cleaning Services in Ingatestone, Essex. The worktop is clean and reflects the window light.',
      title: 'Kitchen worktop and hob after an after builders clean in Ingatestone, Essex',
      caption: 'After: kitchen worktop and hob cleaned, Ingatestone, Essex',
      location: 'Ingatestone, Essex'
    }
  },
  {
    before: {
      file: 'after-builders-clean-waltham-cross-toilet-before.webp',
      thumbnail: 'after-builders-clean-waltham-cross-toilet-before-thumb.webp',
      alt: 'Inside of a toilet bowl before the after builders clean by SN Cleaning Services in Waltham Cross. The bowl and rim are dull and marked with builders dust and residue.',
      title: 'Toilet bowl before an after builders clean in Waltham Cross',
      caption: 'Before: toilet bowl marked with builders residue, Waltham Cross',
      location: 'Waltham Cross'
    },
    after: {
      file: 'after-builders-clean-waltham-cross-toilet-after.webp',
      thumbnail: 'after-builders-clean-waltham-cross-toilet-after-thumb.webp',
      alt: 'Inside of the same toilet bowl after the after builders clean by SN Cleaning Services in Waltham Cross. The bowl and rim are clean and white.',
      title: 'Toilet bowl after an after builders clean in Waltham Cross',
      caption: 'After: toilet bowl cleaned, Waltham Cross',
      location: 'Waltham Cross'
    }
  },
  {
    before: {
      file: 'after-builders-clean-waltham-cross-bathroom-basin-before.webp',
      thumbnail: 'after-builders-clean-waltham-cross-bathroom-basin-before-thumb.webp',
      alt: 'White bathroom basin with a chrome mixer tap before the after builders clean by SN Cleaning Services in Waltham Cross. Builder dust and marks cover the basin and the tap.',
      title: 'Bathroom basin and chrome tap before an after builders clean in Waltham Cross',
      caption: 'Before: bathroom basin and tap with builder dust, Waltham Cross',
      location: 'Waltham Cross'
    },
    after: {
      file: 'after-builders-clean-waltham-cross-bathroom-basin-after.webp',
      thumbnail: 'after-builders-clean-waltham-cross-bathroom-basin-after-thumb.webp',
      alt: 'The same white bathroom basin and chrome mixer tap after the after builders clean by SN Cleaning Services in Waltham Cross. The basin, tap and waste are clean.',
      title: 'Bathroom basin and chrome tap after an after builders clean in Waltham Cross',
      caption: 'After: bathroom basin and tap cleaned, Waltham Cross',
      location: 'Waltham Cross'
    }
  },
  {
    before: {
      file: 'after-builders-clean-waltham-cross-shower-enclosure-before.webp',
      thumbnail: 'after-builders-clean-waltham-cross-shower-enclosure-before-thumb.webp',
      alt: 'Underside of a square shower head above dark mosaic tiles before the after builders clean by SN Cleaning Services in Waltham Cross. The shower head and tiles are coated with pale builder residue.',
      title: 'Shower head and tiled shower wall before an after builders clean in Waltham Cross',
      caption: 'Before: shower head and tiles coated with builder residue, Waltham Cross',
      location: 'Waltham Cross'
    },
    after: {
      file: 'after-builders-clean-waltham-cross-shower-enclosure-after.webp',
      thumbnail: 'after-builders-clean-waltham-cross-shower-enclosure-after-thumb.webp',
      alt: 'Shower enclosure with clear glass panel, mosaic tile strip and white tray after the after builders clean by SN Cleaning Services in Waltham Cross. The glass, tiles and tray are clean.',
      title: 'Shower enclosure glass and tray after an after builders clean in Waltham Cross',
      caption: 'After: shower enclosure glass and tray cleaned, Waltham Cross',
      location: 'Waltham Cross'
    }
  }
];

module.exports = { HEADING, INTRO, PAIRS, DIR: '/images/after-builders-gallery/' };
