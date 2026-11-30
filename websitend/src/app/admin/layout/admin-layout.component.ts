import { ChangeDetectionStrategy, Component, DestroyRef, HostListener, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRouteSnapshot, NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { IconName } from '../../core/models';
import { IconComponent } from '../../shared/icon.component';
import { AdminApiService } from '../core/admin-api.service';
import { AdminAuthService } from '../core/admin-auth.service';

interface NavItem {
  label: string;
  path: string;
  icon: IconName;
}

const COLLAPSE_KEY = 'ntpl.admin.sidebarCollapsed';
const MOBILE_QUERY = '(max-width: 991.98px)';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './admin-layout.component.html',
  styleUrl: './admin-layout.component.scss',
})
export class AdminLayoutComponent {
  private auth = inject(AdminAuthService);
  private api = inject(AdminApiService);
  private router = inject(Router);
  private destroyRef = inject(DestroyRef);

  /** Sidebar menu. Add future modules here (and as a child route in admin.routes.ts). */
  readonly nav: NavItem[] = [
    { label: 'Contact Details', path: '/admin/contacts', icon: 'mail' },
    { label: 'Add Job Details', path: '/admin/job-details', icon: 'briefcase' },
  ];

  readonly admin = this.auth.admin;
  readonly initials = computed(() =>
    (this.admin()?.name ?? 'A')
      .split(/\s+/)
      .map((w) => w[0])
      .join('')
      .slice(0, 2)
      .toUpperCase(),
  );

  heading = signal(this.currentHeading());
  collapsed = signal(this.readCollapsed());
  mobileOpen = signal(false);
  loggingOut = signal(false);

  constructor() {
    this.router.events
      .pipe(
        filter((e): e is NavigationEnd => e instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() => {
        this.heading.set(this.currentHeading());
        this.mobileOpen.set(false);
      });

    // Re-validate the session and refresh the displayed profile.
    this.api
      .profile()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({ next: (p) => this.auth.updateProfile(p), error: () => {} });
  }

  toggleSidebar(): void {
    if (window.matchMedia(MOBILE_QUERY).matches) {
      this.mobileOpen.update((v) => !v);
      return;
    }
    this.collapsed.update((v) => !v);
    try {
      localStorage.setItem(COLLAPSE_KEY, this.collapsed() ? '1' : '0');
    } catch {
      /* ignore */
    }
  }

  @HostListener('document:keydown.escape')
  closeMobile(): void {
    this.mobileOpen.set(false);
  }

  logout(): void {
    if (this.loggingOut()) return;
    this.loggingOut.set(true);
    this.auth.logout().subscribe(() => {
      this.loggingOut.set(false);
      this.router.navigate(['/admin/login']);
    });
  }

  /** Heading of the deepest active route (child snapshots may not exist yet while this layout is created). */
  private currentHeading(): string {
    let r: ActivatedRouteSnapshot | null = this.router.routerState.snapshot.root;
    let heading = '';
    while (r) {
      heading = (r.data?.['heading'] as string | undefined) ?? heading;
      r = r.firstChild;
    }
    return heading;
  }

  private readCollapsed(): boolean {
    try {
      return localStorage.getItem(COLLAPSE_KEY) === '1';
    } catch {
      return false;
    }
  }
}
