import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { CatalogIcon } from '../../core/models/site.model';

/**
 * A line drawing of the kind of product, on the brand's soft spotlight. Stands
 * in for a product photo until Chef Tree supplies one, so a tile is never an
 * empty grey box. `label` adds the small "Photo coming soon" note.
 */
@Component({
  selector: 'app-catalog-icon',
  templateUrl: './catalog-icon.html',
  styleUrl: './catalog-icon.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'img', '[attr.aria-label]': 'alt()' },
})
export class CatalogIconTile {
  readonly icon = input.required<CatalogIcon>();
  readonly alt = input('');
  readonly label = input('');
}
