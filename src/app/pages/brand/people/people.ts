import { ChangeDetectionStrategy, Component } from '@angular/core';

import { PEOPLE } from '../../../core/data/brand.data';
import { CtaBand } from '../../../shared/cta-band/cta-band';
import { PageHero } from '../../../shared/page-hero/page-hero';

/** Brand › People: the team profiles, with photo and role. */
@Component({
  selector: 'app-people',
  imports: [PageHero, CtaBand],
  templateUrl: './people.html',
  styleUrl: '../brand.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PeoplePage {
  protected readonly people = PEOPLE;

  protected initials(name: string): string {
    return name
      .split(/\s+/)
      .filter((part) => /^\p{L}/u.test(part))
      .slice(0, 2)
      .map((part) => part[0])
      .join('')
      .toUpperCase();
  }
}
