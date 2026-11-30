import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { IconComponent } from '../../shared/icon.component';
import { AdminApiService } from '../core/admin-api.service';
import { ContactEnquiry, apiErrorMessage } from '../core/admin.models';

/** Read-only "View Details" dialog for a single enquiry (native <dialog>: focus trap + Esc). */
@Component({
  selector: 'app-contact-detail-modal',
  standalone: true,
  imports: [DatePipe, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <dialog #dlg class="dlg" aria-labelledby="dlg-title" (close)="closed.emit()" (click)="onBackdrop($event)">
      <div class="dlg__box">
        <header class="dlg__head">
          <h2 id="dlg-title">Enquiry Details</h2>
          <button type="button" class="adm-icon-btn" (click)="dlg.close()" aria-label="Close"><app-icon name="close" /></button>
        </header>

        <div class="dlg__body">
          @if (loading()) {
            <div class="dlg__state" role="status"><span class="adm-spinner adm-spinner--lg"></span> Loading…</div>
          } @else if (error()) {
            <div class="adm-alert" role="alert"><app-icon name="alert" /> {{ error() }}</div>
          }
          @if (!loading() && !error() && contact()) {
            @let c = contact()!;
            <dl class="dlg__grid">
              <div><dt>Name</dt><dd>{{ c.name }}</dd></div>
              <div><dt>Submitted</dt><dd>{{ c.created_at | date: 'dd MMM yyyy, hh:mm a' }}</dd></div>
              <div><dt>Email ID</dt><dd><a [href]="'mailto:' + c.email">{{ c.email }}</a></dd></div>
              <div><dt>Phone Number</dt><dd><a [href]="'tel:' + c.phone">{{ c.phone }}</a></dd></div>
              <div><dt>Subject (Service)</dt><dd>{{ c.service || '—' }}</dd></div>
              <div><dt>Project Location</dt><dd>{{ c.location || '—' }}</dd></div>
            </dl>
            <h3 class="dlg__label">Message</h3>
            <p class="dlg__msg">{{ c.message }}</p>
          }
        </div>

        <footer class="dlg__foot">
          <button type="button" class="adm-btn adm-btn--ghost" (click)="dlg.close()">Close</button>
        </footer>
      </div>
    </dialog>
  `,
  styles: `
    .dlg {
      width: min(640px, calc(100vw - 2rem));
      max-height: calc(100vh - 2rem);
      padding: 0;
      border: 0;
      border-radius: 12px;
      box-shadow: var(--shadow-lg);
      color: var(--adm-text);
      &::backdrop {
        background: rgba(14, 29, 45, 0.55);
      }
    }
    .dlg__box {
      display: flex;
      flex-direction: column;
      max-height: calc(100vh - 2rem);
    }
    .dlg__head,
    .dlg__foot {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0.9rem 1.25rem;
      border-bottom: 1px solid var(--adm-border);
      h2 {
        margin: 0;
        font-size: 1.15rem;
      }
    }
    .dlg__foot {
      justify-content: flex-end;
      border-bottom: 0;
      border-top: 1px solid var(--adm-border);
    }
    .dlg__body {
      padding: 1.25rem;
      overflow-y: auto;
    }
    .dlg__state {
      display: flex;
      align-items: center;
      gap: 0.7rem;
      justify-content: center;
      padding: 2rem 0;
      color: var(--adm-muted);
    }
    .dlg__grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0.9rem 1.25rem;
      margin: 0 0 1.25rem;
      @media (max-width: 575.98px) {
        grid-template-columns: 1fr;
      }
      dt {
        font-size: 0.75rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: var(--adm-muted);
      }
      dd {
        margin: 0.1rem 0 0;
        font-weight: 600;
        color: var(--navy);
        overflow-wrap: anywhere;
      }
      a:hover {
        color: var(--orange-600);
        text-decoration: underline;
      }
    }
    .dlg__label {
      font-size: 0.75rem;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--adm-muted);
      margin: 0 0 0.35rem;
    }
    .dlg__msg {
      margin: 0;
      padding: 0.9rem 1rem;
      background: #f7f8fa;
      border: 1px solid var(--adm-border);
      border-radius: 8px;
      white-space: pre-wrap;
      overflow-wrap: anywhere;
    }
  `,
})
export class ContactDetailModalComponent implements AfterViewInit {
  private api = inject(AdminApiService);
  private destroyRef = inject(DestroyRef);

  contactId = input.required<number>();
  closed = output<void>();

  private dlg = viewChild.required<ElementRef<HTMLDialogElement>>('dlg');

  loading = signal(true);
  error = signal('');
  contact = signal<ContactEnquiry | null>(null);

  ngAfterViewInit(): void {
    this.dlg().nativeElement.showModal();
    this.api
      .contact(this.contactId())
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (c) => {
          this.contact.set(c);
          this.loading.set(false);
        },
        error: (err: HttpErrorResponse) => {
          this.error.set(apiErrorMessage(err, 'Unable to load this enquiry.'));
          this.loading.set(false);
        },
      });
  }

  /** Clicking the backdrop (the dialog element itself, outside the box) closes it. */
  onBackdrop(event: MouseEvent): void {
    if (event.target === this.dlg().nativeElement) this.dlg().nativeElement.close();
  }
}
