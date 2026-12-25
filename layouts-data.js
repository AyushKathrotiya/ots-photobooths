/* ============================================================
   OTS PhotoBooths — Exact Catalogue Data (All 15 Layouts)
   Verified against OTS_PhotoBooths_Layout_Catalogue.pdf (Pages 1–5)
   ============================================================ */

const SAMPLE_PHOTOS = [
  'assets/pose-couple.jpg',
  'assets/pose-friends.jpg',
  'assets/pose-celebration.jpg',
  'assets/pose-wink.jpg',
  'assets/pose-birthday.jpg',
  'assets/pose-solo.jpg',
];

const LAYOUT_CATEGORIES = [
  {
    id: 'strips',
    label: 'Strips',
    catalogueTitle: 'Category 01: 2×6 Strips',
    subtitle: 'Classic pocket-sized keepsakes • 3 iconic strip styles',
    count: 3,
  },
  {
    id: '1-pose',
    label: '1-Pose Frames',
    catalogueTitle: 'Category 02: 4×6 Frames — 1-Pose',
    subtitle: 'Statement hero portraits with OTS signature footer • 2 layouts',
    count: 2,
  },
  {
    id: '2-pose',
    label: '2-Pose Frames',
    catalogueTitle: 'Category 02: 4×6 Frames — 2-Pose',
    subtitle: 'Perfect duos in portrait & landscape balance • 3 layouts',
    count: 3,
  },
  {
    id: '3-pose',
    label: '3-Pose Frames',
    catalogueTitle: 'Category 02: 4×6 Frames — 3-Pose',
    subtitle: '2×2 balanced grids with OTS mark at your chosen corner • 4 layouts',
    count: 4,
  },
  {
    id: '4-pose',
    label: '4-Pose Frames',
    catalogueTitle: 'Category 02: 4×6 Frames — 4-Pose',
    subtitle: 'Editorial storyboards & classic 2×2 event grids • 3 layouts',
    count: 3,
  },
  {
    id: 'all',
    label: 'All Layouts',
    catalogueTitle: 'Complete OTS Catalogue',
    subtitle: 'All 15 signature print templates • 2×6 Strips & 4×6 Frames',
    count: 15,
  },
];

