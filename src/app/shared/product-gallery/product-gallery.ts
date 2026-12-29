import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, TemplateRef, computed, effect, input, signal } from '@angular/core';

import { CatalogIcon, GalleryImage } from '../../core/models/site.model';
import { CatalogIconTile } from '../catalog-icon/catalog-icon';

/** A photo by its index, or the interactive 3D view. */
type Slide = number | '3d';

/**
 * The media of a product page: one large stage and a row of thumbnails.
 *
 * The real pictures come first. When the product has a 3D model, the
 * thumbnails end with a "3D · 360°" tile and the main photo carries a
 * "View in 3D" button; the viewer itself is passed in as a template and only
 * created when the visitor opens it, so three.js never loads for a visitor
 * who only looks at the photos. Arrow keys walk the thumbnails.
 */
@Component({
  selector: 'app-product-gallery',
  imports: [CatalogIconTile, NgTemplateOutlet],
  templateUrl: './product-gallery.html',
  styleUrl: './product-gallery.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductGallery {
  readonly images = input.required<GalleryImage[]>();
  readonly icon = input.required<CatalogIcon>();
  readonly productName = input.required<string>();
  /** The 3D viewer, for products that have one. */
  readonly viewer = input<TemplateRef<unknown> | null>(null);

  protected readonly slide = signal<Slide>(0);

  protected readonly current = computed(() => {
    const slide = this.slide();
    return slide === '3d' ? null : (this.images()[slide] ?? null);
  });

  /** Photos, then the 3D tile: the order of the thumbnail row. */
  protected readonly slides = computed<Slide[]>(() => [
    ...this.images().map((_, index) => index),
    ...(this.viewer() ? (['3d'] as const) : []),
  ]);

  constructor() {
    // A new product starts on its first photo — or on 3D if it has no photos.
    effect(() => {
      const hasPhotos = this.images().length > 0;
      this.slide.set(hasPhotos || !this.viewer() ? 0 : '3d');
    });
  }

  protected select(slide: Slide): void {
    this.slide.set(slide);
  }

  protected step(delta: number, event: Event): void {
    event.preventDefault();
    const slides = this.slides();
    if (!slides.length) return;
    const index = slides.indexOf(this.slide());
    const next = slides[(index + delta + slides.length) % slides.length];
    this.slide.set(next);
    const buttons = (event.currentTarget as HTMLElement).querySelectorAll<HTMLButtonElement>('button');
    buttons[slides.indexOf(next)]?.focus();
  }
}
