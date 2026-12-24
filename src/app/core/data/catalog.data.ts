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
 * The range is deliberately focused: NU® PORTABLE and NU® BUILT-IN in the NU®
 * Line, the Neptun T2000 in the Classic Line, plus the consumables and spares
 * for them. `fits` lists the line(s) a consumable or spare belongs to, so each
 * line page can show the tabs and parts for its devices.
 *
 * DATA TODO — confirm pack sizes and article numbers with Schäfer Produkte GmbH.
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

export const CATALOG_LINES: CatalogLine[] = [
  {
    id: 'nu-line',
    name: 'NU® Line',
    eyebrow: 'The NU® generation',
    title: 'NU® Line',
    lead: 'The newest SPÜLBOY® generation: a sealed hygienic design with no corners or edges, fresh-water circulation and a brush set you change in seconds. Portable or built into the counter.',
    teaser: 'NU® PORTABLE and NU® BUILT-IN — the newest SPÜLBOY® generation.',
    image: NU_PHOTOS.angle.src,
    imageAlt: NU_PHOTOS.angle.alt,
  },
  {
    id: 'classic-line',
    name: 'Classic Line',
    eyebrow: 'CLASSIC & ECO Line',
    title: 'Classic Line',
    lead: 'The legendary in-sink washers with the patented sealed base and the 2-step head valve. Simple, sturdy and economical — the choice of bars around the world for decades.',
    teaser: 'Neptun T2000 — the legendary in-sink glass washer.',
    image: NEPTUN_PHOTOS.front.src,
    imageAlt: NEPTUN_PHOTOS.front.alt,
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
    gallery: [
      NEPTUN_PHOTOS.front,
      NEPTUN_PHOTOS.underside,
      NEPTUN_PHOTOS.baseDetail,
      NEPTUN_PHOTOS.connection,
      NEPTUN_PHOTOS.inSink,
    ],
    icon: 'device',
    videos: ['VAQq4S6-iVM', 'wiQpNjH_JpU'],
    featured: true,
  },

  /* ------------------------------------------------- Consumables & spares */
  {
    slug: 'nu-glass-washing-tabs',
    line: 'consumables',
    fits: ['nu-line'],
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
    fits: ['nu-line'],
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
    tagline: 'The original tab for the Neptun T2000.',
    summary:
      'The original tab for the Neptun T2000. With the original tabs SPÜLBOY® guarantees 100% bacteria- and 99.9% virus-free results.',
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
    tagline: 'Daily care for the Neptun T2000 brushes.',
    summary: 'Powder for the overnight clean of the Neptun T2000 brushes — rinses out beer residue and keeps the device fresh.',
    highlights: ['Overnight brush cleaning', 'Gentle on bristles'],
    gallery: [partPhoto('classic-brush-sanitizer', 'White can of SPÜLBOY® CLASSIC brush sanitizer powder with an orange label')],
    icon: 'powder',
  },
  {
    slug: 'nu-brush-set',
    line: 'consumables',
    fits: ['nu-line'],
    kind: 'spare',
    name: 'NU® Sanitized® brush set',
    eyebrow: 'Spare part · NU® Line',
    tagline: 'Change the brushes — and the NU® is like new.',
    summary: 'The replacement brush set for every NU® device. Changing it is the main maintenance the NU® needs.',
    highlights: ['Fits NU® PORTABLE and NU® BUILT-IN', 'Change in seconds'],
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
    tagline: 'The brushes of the Neptun T2000.',
    summary: 'The standard brush strip and the bayonet centre brush of the Classic Line.',
    highlights: ['Fits the Neptun T2000', 'Polyamide bristles'],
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
    summary: 'Standard brush head for the Neptun T2000, in a pack of 10.',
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
    kind: 'spare',
    name: 'Glass protection ring',
    eyebrow: 'Spare part · Classic Line',
    tagline: 'Cushions the glass on the pot rim.',
    summary: 'The grey ring rolled over the brush-pot rim of the Neptun T2000.',
    highlights: ['For the Neptun T2000 brush pot'],
    gallery: [partPhoto('glass-protection-ring', 'Grey glass protection ring for the brush pot')],
    icon: 'ring',
  },
  {
    slug: 'easy-clix-hose',
    line: 'consumables',
    fits: ['nu-line', 'classic-line'],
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

export function findItem(slug: string): CatalogItem | undefined {
  return CATALOG_ITEMS.find((item) => item.slug === slug);
}

/** The shop path of an item, e.g. `/shop/nu-line/nu-portable`. */
export function itemPath(item: CatalogItem): string {
  return `/shop/${item.line}/${item.slug}`;
}
