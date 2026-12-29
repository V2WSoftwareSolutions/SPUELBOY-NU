import { ChangeDetectionStrategy, Component } from '@angular/core';

import { INDIA_VISION } from '../../../core/data/brand.data';
import { CtaBand } from '../../../shared/cta-band/cta-band';
import { PageHero } from '../../../shared/page-hero/page-hero';

/** Brand › India vision & mission: the goals for the Indian market. */
@Component({
  selector: 'app-india',
  imports: [PageHero, CtaBand],
  templateUrl: './india.html',
  styleUrl: '../brand.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IndiaPage {
  protected readonly india = INDIA_VISION;
}
