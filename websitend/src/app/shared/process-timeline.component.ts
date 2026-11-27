import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PROCESS } from '../data/company';
import { RevealDirective } from './reveal.directive';

/** Horizontal timeline on desktop, vertical on mobile. */
@Component({
  selector: 'app-process-timeline',
  standalone: true,
  imports: [RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ol class="tl">
      @for (step of steps; track step.title; let i = $index) {
        <li class="tl__step" appReveal [revealDelay]="i * 110">
          <span class="tl__num">{{ '0' + (i + 1) }}</span>
          <div>
            <h3>{{ step.title }}</h3>
            <p>{{ step.text }}</p>
          </div>
        </li>
      }
    </ol>
  `,
  styles: `
    @use 'tokens' as *;
    .tl {
      list-style: none;
      padding: 0;
      margin: 0;
      display: grid;
      gap: 0;
      position: relative;
      @include up($bp-lg) {
        grid-template-columns: repeat(5, 1fr);
        gap: 1.5rem;
        &::before {
          content: '';
          position: absolute;
          top: 36px;
          left: 36px;
          right: 10%;
          height: 2px;
          background: repeating-linear-gradient(90deg, var(--orange) 0 10px, transparent 10px 18px);
        }
      }
    }
    .tl__step {
      position: relative;
      display: flex;
      gap: 1.25rem;
      padding-bottom: 2rem;
      @include down($bp-lg) {
        &:not(:last-child)::before {
          content: '';
          position: absolute;
          left: 35px;
          top: 72px;
          bottom: 0;
          width: 2px;
          background: repeating-linear-gradient(180deg, var(--orange) 0 10px, transparent 10px 18px);
        }
      }
      @include up($bp-lg) {
        flex-direction: column;
        padding-bottom: 0;
      }
    }
    .tl__num {
      position: relative;
      z-index: 1;
      flex-shrink: 0;
      width: 72px;
      height: 72px;
      display: grid;
      place-items: center;
      border-radius: 50%;
      background: var(--navy);
      color: #fff;
      font-family: $font-display;
      font-weight: 800;
      font-size: 1.35rem;
      box-shadow: 0 0 0 8px var(--ivory);
      transition:
        background 0.3s,
        transform 0.3s var(--ease);
    }
    .tl__step:hover .tl__num {
      background: var(--orange);
      transform: scale(1.06);
    }
    h3 {
      font-size: 1.15rem;
      margin: 0.75rem 0 0.4rem;
      @include up($bp-lg) {
        margin-top: 0.5rem;
      }
    }
    p {
      color: var(--muted);
      font-size: 0.95rem;
      margin: 0;
    }
  `,
})
export class ProcessTimelineComponent {
  readonly steps = PROCESS;
}
