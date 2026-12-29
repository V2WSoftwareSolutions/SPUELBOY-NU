import { NuSpecGroup } from '../models/product.model';
import { CatalogItem, CatalogLine, CatalogLineId, CatalogVersion, GalleryImage } from '../models/site.model';

/**
 * The Shop menu: four product lines and every item listed under them.
 *
 * The range follows the manufacturer's shop at spuelboy.de: the three NU®
 * devices (standard, water+, pro Iceblue) in the NU® Line, the Neptun T2000
 * and the Twin-Go T portable in the Classic Line, the NU on Tour® counter and
 * mobile counter, plus the consumables and spares for them.
 *
 * 3D — the devices with an interactive 3D model (NU® standard, Neptun T2000)
 * point at their `NU_PRODUCTS` entry in `nu-products.data.ts` through the
 * `device` field. An item's own `specGroups` / `includedInBox` win over that
 * entry's, so the NU® standard keeps its model but describes itself.
 *
 * ADD-ONS — every device page lists the consumables and spares that fit it.
 * `fits` names the line(s) a consumable or spare belongs to; `onlyFor` narrows
 * a spare to certain devices (the glass protection rings differ per pot).
 *
 * PHOTOS — `gallery` lists the real pictures in `public/gallery/` (the
 * manufacturer's product photos from spuelboy.de). An item with an empty
 * gallery shows a drawn tile ("Photo coming soon") until photos are supplied.
 *
 * DATA TODO — confirm pack sizes and article numbers with Schäfer Produkte GmbH.
 */

const NU_PHOTOS: Record<
  'front' | 'angle' | 'top' | 'dimensions' | 'inUse' | 'portable' | 'builtIn' | 'counter',
  GalleryImage
> = {
  angle: {
    src: '/gallery/nu-standard-angle.webp',
    alt: 'SPÜLBOY NU® standard glass washer in grey with orange trim, seen from above at an angle, brush pot on the right and rinsing cone on the left',
    width: 1100,
    height: 1199,
    caption: 'NU® standard — grey with orange trim',
    fit: 'contain',
  },
  front: {
    src: '/gallery/nu-standard-front.webp',
    alt: 'SPÜLBOY NU® standard glass washer from the front, showing the NU® standard print on the grey housing',
    width: 1200,
    height: 1114,
    caption: 'Front view',
    fit: 'contain',
  },
  top: {
    src: '/gallery/nu-standard-top.webp',
    alt: 'Top view of the SPÜLBOY NU®: the rinsing basin with the orange head valve on the left and the round brush set on the right',
    width: 1400,
    height: 976,
    caption: 'Top view — rinsing basin and brush pot',
    fit: 'contain',
  },
  dimensions: {
    src: '/gallery/nu-dimensions.webp',
    alt: 'Dimension drawing of the NU®: 397 × 270 mm on top, 337 mm high, 369 × 240 mm body, 167 mm brush pot',
    width: 1200,
    height: 1114,
    caption: 'Dimensions in mm',
    fit: 'contain',
  },
  inUse: {
    src: '/gallery/nu-standard-in-use.webp',
    alt: 'A hand pressing a SPÜLBOY® beer glass down onto the black brushes of the NU® standard',
    width: 450,
    height: 450,
    caption: 'In use — the glass on the brushes',
    fit: 'cover',
  },
  portable: {
    src: '/gallery/nu-standard-portable.webp',
    alt: 'The NU® standard portable standing on a worktop beside a sink, its drain hose leading into the basin',
    width: 450,
    height: 450,
    caption: 'Portable — with the 1 m drain hose',
    fit: 'cover',
  },
  builtIn: {
    src: '/gallery/nu-standard-built-in.webp',
    alt: 'The NU® standard built flush into a grey worktop, a beer mug upside down on the rinsing cone',
    width: 450,
    height: 450,
    caption: 'Built into the counter',
    fit: 'cover',
  },
  counter: {
    src: '/gallery/nu-standard-counter.webp',
    alt: 'A white SPÜLBOY® trade-fair counter with a NU® standard built into its top, beside NU® tab cans and a glass of beer',
    width: 450,
    height: 450,
    caption: 'In a trade-fair counter',
    fit: 'cover',
  },
};

/** NU® technical drawing, shared by the NU® water+ and NU® pro Iceblue. */
const NU_DRAWING: GalleryImage = {
  src: '/gallery/nu-technical-drawing.webp',
  alt: 'Technical drawing of the NU®: 397 × 270 mm on top, 337 mm high, 167 mm brush pot',
  width: 450,
  height: 450,
  caption: 'Dimensions in mm',
  fit: 'contain',
};

/** A 450 × 450 manufacturer photo from spuelboy.de, in `public/gallery/`. */
function photo(path: string, alt: string, caption: string, fit: 'contain' | 'cover' = 'contain'): GalleryImage {
  return { src: `/gallery/${path}.webp`, alt, width: 450, height: 450, caption, fit };
}

