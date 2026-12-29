import { ChangeDetectionStrategy, Component } from '@angular/core';

import { FAQ_GROUPS } from '../../../core/data/info.data';
import { NU_CLEANING_STEPS } from '../../../core/data/nu-products.data';
import { CtaBand } from '../../../shared/cta-band/cta-band';
import { PageHero } from '../../../shared/page-hero/page-hero';

/** Info › FAQ: use, installation, care and ordering, each answer a native disclosure. */
@Component({
  selector: 'app-faq',
  imports: [PageHero, CtaBand],
  templateUrl: './faq.html',
  styleUrl: '../info.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FaqPage {
  protected readonly groups = FAQ_GROUPS;
  protected readonly steps = NU_CLEANING_STEPS;
}
