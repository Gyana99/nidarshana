import { Routes } from '@angular/router';

/** All pages are lazy-loaded standalone components. Keep in sync with prerender-routes.txt + sitemap.xml. */
export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home/home.component').then((m) => m.HomeComponent) },
  { path: 'about-us', loadComponent: () => import('./pages/about/about.component').then((m) => m.AboutComponent) },
  { path: 'services', loadComponent: () => import('./pages/services/services.component').then((m) => m.ServicesComponent) },
  {
    path: 'services/:slug',
    loadComponent: () => import('./pages/service-detail/service-detail.component').then((m) => m.ServiceDetailComponent),
  },
  { path: 'projects', loadComponent: () => import('./pages/projects/projects.component').then((m) => m.ProjectsComponent) },
  {
    path: 'projects/:slug',
    loadComponent: () => import('./pages/project-detail/project-detail.component').then((m) => m.ProjectDetailComponent),
  },
  {
    path: 'infrastructure',
    loadComponent: () => import('./pages/infrastructure/infrastructure.component').then((m) => m.InfrastructureComponent),
  },
  { path: 'contact-us', loadComponent: () => import('./pages/contact/contact.component').then((m) => m.ContactComponent) },
  {
    path: 'privacy-policy',
    loadComponent: () => import('./pages/privacy/privacy.component').then((m) => m.PrivacyComponent),
  },
  // Admin panel (client-rendered, protected). Not listed in the sitemap.
  { path: 'admin', loadChildren: () => import('./admin/admin.routes').then((m) => m.ADMIN_ROUTES) },
  { path: '404', loadComponent: () => import('./pages/not-found/not-found.component').then((m) => m.NotFoundComponent) },
  // Legacy URLs from the previous site
  { path: 'career', redirectTo: 'contact-us' },
  { path: 'home', redirectTo: '' },
  { path: '**', loadComponent: () => import('./pages/not-found/not-found.component').then((m) => m.NotFoundComponent) },
];
