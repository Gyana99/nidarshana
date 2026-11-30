import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IconComponent } from '../../shared/icon.component';

/** Placeholder only — the job management module is planned for a future release. */
@Component({
  selector: 'app-add-job-details',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h2 class="adm-page-title">Add Job Details</h2>
    <section class="adm-card soon">
      <app-icon name="briefcase" />
      <p>This module will be available in a future update.</p>
    </section>
  `,
  styles: `
    .soon {
      margin-top: 1.25rem;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.75rem;
      padding: 3.5rem 1.25rem;
      text-align: center;
      app-icon {
        font-size: 2.6rem;
        color: var(--orange);
      }
      p {
        margin: 0;
        color: var(--adm-muted);
        font-weight: 600;
      }
    }
  `,
})
export class AddJobDetailsComponent {}
