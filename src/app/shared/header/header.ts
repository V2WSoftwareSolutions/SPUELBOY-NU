import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, HostListener, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs/operators';

import { NAVIGATION } from '../../core/data/navigation.data';
import { NavGroup } from '../../core/models/site.model';
import { QuoteService } from '../../core/services/quote.service';

/**
 * Site header: the SPÜLBOY® lock-up, the four menus (Brand, Shop, Info,
 * Contact Us) and the quote button.
 *
 * On desktop each menu opens a drop-down on hover or on click (the trigger is
 * a real button, so keyboards get the same menu); below 1024px everything
 * collapses into one panel where the menus become an accordion. Any
 * navigation closes whatever is open.
 */
@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Header {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly router = inject(Router);
  private readonly quotes = inject(QuoteService);

  protected readonly groups = NAVIGATION;
  protected readonly menuOpen = signal(false);
  protected readonly openGroup = signal<NavGroup['id'] | null>(null);
  /** The menu whose section the current page belongs to. */
  protected readonly activeGroup = signal<NavGroup['id'] | null>(null);

  constructor() {
    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(inject(DestroyRef)),
      )
      .subscribe((event) => {
        this.closeAll();
        const section = event.urlAfterRedirects.split(/[/?#]/)[1] ?? '';
        this.activeGroup.set((this.groups.find((group) => group.id === section)?.id ?? null) as NavGroup['id'] | null);
      });
  }

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
    this.openGroup.set(null);
  }

  /**
   * A click toggles the drop-down — except right after hover opened it: the
   * mouse that clicks has just entered, so that click should keep it open.
   */
  protected toggleGroup(id: NavGroup['id']): void {
    const openedByHover = this.openedByHover;
    this.openedByHover = false;
    this.openGroup.update((current) => (current === id && !openedByHover ? null : id));
  }

  /** Hover opens a drop-down only where there is a mouse and the desktop bar. */
  protected hover(id: NavGroup['id'] | null): void {
    if (this.menuOpen()) return;
    if (typeof window === 'undefined' || !window.matchMedia('(hover: hover) and (min-width: 1024px)').matches) return;
    this.openedByHover = id !== null && this.openGroup() !== id;
    this.openGroup.set(id);
  }

  private openedByHover = false;

  protected requestQuote(): void {
    this.closeAll();
    this.quotes.open(null);
  }

  protected closeAll(): void {
    this.menuOpen.set(false);
    this.openGroup.set(null);
  }

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    this.closeAll();
  }

  @HostListener('document:click', ['$event'])
  protected onDocumentClick(event: MouseEvent): void {
    if (!this.host.nativeElement.contains(event.target as Node)) this.closeAll();
  }
}
