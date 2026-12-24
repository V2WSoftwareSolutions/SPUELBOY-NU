/// <reference types="node" />
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

import { CATALOG_ITEMS, CATALOG_LINES, accessoriesFor, itemPath, itemsInLine } from './catalog.data';
import { VIDEOS } from './info.data';
import { NAVIGATION } from './navigation.data';
import { NU_PRODUCTS } from './nu-products.data';

/** The Shop pages are built from these lists; guard the links between them. */
describe('catalogue', () => {
  it('gives every item a unique, URL-safe slug', () => {
    const slugs = CATALOG_ITEMS.map((item) => item.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9-]+$/);
  });

  it('sells exactly the three devices: NU® PORTABLE, NU® BUILT-IN and Neptun T2000', () => {
    expect(itemsInLine('nu-line').map((item) => item.slug)).toEqual(['nu-portable', 'nu-built-in']);
    expect(itemsInLine('classic-line').map((item) => item.slug)).toEqual(['neptun-t2000']);
  });

  it('assigns every consumable and spare to at least one device line', () => {
    for (const item of itemsInLine('consumables')) expect(item.fits?.length, item.slug).toBeGreaterThan(0);
    expect(accessoriesFor('nu-line').length).toBeGreaterThan(0);
    expect(accessoriesFor('classic-line').length).toBeGreaterThan(0);
  });

  it('puts at least one item in every line', () => {
    for (const line of CATALOG_LINES) expect(itemsInLine(line.id).length).toBeGreaterThan(0);
  });

  it('links each 3D device to an existing NU_PRODUCTS entry, and every 3D product is listed', () => {
    const linked = CATALOG_ITEMS.filter((item) => item.device).map((item) => item.device);
    for (const id of linked) expect(NU_PRODUCTS.some((product) => product.id === id)).toBe(true);
    for (const product of NU_PRODUCTS) expect(linked).toContain(product.id);
  });

  it('only points at pictures that exist in public/', () => {
    const pictures = [
      ...CATALOG_ITEMS.flatMap((item) => item.gallery.map((image) => image.src)),
      ...CATALOG_LINES.flatMap((line) => (line.image ? [line.image] : [])),
    ];
    for (const src of pictures) expect(existsSync(join(process.cwd(), 'public', src)), src).toBe(true);
  });

  it('only references videos that are on the Product & video page', () => {
    for (const item of CATALOG_ITEMS) {
      for (const id of item.videos ?? []) expect(VIDEOS.some((video) => video.id === id), `${item.slug}: ${id}`).toBe(true);
    }
  });

  it('builds the product path from the line and the slug', () => {
    expect(itemPath(CATALOG_ITEMS[0])).toBe(`/shop/${CATALOG_ITEMS[0].line}/${CATALOG_ITEMS[0].slug}`);
  });
});

describe('navigation', () => {
  it('has the four menus of the proposal, in order', () => {
    expect(NAVIGATION.map((group) => group.label)).toEqual(['Brand', 'Shop', 'Info', 'Contact Us']);
  });

  it('links the Shop menu to every product line', () => {
    const shop = NAVIGATION.find((group) => group.id === 'shop');
    expect(shop?.children.map((link) => link.path)).toEqual(CATALOG_LINES.map((line) => `/shop/${line.id}`));
  });

  it('points every video at an existing product, if any', () => {
    for (const video of VIDEOS) {
      if (video.product) expect(CATALOG_ITEMS.some((item) => item.slug === video.product), video.id).toBe(true);
    }
  });
});
