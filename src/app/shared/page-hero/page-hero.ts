import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface Crumb {
  label: string;
  /** Omitted for the current page, which is the last crumb. */
  path?: string;
}

/**
 * The band at the top of every inner page: breadcrumbs, the orange eyebrow,
 * the condensed title and a lead paragraph. Projected content (buttons) sits
 * under the lead.
 */
@Component({
  selector: 'app-page-hero',
  imports: [RouterLink],
  templateUrl: './page-hero.html',
  styleUrl: './page-hero.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PageHero {
  readonly eyebrow = input('');
  readonly title = input.required<string>();
  readonly lead = input('');
  readonly crumbs = input<Crumb[]>([]);
}
