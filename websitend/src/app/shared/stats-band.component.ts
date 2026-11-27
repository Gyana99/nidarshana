import { ChangeDetectionStrategy, Component } from '@angular/core';
import { STATS } from '../data/company';
import { CountUpDirective } from './count-up.directive';
import { RevealDirective } from './reveal.directive';

@Component({
  selector: 'app-stats-band',
  standalone: true,
  imports: [CountUpDirective, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="stats blueprint-bg" aria-label="Nidarshan at a glance">
      <div class="container stats__grid">
        @for (s of stats; track s.label; let i = $index) {
          <div class="stat" appReveal [revealDelay]="i * 90">
            <p class="stat__value">
              <span [appCountUp]="s.value">{{ s.value }}</span><span class="stat__suffix">{{ s.suffix }}</span>
            </p>
            <p class="stat__label">{{ s.label }}</p>
            @if (s.note) {
              <p class="stat__note">{{ s.note }}</p>
            }
          </div>
        }
      </div>
    </section>
  `,
  styles: `
    @use 'tokens' as *;
    .stats {
      background-color: var(--navy);
      color: #fff;
      padding-block: clamp(3rem, 6vw, 4.5rem);
      position: relative;
      &::before {
        content: '';
        position: absolute;
        left: 0;
        top: 0;
        bottom: 0;
        width: 8px;
        background: var(--orange);
      }
    }
    .stats__grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 2rem 1.25rem;
      @include up($bp-lg) {
        grid-template-columns: repeat(4, 1fr);
      }
    }
    .stat {
      position: relative;
      padding-left: 1.25rem;
      border-left: 1px solid rgba(255, 255, 255, 0.15);
    }
    .stat__value {
      font-family: $font-display;
      font-weight: 800;
      font-size: clamp(2.6rem, 5vw, 3.8rem);
      line-height: 1;
      margin: 0 0 0.5rem;
      color: #fff;
    }
    .stat__suffix {
      color: var(--orange);
    }
    .stat__label {
      font-family: $font-display;
      font-weight: 700;
      font-size: 1rem;
      color: #fff;
      margin: 0 0 0.25rem;
      letter-spacing: 0.02em;
    }
    .stat__note {
      margin: 0;
      font-size: 0.82rem;
      color: rgba(255, 255, 255, 0.6);
      line-height: 1.5;
    }
  `,
})
export class StatsBandComponent {
  readonly stats = STATS;
}