/**
 * Neptun T2000 pictures: the manufacturer's product photos from spuelboy.de
 * (item 1670), plus the in-sink photo from the product catalogue.
 */
const NEPTUN_PHOTOS: Record<'front' | 'underside' | 'baseDetail' | 'connection' | 'inSink', GalleryImage> = {
  front: {
    src: '/gallery/neptun-t2000-front.webp',
    alt: 'SPÜLBOY® Neptun T2000: brushed-steel brush pot with the SPÜLBOY® logo, grey rim and base, and two grey spray cones',
    width: 450,
    height: 450,
    caption: 'Neptun T2000, grey',
    fit: 'contain',
  },
  underside: {
    src: '/gallery/neptun-t2000-underside.webp',
    alt: 'The Neptun T2000 from below: the sealed base with its three suction feet and the spray cones',
    width: 450,
    height: 450,
    caption: 'Sealed base with suction feet',
    fit: 'contain',
  },
  baseDetail: {
    src: '/gallery/neptun-t2000-base-detail.webp',
    alt: 'Close-up of the Neptun T2000 base between the brush pot and the spray cone',
    width: 450,
    height: 450,
    caption: 'Base and spray cone',
    fit: 'cover',
  },
  connection: {
    src: '/gallery/neptun-t2000-connection.webp',
    alt: 'Close-up of the easy clix® hose connection under the Neptun T2000 base',
    width: 450,
    height: 450,
    caption: 'easy clix® connection',
    fit: 'cover',
  },
  inSink: {
    src: '/gallery/neptun-t2000-in-sink.webp',
    alt: 'Neptun T2000 standing in a stainless-steel bar sink, with the brushes in the pot and the spray cones beside it',
    width: 410,
    height: 257,
    caption: 'In use — standing in the sink',
    fit: 'cover',
  },
};

/**
 * Photos of the consumables and spare parts, from the manufacturer's shop at
 * spuelboy.de (450 × 450 cut-outs on a transparent background).
 */
function partPhoto(slug: string, alt: string): GalleryImage {
  return { src: `/gallery/parts/${slug}.webp`, alt, width: 450, height: 450, fit: 'contain' };
}

/* --------------------------------------------------------- shared NU® data */

const NU_VIDEOS = ['Cbth9lRYjVE', 'IefycQYpEv0'];
const CLASSIC_VIDEOS = ['VAQq4S6-iVM', 'wiQpNjH_JpU'];

/** Specification shared by the three NU® devices; they share one housing. */
function nuSpecs(features: { label: string; value: string }[]): NuSpecGroup[] {
  return [
    {
      title: 'Features',
      items: [
        { label: 'Method', value: 'Manual brush cleaning with cold fresh water — no electricity required' },
        ...features,
        { label: 'Brushes', value: 'Centre brush and brush strips — a brush for every special glass shape' },
        { label: 'Materials', value: 'High-grade plastics, heat-resistant up to 65 °C' },
      ],
    },
    {
      title: 'Dimensions & weight',
      items: [
        { label: 'Outer dimensions (L × W × H)', value: '397 × 270 × 337 mm' },
        { label: 'Rinsing canister', value: 'Ø 17–20 cm (oval)' },
        { label: 'Internal glass height', value: '26 cm' },
        { label: 'Weight', value: '4.35 kg', note: 'Package weight, with the drain hose and detergents.' },
        { label: 'Drain hose', value: '100 cm' },
        { label: 'Water connection', value: 'Inlet hose with 3/8" connection' },
      ],
    },
    {
      title: 'Certification & hygiene',
      items: [
        { label: 'Device certification', value: 'DIN 6653-3:2023' },
        { label: 'Company certification', value: 'DIN EN ISO 9001:2015' },
        {
          label: 'Consumables',
          value: 'Original SPÜLBOY® tabs and brush sanitizer — highly effective and biodegradable',
        },
        { label: 'Origin', value: '100% made in Germany' },
      ],
    },
  ];
}

/**
 * The one way every NU® device is sold here: portable, incl. detergents — the
 * all-in package. (spuelboy.de also lists built-in and detergent-free versions.)
 */
function nuVersions(model: string, articleNo: string): CatalogVersion[] {
  return [
    {
      name: `${model} portable, incl. detergents`,
      note: 'With the 1 m drain hose, original SPÜLBOY® glass washing tabs and brush sanitizer',
      articleNo,
    },
  ];
}

/** What comes in the box of every NU® device: the portable, incl. detergents package. */
function nuIncluded(device: string, brushes = 'centre brush and brush strips', extras = ''): string[] {
  return [
    `${device} with ${brushes}`,
    `Inlet hose with 3/8" connection${extras}`,
    '1 m drain hose — wash anywhere, no sink needed',
    'Original SPÜLBOY® glass washing tabs and brush sanitizer',
  ];
}

