export interface AdminProfile {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string | null;
  last_login_at: string | null;
}

export interface AdminSession {
  token: string;
  expiresAt: string;
  admin: AdminProfile;
}

export interface ContactEnquiry {
  id: number;
  sl_no?: number;
  name: string;
  email: string;
  phone: string;
  service: string | null;
  location: string | null;
  created_at: string;
  message_preview?: string;
  message?: string;
}

export interface ContactListMeta {
  total: number;
  overall_total: number;
  page: number;
  per_page: number;
  last_page: number;
  from: number;
  to: number;
}

export interface ContactListQuery {
  search: string;
  from: string;
  to: string;
  page: number;
  perPage: number;
}

export interface ApiResponse<T> {
  status: boolean;
  message?: string;
  data: T;
}

export interface ContactListResponse extends ApiResponse<ContactEnquiry[]> {
  meta: ContactListMeta;
}

/** Turns an HttpErrorResponse-like value into a user-facing message. */
export function apiErrorMessage(err: { status?: number; error?: { message?: unknown } }, fallback: string): string {
  if (err?.status === 0) return 'Unable to reach the server. Please check your connection and try again.';
  const msg = err?.error?.message;
  return typeof msg === 'string' && msg ? msg : fallback;
}
