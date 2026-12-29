import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { itemPath } from '../../core/data/catalog.data';
import { CatalogItem } from '../../core/models/site.model';
import { QuoteService } from '../../core/services/quote.service';
import { CatalogIconTile } from '../catalog-icon/catalog-icon';

/**
 * One product in a grid: its first photo (or the drawn tile), the line, the
 * name and tagline. The name is the link to the product page and stretches
 * over the whole card; the quote button sits above that link.
 */
@Component({
  selector: 'app-product-card',
  imports: [RouterLink, CatalogIconTile],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductCard {
  private readonly quotes = inject(QuoteService);

  readonly item = input.required<CatalogItem>();
  /** Heading level inside the surrounding section. */
  readonly level = input<2 | 3>(3);

  protected readonly path = computed(() => itemPath(this.item()));
  protected readonly photo = computed(() => this.item().gallery[0] ?? null);

  protected requestQuote(): void {
    const { slug, name } = this.item();
    this.quotes.open({ slug, name });
  }
}
