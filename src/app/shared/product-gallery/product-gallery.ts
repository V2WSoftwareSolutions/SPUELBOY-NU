import { ChangeDetectionStrategy, Component, computed, effect, input, signal } from '@angular/core';

import { CatalogIcon, GalleryImage } from '../../core/models/site.model';
import { CatalogIconTile } from '../catalog-icon/catalog-icon';

/**
 * The real-pictures view of a product: one large picture and a row of
 * thumbnails. Arrow keys on the thumbnail row walk the pictures. With no
 * photos yet it shows the drawn tile with a "Photo coming soon" note.
 */
@Component({
  selector: 'app-product-gallery',
  imports: [CatalogIconTile],
  templateUrl: './product-gallery.html',
  styleUrl: './product-gallery.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductGallery {
  readonly images = input.required<GalleryImage[]>();
  readonly icon = input.required<CatalogIcon>();
  readonly productName = input.required<string>();

  protected readonly index = signal(0);
  protected readonly current = computed(() => this.images()[this.index()] ?? null);

  constructor() {
    // A new product starts on its first picture.
    effect(() => {
      this.images();
      this.index.set(0);
    });
  }

  protected select(index: number): void {
    this.index.set(index);
  }

  protected step(delta: number, event: Event): void {
    event.preventDefault();
    const count = this.images().length;
    if (!count) return;
    this.index.update((i) => (i + delta + count) % count);
    const thumbs = (event.currentTarget as HTMLElement).querySelectorAll<HTMLButtonElement>('button');
    thumbs[this.index()]?.focus();
  }
}
