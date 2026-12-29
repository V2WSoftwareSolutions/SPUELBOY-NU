import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { NU_COMPANY, NU_OFFICES } from '../../core/data/nu-products.data';
import { NAVIGATION } from '../../core/data/navigation.data';

/**
 * The site-wide footer: the lock-up and claim, the four menus as link
 * columns, and both offices — SPÜLBOY® India first, the manufacturer second.
 * The contact form itself lives on the Contact Us page.
 */
@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  protected readonly company = NU_COMPANY;
  protected readonly offices = NU_OFFICES;
  protected readonly menus = NAVIGATION.filter((group) => group.children.length);
  protected readonly year = new Date().getFullYear();
}
