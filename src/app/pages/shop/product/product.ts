import { ChangeDetectionStrategy, Component, computed, effect, inject, input, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

import { CATALOG_ITEMS, accessoriesFor, catalogLine, findItem, itemPath } from '../../../core/data/catalog.data';
import { productEnquiry, whatsappLink } from '../../../core/data/whatsapp';
import { VIDEOS } from '../../../core/data/info.data';
import { NU_CATALOGUE, NU_PRODUCTS } from '../../../core/data/nu-products.data';
import { CatalogLineId } from '../../../core/models/site.model';
import { QuoteService } from '../../../core/services/quote.service';
import { CtaBand } from '../../../shared/cta-band/cta-band';
import { PageHero } from '../../../shared/page-hero/page-hero';
import { ProductCard } from '../../../shared/product-card/product-card';
import { ProductGallery } from '../../../shared/product-gallery/product-gallery';
import { ProductViewer3d } from '../../../shared/product-viewer/product-viewer';
import { VideoPlayer } from '../../../shared/video-player/video-player';

type MediaView = '3d' | 'photos';
type PanelId = 'specs' | 'included';

/**
 * One product: the 3D view and the real pictures side by side behind a
 * switch, the copy and highlights, the quote button, the catalogue download,
 * the specification and delivery contents, its how-to videos and the rest of
 * its line. The line and slug come from the URL as inputs.
 */
@Component({
  selector: 'app-product',
  imports: [RouterLink, PageHero, ProductGallery, ProductViewer3d, VideoPlayer, ProductCard, CtaBand],
  templateUrl: './product.html',
  styleUrl: './product.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductPage {
  private readonly quotes = inject(QuoteService);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  readonly line = input.required<string>();
  readonly slug = input.required<string>();

  protected readonly catalogue = NU_CATALOGUE;

  protected readonly item = computed(() => {
    const item = findItem(this.slug());
    return item && item.line === this.line() ? item : null;
  });

  protected readonly lineInfo = computed(() => {
    const item = this.item();
    return item ? catalogLine(item.line as CatalogLineId) : null;
  });

  /** WhatsApp with "I'm interested in <this product>" and the page link typed in. */
  protected readonly whatsapp = computed(() => {
    const item = this.item();
    return item ? whatsappLink(productEnquiry(item.name, itemPath(item))) : null;
  });

  /** The 3D product entry, for devices that have one. */
  protected readonly device = computed(() => {
    const id = this.item()?.device;
    return id ? (NU_PRODUCTS.find((product) => product.id === id) ?? null) : null;
  });

  protected readonly specGroups = computed(() => this.device()?.specGroups ?? this.item()?.specGroups ?? []);
  protected readonly included = computed(() => this.device()?.includedInBox ?? this.item()?.includedInBox ?? []);

  protected readonly videos = computed(() => {
    const ids = this.item()?.videos ?? [];
    return ids.map((id) => VIDEOS.find((video) => video.id === id)).filter((video) => !!video);
  });

  protected readonly related = computed(() => {
    const item = this.item();
    if (!item) return [];
    // A device suggests the other devices of its line, then the tabs and spares for it.
    const pool =
      item.kind === 'device'
        ? [...CATALOG_ITEMS.filter((other) => other.line === item.line), ...accessoriesFor(item.line)]
        : CATALOG_ITEMS.filter((other) => other.line === item.line);
    return pool.filter((other) => other.slug !== item.slug).slice(0, 4);
  });

  protected readonly view = signal<MediaView>('3d');
  protected readonly openPanel = signal<PanelId | null>('specs');

  constructor() {
    effect(() => {
      const item = this.item();
      // A product with a 3D model opens on it; the rest open on their photos.
      this.view.set(this.device() ? '3d' : 'photos');
      this.openPanel.set('specs');
      if (!item) {
        this.title.setTitle('Product not found — SPÜLBOY® India');
        return;
      }
      this.title.setTitle(`${item.name} — SPÜLBOY® India`);
      this.meta.updateTag({ name: 'description', content: `${item.tagline} ${item.summary}` });
    });
  }

  protected togglePanel(panel: PanelId): void {
    this.openPanel.update((current) => (current === panel ? null : panel));
  }

  protected requestQuote(): void {
    const item = this.item();
    if (item) this.quotes.open({ slug: item.slug, name: item.name });
  }
}
