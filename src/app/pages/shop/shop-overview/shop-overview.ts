import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { CATALOG_LINES, itemsInLine } from '../../../core/data/catalog.data';
import { CtaBand } from '../../../shared/cta-band/cta-band';
import { PageHero } from '../../../shared/page-hero/page-hero';
import { DeviceFeature } from '../../../shared/device-feature/device-feature';
import { ProductCard } from '../../../shared/product-card/product-card';

/** Shop: every line with all of its products, each line linking to its own page. */
@Component({
  selector: 'app-shop-overview',
  imports: [RouterLink, PageHero, DeviceFeature, ProductCard, CtaBand],
  templateUrl: './shop-overview.html',
  styleUrl: '../line/line.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShopOverviewPage {
  protected readonly lines = CATALOG_LINES.map((line) => ({ line, items: itemsInLine(line.id) }));
}
