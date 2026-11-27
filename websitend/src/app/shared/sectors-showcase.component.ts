import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { SECTORS } from '../data/sectors';
import { IconComponent } from './icon.component';
import { PictureComponent } from './picture.component';
import { RevealDirective } from './reveal.directive';

/** "From blueprint to built" — the company's own concept-sketch → completed-work visuals, by sector. */
@Component({
  selector: 'app-sectors-showcase',
  standalone: true,
  imports: [IconComponent, PictureComponent, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="ss" appReveal>
      <div class="ss__tabs" role="tablist" aria-label="Sectors">
        @for (s of sectors; track s.slug; let i = $index) {
          <button
            type="button"
            role="tab"
            [id]="'sector-tab-' + i"
            [attr.aria-selected]="i === active()"
            [attr.aria-controls]="'sector-panel'"
            [attr.tabindex]="i === active() ? 0 : -1"
            [class.is-active]="i === active()"
            (click)="active.set(i)"
            (keydown)="onKey($event, i)"
          >
            <app-icon [name]="s.icon" />
            <span>{{ s.title }}</span>
          </button>
        }
      </div>

      <div class="ss__panel" id="sector-panel" role="tabpanel" [attr.aria-labelledby]="'sector-tab-' + active()">
        @for (s of sectors; track s.slug; let i = $index) {
          @if (i === active()) {
            <figure class="ss__figure" [style.aspect-ratio]="s.split.ratio">
              <app-picture [image]="s.split" sizes="(min-width: 1240px) 1180px, 100vw" />
              <span class="ss__tag ss__tag--l">Concept</span>
              <span class="ss__tag ss__tag--r">Reality</span>
              <figcaption>
                <strong>{{ s.title }}</strong>
                @if (s.client) {
                  <span>Client: {{ s.client }}</span>
                }
              </figcaption>
            </figure>
          }
        }
      </div>
    </div>
  `,
  styles: `
    @use 'tokens' as *;
    .ss__tabs {
      /* grid at every size: all five sectors visible, no sideways scroll */
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0.5rem;
      margin-bottom: 1.25rem;
      @include up($bp-md) {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }
      @include up($bp-lg) {
        grid-template-columns: repeat(5, minmax(0, 1fr));
      }
      /* odd item out on phones spans the full row */
      @include down($bp-md) {
        button:last-child:nth-child(odd) {
          grid-column: 1 / -1;
        }
      }
      button {
        min-width: 0;
        display: flex;
        align-items: center;
        gap: 0.6rem;
        padding: 0.9rem 1.1rem;
        border: 1px solid rgba(255, 255, 255, 0.15);
        border-radius: $radius-sm;
        background: rgba(255, 255, 255, 0.04);
        color: rgba(255, 255, 255, 0.78);
        font-family: $font-display;
        font-weight: 600;
        font-size: 0.88rem;
        text-align: left;
        line-height: 1.25;
        cursor: pointer;
        transition: all 0.3s var(--ease);
        @include down($bp-md) {
          gap: 0.45rem;
          padding: 0.7rem 0.75rem;
          font-size: 0.8rem;
        }
        app-icon {
          color: var(--orange);
          font-size: 1.3rem;
        }
        &:hover {
          border-color: rgba(255, 255, 255, 0.4);
          color: #fff;
        }
        &.is-active {
          background: var(--orange);
          border-color: var(--orange);
          color: #fff;
          app-icon {
            color: #fff;
          }
        }
      }
    }
    .ss__figure {
      position: relative;
      margin: 0;
      border-radius: $radius-lg;
      overflow: hidden;
      background: #fff;

      animation: ss-in 0.6s var(--ease);
      box-shadow: var(--shadow-lg);
      app-picture {
        height: 100%;
      }
      @include down($bp-md) {
        aspect-ratio: auto !important;
        app-picture {
          aspect-ratio: 4 / 3;
          height: auto;
        }
      }
    }
    @keyframes ss-in {
      from {
        opacity: 0;
        transform: scale(0.985);
      }
    }
    .ss__tag {
      position: absolute;
      top: 1rem;
      padding: 0.35rem 0.85rem;
      font-size: 0.72rem;
      font-weight: 800;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      border-radius: 4px;
      @include down($bp-md) {
        top: 0.6rem;
        font-size: 0.72rem;
        padding: 0.3rem 0.6rem;
      }
      &--l {
        left: 1rem;
        background: var(--navy);
        color: #fff;
      }
      &--r {
        right: 1rem;
        background: var(--orange);
        color: #fff;
      }
    }
    figcaption {
      @include down($bp-md) {
        position: static !important;
        padding: 0.9rem 1rem !important;
        background: var(--navy-700) !important;
      }
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 0.5rem 1rem;
      padding: 2.5rem 1.25rem 1rem;
      background: linear-gradient(to top, rgba(14, 29, 45, 0.9), transparent);
      color: #fff;
      strong {
        font-family: $font-display;
        font-size: 1.1rem;
      }
      span {
        font-size: 0.8rem;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        color: rgba(255, 255, 255, 0.8);
        align-self: center;
      }
    }
  `,
})
export class SectorsShowcaseComponent {
  readonly sectors = SECTORS;
  active = signal(0);
  current = computed(() => this.sectors[this.active()]);

  onKey(e: KeyboardEvent, i: number): void {
    const n = this.sectors.length;
    let next = -1;
    if (e.key === 'ArrowRight') next = (i + 1) % n;
    else if (e.key === 'ArrowLeft') next = (i - 1 + n) % n;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = n - 1;
    if (next < 0) return;
    e.preventDefault();
    this.active.set(next);
    (document.getElementById('sector-tab-' + next) as HTMLElement | null)?.focus();
  }
}