const NU_HIGHLIGHTS_SHARED = [
  'Portable with a 1 m drain hose — wash anywhere, no sink needed',
  'Comes with original SPÜLBOY® tabs and brush sanitizer',
  'Minimal water use with maximum cleaning performance',
  'Cold-water cleaning: less breakage, glasses pre-cooled for the tap',
];

const CLASSIC_HIGHLIGHTS_SHARED = [
  'Patented 2-step system: separate pre-rinse and rinse',
  'Fresh water refills the pre-rinse pot with every final rinse',
  'Up to 95% less water than rinsing with 3-part brushes',
  'No electricity — up to 80% cost saving against commercial glasswashers',
];

export const CATALOG_LINES: CatalogLine[] = [
  {
    id: 'nu-line',
    name: 'NU® Line',
    eyebrow: 'The NU® generation',
    title: 'NU® Line',
    lead: 'The newest SPÜLBOY® generation: a sealed hygienic design with no corners or edges, fresh-water circulation and a brush set you change in seconds. Every model comes portable, with original SPÜLBOY® detergents.',
    teaser: 'NU® standard, NU® water+ and NU® pro Iceblue — the newest SPÜLBOY® generation.',
    image: NU_PHOTOS.angle.src,
    imageAlt: NU_PHOTOS.angle.alt,
  },
  {
    id: 'classic-line',
    name: 'Classic Line',
    eyebrow: 'CLASSIC & ECO Line',
    title: 'Classic Line',
    lead: 'The legendary washers with the patented sealed base and the 2-step head valve. Simple, sturdy and economical — the choice of bars around the world for decades.',
    teaser: 'Neptun T2000 and Twin-Go T portable — the legendary SPÜLBOY® classics.',
    image: NEPTUN_PHOTOS.front.src,
    imageAlt: NEPTUN_PHOTOS.front.alt,
  },
  {
    id: 'nu-on-tour',
    name: 'NU on Tour®',
    eyebrow: 'Mobile glass washing',
    title: 'NU on Tour®',
    lead: 'Mobile counters and folding tables built around the NU®: hygienically clean glasses at festivals, trade fairs, sports grounds, weddings and outdoor events — wherever you pour.',
    itemsTitle: 'Counters & mobile counters',
    teaser: 'The Performance counter and the foldable pickup table for NU® glass washers.',
    image: '/gallery/nu-on-tour/performance-counter-event.webp',
    imageAlt: 'NU on Tour® Performance counter on castors with two NU® pro Iceblue in its top and festival-print side panels',
  },
  {
    id: 'consumables',
    name: 'Consumables & spares',
    eyebrow: 'Always use the original',
    title: 'Consumables & spares',
    lead: 'Original SPÜLBOY® tabs and brush sanitizer are what make the hygiene promise hold. Brushes, valves and hoses keep every device running for years — every part is replaceable.',
    teaser: 'Glass washing tabs, brush sanitizer, brushes, head valves and hoses.',
    image: '/addons/nu-glass-washing-tabs.webp',
    imageAlt: 'White can of NU® glass washing tabs with three tablets in front of it',
  },
];

