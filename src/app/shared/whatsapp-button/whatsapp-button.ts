import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs/operators';

import { findItem, itemPath } from '../../core/data/catalog.data';
import { generalEnquiry, productEnquiry, whatsappLink } from '../../core/data/whatsapp';

/**
 * The round WhatsApp button that floats over every page.
 *
 * One tap opens a chat with the dedicated number with a query already typed:
 * on a product page it names that product and links to it, everywhere else it
 * is a general enquiry. The visitor only has to press Send.
 */
@Component({
  selector: 'app-whatsapp-button',
  templateUrl: './whatsapp-button.html',
  styleUrl: './whatsapp-button.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WhatsappButton {
  private readonly router = inject(Router);

  private readonly url = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );

  /** The product of the current page, when it is a product page. */
  private readonly product = computed(() => {
    const match = /^\/shop\/([a-z0-9-]+)\/([a-z0-9-]+)/.exec(this.url());
    const item = match ? findItem(match[2]) : undefined;
    return item && item.line === match![1] ? item : null;
  });

  protected readonly href = computed(() => {
    const item = this.product();
    return whatsappLink(item ? productEnquiry(item.name, itemPath(item)) : generalEnquiry());
  });

  protected readonly label = computed(() => {
    const item = this.product();
    return item ? `Ask about the ${item.name} on WhatsApp` : 'Chat with us on WhatsApp';
  });
}
