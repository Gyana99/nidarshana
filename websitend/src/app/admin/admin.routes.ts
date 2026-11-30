import { Routes } from '@angular/router';
import { AdminRootComponent } from './admin-root.component';
import { adminAuthGuard, adminGuestGuard } from './core/admin.guards';

/**
 * /admin area. New modules (e.g. job management) are added as children of the layout route
 * and as an entry in AdminLayoutComponent.nav.
 */
export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    component: AdminRootComponent,
    children: [
      {
        path: 'login',
        canActivate: [adminGuestGuard],
        title: 'Admin Login | Nidarshan Technoproject',
        loadComponent: () => import('./login/admin-login.component').then((m) => m.AdminLoginComponent),
      },
      {
        path: '',
        canActivate: [adminAuthGuard],
        canActivateChild: [adminAuthGuard],
        loadComponent: () => import('./layout/admin-layout.component').then((m) => m.AdminLayoutComponent),
        children: [
          { path: '', pathMatch: 'full', redirectTo: 'contacts' },
          {
            path: 'contacts',
            title: 'Contact Details | NTPL Admin',
            data: { heading: 'Contact Details' },
            loadComponent: () => import('./contacts/contact-list.component').then((m) => m.ContactListComponent),
          },
          {
            path: 'job-details',
            title: 'Add Job Details | NTPL Admin',
            data: { heading: 'Add Job Details' },
            loadComponent: () => import('./jobs/add-job-details.component').then((m) => m.AddJobDetailsComponent),
          },
          { path: '**', redirectTo: 'contacts' },
        ],
      },
    ],
  },
];
