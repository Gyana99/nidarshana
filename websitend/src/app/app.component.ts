import { Location } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { FooterComponent } from './shared/footer/footer.component';
import { HeaderComponent } from './shared/header/header.component';
import { WhatsappFabComponent } from './shared/whatsapp-fab.component';

const isAdminUrl = (url: string) => /^\/admin(\/|\?|$)/.test(url);

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent, WhatsappFabComponent],
  template: `
    @if (isAdmin()) {
      <!-- Admin panel has its own layout (sidebar + header) -->
      <router-outlet />
    } @else {
      <a class="skip-link" href="#main">Skip to main content</a>
      <app-header />
      <main id="main" tabindex="-1">
        <router-outlet />
      </main>
      <app-footer />
      <app-whatsapp-fab />
    }
  `,
  styles: `
    main {
      display: block;
      outline: none;
    }
  `,
})
export class AppComponent {
  /** Read from the URL up front so server (prerender) and browser agree before routing finishes. */
  isAdmin = signal(isAdminUrl(inject(Location).path()));

  constructor() {
    inject(Router)
      .events.pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => this.isAdmin.set(isAdminUrl(e.urlAfterRedirects)));
  }
}
