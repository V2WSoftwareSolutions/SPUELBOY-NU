import { NuProductId, NuSpecGroup } from './product.model';

/**
 * Domain types for the multi-page SPÜLBOY® India site: the four menus
 * (Brand, Shop, Info, Contact Us), the product catalogue behind Shop, and the
 * content blocks of the Brand and Info pages.
 *
 * All copy lives in `core/data/*.data.ts` and is typed here, so a content
 * change never needs a component change.
 */

/* ------------------------------------------------------------------ menus */

export interface NavLink {
  label: string;
  path: string;
  /** One line under the label in the desktop drop-down. */
  hint?: string;
}

export interface NavGroup {
  id: 'brand' | 'shop' | 'info' | 'contact';
  label: string;
  /** Where the group's own label points when it has no children (Contact Us). */
  path: string;
  children: NavLink[];
}

/* ----------------------------------------------------------------- catalogue */

export type CatalogLineId = 'nu-line' | 'classic-line' | 'consumables';

export interface CatalogLine {
  id: CatalogLineId;
  name: string;
  eyebrow: string;
  title: string;
  lead: string;
  /** Short paragraph shown on the Shop overview card. */
  teaser: string;
  /** Picture for the overview card; null draws the line's icon instead. */
  image: string | null;
  imageAlt: string;
}

/** A real photo of a product, served from `public/`. */
export interface GalleryImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Line under the picture in the lightbox and the thumbnail's tooltip. */
  caption?: string;
  /** Line drawings and studio cut-outs sit on white; photos fill the frame. */
  fit?: 'contain' | 'cover';
}

/** Drawn on a product tile while no photograph has been supplied yet. */
export type CatalogIcon = 'device' | 'tabs' | 'powder' | 'brush' | 'valve' | 'hose' | 'ring';

export interface CatalogItem {
  slug: string;
  line: CatalogLineId;
  kind: 'device' | 'consumable' | 'spare';
  name: string;
  eyebrow: string;
  tagline: string;
  summary: string;
  highlights: string[];
  /** Real pictures; an empty list shows the drawn tile until photos arrive. */
  gallery: GalleryImage[];
  icon: CatalogIcon;
  /**
   * Devices with an interactive 3D model point at their `NU_PRODUCTS` entry,
   * which also supplies the specification and the delivery contents.
   */
  device?: NuProductId;
  /** Specification for items without a `device` entry. */
  specGroups?: NuSpecGroup[];
  includedInBox?: string[];
  /** For consumables and spares: the device line(s) they belong to. */
  fits?: CatalogLineId[];
  /** Pack size, e.g. "500 g can · 100 tabs". */
  pack?: string;
  /** YouTube ids of the matching how-to videos. */
  videos?: string[];
  /** Shown on the home page. */
  featured?: boolean;
}

/* --------------------------------------------------------------------- brand */

export interface Milestone {
  /** Short marker above the title, e.g. "Since the 1970s" or "Chapter 1". */
  marker: string;
  title: string;
  text: string;
}

export interface Pillar {
  id: string;
  label: string;
  title: string;
  text: string;
}

export interface Person {
  name: string;
  role: string;
  bio: string;
  /** Portrait in `public/people/`; null draws the initials instead. */
  photo: string | null;
  /** Ways to reach this person, shown under the bio. */
  phone?: string;
  phoneHref?: string;
  /** Public LinkedIn profile. */
  linkedin?: string;
}

/** A titled block of people on the People page. */
export interface PeopleGroup {
  id: string;
  title: string;
  lead: string;
  people: Person[];
}

/* ---------------------------------------------------------------------- info */

export interface FaqItem {
  q: string;
  a: string;
}

export interface FaqGroup {
  id: string;
  title: string;
  items: FaqItem[];
}

export interface VideoItem {
  /** YouTube id. */
  id: string;
  title: string;
  text: string;
  /** Catalogue slug of the product the video belongs to, if any. */
  product?: string;
  /** Languages the manufacturer also publishes the video in. */
  languages?: string;
}

export interface Certificate {
  id: string;
  group: 'quality' | 'hygiene';
  code: string;
  title: string;
  text: string;
}
