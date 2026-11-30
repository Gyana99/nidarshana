import { ChangeDetectionStrategy, Component, ElementRef, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { EnquiryService } from '../../core/enquiry.service';
import { COMPANY } from '../../data/company';
import { SERVICES } from '../../data/services';
import { IconComponent } from '../icon.component';

type Status = 'idle' | 'sending' | 'success' | 'error';

/** Keeps the composed backend message (service + location + text) under the API's 1000-char limit. */
export const MESSAGE_MAX = 800;

@Component({
  selector: 'app-contact-form',
  standalone: true,
  imports: [ReactiveFormsModule, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact-form.component.html',
  styleUrl: './contact-form.component.scss',
})
export class ContactFormComponent {
  private fb = inject(FormBuilder);
  private enquiries = inject(EnquiryService);
  private host = inject<ElementRef<HTMLElement>>(ElementRef);

  readonly services = [...SERVICES.map((s) => s.title), 'Other / Not sure yet'];
  readonly messageMax = MESSAGE_MAX;
  readonly company = COMPANY;

  status = signal<Status>('idle');
  feedback = signal('');

  form = this.fb.nonNullable.group({
    fullName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(150)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(150)]],
    phone: ['', [Validators.required, Validators.pattern(/^[0-9]{10,15}$/)]],
    service: [''],
    location: ['', [Validators.maxLength(120)]],
    message: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(MESSAGE_MAX)]],
    /** Honeypot — real visitors never see or fill this field. */
    website: [''],
  });

  invalid(name: 'fullName' | 'email' | 'phone' | 'location' | 'message'): boolean {
    const c = this.form.controls[name];
    return c.invalid && (c.touched || c.dirty);
  }

  digitsOnly(event: Event): void {
    const el = event.target as HTMLInputElement;
    const clean = el.value.replace(/\D/g, '').slice(0, 15);
    if (clean !== el.value) this.form.controls.phone.setValue(clean);
  }

  submit(): void {
    if (this.status() === 'sending') return;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.status.set('idle');
      // move focus to the first invalid control for keyboard / screen-reader users
      const ids = { fullName: 'f-name', email: 'f-email', phone: 'f-phone', location: 'f-location', message: 'f-message' };
      const first = (Object.keys(ids) as (keyof typeof ids)[]).find((k) => this.form.controls[k].invalid);
      if (first) this.host.nativeElement.querySelector<HTMLElement>('#' + ids[first])?.focus();
      return;
    }
    const { website, ...enquiry } = this.form.getRawValue();
    if (website) {
      // Bot submission: pretend success without sending anything.
      this.status.set('success');
      return;
    }

    this.status.set('sending');
    this.enquiries
      .submit(enquiry)
      .subscribe({
        next: (res) => {
          if (res.ok) {
            this.status.set('success');
            this.feedback.set('');
            this.form.reset();
          } else {
            this.fail(res.message);
          }
        },
        error: (err: HttpErrorResponse) => this.fail(this.describe(err)),
      });
  }

  reset(): void {
    this.status.set('idle');
  }

  private fail(message: string): void {
    this.feedback.set(message);
    this.status.set('error');
  }

  private describe(err: HttpErrorResponse): string {
    if (err.status === 0) return 'We could not reach our server. Please check your connection and try again.';
    if (err.status === 422) return 'Some details were not accepted. Please review the form and try again.';
    if (err.status === 429) return 'Too many enquiries were sent from your network. Please try again in a few minutes.';
    return 'Something went wrong while sending your enquiry. Please try again shortly.';
  }
}
