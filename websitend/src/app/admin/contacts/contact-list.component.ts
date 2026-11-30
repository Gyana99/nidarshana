import { DatePipe, DecimalPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { Subject, catchError, debounceTime, distinctUntilChanged, map, merge, of, switchMap, tap } from 'rxjs';
import { IconComponent } from '../../shared/icon.component';
import { AdminApiService } from '../core/admin-api.service';
import { ContactEnquiry, ContactListMeta, ContactListQuery, ContactListResponse, apiErrorMessage } from '../core/admin.models';
import { ContactDetailModalComponent } from './contact-detail-modal.component';

type Result = { res: ContactListResponse } | { err: HttpErrorResponse };

@Component({
  selector: 'app-contact-list',
  standalone: true,
  imports: [DatePipe, DecimalPipe, IconComponent, ContactDetailModalComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact-list.component.html',
  styleUrl: './contact-list.component.scss',
})
export class ContactListComponent {
  private api = inject(AdminApiService);

  readonly pageSizes = [10, 25, 50, 100];
  readonly dateFormat = 'dd MMM yyyy, hh:mm a';

  query = signal<ContactListQuery>({ search: '', from: '', to: '', page: 1, perPage: 10 });
  searchText = signal('');
  loading = signal(true);
  error = signal('');
  rows = signal<ContactEnquiry[]>([]);
  meta = signal<ContactListMeta | null>(null);
  selectedId = signal<number | null>(null);

  readonly hasFilters = computed(() => {
    const q = this.query();
    return !!(q.search || q.from || q.to);
  });

  /** Up to 5 page numbers around the current page. */
  readonly pages = computed(() => {
    const m = this.meta();
    if (!m) return [];
    const start = Math.max(1, Math.min(m.page - 2, m.last_page - 4));
    const end = Math.min(m.last_page, start + 4);
    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  });

  private search$ = new Subject<string>();
  private reload$ = new Subject<void>();

  constructor() {
    this.search$
      .pipe(debounceTime(350), distinctUntilChanged(), takeUntilDestroyed())
      .subscribe((search) => this.patch({ search }));

    merge(toObservable(this.query), this.reload$.pipe(map(() => this.query())))
      .pipe(
        tap(() => {
          this.loading.set(true);
          this.error.set('');
        }),
        switchMap((q) =>
          this.api.contacts(q).pipe(
            map((res): Result => ({ res })),
            catchError((err: HttpErrorResponse) => of<Result>({ err })),
          ),
        ),
        takeUntilDestroyed(),
      )
      .subscribe((r) => {
        this.loading.set(false);
        if ('res' in r) {
          this.rows.set(r.res.data);
          this.meta.set(r.res.meta);
        } else if (r.err.status !== 401) {
          this.rows.set([]);
          this.error.set(apiErrorMessage(r.err, 'Unable to load enquiries. Please try again.'));
        }
      });
  }

  onSearch(value: string): void {
    this.searchText.set(value);
    this.search$.next(value.trim());
  }

  setFrom(value: string): void {
    this.patch({ from: value });
  }

  setTo(value: string): void {
    this.patch({ to: value });
  }

  setPageSize(value: string): void {
    this.patch({ perPage: Number(value) || 10 });
  }

  goTo(page: number): void {
    const m = this.meta();
    if (!m || page < 1 || page > m.last_page || page === m.page) return;
    this.query.update((q) => ({ ...q, page }));
  }

  clearFilters(): void {
    this.searchText.set('');
    this.search$.next('');
    this.query.update((q) => ({ ...q, search: '', from: '', to: '', page: 1 }));
  }

  retry(): void {
    this.reload$.next();
  }

  private patch(p: Partial<ContactListQuery>): void {
    this.query.update((q) => ({ ...q, page: 1, ...p }));
  }
}
