/* ============================================================
   OTS PhotoBooths — Exact Catalogue Data (All 15 Layouts)
   - Brand slot label updated to "Your Event Name"
   - Every numbered slot (1, 2, 3, 4) includes a real studio demo photo
     that blooms into view on hover OR in "With Photos" mode!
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
    num: 1,
    categories: ['strips'],
    label: 'Category 1 · 2×6 Strips',
    catalogueTitle: 'Category 1: 2×6 Strips',
    pkgName: 'Vintage Korean Strips',
    price: 15000,
    oldPrice: 16000,
    sizeLabel: '2×6″ Strips',
    subtitle: 'Vintage Korean Strips • 1+1 concept (2 strips printed each time) • 3 strip layouts • Custom design on the template available',
    count: 3,
  },
  {
    id: 'grid-34',
    num: 2,
    categories: ['3-pose', '4-pose'],
    label: 'Category 2 · 3/4-Pose Frames',
    catalogueTitle: 'Category 2: 3/4-Pose Frames',
    pkgName: 'Studio Grid – 3/4 Pose',
    price: 17000,
    oldPrice: 18000,
    sizeLabel: '4×6″ Frame',
    subtitle: 'Studio Grid – 3/4 Pose • 7 grid layouts • Custom design on the template available',
    count: 7,
  },
  {
    id: '2-pose',
    num: 3,
    categories: ['2-pose'],
    label: 'Category 3 · 2-Pose Frames',
    catalogueTitle: 'Category 3: 2-Pose Frames',
    pkgName: 'Twin Frame – 2 Pose',
    price: 18000,
    oldPrice: 19000,
    sizeLabel: '4×6″ Frame',
    subtitle: 'Twin Frame – 2 Pose • 3 portrait & landscape layouts • Custom design on the template available',
    count: 3,
  },
  {
    id: '1-pose',
    num: 4,
    categories: ['1-pose'],
    label: 'Category 4 · 1-Pose Frames',
    catalogueTitle: 'Category 4: 1-Pose Frames',
    pkgName: 'Spotlight Portrait – 1 Pose',
    price: 20000,
    oldPrice: 21000,
    sizeLabel: '4×6″ Frame',
    subtitle: 'Spotlight Portrait – 1 Pose • 2 hero portrait layouts • Custom design on the template available',
    count: 2,
  },
  {
    id: 'all',
    num: 0,
    categories: ['strips', '3-pose', '4-pose', '2-pose', '1-pose'],
    label: 'All Layouts',
    catalogueTitle: 'Complete Layout Collection (Categories 1–4)',
    pkgName: '',
    price: 0,
    oldPrice: 0,
    sizeLabel: '2×6″ & 4×6″',
    subtitle: 'All 15 signature print templates ordered by package category (₹15,000 – ₹20,000)',
    count: 15,
  },
];

function getPackageCategoryForLayout(layout) {
  if (!layout) return LAYOUT_CATEGORIES[0];
  return LAYOUT_CATEGORIES.find((c) => c.id !== 'all' && c.categories.includes(layout.category)) || LAYOUT_CATEGORIES[0];
}

const OTS_LAYOUTS = [
  {
    id: 'strip-3-vertical',
    category: 'strips',
    code: '01',
    name: '3-Pose Vertical Strip',
    size: '2×6″ Strip',
    poses: 3,
    orientation: 'Portrait',
    brandSpot: 'Bottom Panel',
    idealFor: 'Weddings, Birthdays, Haldi / Sangeet & House Parties',
    description: 'The timeless photo booth icon — three crisp stacked poses above your custom event name.',
    frameClass: 'pf-strip-v3',
    doubleBorder: false,
    slots: [
      { type: 'photo', num: 1, img: SAMPLE_PHOTOS[0] },
      { type: 'photo', num: 2, img: SAMPLE_PHOTOS[3] },
      { type: 'photo', num: 3, img: SAMPLE_PHOTOS[1] },
      { type: 'event', style: 'burgundy-border' },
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
    idealFor: 'Cocktail Nights, Best-Friend Squads & Birthdays',
    description: 'Extra room for playful transitions — four expressive frames telling one mini story.',
    frameClass: 'pf-strip-v4',
    doubleBorder: false,
    slots: [
      { type: 'photo', num: 1, img: SAMPLE_PHOTOS[2] },
      { type: 'photo', num: 2, img: SAMPLE_PHOTOS[4] },
      { type: 'photo', num: 3, img: SAMPLE_PHOTOS[0] },
      { type: 'photo', num: 4, img: SAMPLE_PHOTOS[1] },
      { type: 'event', style: 'burgundy-border' },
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
    idealFor: 'Corporate Events, Bookmark Favours & Couples',
    description: 'A chic wide bookmark strip balancing two wide moments beside your event name.',
    frameClass: 'pf-strip-h2',
    doubleBorder: false,
    slots: [
      { type: 'event', style: 'burgundy-border' },
      { type: 'photo', num: 1, img: SAMPLE_PHOTOS[0] },
      { type: 'photo', num: 2, img: SAMPLE_PHOTOS[4] },
    ],
  },

  /* 1-Pose Frames */
  {
    id: '1p-portrait',
    category: '1-pose',
    code: '01',
    name: '1-Pose Portrait Frame',
    size: '4×6″ Frame',
    poses: 1,
    orientation: 'Portrait',
    brandSpot: 'Bottom Footer',
    idealFor: 'Anniversaries, Gala Portraits & Bridal Solo',
    description: 'Magazine-cover clarity for a single show-stopping portrait framed above your event footer.',
    frameClass: 'pf-1p-portrait',
    doubleBorder: false,
    slots: [
      { type: 'photo', num: 1, img: SAMPLE_PHOTOS[5] },
      { type: 'event', style: 'burgundy-border' },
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
      { type: 'event', style: 'burgundy-border' },
    ],
  },

  /* 2-Pose Frames */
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
    description: 'Editorial side-column architecture with two stacked photos left and a spacious gold-bordered event card right.',
    frameClass: 'pf-2p-leftcol',
    doubleBorder: false,
    slots: [
      { type: 'photo', num: 1, img: SAMPLE_PHOTOS[0] },
      { type: 'event', style: 'gold-right', spanClass: 'span-row-2' },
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
    idealFor: 'Anniversaries, Dinners & Duo Shoots',
    description: 'Two generous stacked frames creating a clean vertical diptych finished with your event footer.',
    frameClass: 'pf-2p-stacked',
    doubleBorder: false,
    slots: [
      { type: 'photo', num: 1, img: SAMPLE_PHOTOS[4] },
      { type: 'photo', num: 2, img: SAMPLE_PHOTOS[2] },
      { type: 'event', style: 'gold-footer' },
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
      { type: 'event', style: 'gold-footer', spanClass: 'span-col-2' },
    ],
  },

  /* 3-Pose Frames */
  {
    id: '3p-pos-1',
    category: '3-pose',
    code: '01',
    name: 'Event Name at Position 1',
    size: '6×4″ Frame',
    poses: 3,
    orientation: 'Landscape',
    brandSpot: 'Top-Left (Slot 1)',
    idealFor: 'Designer Event Branding & Keepsake Walls',
    description: 'Classic 2×2 balance introducing your custom event name right in the opening top-left tile.',
    frameClass: 'pf-3p-grid',
    doubleBorder: true,
    slots: [
      { type: 'event', style: 'burgundy-border' },
      { type: 'photo', num: 1, img: SAMPLE_PHOTOS[0] },
      { type: 'photo', num: 2, img: SAMPLE_PHOTOS[2] },
      { type: 'photo', num: 3, img: SAMPLE_PHOTOS[4] },
    ],
  },
  {
    id: '3p-pos-2',
    category: '3-pose',
    code: '02',
    name: 'Event Name at Position 2',
    size: '6×4″ Frame',
    poses: 3,
    orientation: 'Landscape',
    brandSpot: 'Top-Right (Slot 2)',
    idealFor: 'Haldi / Sangeet Nights & Milestone Birthdays',
    description: 'Open with the hero pose on the left and anchor the top-right corner with your custom event title.',
    frameClass: 'pf-3p-grid',
    doubleBorder: true,
    slots: [
      { type: 'photo', num: 1, img: SAMPLE_PHOTOS[1] },
      { type: 'event', style: 'burgundy-border' },
      { type: 'photo', num: 2, img: SAMPLE_PHOTOS[3] },
      { type: 'photo', num: 3, img: SAMPLE_PHOTOS[2] },
    ],
  },
  {
    id: '3p-pos-3',
    category: '3-pose',
    code: '03',
    name: 'Event Name at Position 3',
    size: '6×4″ Frame',
    poses: 3,
    orientation: 'Landscape',
    brandSpot: 'Bottom-Left (Slot 3)',
    idealFor: 'Reception Lounges & Cocktail Parties',
    description: 'Top row celebrates back-to-back candid poses while the lower-left tile presents your event crest.',
    frameClass: 'pf-3p-grid',
    doubleBorder: true,
    slots: [
      { type: 'photo', num: 1, img: SAMPLE_PHOTOS[0] },
      { type: 'photo', num: 2, img: SAMPLE_PHOTOS[1] },
      { type: 'event', style: 'burgundy-border' },
      { type: 'photo', num: 3, img: SAMPLE_PHOTOS[4] },
    ],
  },
  {
    id: '3p-pos-4',
    category: '3-pose',
    code: '04',
    name: 'Event Name at Position 4',
    size: '6×4″ Frame',
    poses: 3,
    orientation: 'Landscape',
    brandSpot: 'Bottom-Right (Slot 4)',
    idealFor: 'Timeless Wedding Favours & House Parties',
    description: 'Most-loved reading order — three consecutive captures signed off gracefully by your event name.',
    frameClass: 'pf-3p-grid',
    doubleBorder: true,
    slots: [
      { type: 'photo', num: 1, img: SAMPLE_PHOTOS[2] },
      { type: 'photo', num: 2, img: SAMPLE_PHOTOS[3] },
      { type: 'photo', num: 3, img: SAMPLE_PHOTOS[1] },
      { type: 'event', style: 'burgundy-border' },
    ],
  },

  /* 4-Pose Frames */
  {
    id: '4p-feature-bottom',
    category: '4-pose',
    code: '01',
    name: '4-Pose Feature + 3 Bottom',
    size: '6×4″ Frame',
    poses: 4,
    orientation: 'Landscape',
    brandSpot: 'Top-Right Accent Box',
    idealFor: 'Editorial Weddings, Anniversaries & Birthdays',
    description: 'One large hero feature photo paired with a dashed event-name badge and a dynamic trio underneath.',
    frameClass: 'pf-4p-feature',
    doubleBorder: false,
    slots: [
      { type: 'photo', num: 1, img: SAMPLE_PHOTOS[0], spanClass: 'span-col-3', gold: true },
      { type: 'event', style: 'dashed', spanClass: 'span-col-3' },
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
    description: 'Tightly framed four-shot story grid with warm gold borders and your event name along the base.',
    frameClass: 'pf-4p-2x2',
    doubleBorder: false,
    slots: [
      { type: 'photo', num: 1, img: SAMPLE_PHOTOS[1], gold: true },
      { type: 'photo', num: 2, img: SAMPLE_PHOTOS[2], gold: true },
      { type: 'photo', num: 3, img: SAMPLE_PHOTOS[4], gold: true },
      { type: 'photo', num: 4, img: SAMPLE_PHOTOS[0], gold: true },
      { type: 'event', style: 'gold-footer', spanClass: 'span-col-2' },
    ],
  },
  {
    id: '4p-2x2-wide',
    category: '4-pose',
    code: '03',
    name: '2×2 Grid with Event Footer',
    size: '6×4″ Frame',
    poses: 4,
    orientation: 'Landscape',
    brandSpot: 'Wide Bottom Footer',
    idealFor: 'Large Families, Corporate Events & Celebrations',
    description: 'Wider postcard framing giving all four horizontal group shots room above your event footer.',
    frameClass: 'pf-4p-2x2-wide',
    doubleBorder: false,
    slots: [
      { type: 'photo', num: 1, img: SAMPLE_PHOTOS[0], gold: true },
      { type: 'photo', num: 2, img: SAMPLE_PHOTOS[1], gold: true },
      { type: 'photo', num: 3, img: SAMPLE_PHOTOS[3], gold: true },
      { type: 'photo', num: 4, img: SAMPLE_PHOTOS[4], gold: true },
      { type: 'event', style: 'gold-footer', spanClass: 'span-col-2' },
    ],
  },
];

