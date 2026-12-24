import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { CATALOG_ITEMS, CATALOG_LINES, itemPath } from '../../core/data/catalog.data';
import { NU_CLEANING_STEPS, NU_PRODUCTS } from '../../core/data/nu-products.data';
import { NuProductId } from '../../core/models/product.model';
import { QuoteService } from '../../core/services/quote.service';
import { CatalogIconTile } from '../../shared/catalog-icon/catalog-icon';
import { CtaBand } from '../../shared/cta-band/cta-band';
import { GlassDoodle } from '../../shared/glass-doodle/glass-doodle';
import { ProductCard } from '../../shared/product-card/product-card';
import { ProductViewer3d } from '../../shared/product-viewer/product-viewer';

/**
 * Home: the claim, the three product lines, one device in 3D (switchable),
 * the featured products, why SPÜLBOY®, the four-step routine, the brand
 * teaser and the certifications — each section leads into one of the menus.
 */
@Component({
  selector: 'app-home',
  imports: [RouterLink, GlassDoodle, ProductCard, ProductViewer3d, CatalogIconTile, CtaBand],
  templateUrl: './home.html',
  styleUrl: './home.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePage {
  private readonly quotes = inject(QuoteService);

  protected readonly lines = CATALOG_LINES;
  protected readonly featured = CATALOG_ITEMS.filter((item) => item.featured);
  protected readonly steps = NU_CLEANING_STEPS;
  protected readonly devices = NU_PRODUCTS;

  protected readonly stats = [
    { value: '5–8 sec', label: 'per glass' },
    { value: '0 kWh', label: 'no electricity' },
    { value: 'up to 80%', label: 'cost saving' },
    { value: '100%', label: 'tested hygiene' },
  ];

  protected readonly reasons = [
    { title: 'No electricity', text: 'Every SPÜLBOY® runs on tap pressure alone — no power point, no heater, no waiting.' },
    { title: 'Cold water, cold glass', text: 'Rinsed with cold fresh water, the glass is ready for the tap at once — ideal for beer foam.' },
    { title: 'Under 5 seconds', text: 'Brush, drain, rinse: a crystal-clear glass in seconds, even on the busiest night.' },
    { title: 'Proven hygiene', text: 'With the original tabs: 100% bacteria- and 99.9% virus-free, tested by independent institutes.' },
    { title: 'Lipstick? Gone.', text: 'High-grade polyamide brushes remove lipstick and grease completely and gently.' },
    { title: 'Made to last', text: 'Grade-A plastics, a modular build and a spare for every part — made in Germany for 50+ years.' },
  ];

  protected readonly certificates = ['DIN EN ISO 9001:2015', 'DIN 6653-3', 'Fraunhofer tested', '100% made in Germany'];

  /** The device on the 3D stage. */
  protected readonly stageId = signal<NuProductId>('nu-portable');
  protected readonly stage = computed(() => this.devices.find((device) => device.id === this.stageId()) ?? this.devices[0]);
  protected readonly stageItem = computed(() => CATALOG_ITEMS.find((item) => item.device === this.stageId()));
  protected readonly stagePath = computed(() => {
    const item = this.stageItem();
    return item ? itemPath(item) : '/shop';
  });

  protected linePath(id: string): string {
    return `/shop/${id}`;
  }

  protected requestQuote(): void {
    const item = this.stageItem();
    this.quotes.open(item ? { slug: item.slug, name: item.name } : null);
  }
}
