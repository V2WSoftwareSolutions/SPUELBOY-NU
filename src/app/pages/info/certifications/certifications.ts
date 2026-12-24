import { ChangeDetectionStrategy, Component } from '@angular/core';

import { CERTIFICATES } from '../../../core/data/info.data';
import { CtaBand } from '../../../shared/cta-band/cta-band';
import { PageHero } from '../../../shared/page-hero/page-hero';

/** Info › Certifications: quality standards and hygiene tests. */
@Component({
  selector: 'app-certifications',
  imports: [PageHero, CtaBand],
  templateUrl: './certifications.html',
  styleUrl: '../info.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CertificationsPage {
  protected readonly quality = CERTIFICATES.filter((cert) => cert.group === 'quality');
  protected readonly hygiene = CERTIFICATES.filter((cert) => cert.group === 'hygiene');
}
