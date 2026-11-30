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
 * Talks to the Lumen API in `/ntpl-api` (POST {apiurl}contact-us) which expects an
 * AES-encrypted payload with { full_name, mobile_no, email, service, location, message }.
 * Each enquiry is stored in the `contact_us` table and listed in the admin panel.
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
      service: enquiry.service.trim(),
      location: enquiry.location.trim(),
      message: enquiry.message.trim(),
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
}
