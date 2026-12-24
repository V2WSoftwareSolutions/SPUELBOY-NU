import { CatalogItem, CatalogLine, CatalogLineId, GalleryImage } from '../models/site.model';

/**
 * The Shop menu: three product lines and every item listed under them.
 *
 * The three devices with an interactive 3D model (NU® PORTABLE, NU® BUILT-IN,
 * Neptun T2000) take their specification, delivery contents and 3D set-up from
 * `NU_PRODUCTS` in `nu-products.data.ts` through the `device` field; everything
 * else is described here.
 *
 * PHOTOS — `gallery` lists the real pictures in `public/gallery/`. An item with
 * an empty gallery shows a drawn tile ("Photo coming soon") until Chef Tree
 * supplies its photographs: drop the file in `public/gallery/` and add an entry.
 *
 * DATA TODO — model descriptions for NU® water+, NU® pro Iceblue and Twin-Go T
 * are kept to what the manufacturer publishes; confirm the details, pack sizes
 * and article numbers with Schäfer Produkte GmbH before launch.
 */

const NU_PHOTOS: Record<'front' | 'angle' | 'top' | 'dimensions', GalleryImage> = {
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
};

export const CATALOG_LINES: CatalogLine[] = [
  {
    id: 'nu-line',
    name: 'NU® Line',
    eyebrow: 'The NU® generation',
    title: 'NU® Line',
    lead: 'The newest SPÜLBOY® generation: a sealed hygienic design with no corners or edges, fresh-water circulation and a brush set you change in seconds. Portable or built into the counter.',
    teaser: 'Portable or built-in, in standard, water+ and the antimicrobial pro Iceblue finish.',
    image: NU_PHOTOS.angle.src,
    imageAlt: NU_PHOTOS.angle.alt,
  },
  {
    id: 'classic-line',
    name: 'Classic Line',
    eyebrow: 'CLASSIC & ECO Line',
    title: 'Classic Line',
    lead: 'The legendary in-sink washers with the patented sealed base and the 2-step head valve. Simple, sturdy and economical — the choice of bars around the world for decades.',
    teaser: 'Neptun T2000, Twin-Go T and the umbra-grey SIGNATURE COLLECTION.',
    image: null,
    imageAlt: '',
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
    slug: 'nu-portable',
    line: 'nu-line',
    kind: 'device',
    device: 'nu-portable',
    name: 'SPÜLBOY NU® PORTABLE',
    eyebrow: 'NU® Line · Portable',
    tagline: 'Ready anywhere — no sink needed.',
    summary:
      'Connect the water, lay the drain hose at any outlet and start washing. The sturdy all-rounder for events, pop-up bars and counters without a sink.',
    highlights: [
      'Works without a sink — connect, drain, wash',
      'Compact and transportable for events and catering',
      'Fresh-water button for an extra rinse at any moment',
      'Sealed hygienic design — no corners or edges',
    ],
    gallery: [NU_PHOTOS.angle, NU_PHOTOS.front, NU_PHOTOS.top, NU_PHOTOS.dimensions],
    icon: 'device',
    videos: ['Cbth9lRYjVE', 'IefycQYpEv0'],
    featured: true,
  },
  {
    slug: 'nu-built-in',
    line: 'nu-line',
    kind: 'device',
    device: 'nu-built-in',
    name: 'SPÜLBOY NU® BUILT-IN',
    eyebrow: 'NU® Line · Built-in',
    tagline: 'One sink only? The NU® drops into the counter.',
    summary:
      'Cut the opening with the supplied template and hang the NU® in. The same hygienic performance, flush with the worktop — and the sink stays free for service.',
    highlights: [
      'Hangs into a counter cut-out made with the template',
      'Flush, sealed rim that is easy to wipe clean',
      'Frees the second sink for service',
      'Custom-made built-in versions on request',
    ],
    gallery: [NU_PHOTOS.top, NU_PHOTOS.angle, NU_PHOTOS.dimensions],
    icon: 'device',
    videos: ['Cbth9lRYjVE', 'IefycQYpEv0'],
    featured: true,
  },
  {
    slug: 'nu-water-plus',
    line: 'nu-line',
    kind: 'device',
    name: 'SPÜLBOY NU® water+',
    eyebrow: 'NU® Line · water+',
    tagline: 'The NU® platform, in the water+ edition.',
    summary:
      'The water+ edition of the NU® — the same sealed hygienic body, brush set and head valve as the NU® standard. Ask our team which version suits your counter and water supply.',
    highlights: [
      'Same sealed NU® body and brush set',
      'Available as portable and built-in',
      'Cleans without electricity, with cold fresh water',
      'Ask for the water+ flyer and specification',
    ],
    gallery: [],
    icon: 'device',
    specGroups: [
      {
        title: 'At a glance',
        items: [
          { label: 'Line', value: 'NU® Line — water+ edition' },
          { label: 'Versions', value: 'Portable and built-in' },
          { label: 'Outer dimensions (W × D × H)', value: '397 × 270 × 337 mm', note: 'As the NU® standard body.' },
          { label: 'Certification', value: 'DIN 6653-3 · made in Germany' },
          { label: 'Specification', value: 'On request' },
        ],
      },
    ],
    videos: ['Cbth9lRYjVE'],
  },
  {
    slug: 'nu-pro-iceblue',
    line: 'nu-line',
    kind: 'device',
    name: 'SPÜLBOY NU® pro Iceblue',
    eyebrow: 'NU® Line · pro Iceblue',
    tagline: 'The NU® with an antimicrobial finish.',
    summary:
      'The NU® in its pro Iceblue finish: an antimicrobial surface that works against viruses, fungi and bacteria, on top of the sealed hygienic design. For venues where hygiene is the first question.',
    highlights: [
      'Antimicrobial pro Iceblue surface',
      'Effective against viruses, fungi and bacteria',
      'Available as portable and built-in',
      'Same brush set and consumables as every NU®',
    ],
    gallery: [],
    icon: 'device',
    specGroups: [
      {
        title: 'At a glance',
        items: [
          { label: 'Line', value: 'NU® Line — pro Iceblue' },
          { label: 'Finish', value: 'Antimicrobial, effective against viruses, fungi and bacteria' },
          { label: 'Versions', value: 'Portable and built-in' },
          { label: 'Outer dimensions (W × D × H)', value: '397 × 270 × 337 mm' },
          { label: 'Certification', value: 'DIN 6653-3 · made in Germany' },
        ],
      },
    ],
    videos: ['Cbth9lRYjVE'],
  },

  /* ---------------------------------------------------------- Classic Line */
  {
    slug: 'neptun-t2000',
    line: 'classic-line',
    kind: 'device',
    device: 'neptun-t2000',
    name: 'SPÜLBOY® Neptun T2000',
    eyebrow: 'Classic Line · In-sink',
    tagline: 'The legend — an open rinsing system for the sink.',
    summary:
      'Three suction feet hold it on the sink floor; the brush pot pre-washes and the 2-step head valve rinses the glass inside and out. Economical, simple and very hard to wear out.',
    highlights: [
      'Open rinsing system — water drains into the sink',
      'Ø 18 cm brush pot with brush strip and middle brush',
      '2-step head valve and two perforated spray poles',
      'Patented sealed base — nothing to unscrew for cleaning',
    ],
    gallery: [],
    icon: 'device',
    videos: ['VAQq4S6-iVM', 'wiQpNjH_JpU'],
    featured: true,
  },
  {
    slug: 'twin-go-t',
    line: 'classic-line',
    kind: 'device',
    name: 'SPÜLBOY® Twin-Go T',
    eyebrow: 'Classic Line · Twin-Go',
    tagline: 'Classic hygiene, in a portable body.',
    summary:
      'The Twin-Go T brings the Classic brush set and head valve into a closed, portable body. It shares its brushes with the Neptun T2000, so one set of spares covers both.',
    highlights: [
      'Closed base in the SPÜLBOY® hygienic design',
      'Uses the CLASSIC brush set of the Neptun T2000',
      'Automatic fresh-water refill of the pre-wash',
      'Easy clix® quick connection',
    ],
    gallery: [],
    icon: 'device',
    specGroups: [
      {
        title: 'At a glance',
        items: [
          { label: 'Line', value: 'Classic Line' },
          { label: 'Brushes', value: 'CLASSIC brush set — brush strip & middle brush (as Neptun T2000)' },
          { label: 'Connection', value: 'Easy clix® 3/8" standard hose' },
          { label: 'Certification', value: 'DIN 6653-3 · made in Germany' },
          { label: 'Dimensions', value: 'On request' },
        ],
      },
    ],
    videos: ['ssC2V9V1mxo'],
  },
  {
    slug: 'signature-t2000-umbra',
    line: 'classic-line',
    kind: 'device',
    name: 'SIGNATURE COLLECTION T2000 umbra XL',
    eyebrow: 'Classic Line · Signature',
    tagline: 'The Neptun T2000 in umbra-grey metallic.',
    summary:
      'The Neptun T2000 with a subtle umbra-grey metallic surface, delivered as an all-inclusive set with glass washing tabs, brush cleaner and an extra large and XL brush head.',
    highlights: [
      'Umbra-grey metallic finish',
      'Glass washing tabs and brush cleaner included',
      'One large and one XL brush head for tall glasses',
      'Same 2-step head valve as the Neptun T2000',
    ],
    gallery: [],
    icon: 'device',
    includedInBox: [
      'Neptun T2000 in umbra-grey metallic',
      'Original glass washing tabs',
      'Brush cleaner',
      'One large and one XL brush head',
    ],
    videos: ['VAQq4S6-iVM'],
  },

  /* ------------------------------------------------- Consumables & spares */
  {
    slug: 'nu-glass-washing-tabs',
    line: 'consumables',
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
    kind: 'consumable',
    name: 'CLASSIC glass washing tabs',
    eyebrow: 'Consumable · Classic Line',
    tagline: 'The original tab for the Classic & ECO devices.',
    summary:
      'For Neptun T2000, Twin-Go T and every Classic device. With the original tabs SPÜLBOY® guarantees 100% bacteria- and 99.9% virus-free results.',
    highlights: ['Slow release from the brush pot', 'Softens the water', 'Biodegradable'],
    gallery: [],
    icon: 'tabs',
  },
  {
    slug: 'classic-brush-sanitizer',
    line: 'consumables',
    kind: 'consumable',
    name: 'CLASSIC brush sanitizer',
    eyebrow: 'Consumable · Classic Line',
    tagline: 'Daily care for Classic brushes.',
    summary: 'Powder for the overnight clean of the Classic brushes — rinses out beer residue and keeps the device fresh.',
    highlights: ['Overnight brush cleaning', 'Gentle on bristles'],
    gallery: [],
    icon: 'powder',
  },
  {
    slug: 'nu-brush-set',
    line: 'consumables',
    kind: 'spare',
    name: 'NU® Sanitized® brush set',
    eyebrow: 'Spare part · NU® Line',
    tagline: 'Change the brushes — and the NU® is like new.',
    summary: 'The replacement brush set for every NU® device. Changing it is the main maintenance the NU® needs.',
    highlights: ['Fits NU® portable and built-in', 'Change in seconds'],
    gallery: [],
    icon: 'brush',
  },
  {
    slug: 'classic-brush-set',
    line: 'consumables',
    kind: 'spare',
    name: 'CLASSIC brush strip & centre brush',
    eyebrow: 'Spare part · Classic Line',
    tagline: 'For Neptun T2000 and Twin-Go T.',
    summary: 'The standard brush strip and the bayonet centre brush of the Classic Line.',
    highlights: ['Fits Neptun T2000 and Twin-Go T', 'Polyamide bristles'],
    gallery: [],
    icon: 'brush',
  },
  {
    slug: 'classic-brush-head',
    line: 'consumables',
    kind: 'spare',
    name: 'CLASSIC brush head, standard',
    eyebrow: 'Spare part · Classic Line',
    tagline: 'The radial head that cleans the rim.',
    summary: 'Standard brush head for the Classic devices, in a pack of 10.',
    highlights: ['Pack of 10'],
    pack: 'Pack of 10',
    gallery: [],
    icon: 'brush',
  },
  {
    slug: 'head-valve-2-step',
    line: 'consumables',
    kind: 'spare',
    name: '2-step head valve',
    eyebrow: 'Spare part · Classic Line',
    tagline: 'Rinse clear — and cool the glass.',
    summary:
      'The patented 2-step head valve: press the glass on and fresh water rinses the inside. It also cools and wets already rinsed beer glasses before the tap.',
    highlights: ['Patented 2-step design', 'Easy to replace yourself'],
    gallery: [],
    icon: 'valve',
  },
  {
    slug: 'glass-protection-ring',
    line: 'consumables',
    kind: 'spare',
    name: 'Glass protection ring',
    eyebrow: 'Spare part · Classic Line',
    tagline: 'Cushions the glass on the pot rim.',
    summary: 'The grey ring rolled over the brush-pot rim of the Classic devices.',
    highlights: ['For the Classic brush pot'],
    gallery: [],
    icon: 'ring',
  },
  {
    slug: 'easy-clix-hose',
    line: 'consumables',
    kind: 'spare',
    name: 'Standard hose, easy clix® 3/8"',
    eyebrow: 'Connection',
    tagline: 'Click on, turn on.',
    summary:
      'The connection hose with the easy clix® quick coupling: slide to OFF, attach, slide to ON — the click tells you it is locked.',
    highlights: ['3/8" wing nut for the tap', 'Easy clix® safety slide'],
    gallery: [],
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

export function findItem(slug: string): CatalogItem | undefined {
  return CATALOG_ITEMS.find((item) => item.slug === slug);
}

/** The shop path of an item, e.g. `/shop/nu-line/nu-portable`. */
export function itemPath(item: CatalogItem): string {
  return `/shop/${item.line}/${item.slug}`;
}
