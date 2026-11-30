import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID, inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AdminAuthService } from './admin-auth.service';

/** Only admin-internal paths are accepted as a post-login redirect (no open redirects). */
export function safeAdminReturnUrl(url: unknown): string {
  return typeof url === 'string' && /^\/admin\/(?!login)[\w\-/?=&%.]*$/.test(url) ? url : '/admin/contacts';
}

/** Protects admin pages. On the server (prerender) the admin shell renders no content, so allow. */
export const adminAuthGuard: CanActivateFn = (_route, state) => {
  if (!isPlatformBrowser(inject(PLATFORM_ID))) return true;
  if (inject(AdminAuthService).isLoggedIn()) return true;
  return inject(Router).createUrlTree(['/admin/login'], { queryParams: { returnUrl: state.url } });
};

/** Sends already-authenticated admins from the login page to the panel. */
export const adminGuestGuard: CanActivateFn = (route) => {
  if (!isPlatformBrowser(inject(PLATFORM_ID))) return true;
  if (!inject(AdminAuthService).isLoggedIn()) return true;
  return inject(Router).parseUrl(safeAdminReturnUrl(route.queryParamMap.get('returnUrl')));
};
