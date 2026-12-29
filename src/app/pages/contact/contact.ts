import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';

import { NU_OFFICES } from '../../core/data/nu-products.data';
import { PageHero } from '../../shared/page-hero/page-hero';
import { ContactForm } from './contact-form/contact-form';

/** Contact Us: the enquiry form, the India office with phone, WhatsApp and map, and the manufacturer. */
@Component({
  selector: 'app-contact',
  imports: [PageHero, ContactForm],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactPage {
  private readonly sanitizer = inject(DomSanitizer);

  protected readonly india = NU_OFFICES.find((office) => office.id === 'india') ?? NU_OFFICES[0];
  protected readonly germany = NU_OFFICES.find((office) => office.id === 'germany') ?? null;
  protected readonly whatsapp = this.india.links?.find((link) => link.kind === 'whatsapp')?.href ?? null;

  protected readonly emailUser = (this.india.email ?? '').split('@')[0];
  protected readonly emailDomain = (this.india.email ?? '').split('@')[1] ?? '';

  protected readonly mapQuery = 'Ganga Nagar, Bengaluru 560032, Karnataka, India';
  protected readonly mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(this.mapQuery)}`;
  // A fixed address from our own data — never visitor input.
  protected readonly mapEmbed = this.sanitizer.bypassSecurityTrustResourceUrl(
    `https://maps.google.com/maps?q=${encodeURIComponent(this.mapQuery)}&z=15&output=embed`,
  );
}
