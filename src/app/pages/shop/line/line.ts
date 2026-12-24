import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { CATALOG_LINES, catalogLine, itemsInLine } from '../../../core/data/catalog.data';
import { CatalogLineId } from '../../../core/models/site.model';
import { CtaBand } from '../../../shared/cta-band/cta-band';
import { PageHero } from '../../../shared/page-hero/page-hero';
import { ProductCard } from '../../../shared/product-card/product-card';

/**
 * One product line (NU® Line, Classic Line, Consumables & spares). The line
 * comes from the route's `data`; consumables are split into consumables and
 * spare parts.
 */
@Component({
  selector: 'app-line',
  imports: [RouterLink, RouterLinkActive, PageHero, ProductCard, CtaBand],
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
    if (this.line() !== 'consumables') return [{ title: '', items }];
    return [
      { title: 'Consumables', items: items.filter((item) => item.kind === 'consumable') },
      { title: 'Spare parts & connections', items: items.filter((item) => item.kind === 'spare') },
    ];
  });
}