export const CATALOG_ITEMS: CatalogItem[] = [
  /* ------------------------------------------------------------- NU® Line */
  {
    slug: 'nu-standard',
    line: 'nu-line',
    kind: 'device',
    device: 'nu-portable',
    name: 'SPÜLBOY NU® standard, gray/orange',
    eyebrow: 'NU® Line · Grey/orange',
    tagline: 'Welcome to the NU® world — built for hygienic design.',
    summary:
      'Elegance, stability and mobile use in one device: the NU® fits the daily routine of a modern bar and, with NU on Tour®, becomes the companion for events, festivals and outdoor catering. Certified to DIN 6653-3:2023.',
    highlights: [
      'Sealed hygienic design — no corners or edges',
      ...NU_HIGHLIGHTS_SHARED,
      'A brush for every special glass shape',
      'High-grade plastics, heat-resistant up to 65 °C',
    ],
    versions: nuVersions('NU® standard', '1700136'),
    specGroups: nuSpecs([{ label: 'Colour', value: 'Grey with orange trim' }]),
    includedInBox: nuIncluded('NU® standard'),
    gallery: [
      NU_PHOTOS.angle,
      NU_PHOTOS.front,
      NU_PHOTOS.top,
      NU_PHOTOS.inUse,
      NU_PHOTOS.portable,
      NU_PHOTOS.builtIn,
      NU_PHOTOS.counter,
      NU_PHOTOS.dimensions,
    ],
    icon: 'device',
    videos: NU_VIDEOS,
    featured: true,
  },
  {
    slug: 'nu-water-plus',
    line: 'nu-line',
    kind: 'device',
    name: 'SPÜLBOY NU® water+, gray/white',
    eyebrow: 'NU® Line · Grey/white',
    tagline: 'Push the button — fresh water whenever you need it.',
    summary:
      'Proven NU® performance with an extra plus: at the push of a button fresh water runs into the pre-rinse pot, as much and as long as you want. Practical for the first filling in the morning, after cleaning or when the water needs a quick top-up in busy service.',
    highlights: [
      'Push the button: the pre-rinse bowl fills on demand — no extra tap needed',
      'Sealed hygienic design — no corners or edges',
      ...NU_HIGHLIGHTS_SHARED,
      'Made for outdoor use, perfect with NU on Tour®',
    ],
    versions: nuVersions('NU® water+', '1700146'),
    specGroups: nuSpecs([
      { label: 'Colour', value: 'Grey with white trim' },
      { label: 'Fresh-water button', value: 'Push the button — fills the pre-rinse pot on demand' },
    ]),
    includedInBox: nuIncluded('NU® water+'),
    gallery: [
      photo('nu-water-plus-angle', 'SPÜLBOY NU® water+ in grey with white trim, seen from above at an angle, with the brush pot and the rinsing cone', 'NU® water+ — grey with white trim'),
      photo('nu-water-plus-front', 'The NU® water+ from the front, with the NU® water+ print on the grey housing', 'Front view'),
      photo('nu-water-plus-top', 'Top view of the NU® water+: the rinsing basin with the grey head valve and the round brush set', 'Top view — rinsing basin and brush pot'),
      {
        src: '/gallery/nu-water-plus-button.webp',
        alt: 'Diagram “Push the button! Here comes the NU® water+”: pressing the button sends fresh water up into the pre-rinse pot',
        width: 450,
        height: 350,
        caption: 'Push the button — fresh water on demand',
        fit: 'contain',
      },
      photo('nu-water-plus-portable', 'The NU® water+ portable with its extra drain hose', 'Portable — with the 1 m drain hose'),
      NU_DRAWING,
    ],
    icon: 'device',
    videos: NU_VIDEOS,
    featured: true,
  },
  {
    slug: 'nu-pro-iceblue',
    line: 'nu-line',
    kind: 'device',
    name: 'SPÜLBOY NU® pro Iceblue',
    eyebrow: 'NU® Line · Iceblue',
    tagline: 'Antimicrobial by design — the newest NU®.',
    summary:
      'Water-fresh light blue with a light-grey soft component. The Sanitized® hygiene function is built into the material of the device and its brushes, protecting it around the clock against viruses, fungi and bacteria — even between cleaning cycles. A hybrid non-return valve keeps fresh and dirty water apart, and a fine sieve filters the incoming drinking water.',
    highlights: [
      'Sanitized® antimicrobial material in the device and the brushes',
      'Push the button: fresh water for the pre-rinse pot on demand',
      'Hybrid non-return valve separates fresh and dirty water',
      'Fine sieve filters particles out of the drinking water',
      'Large basins for handled glasses of up to 1 litre',
    ],
    versions: nuVersions('NU® pro Iceblue', '1700246'),
    specGroups: nuSpecs([
      { label: 'Colour', value: 'Iceblue with a light-grey soft component' },
      { label: 'Antimicrobial', value: 'Sanitized® hygiene function in the device and the brushes' },
      { label: 'Fresh-water button', value: 'Push the button — fills the pre-rinse pot on demand' },
      { label: 'Back-flow preventer', value: 'Hybrid non-return valve for guaranteed water separation' },
      { label: 'Fine sieve', value: 'Filters dirt particles out of the incoming drinking water' },
    ]),
    includedInBox: nuIncluded('NU® pro Iceblue', 'antimicrobial centre brush and brush strips', ' and fine filter sieve'),
    gallery: [
      photo('nu-pro-angle', 'SPÜLBOY NU® pro Iceblue in light blue with light-grey trim, seen from above at an angle', 'NU® pro Iceblue'),
      photo('nu-pro-front', 'The NU® pro Iceblue from the front, with the NU® pro print on the light-blue housing', 'Front view'),
      photo('nu-pro-top', 'Top view of the NU® pro Iceblue: the rinsing basin and the round black brush set in the light-blue deck', 'Top view — rinsing basin and brush pot'),
      photo('nu-pro-in-use', 'A hand lifting the brush set out of a NU® pro Iceblue built into a white counter, a beer mug behind it', 'Brushes out in seconds', 'cover'),
      photo('nu-pro-portable', 'The NU® pro Iceblue portable with its extra drain hose', 'Portable — with the 1 m drain hose'),
      NU_DRAWING,
    ],
    icon: 'device',
    videos: NU_VIDEOS,
    featured: true,
  },

  /* ---------------------------------------------------------- Classic Line */
  {
    slug: 'neptun-t2000',
    line: 'classic-line',
    kind: 'device',
    device: 'neptun-t2000',
    name: 'SPÜLBOY® Neptun T2000, gray',
    eyebrow: 'Classic Line · In-sink',
    tagline: 'Legendary — open rinsing, proven thousands of times.',
    summary:
      'The Neptun T2000 with open rinsing is proven thousands of times worldwide. It cleans every glass from shot to wheat beer, and its retractable telescopic rinser washes each one inside and out, stem and foot included. It fits every standard commercial counter basin and saves space thanks to the open rinsing.',
    highlights: [
      'Open rinsing — fits all standard counter basins',
      'Beer-foam friendly: cold, wet and crystal clear for immediate use',
      ...CLASSIC_HIGHLIGHTS_SHARED,
    ],
    gallery: [
      NEPTUN_PHOTOS.front,
      NEPTUN_PHOTOS.underside,
      NEPTUN_PHOTOS.baseDetail,
      NEPTUN_PHOTOS.connection,
      NEPTUN_PHOTOS.inSink,
    ],
    icon: 'device',
    videos: CLASSIC_VIDEOS,
    featured: true,
  },
  {
    slug: 'twin-go-t-portable',
    line: 'classic-line',
    kind: 'device',
    name: 'SPÜLBOY® Twin-Go T portable, gray',
    eyebrow: 'Classic Line · Portable, two pots',
    tagline: '100% flexibility — two pots, no counter basin needed.',
    summary:
      'The portable two-pot SPÜLBOY® washes glasses hygienically wherever you are. The double ring shower doubles the rinsing power, and the extra waste-water drain lets you work anywhere, even without a counter basin. The retractable telescopic rinser cleans every glass inside and out — from schnapps to wheat beer glasses.',
    highlights: [
      'Two pots with a double ring shower — double rinsing power',
      'Extra waste-water drain: works without a counter basin',
      ...CLASSIC_HIGHLIGHTS_SHARED,
    ],
    specGroups: [
      {
        title: 'Design & build',
        items: [
          { label: 'Line', value: 'CLASSIC & ECO Line' },
          { label: 'Pots', value: 'Two pots, Ø 18 cm' },
          { label: 'Internal glass height', value: '23.5 cm' },
          { label: 'Dimensions (L × W × H)', value: '38 × 19 × 33 cm' },
          { label: 'Weight', value: '2.7 kg' },
          { label: 'Drainage', value: 'Extra waste-water drain hose — no counter basin needed' },
          { label: 'Connection', value: 'Standard hose with easy clix® 3/8"' },
          { label: 'Article number', value: '1552' },
          { label: 'Origin', value: '100% made in Germany' },
        ],
      },
      {
        title: 'Certification & hygiene',
        items: [
          { label: 'Device certification', value: 'DIN 6653-3' },
          { label: 'Company certification', value: 'DIN EN ISO 9001:2015' },
          {
            label: 'Cleaning result',
            value: 'With original SPÜLBOY® tabs and brush sanitizer — tested by independent institutes',
          },
        ],
      },
    ],
    gallery: [
      photo('twin-go-t-portable', 'SPÜLBOY® Twin-Go T portable: two white pots on a grey base with suction feet, the inlet and drain hoses beside it', 'Twin-Go T portable, grey'),
      photo('twin-go-t-underside', 'The Twin-Go T from below: the grey base with suction feet and the hose connections', 'Base and hose connections'),
      photo('twin-go-t-in-sink', 'The Twin-Go T standing beside a stainless-steel sink, its hose connected to the tap', 'Connected at the sink', 'cover'),
    ],
    icon: 'device',
    videos: CLASSIC_VIDEOS,
  },

  /* ------------------------------------------------------------ NU on Tour® */
  {
    slug: 'performance-counter',
    line: 'nu-on-tour',
    kind: 'device',
    name: 'NU on Tour® Performance counter',
    eyebrow: 'NU on Tour® · Counter',
    tagline: 'Wash glasses professionally wherever you want.',
    summary:
      'A mobile counter on castors, built around the NU®. Small, robust and elegant, it can be designed individually — for catering, trade fairs, festivals, weddings and sports grounds. Each counter is made to order.',
    highlights: [
      'Mobile on castors — 80 × 59.5 × 96 cm',
      'Fitted with one or two NU® pro Iceblue, or bare with a cut-out',
      'Printed side panels, designed to your brief',
      'Made to order for your event or venue',
    ],
    versions: [
      { name: 'Performance counter', note: 'With the NU® cut-out at the side — without glass washer', articleNo: '1900124' },
      { name: 'Performance counter Profi', note: 'One NU® pro Iceblue fitted at the side, crosswise', articleNo: '1900114' },
      { name: 'Performance counter Festival', note: 'One NU® pro Iceblue fitted in the centre, crosswise', articleNo: '1900112' },
      { name: 'Performance counter Event', note: 'Two NU® pro Iceblue fitted side by side', articleNo: '1900116' },
    ],
    specGroups: [
      {
        title: 'Design & build',
        items: [
          { label: 'Dimensions (L × W × H)', value: '80 × 59.5 × 96 cm' },
          { label: 'Weight (empty)', value: '29.55 kg' },
          { label: 'Mobility', value: 'Aluminium frame on castors' },
          {
            label: 'Production',
            value: 'Made to order',
            note: 'Custom-made, so excluded from exchange; colours may differ slightly from the photos.',
          },
        ],
      },
    ],
    includedInBox: [
      '1 × NU on Tour® Performance counter',
      'Profi and Festival: 1 × NU® pro Iceblue, ready to connect with inlet and drain hose',
      'Event: 2 × NU® pro Iceblue, ready to connect with inlet and drain hose',
      'Base version: without glass washer',
    ],
    gallery: [
      photo('nu-on-tour/performance-counter-event', 'NU on Tour® Performance counter Event: two NU® pro Iceblue side by side in the top, festival-print panels', 'Event — two NU® pro Iceblue'),
      photo('nu-on-tour/performance-counter-festival', 'NU on Tour® Performance counter Festival with one NU® pro Iceblue in the centre of the top', 'Festival — one NU® pro, centre'),
      photo('nu-on-tour/performance-counter-profi', 'NU on Tour® Performance counter Profi with one NU® pro Iceblue at the side of the top', 'Profi — one NU® pro, side'),
      photo('nu-on-tour/performance-counter', 'NU on Tour® Performance counter with an empty NU® cut-out in the top', 'Base — with the NU® cut-out'),
      photo('nu-on-tour/performance-counter-open', 'The back of the Performance counter, open, showing the empty aluminium frame on castors', 'Open back'),
      photo('nu-on-tour/performance-counter-front', 'Front panel of the Performance counter: NU on Tour® logo over a festival crowd and “Mobile Performance”', 'Front panel'),
      photo('nu-on-tour/performance-counter-left', 'Left panel of the Performance counter: a glass pressed onto SPÜLBOY® brushes', 'Left panel'),
      photo('nu-on-tour/performance-counter-right', 'Right panel of the Performance counter: a close-up of rinsing water and a NU® basin', 'Right panel'),
    ],
    icon: 'device',
  },
  {
    slug: 'pickup-table',
    line: 'nu-on-tour',
    kind: 'device',
    name: 'NU on Tour® pickup table',
    eyebrow: 'NU on Tour® · Mobile counter',
    tagline: 'Fold it, carry it, wash glasses anywhere.',
    summary:
      'The foldable pickup table takes a NU® glass washer — for cultural events, sports grounds, city festivals, beer tents, garden parties and outdoor kitchens. Small, foldable and robust, your glasses are always 100% hygienically clean.',
    highlights: [
      'Folds flat — 100 × 50 × 90 cm, 16.5 kg',
      'Cut-out for a NU® device',
      'Bare, or with a portable NU® water+ or NU® pro Iceblue',
      'For events — not for permanent outdoor use',
    ],
    versions: [
      { name: 'pickup table basic', note: 'The table only, for your own NU® device', articleNo: '1900210' },
      {
        name: 'pickup table water+',
        note: 'With a portable NU® water+, incl. fresh-water and drain hose',
        articleNo: '1900212',
      },
      {
        name: 'pickup table professional',
        note: 'With a portable NU® pro Iceblue, incl. fresh-water and drain hose',
        articleNo: '1900214',
      },
    ],
    specGroups: [
      {
        title: 'Design & build',
        items: [
          { label: 'Dimensions (L × W × H)', value: '100 × 50 × 90 cm' },
          { label: 'Weight', value: '16.5 kg' },
          { label: 'Build', value: 'Wooden top on foldable steel legs' },
          {
            label: 'Weather',
            value: 'Not weather-resistant',
            note: 'Made for events; sun, moisture and temperature swings can warp the wood over time.',
          },
          {
            label: 'Production',
            value: 'Made to order',
            note: 'Custom-made, so excluded from exchange; colours may differ slightly from the photos.',
          },
        ],
      },
    ],
    includedInBox: [
      '1 × NU on Tour® pickup table',
      'water+: 1 × NU® water+ portable with fresh-water and drain hose',
      'professional: 1 × NU® pro Iceblue portable with fresh-water and drain hose',
      'basic: table only — NU® device not included',
    ],
    gallery: [
      photo('nu-on-tour/pickup-table-water-plus', 'NU on Tour® pickup table water+: a wooden folding table on green legs with a grey NU® water+ in its top', 'water+ — with a NU® water+'),
      photo('nu-on-tour/pickup-table-professional', 'NU on Tour® pickup table professional with a light-blue NU® pro Iceblue in its top', 'professional — with a NU® pro Iceblue'),
      photo('nu-on-tour/pickup-table-basic', 'NU on Tour® pickup table basic: the wooden folding table with an empty NU® cut-out', 'basic — the table only'),
    ],
    icon: 'device',
  },

  /* ------------------------------------------------- Consumables & spares */
  {
    slug: 'nu-glass-washing-tabs',
    line: 'consumables',
    fits: ['nu-line', 'nu-on-tour'],
    kind: 'consumable',
    name: 'NU® glass washing tabs',
    eyebrow: 'Consumable · NU® Line',
    tagline: 'One tab, one filling, hours of cleaning power.',
    summary:
      'The tab sits at the bottom of the brush pot and dissolves slowly, releasing cleaner for hours. It softens the water, lifts grease and lipstick, and is biodegradable.',
    highlights: [
      'Works for 6–8 hours per tab',
      'Removes grease, dirt and lipstick',
      'Beer-foam friendly',
      'Biodegradable',
    ],
    pack: '500 g can · 100 tabs for 100 fillings',
    gallery: [
      {
        src: '/addons/nu-glass-washing-tabs.webp',
        alt: 'White 500 g can of NU® glass washing tabs with a green label and three tablets in front of it',
        width: 400,
        height: 400,
        fit: 'contain',
      },
    ],
    icon: 'tabs',
    featured: true,
  },
  {
    slug: 'nu-brush-sanitizer',
    line: 'consumables',
    fits: ['nu-line', 'nu-on-tour'],
    kind: 'consumable',
    name: 'NU® brush sanitizer',
    eyebrow: 'Consumable · NU® Line',
    tagline: 'Clean brushes every morning.',
    summary:
      'Leave it to work overnight and rinse beer residue out of the brushes in the morning. It cares for the bristles at the same time, so the brushes last longer.',
    highlights: ['Removes beer slime overnight', 'Cares for the bristles', 'Approx. 30 applications per can'],
    pack: '750 g can · approx. 30 applications',
    gallery: [
      {
        src: '/addons/nu-brush-sanitizer.webp',
        alt: 'White 750 g can of NU® brush sanitizer with a green label, its black cap and a heap of powder beside it',
        width: 400,
        height: 400,
        fit: 'contain',
      },
    ],
    icon: 'powder',
    featured: true,
  },
  {
    slug: 'classic-glass-washing-tabs',
    line: 'consumables',
    fits: ['classic-line'],
    kind: 'consumable',
    name: 'CLASSIC glass washing tabs',
    eyebrow: 'Consumable · Classic Line',
    tagline: 'The original tab for the Classic Line.',
    summary:
      'The original tab for the Neptun T2000 and the Twin-Go T. With the original tabs SPÜLBOY® guarantees 100% bacteria- and 99.9% virus-free results.',
    highlights: ['Slow release from the brush pot', 'Softens the water', 'Biodegradable'],
    gallery: [partPhoto('classic-glass-washing-tabs', 'Orange-and-white box of SPÜLBOY® CLASSIC glass washing tabs')],
    icon: 'tabs',
  },
  {
    slug: 'classic-brush-sanitizer',
    line: 'consumables',
    fits: ['classic-line'],
    kind: 'consumable',
    name: 'CLASSIC brush sanitizer',
    eyebrow: 'Consumable · Classic Line',
    tagline: 'Daily care for the Classic Line brushes.',
    summary:
      'Powder for the overnight clean of the Neptun T2000 and Twin-Go T brushes — rinses out beer residue and keeps the device fresh.',
    highlights: ['Overnight brush cleaning', 'Gentle on bristles'],
    gallery: [partPhoto('classic-brush-sanitizer', 'White can of SPÜLBOY® CLASSIC brush sanitizer powder with an orange label')],
    icon: 'powder',
  },
  {
    slug: 'nu-brush-set',
    line: 'consumables',
    fits: ['nu-line', 'nu-on-tour'],
    kind: 'spare',
    name: 'NU® Sanitized® brush set',
    eyebrow: 'Spare part · NU® Line',
    tagline: 'Change the brushes — and the NU® is like new.',
    summary: 'The replacement brush set for every NU® device. Changing it is the main maintenance the NU® needs.',
    highlights: ['Fits the NU® standard, NU® water+ and NU® pro Iceblue', 'Change in seconds'],
    gallery: [partPhoto('nu-brush-set', 'NU® brush set: the curved brush strip and the round middle brush')],
    icon: 'brush',
  },
  {
    slug: 'classic-brush-set',
    line: 'consumables',
    fits: ['classic-line'],
    kind: 'spare',
    name: 'CLASSIC brush strip & centre brush',
    eyebrow: 'Spare part · Classic Line',
    tagline: 'The brushes of the Classic Line.',
    summary: 'The standard brush strip and the bayonet centre brush of the Neptun T2000 and the Twin-Go T.',
    highlights: ['Fits the Neptun T2000 and the Twin-Go T', 'Polyamide bristles'],
    gallery: [partPhoto('classic-brush-set', 'SPÜLBOY® CLASSIC brush set: the curved brush strip and the bayonet middle brush')],
    icon: 'brush',
  },
  {
    slug: 'classic-brush-head',
    line: 'consumables',
    fits: ['classic-line'],
    kind: 'spare',
    name: 'CLASSIC brush head, standard',
    eyebrow: 'Spare part · Classic Line',
    tagline: 'The radial head that cleans the rim.',
    summary: 'Standard brush head for the Neptun T2000 and the Twin-Go T, in a pack of 10.',
    highlights: ['Pack of 10'],
    pack: 'Pack of 10',
    gallery: [partPhoto('classic-brush-head', 'SPÜLBOY® CLASSIC standard brush head with black radial bristles on a grey base')],
    icon: 'brush',
  },
  {
    slug: 'head-valve-2-step',
    line: 'consumables',
    fits: ['classic-line'],
    kind: 'spare',
    name: '2-step head valve',
    eyebrow: 'Spare part · Classic Line',
    tagline: 'Rinse clear — and cool the glass.',
    summary:
      'The patented 2-step head valve: press the glass on and fresh water rinses the inside. It also cools and wets already rinsed beer glasses before the tap.',
    highlights: ['Patented 2-step design', 'Easy to replace yourself'],
    gallery: [partPhoto('head-valve-2-step', 'White 2-step head valve with its black cap')],
    icon: 'valve',
  },
  {
    slug: 'glass-protection-ring',
    line: 'consumables',
    fits: ['classic-line'],
    onlyFor: ['neptun-t2000'],
    kind: 'spare',
    name: 'Glass protection ring, Neptun T2000',
    eyebrow: 'Spare part · Classic Line',
    tagline: 'Cushions the glass on the pot rim.',
    summary: 'The grey ring rolled over the brush-pot rim of the Neptun T2000.',
    highlights: ['For the Neptun T2000 brush pot'],
    gallery: [partPhoto('glass-protection-ring', 'Grey glass protection ring for the brush pot')],
    icon: 'ring',
  },
  {
    slug: 'glass-protection-ring-twin-go',
    line: 'consumables',
    fits: ['classic-line'],
    onlyFor: ['twin-go-t-portable'],
    kind: 'spare',
    name: 'Glass protection ring, Twin-Go T',
    eyebrow: 'Spare part · Classic Line',
    tagline: 'Cushions the glass on the pot rim.',
    summary: 'The grey ring rolled over the pot rim of the Twin-Go T.',
    highlights: ['For the Twin-Go T pots'],
    gallery: [partPhoto('glass-protection-ring-twin-go', 'Grey glass protection ring for the Twin-Go T, with its small locking tab')],
    icon: 'ring',
  },
  {
    slug: 'easy-clix-hose',
    line: 'consumables',
    fits: ['nu-line', 'classic-line', 'nu-on-tour'],
    kind: 'spare',
    name: 'Standard hose, easy clix® 3/8"',
    eyebrow: 'Connection',
    tagline: 'Click on, turn on.',
    summary:
      'The connection hose with the easy clix® quick coupling: slide to OFF, attach, slide to ON — the click tells you it is locked.',
    highlights: ['3/8" wing nut for the tap', 'Easy clix® safety slide'],
    gallery: [partPhoto('easy-clix-hose', 'Clear braided standard hose with the orange easy clix® coupling and a 3/8" nut')],
    icon: 'hose',
  },
];

