import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { NU_OFFICES } from '../../core/data/nu-products.data';
import { QuoteService } from '../../core/services/quote.service';

/**
 * The closing band of most pages: one line of copy, then the three ways to
 * get a price — the quote form, WhatsApp and the phone.
 */
@Component({
  selector: 'app-cta-band',
  imports: [RouterLink],
  templateUrl: './cta-band.html',
  styleUrl: './cta-band.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CtaBand {
  private readonly quotes = inject(QuoteService);

  readonly title = input('Find the right SPÜLBOY® for your bar');
  readonly text = input('Tell us what you pour and how many glasses you wash — we reply with advice and a quote within one working day.');

  protected readonly office = NU_OFFICES.find((office) => office.id === 'india') ?? NU_OFFICES[0];
  protected readonly whatsapp = this.office.links?.find((link) => link.kind === 'whatsapp')?.href ?? null;

  protected requestQuote(): void {
    this.quotes.open(null);
  }
}
