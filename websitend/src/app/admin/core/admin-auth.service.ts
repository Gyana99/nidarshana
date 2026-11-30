import { isPlatformBrowser } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { Observable, catchError, finalize, map, of, tap } from 'rxjs';
import { API_ENDPOINTS } from '../../constants/api-endpoints';
import { AdminProfile, AdminSession, ApiResponse } from './admin.models';

const STORAGE_KEY = 'ntpl.admin.session';

/**
 * Admin authentication state. The bearer token issued by the API is kept in sessionStorage
 * (cleared when the browser tab/session ends) and validated server-side on every request.
 */
@Injectable({ providedIn: 'root' })
export class AdminAuthService {
  private http = inject(HttpClient);
  private isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  private session = signal<AdminSession | null>(this.read());
  readonly admin = computed(() => this.session()?.admin ?? null);

  isLoggedIn(): boolean {
    const s = this.session();
    return !!s && new Date(s.expiresAt).getTime() > Date.now();
  }

  token(): string | null {
    return this.isLoggedIn() ? this.session()!.token : null;
  }

  authHeaders(): HttpHeaders {
    const t = this.token();
    return t ? new HttpHeaders({ Authorization: `Bearer ${t}` }) : new HttpHeaders();
  }

  login(username: string, password: string): Observable<AdminSession> {
    return this.http
      .post<ApiResponse<{ token: string; expires_at: string; admin: AdminProfile }>>(API_ENDPOINTS.ADMIN_LOGIN, {
        username,
        password,
      })
      .pipe(
        map((res) => ({ token: res.data.token, expiresAt: res.data.expires_at, admin: res.data.admin })),
        tap((s) => this.store(s)),
      );
  }

  /** Revokes the token on the server (best effort) and always clears local state. */
  logout(): Observable<void> {
    const headers = this.authHeaders();
    if (!this.token()) {
      this.clear();
      return of(undefined);
    }
    return this.http.post(API_ENDPOINTS.ADMIN_LOGOUT, {}, { headers }).pipe(
      map(() => undefined),
      catchError(() => of(undefined)),
      finalize(() => this.clear()),
    );
  }

  updateProfile(admin: AdminProfile): void {
    const s = this.session();
    if (s) this.store({ ...s, admin });
  }

  clear(): void {
    this.session.set(null);
    if (this.isBrowser) {
      try {
        sessionStorage.removeItem(STORAGE_KEY);
      } catch {
        /* storage unavailable */
      }
    }
  }

  private store(s: AdminSession): void {
    this.session.set(s);
    if (this.isBrowser) {
      try {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(s));
      } catch {
        /* storage unavailable: session lives in memory only */
      }
    }
  }

  private read(): AdminSession | null {
    if (!this.isBrowser) return null;
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      const s = raw ? (JSON.parse(raw) as AdminSession) : null;
      return s?.token && s.expiresAt && s.admin ? s : null;
    } catch {
      return null;
    }
  }
}
