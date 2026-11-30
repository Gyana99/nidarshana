import { environment } from '../../environments/environment';

/** Backend endpoints (Lumen API in /ntpl-api). Base URL is set per environment. */
export const API_ENDPOINTS = {
  CONTACT_US: `${environment.apiurl}contact-us`,
  /** Shared AES key expected by ntpl-api DecryptRequestMiddleware. */
  KEY: environment.key,

  // Admin panel (bearer-token protected, except login)
  ADMIN_LOGIN: `${environment.apiurl}admin/login`,
  ADMIN_LOGOUT: `${environment.apiurl}admin/logout`,
  ADMIN_PROFILE: `${environment.apiurl}admin/profile`,
  ADMIN_CONTACTS: `${environment.apiurl}admin/contacts`,
};
