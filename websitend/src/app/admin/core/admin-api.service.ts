import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, catchError, map, throwError } from 'rxjs';
import { API_ENDPOINTS } from '../../constants/api-endpoints';
import { AdminAuthService } from './admin-auth.service';
import { AdminProfile, ApiResponse, ContactEnquiry, ContactListQuery, ContactListResponse } from './admin.models';

/** Authenticated calls to the admin API. A 401 ends the session and returns to the login page. */
@Injectable({ providedIn: 'root' })
export class AdminApiService {
  private http = inject(HttpClient);
  private auth = inject(AdminAuthService);
  private router = inject(Router);

  profile(): Observable<AdminProfile> {
    return this.get<ApiResponse<AdminProfile>>(API_ENDPOINTS.ADMIN_PROFILE).pipe(map((r) => r.data));
  }

  contacts(q: ContactListQuery): Observable<ContactListResponse> {
    let params = new HttpParams().set('page', q.page).set('per_page', q.perPage);
    if (q.search.trim()) params = params.set('search', q.search.trim());
    if (q.from) params = params.set('from', q.from);
    if (q.to) params = params.set('to', q.to);
    return this.get<ContactListResponse>(API_ENDPOINTS.ADMIN_CONTACTS, params);
  }

  contact(id: number): Observable<ContactEnquiry> {
    return this.get<ApiResponse<ContactEnquiry>>(`${API_ENDPOINTS.ADMIN_CONTACTS}/${id}`).pipe(map((r) => r.data));
  }

  private get<T>(url: string, params?: HttpParams): Observable<T> {
    return this.http.get<T>(url, { headers: this.auth.authHeaders(), params }).pipe(
      catchError((err: HttpErrorResponse) => {
        if (err.status === 401) {
          this.auth.clear();
          this.router.navigate(['/admin/login'], { queryParams: { expired: 1 } });
        }
        return throwError(() => err);
      }),
    );
  }
}
