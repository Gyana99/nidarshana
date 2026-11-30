import { isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnDestroy, PLATFORM_ID, ViewEncapsulation, inject } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { RouterOutlet } from '@angular/router';

/**
 * Root of the /admin area.
 *
 * The public site is prerendered and hydrated. Admin pages are client-only: the prerendered
 * admin shell contains just a loading placeholder and `ngSkipHydration` makes Angular render
 * this subtree fresh in the browser (see public/.htaccess for the /admin/* rewrite).
 *
 * Shared admin styles live here (unencapsulated, all scoped under `.adm`) so they are only
 * downloaded with the lazy admin chunk and never affect the public website.
 */
@Component({
  selector: 'app-admin-root',
  standalone: true,
  imports: [RouterOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: { ngSkipHydration: 'true', class: 'adm' },
  template: `
    @if (isBrowser) {
      <router-outlet />
    } @else {
      <div class="adm-boot" role="status"><span class="adm-spinner adm-spinner--lg"></span>Loading admin panel…</div>
    }
  `,
  styleUrl: './admin-root.component.scss',
})
export class AdminRootComponent implements OnDestroy {
  readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private meta = inject(Meta);

  constructor() {
    this.meta.updateTag({ name: 'robots', content: 'noindex, nofollow' }, 'name="robots"');
  }

  ngOnDestroy(): void {
    this.meta.removeTag('name="robots"');
  }
}
