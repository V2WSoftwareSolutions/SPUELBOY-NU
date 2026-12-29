import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { itemPath } from '../../core/data/catalog.data';
import { CatalogItem } from '../../core/models/site.model';
import { QuoteService } from '../../core/services/quote.service';
import { CatalogIconTile } from '../catalog-icon/catalog-icon';

const MAX_HIGHLIGHTS = 3;

/**
 * A device card for the Shop pages: picture, name, tagline, a short summary,
 * the first few highlights and the two calls to action. The full text lives
 * on the product page.
 */
@Component({
  selector: 'app-device-feature',
  imports: [RouterLink, CatalogIconTile],
  templateUrl: './device-feature.html',
  styleUrl: './device-feature.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DeviceFeature {
  private readonly quotes = inject(QuoteService);

  readonly item = input.required<CatalogItem>();

  protected readonly path = computed(() => itemPath(this.item()));
  protected readonly photo = computed(() => this.item().gallery[0] ?? null);
  /** Only the first few; the product page lists them all. */
  protected readonly highlights = computed(() => this.item().highlights.slice(0, MAX_HIGHLIGHTS));

  protected requestQuote(): void {
    const { slug, name } = this.item();
    this.quotes.open({ slug, name });
  }
}
