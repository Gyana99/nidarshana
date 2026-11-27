import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { API_ENDPOINTS } from '../constants/api-endpoints';
import { EncryptionService } from '../services/encryption.service';

export interface Enquiry {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  location: string;
  message: string;
}

export interface EnquiryResult {
  ok: boolean;
  message: string;
}

/** Max length of the backend `message` column validator (ntpl-api: `max:1000`). */
export const BACKEND_MESSAGE_MAX = 1000;

/**
 * Integration layer for the contact form.
 *
 * Talks to the existing Lumen API in `/ntpl-api` (POST {apiurl}contact-us) which expects an
 * AES-encrypted payload with { full_name, mobile_no, email, message }. The redesigned form
 * also collects "service" and "project location"; until the API/DB gain those columns they
 * are prepended to `message` so nothing the visitor typed is lost.
 */
@Injectable({ providedIn: 'root' })
export class EnquiryService {
  private http = inject(HttpClient);
  private crypto = inject(EncryptionService);

  submit(enquiry: Enquiry): Observable<EnquiryResult> {
    const body = {
      full_name: enquiry.fullName.trim(),
      mobile_no: enquiry.phone.trim(),
      email: enquiry.email.trim(),
      message: EnquiryService.composeMessage(enquiry),
    };
    return this.http
      .post<{ status: boolean; message: unknown }>(API_ENDPOINTS.CONTACT_US, { data: this.crypto.encrypt(body) })
      .pipe(
        map((res) => ({
          ok: !!res?.status,
          message: typeof res?.message === 'string' ? res.message : 'Thank you — your enquiry has been received.',
        })),
      );
  }

  static composeMessage(e: Pick<Enquiry, 'service' | 'location' | 'message'>): string {
    const meta = [e.service && `Service: ${e.service}`, e.location && `Project location: ${e.location.trim()}`]
      .filter(Boolean)
      .join(' | ');
    return (meta ? `[${meta}]\n\n` : '') + e.message.trim();
  }
}
