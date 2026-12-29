import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { CATALOG_LINES, accessoriesFor, catalogLine, itemsInLine } from '../../../core/data/catalog.data';
import { CatalogLineId } from '../../../core/models/site.model';
import { CtaBand } from '../../../shared/cta-band/cta-band';
import { PageHero } from '../../../shared/page-hero/page-hero';
import { DeviceFeature } from '../../../shared/device-feature/device-feature';
import { ProductCard } from '../../../shared/product-card/product-card';

/**
 * One product line (NU® Line, Classic Line, NU on Tour®, Consumables & spares).
 * The line comes from the route's `data`. A device line lists its devices, then
 * the tabs and spares that fit them; Consumables & spares is split into the two.
 */
@Component({
  selector: 'app-line',
  imports: [RouterLink, RouterLinkActive, PageHero, DeviceFeature, ProductCard, CtaBand],
  templateUrl: './line.html',
  styleUrl: './line.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LinePage {
  readonly line = input.required<CatalogLineId>();

  protected readonly lines = CATALOG_LINES;
  protected readonly info = computed(() => catalogLine(this.line()));

  protected readonly groups = computed(() => {
    const items = itemsInLine(this.line());
    if (this.line() !== 'consumables') {
      return [
        { title: this.info().itemsTitle ?? 'Devices', items, featured: true },
        { title: `Tabs & spares for the ${this.info().name}`, items: accessoriesFor(this.line()), featured: false },
      ];
    }
    return [
      { title: 'Consumables', items: items.filter((item) => item.kind === 'consumable'), featured: false },
      { title: 'Spare parts & connections', items: items.filter((item) => item.kind === 'spare'), featured: false },
    ];
  });
}
