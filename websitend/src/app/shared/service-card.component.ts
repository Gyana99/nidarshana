import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Service } from '../core/models';
import { IconComponent } from './icon.component';

@Component({
  selector: 'app-service-card',
  standalone: true,
  imports: [RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="card">
      <span class="card__num" aria-hidden="true">{{ index() < 9 ? '0' : '' }}{{ index() + 1 }}</span>
      <div class="card__icon"><app-icon [name]="service().icon" [stroke]="1.6" /></div>
      <h3>
        <a [routerLink]="['/services', service().slug]" class="card__link">{{ service().title }}</a>
      </h3>
      <p>{{ service().short }}</p>
      <span class="link-arrow">Learn More <app-icon name="arrow" /></span>
    </article>
  `,
  styles: `
    @use 'tokens' as *;
    :host {
      display: block;
      height: 100%;
    }
    .card {
      position: relative;
      height: 100%;
      display: flex;
      flex-direction: column;
      padding: 2.25rem 2rem 2rem;
      background: #fff;
      border-radius: $radius;
      box-shadow: var(--shadow-sm);
      border: 1px solid rgba(20, 40, 61, 0.07);
      overflow: hidden;
      isolation: isolate;
      transition:
        transform 0.45s var(--ease),
        box-shadow 0.45s var(--ease);
      &::before {
        content: '';
        position: absolute;
        inset: auto 0 0 0;
        height: 0;
        background: var(--navy);
        z-index: -1;
        transition: height 0.5s var(--ease);
      }
      &::after {
        content: '';
        position: absolute;
        left: 0;
        top: 0;
        height: 4px;
        width: 100%;
        background: var(--orange);
        transform: scaleX(0.18);
        transform-origin: left;
        transition: transform 0.5s var(--ease);
      }
      &:hover,
      &:focus-within {
        transform: translateY(-8px);
        box-shadow: var(--shadow-lg);
        &::before {
          height: 100%;
        }
        &::after {
          transform: scaleX(1);
        }
        h3,
        .link-arrow {
          color: #fff;
        }
        p {
          color: rgba(255, 255, 255, 0.75);
        }
        .card__icon {
          background: var(--orange);
          color: #fff;
        }
        .card__num {
          color: rgba(255, 255, 255, 0.08);
        }
      }
    }
    .card__num {
      position: absolute;
      top: 0.75rem;
      right: 1.25rem;
      font-family: $font-display;
      font-weight: 800;
      font-size: 4.2rem;
      line-height: 1;
      color: rgba(20, 40, 61, 0.06);
      transition: color 0.4s;
    }
    .card__icon {
      width: 64px;
      height: 64px;
      display: grid;
      place-items: center;
      border-radius: $radius;
      background: rgba(244, 123, 32, 0.1);
      color: var(--orange);
      margin-bottom: 1.5rem;
      font-size: 2rem;
      transition:
        background 0.4s,
        color 0.4s;
    }
    h3 {
      transition: color 0.4s;
    }
    .card__link::after {
      content: '';
      position: absolute;
      inset: 0;
    }
    p {
      color: var(--muted);
      flex: 1;
      transition: color 0.4s;
    }
    .link-arrow {
      transition: color 0.4s;
    }
  `,
})
export class ServiceCardComponent {
  service = input.required<Service>();
  index = input(0);
}