/**
 * Renders a catalogue frame where numbered Blueprint slots (1, 2, 3, 4)
 * ALWAYS embed a real hover-reveal demo photo that smoothly fades in when
 * hovering the card OR an individual numbered slot!
 */
function renderPrintFrameHTML(layout, mode = 'blueprint', scale = 1) {
  const doubleCls = layout.doubleBorder ? 'double-border' : '';
  const modeCls = mode === 'photo' ? 'mode-photo' : 'mode-hover-blueprint';
  const slotsHTML = layout.slots
    .map((slot) => {
      const span = slot.spanClass ? slot.spanClass : '';
      if (slot.type === 'event') {
        let extra = 'ots-slot';
        if (slot.style === 'dashed') extra += ' ots-dashed';
        if (slot.style === 'burgundy-border') extra += ' burgundy-border';
        return `<div class="pf-slot ${extra} ${span}"><span class="event-slot-text">Your Event<br/>Name</span></div>`;
      }
      const outline = slot.gold ? 'gold-outline' : '';
      return `
        <div class="pf-slot pf-photo-slot ${outline} ${span}">
          <span class="slot-num-badge">${slot.num}</span>
          <img src="${slot.img}" alt="Demo pose ${slot.num}" class="slot-hover-img" width="900" height="675" loading="lazy" decoding="async" />
        </div>`;
    })
    .join('');

  const scaleStyle = scale !== 1 ? `style="transform: scale(${scale});"` : '';
  return `<div class="print-frame ${layout.frameClass} ${doubleCls} ${modeCls}" ${scaleStyle}>${slotsHTML}</div>`;
}
