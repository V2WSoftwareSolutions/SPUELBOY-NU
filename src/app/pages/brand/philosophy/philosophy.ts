import { ChangeDetectionStrategy, Component } from '@angular/core';

import { PHILOSOPHY_INTRO, PILLARS } from '../../../core/data/brand.data';
import { CtaBand } from '../../../shared/cta-band/cta-band';
import { PageHero } from '../../../shared/page-hero/page-hero';

/** Brand › Philosophy: vision, innovation, hygiene and sustainability. */
@Component({
  selector: 'app-philosophy',
  imports: [PageHero, CtaBand],
  templateUrl: './philosophy.html',
  styleUrl: '../brand.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PhilosophyPage {
  protected readonly intro = PHILOSOPHY_INTRO;
  protected readonly pillars = PILLARS;
}
