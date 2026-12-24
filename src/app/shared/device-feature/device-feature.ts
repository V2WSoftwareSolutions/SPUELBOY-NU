import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { itemPath } from '../../core/data/catalog.data';
import { CatalogItem } from '../../core/models/site.model';
import { QuoteService } from '../../core/services/quote.service';
import { CatalogIconTile } from '../catalog-icon/catalog-icon';

/**
 * A device presented large: its picture beside the name, tagline, summary,
 * highlights and the two calls to action. Used for the devices on the Shop
 * pages, where a small card would leave the page empty.
 */
@Component({
  selector: 'app-device-feature',
  imports: [RouterLink, CatalogIconTile],
  templateUrl: './device-feature.html',
  styleUrl: './device-feature.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.compact]': 'compact()' },
})
export class DeviceFeature {
  private readonly quotes = inject(QuoteService);

  readonly item = input.required<CatalogItem>();
  /** Stacks the picture above the copy, for two features side by side. */
  readonly compact = input(false);

  protected readonly path = computed(() => itemPath(this.item()));
  protected readonly photo = computed(() => this.item().gallery[0] ?? null);

  protected requestQuote(): void {
    const { slug, name } = this.item();
    this.quotes.open({ slug, name });
  }
}
