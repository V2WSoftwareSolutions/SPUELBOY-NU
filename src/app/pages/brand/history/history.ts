import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { HISTORY_FACTS, HISTORY_INTRO, MILESTONES, QUALITY_PROMISES } from '../../../core/data/brand.data';
import { CtaBand } from '../../../shared/cta-band/cta-band';
import { PageHero } from '../../../shared/page-hero/page-hero';

/** Brand › Company history: the facts, the milestones and what makes it typical SPÜLBOY®. */
@Component({
  selector: 'app-history',
  imports: [RouterLink, PageHero, CtaBand],
  templateUrl: './history.html',
  styleUrl: '../brand.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HistoryPage {
  protected readonly intro = HISTORY_INTRO;
  protected readonly facts = HISTORY_FACTS;
  protected readonly milestones = MILESTONES;
  protected readonly promises = QUALITY_PROMISES;
}