const OTS_LAYOUTS = [
  /* ---------- PAGE 1: Category 01: 2x6 Strips ---------- */
  {
    id: 'strip-3-vertical',
    category: 'strips',
    code: '01',
    name: '3-Pose Vertical Strip',
    size: '2×6″ Strip',
    poses: 3,
    orientation: 'Portrait',
    brandSpot: 'Bottom Panel',
    idealFor: 'Weddings, Birthdays, Sangeet & House Parties',
    description: 'The timeless photo booth icon — three crisp stacked poses above the signature OTS emblem.',
    frameClass: 'pf-strip-v3',
    doubleBorder: false,
    slots: [
      { type: 'photo', num: 1, img: SAMPLE_PHOTOS[0] },
      { type: 'photo', num: 2, img: SAMPLE_PHOTOS[3] },
      { type: 'photo', num: 3, img: SAMPLE_PHOTOS[1] },
      { type: 'ots', style: 'burgundy-border' },
    ],
  },
  {
    id: 'strip-4-vertical',
    category: 'strips',
    code: '02',
    name: '4-Pose Vertical Strip',
    size: '2×6″ Strip',
    poses: 4,
    orientation: 'Portrait',
    brandSpot: 'Bottom Panel',
    idealFor: 'College Fests, Best-Friend Squads & Cocktail Nights',
    description: 'Extra room for playful transitions — four expressive frames telling one mini story.',
    frameClass: 'pf-strip-v4',
    doubleBorder: false,
    slots: [
      { type: 'photo', num: 1, img: SAMPLE_PHOTOS[2] },
      { type: 'photo', num: 2, img: SAMPLE_PHOTOS[4] },
      { type: 'photo', num: 3, img: SAMPLE_PHOTOS[0] },
      { type: 'photo', num: 4, img: SAMPLE_PHOTOS[1] },
      { type: 'ots', style: 'burgundy-border' },
    ],
  },
  {
    id: 'strip-2-horizontal',
    category: 'strips',
    code: '03',
    name: '2-Pose Horizontal Strip',
    size: '6×2″ Strip',
    poses: 2,
    orientation: 'Landscape',
    brandSpot: 'Left Panel',
    idealFor: 'Corporate Mixers, Bookmark Favours & Couples',
    description: 'A chic wide bookmark strip balancing two wide moments beside a clean left-aligned OTS seal.',
    frameClass: 'pf-strip-h2',
    doubleBorder: false,
    slots: [
      { type: 'ots', style: 'burgundy-border' },
      { type: 'photo', num: 1, img: SAMPLE_PHOTOS[0] },
      { type: 'photo', num: 2, img: SAMPLE_PHOTOS[4] },
    ],
  },

  /* ---------- PAGE 2: Category 02 / Section 01: 1-Pose Frames ---------- */
  {
    id: '1p-portrait',
    category: '1-pose',
    code: '01',
    name: '1-Pose Portrait Frame',
    size: '4×6″ Frame',
    poses: 1,
    orientation: 'Portrait',
    brandSpot: 'Bottom Footer',
    idealFor: 'Red-Carpet Arrivals, Gala Portraits & Bridal Solo',
    description: 'Magazine-cover clarity for a single show-stopping portrait framed above the classic OTS footer.',
    frameClass: 'pf-1p-portrait',
    doubleBorder: false,
    slots: [
      { type: 'photo', num: 1, img: SAMPLE_PHOTOS[5] },
      { type: 'ots', style: 'burgundy-border' },
    ],
  },
  {
    id: '1p-landscape',
    category: '1-pose',
    code: '02',
    name: '1-Pose Landscape Frame',
    size: '6×4″ Frame',
    poses: 1,
    orientation: 'Landscape',
    brandSpot: 'Bottom Footer',
    idealFor: 'Big Group Shots, Families & Corporate Teams',
    description: 'Generous horizontal canvas built to capture the whole crew together in one postcard-ready print.',
    frameClass: 'pf-1p-landscape',
    doubleBorder: false,
    slots: [
      { type: 'photo', num: 1, img: SAMPLE_PHOTOS[1] },
      { type: 'ots', style: 'burgundy-border' },
    ],
  },

  /* ---------- PAGE 3: Category 02 / Section 02: 2-Pose Frames ---------- */
  {
    id: '2p-left-column',
    category: '2-pose',
    code: '01',
    name: '2-Pose Left-Column Frame',
    size: '6×4″ Frame',
    poses: 2,
    orientation: 'Landscape',
    brandSpot: 'Right Full Column',
    idealFor: 'Branded Corporate Launches & Monogrammed Weddings',
    description: 'Editorial side-column architecture with two stacked photos left and a spacious gold-bordered OTS card right.',
    frameClass: 'pf-2p-leftcol',
    doubleBorder: false,
    slots: [
      { type: 'photo', num: 1, img: SAMPLE_PHOTOS[0] },
      { type: 'ots', style: 'gold-right', spanClass: 'span-row-2' },
      { type: 'photo', num: 2, img: SAMPLE_PHOTOS[3] },
    ],
  },
  {
    id: '2p-stacked-portrait',
    category: '2-pose',
    code: '02',
    name: '2-Pose Stacked Portrait Frame',
    size: '4×6″ Frame',
    poses: 2,
    orientation: 'Portrait',
    brandSpot: 'Bottom Footer',
    idealFor: 'Engagements, Anniversary Dinners & Duo Shoots',
    description: 'Two generous stacked frames creating a clean vertical diptych finished with a gold-rimmed footer.',
    frameClass: 'pf-2p-stacked',
    doubleBorder: false,
    slots: [
      { type: 'photo', num: 1, img: SAMPLE_PHOTOS[4] },
      { type: 'photo', num: 2, img: SAMPLE_PHOTOS[2] },
      { type: 'ots', style: 'gold-footer' },
    ],
  },
  {
    id: '2p-side-by-side',
    category: '2-pose',
    code: '03',
    name: '2-Pose Side-by-Side Frame',
    size: '6×4″ Frame',
    poses: 2,
    orientation: 'Landscape',
    brandSpot: 'Bottom Footer',
    idealFor: 'Before & After Poses, Sibling Duos & Receptions',
    description: 'Crisp symmetrical pairing side by side — ideal for candid laugh-and-wink contrasts.',
    frameClass: 'pf-2p-side',
    doubleBorder: false,
    slots: [
      { type: 'photo', num: 1, img: SAMPLE_PHOTOS[0] },
      { type: 'photo', num: 2, img: SAMPLE_PHOTOS[3] },
      { type: 'ots', style: 'gold-footer', spanClass: 'span-col-2' },
    ],
  },

  /* ---------- PAGE 4: Category 02 / Section 03: 3-Pose Frames ---------- */
  {
    id: '3p-ots-pos-1',
    category: '3-pose',
    code: '01',
    name: 'OTS at Position 1',
    size: '6×4″ Frame',
    poses: 3,
    orientation: 'Landscape',
    brandSpot: 'Top-Left (Slot 1)',
    idealFor: 'Designer Event Branding & Guestbook Keepsakes',
    description: 'Classic 2×2 balance introducing your custom event monogram or OTS mark right in the opening top-left tile.',
    frameClass: 'pf-3p-grid',
    doubleBorder: true,
    slots: [
      { type: 'ots', style: 'burgundy-border' },
      { type: 'photo', num: 1, img: SAMPLE_PHOTOS[0] },
      { type: 'photo', num: 2, img: SAMPLE_PHOTOS[2] },
      { type: 'photo', num: 3, img: SAMPLE_PHOTOS[4] },
    ],
  },
  {
    id: '3p-ots-pos-2',
    category: '3-pose',
    code: '02',
    name: 'OTS at Position 2',
    size: '6×4″ Frame',
    poses: 3,
    orientation: 'Landscape',
    brandSpot: 'Top-Right (Slot 2)',
    idealFor: 'Sangeet Nights, Milestone Birthdays & Showers',
    description: 'Open with the hero pose on the left and anchor the top-right corner with your signature OTS seal.',
    frameClass: 'pf-3p-grid',
    doubleBorder: true,
    slots: [
      { type: 'photo', num: 1, img: SAMPLE_PHOTOS[1] },
      { type: 'ots', style: 'burgundy-border' },
      { type: 'photo', num: 2, img: SAMPLE_PHOTOS[3] },
      { type: 'photo', num: 3, img: SAMPLE_PHOTOS[2] },
    ],
  },
  {
    id: '3p-ots-pos-3',
    category: '3-pose',
    code: '03',
    name: 'OTS at Position 3',
    size: '6×4″ Frame',
    poses: 3,
    orientation: 'Landscape',
    brandSpot: 'Bottom-Left (Slot 3)',
    idealFor: 'Reception Lounges & Private Soirées',
    description: 'Top row celebrates back-to-back candid poses while the lower-left tile presents the OTS crest cleanly.',
    frameClass: 'pf-3p-grid',
    doubleBorder: true,
    slots: [
      { type: 'photo', num: 1, img: SAMPLE_PHOTOS[0] },
      { type: 'photo', num: 2, img: SAMPLE_PHOTOS[1] },
      { type: 'ots', style: 'burgundy-border' },
      { type: 'photo', num: 3, img: SAMPLE_PHOTOS[4] },
    ],
  },
  {
    id: '3p-ots-pos-4',
    category: '3-pose',
    code: '04',
    name: 'OTS at Position 4',
    size: '6×4″ Frame',
    poses: 3,
    orientation: 'Landscape',
    brandSpot: 'Bottom-Right (Slot 4)',
    idealFor: 'Timeless Wedding Favours & Keepsake Walls',
    description: 'Most-loved reading order — three consecutive captures signed off gracefully by OTS in the bottom-right.',
    frameClass: 'pf-3p-grid',
    doubleBorder: true,
    slots: [
      { type: 'photo', num: 1, img: SAMPLE_PHOTOS[2] },
      { type: 'photo', num: 2, img: SAMPLE_PHOTOS[3] },
      { type: 'photo', num: 3, img: SAMPLE_PHOTOS[1] },
      { type: 'ots', style: 'burgundy-border' },
    ],
  },

  /* ---------- PAGE 5: Category 02 / Section 04: 4-Pose Frames ---------- */
  {
    id: '4p-feature-bottom',
    category: '4-pose',
    code: '01',
    name: '4-Pose Feature + 3 Bottom',
    size: '6×4″ Frame',
    poses: 4,
    orientation: 'Landscape',
    brandSpot: 'Top-Right Accent Box',
    idealFor: 'Editorial Weddings, Couple Spotlights & Birthdays',
    description: 'One large hero feature photo paired with a dashed brass OTS badge and a dynamic trio running underneath.',
    frameClass: 'pf-4p-feature',
    doubleBorder: false,
    slots: [
      { type: 'photo', num: 1, img: SAMPLE_PHOTOS[0], spanClass: 'span-col-3', gold: true },
      { type: 'ots', style: 'dashed', spanClass: 'span-col-3' },
      { type: 'photo', num: 2, img: SAMPLE_PHOTOS[2], spanClass: 'span-col-2', gold: true },
      { type: 'photo', num: 3, img: SAMPLE_PHOTOS[4], spanClass: 'span-col-2', gold: true },
      { type: 'photo', num: 4, img: SAMPLE_PHOTOS[3], spanClass: 'span-col-2', gold: true },
    ],
  },
  {
    id: '4p-2x2-frame',
    category: '4-pose',
    code: '02',
    name: '4-Pose 2×2 Grid Frame',
    size: '4×6″ Frame',
    poses: 4,
    orientation: 'Compact Grid',
    brandSpot: 'Bottom Footer',
    idealFor: 'High-Energy Dance Floors, Squads & Reunions',
    description: 'Tightly framed four-shot story grid with warm gold borders and a crisp OTS signature strip along the base.',
    frameClass: 'pf-4p-2x2',
    doubleBorder: false,
    slots: [
      { type: 'photo', num: 1, img: SAMPLE_PHOTOS[1], gold: true },
      { type: 'photo', num: 2, img: SAMPLE_PHOTOS[2], gold: true },
      { type: 'photo', num: 3, img: SAMPLE_PHOTOS[4], gold: true },
      { type: 'photo', num: 4, img: SAMPLE_PHOTOS[0], gold: true },
      { type: 'ots', style: 'gold-footer', spanClass: 'span-col-2' },
    ],
  },
  {
    id: '4p-2x2-wide',
    category: '4-pose',
    code: '03',
    name: '2×2 Grid with OTS Footer',
    size: '6×4″ Frame',
    poses: 4,
    orientation: 'Landscape',
    brandSpot: 'Wide Bottom Footer',
    idealFor: 'Large Families, Corporate Parties & Celebrations',
    description: 'Wider postcard framing giving all four horizontal group shots maximum breathing room above the OTS footer.',
    frameClass: 'pf-4p-2x2-wide',
    doubleBorder: false,
    slots: [
      { type: 'photo', num: 1, img: SAMPLE_PHOTOS[0], gold: true },
      { type: 'photo', num: 2, img: SAMPLE_PHOTOS[1], gold: true },
      { type: 'photo', num: 3, img: SAMPLE_PHOTOS[3], gold: true },
      { type: 'photo', num: 4, img: SAMPLE_PHOTOS[4], gold: true },
      { type: 'ots', style: 'gold-footer', spanClass: 'span-col-2' },
    ],
  },
];

