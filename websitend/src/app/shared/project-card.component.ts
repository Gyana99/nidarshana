import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Project } from '../core/models';
import { IconComponent } from './icon.component';
import { PictureComponent } from './picture.component';

/** Portfolio card. Projects without a photograph get a branded blueprint tile instead of a stock image. */
@Component({
  selector: 'app-project-card',
  standalone: true,
  imports: [RouterLink, IconComponent, PictureComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="pc" [class.pc--large]="large()">
      <div class="pc__media">
        @if (project().image; as img) {
          <app-picture [image]="img" sizes="(min-width: 992px) 33vw, (min-width: 768px) 50vw, 100vw" />
        } @else {
          <div class="pc__tile blueprint-bg" aria-hidden="true">
            <app-icon [name]="project().icon" [stroke]="1.2" />
          </div>
        }
        <span class="pc__cat">{{ project().category }}</span>
      </div>
      <div class="pc__body">
        <p class="pc__loc"><app-icon name="pin" /> {{ project().location }}</p>
        <h3>
          <a [routerLink]="['/projects', project().slug]" class="pc__link">{{ project().name }}</a>
        </h3>
        <p class="pc__sum">{{ project().summary }}</p>
        <span class="link-arrow">View Project <app-icon name="arrow" /></span>
      </div>
    </article>
  `,
  styles: `
    @use 'tokens' as *;
    :host {
      display: block;
      height: 100%;
    }
    .pc {
      position: relative;
      height: 100%;
      display: flex;
      flex-direction: column;
      background: #fff;
      border-radius: $radius;
      overflow: hidden;
      box-shadow: var(--shadow-sm);
      border: 1px solid rgba(20, 40, 61, 0.07);
      transition:
        transform 0.45s var(--ease),
        box-shadow 0.45s var(--ease);
      &:hover,
      &:focus-within {
        transform: translateY(-6px);
        box-shadow: var(--shadow-lg);
        .pc__media app-picture,
        .pc__tile app-icon {
          transform: scale(1.07);
        }
        .pc__media::after {
          opacity: 1;
        }
      }
    }
    .pc__media {
      position: relative;
      aspect-ratio: 4 / 3;
      overflow: hidden;
      background: var(--navy);
      app-picture {
        transition: transform 0.8s var(--ease);
      }
      &::after {
        content: '';
        position: absolute;
        inset: 0;
        background: linear-gradient(to top, rgba(20, 40, 61, 0.6), transparent 60%);
        opacity: 0.4;
        transition: opacity 0.45s;
      }
    }
    .pc__tile {
      width: 100%;
      height: 100%;
      display: grid;
      place-items: center;
      background-color: var(--navy);
      background-image:
        radial-gradient(circle at 70% 30%, rgba(244, 123, 32, 0.22), transparent 55%),
        linear-gradient(rgba(255, 255, 255, 0.06) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 255, 255, 0.06) 1px, transparent 1px);
      background-size:
        auto,
        28px 28px,
        28px 28px;
      app-icon {
        width: 34%;
        height: auto;
        aspect-ratio: 1;
        color: rgba(255, 255, 255, 0.85);
        transition: transform 0.8s var(--ease);
      }
    }
    .pc__cat {
      position: absolute;
      z-index: 1;
      left: 1rem;
      top: 1rem;
      padding: 0.35rem 0.8rem;
      background: var(--orange);
      color: #fff;
      font-size: 0.72rem;
      font-weight: 800;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      border-radius: 4px;
    }
    .pc__body {
      flex: 1;
      display: flex;
      flex-direction: column;
      padding: 1.5rem 1.6rem 1.7rem;
    }
    .pc__loc {
      display: flex;
      align-items: center;
      gap: 0.4rem;
      font-size: 0.82rem;
      font-weight: 700;
      color: var(--muted);
      margin-bottom: 0.5rem;
      app-icon {
        color: var(--orange);
      }
    }
    h3 {
      font-size: 1.2rem;
      margin-bottom: 0.5rem;
    }
    .pc__link::after {
      content: '';
      position: absolute;
      inset: 0;
      z-index: 2;
    }
    .pc__sum {
      color: var(--muted);
      font-size: 0.95rem;
      flex: 1;
    }
  `,
})
export class ProjectCardComponent {
  project = input.required<Project>();
  large = input(false);
}