export function catalogLine(id: CatalogLineId): CatalogLine {
  const line = CATALOG_LINES.find((entry) => entry.id === id);
  if (!line) throw new Error(`Unknown catalogue line: ${id}`);
  return line;
}

export function itemsInLine(id: CatalogLineId): CatalogItem[] {
  return CATALOG_ITEMS.filter((item) => item.line === id);
}

/** The tabs and spares for a device line, e.g. everything that fits the NU® Line. */
export function accessoriesFor(id: CatalogLineId): CatalogItem[] {
  return CATALOG_ITEMS.filter((item) => item.fits?.includes(id));
}

/**
 * The add-ons of one device: the consumables and spares of its line, minus the
 * parts made for another device of that line (e.g. the other glass protection ring).
 */
export function addonsFor(device: CatalogItem): CatalogItem[] {
  return accessoriesFor(device.line).filter((item) => !item.onlyFor || item.onlyFor.includes(device.slug));
}

export function findItem(slug: string): CatalogItem | undefined {
  return CATALOG_ITEMS.find((item) => item.slug === slug);
}

/** The catalogue item behind a 3D product, e.g. the NU® standard for `nu-portable`. */
export function itemForDevice(id: string): CatalogItem | undefined {
  return CATALOG_ITEMS.find((item) => item.device === id);
}

/** The shop path of an item, e.g. `/shop/nu-line/nu-standard`. */
export function itemPath(item: CatalogItem): string {
  return `/shop/${item.line}/${item.slug}`;
}