/**
 * Renders an exact miniature HTML print frame matching the OTS PDF Catalogue.
 * @param {object} layout - item from OTS_LAYOUTS
 * @param {'blueprint'|'photo'} mode - blueprint diagram or real studio photos
 * @param {number} scale - optional CSS scale factor for modal view
 */
function renderPrintFrameHTML(layout, mode = 'blueprint', scale = 1) {
  const doubleCls = layout.doubleBorder ? 'double-border' : '';
  const slotsHTML = layout.slots
    .map((slot) => {
      const span = slot.spanClass ? slot.spanClass : '';
      if (slot.type === 'ots') {
        let extra = 'ots-slot';
        if (slot.style === 'dashed') extra += ' ots-dashed';
        if (slot.style === 'burgundy-border') extra += ' burgundy-border';
        return `<div class="pf-slot ${extra} ${span}"><span>OTS</span></div>`;
      }
      const outline = slot.gold && mode === 'blueprint' ? 'gold-outline' : '';
      if (mode === 'photo') {
        return `<div class="pf-slot ${outline} ${span}"><img src="${slot.img}" alt="Sample booth pose ${slot.num}" loading="lazy" /></div>`;
      }
      return `<div class="pf-slot ${outline} ${span}"><span class="slot-num-badge">${slot.num}</span></div>`;
    })
    .join('');

  const scaleStyle = scale !== 1 ? `style="transform: scale(${scale});"` : '';
  return `<div class="print-frame ${layout.frameClass} ${doubleCls}" ${scaleStyle}>${slotsHTML}</div>`;
}
