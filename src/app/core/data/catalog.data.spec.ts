/// <reference types="node" />
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

import {
  CATALOG_ITEMS,
  CATALOG_LINES,
  accessoriesFor,
  addonsFor,
  findItem,
  itemForDevice,
  itemPath,
  itemsInLine,
} from './catalog.data';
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

  it('sells the spuelboy.de range: three NU® devices, two Classic devices, the NU on Tour® counter and mobile counter', () => {
    expect(itemsInLine('nu-line').map((item) => item.slug)).toEqual(['nu-standard', 'nu-water-plus', 'nu-pro-iceblue']);
    expect(itemsInLine('classic-line').map((item) => item.slug)).toEqual(['neptun-t2000', 'twin-go-t-portable']);
    expect(itemsInLine('nu-on-tour').map((item) => item.slug)).toEqual(['performance-counter', 'pickup-table']);
  });

  it('assigns every consumable and spare to at least one device line', () => {
    for (const item of itemsInLine('consumables')) expect(item.fits?.length, item.slug).toBeGreaterThan(0);
    expect(accessoriesFor('nu-line').length).toBeGreaterThan(0);
    expect(accessoriesFor('classic-line').length).toBeGreaterThan(0);
    expect(accessoriesFor('nu-on-tour').length).toBeGreaterThan(0);
  });

  it('gives every device add-ons, and keeps a part made for one device off the others', () => {
    for (const device of CATALOG_ITEMS.filter((item) => item.kind === 'device')) {
      expect(addonsFor(device).length, device.slug).toBeGreaterThan(0);
      for (const addon of addonsFor(device)) expect(addon.kind, addon.slug).not.toBe('device');
    }
    const slugsFor = (slug: string) => addonsFor(findItem(slug)!).map((item) => item.slug);
    expect(slugsFor('neptun-t2000')).toContain('glass-protection-ring');
    expect(slugsFor('neptun-t2000')).not.toContain('glass-protection-ring-twin-go');
    expect(slugsFor('twin-go-t-portable')).toContain('glass-protection-ring-twin-go');
    expect(slugsFor('twin-go-t-portable')).not.toContain('glass-protection-ring');
    for (const item of CATALOG_ITEMS) {
      for (const slug of item.onlyFor ?? []) expect(findItem(slug)?.kind, `${item.slug}: ${slug}`).toBe('device');
    }
  });

  it('sells each NU® device only as "portable, incl. detergents", with its article number', () => {
    for (const device of itemsInLine('nu-line')) {
      expect(device.versions?.map((version) => version.name), device.slug).toEqual([
        expect.stringMatching(/ portable, incl\. detergents$/),
      ]);
      for (const version of device.versions ?? []) expect(version.articleNo).toMatch(/^\d+$/);
    }
  });

  it('puts at least one item in every line', () => {
    for (const line of CATALOG_LINES) expect(itemsInLine(line.id).length).toBeGreaterThan(0);
  });

  it('links each 3D device to an existing NU_PRODUCTS entry, and every 3D product is listed', () => {
    const linked = CATALOG_ITEMS.flatMap((item) => (item.device ? [item.device] : []));
    for (const id of linked) expect(NU_PRODUCTS.some((product) => product.id === id)).toBe(true);
    for (const product of NU_PRODUCTS) expect(itemForDevice(product.id), product.id).toBeDefined();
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
