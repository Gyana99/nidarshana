import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, HostListener, afterNextRender, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';
import { COMPANY } from '../../data/company';
import { IconComponent } from '../icon.component';

export const NAV_LINKS = [
  { label: 'Home', url: '/', exact: true },
  { label: 'About Us', url: '/about-us' },
  { label: 'Our Services', url: '/services' },
  { label: 'Projects', url: '/projects' },
  { label: 'Infrastructure & Team', url: '/infrastructure' },
  { label: 'Contact Us', url: '/contact-us' },
];

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  readonly links = NAV_LINKS;
  readonly company = COMPANY;
  scrolled = signal(false);
  menuOpen = signal(false);

  private doc = inject(DOCUMENT);

  constructor() {
    inject(Router)
      .events.pipe(
        filter((e) => e instanceof NavigationEnd),
        takeUntilDestroyed(inject(DestroyRef)),
      )
      .subscribe(() => this.closeMenu());
    afterNextRender(() => this.onScroll());
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set((this.doc.defaultView?.scrollY ?? 0) > 40);
  }

  @HostListener('document:keydown.escape')
  closeMenu(): void {
    if (!this.menuOpen()) return;
    this.menuOpen.set(false);
    this.doc.body.style.overflow = '';
  }

  toggleMenu(): void {
    const open = !this.menuOpen();
    this.menuOpen.set(open);
    this.doc.body.style.overflow = open ? 'hidden' : '';
  }
}
