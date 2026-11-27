import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ResponsiveImage } from '../core/models';
import { SECTORS } from '../data/sectors';
import { IconComponent } from './icon.component';
import { PictureComponent } from './picture.component';
import { RevealDirective } from './reveal.directive';

@Component({
  selector: 'app-cta-band',
  standalone: true,
  imports: [RouterLink, IconComponent, PictureComponent, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="cta">
      <app-picture class="cta__bg" [image]="image()" alt="" />
      <div class="container cta__inner" appReveal>
        <div>
          <span class="eyebrow">Let's work together</span>
          <h2>{{ heading() }}</h2>
          <p>Tell us about your site, scope and timeline — our team will get back to you to discuss the next steps.</p>
        </div>
        <div class="cta__actions">
          <a routerLink="/contact-us" fragment="enquiry" class="btn">Discuss Your Project <app-icon name="arrow" /></a>
          <a href="tel:+919178999416" class="btn btn--light"><app-icon name="phone" /> +91 91789 99416</a>
        </div>
      </div>
    </section>
  `,
  styles: `
    @use 'tokens' as *;
    .cta {
      position: relative;
      isolation: isolate;
      overflow: hidden;
      padding-block: clamp(4.5rem, 9vw, 7rem);
      color: #fff;
    }
    .cta__bg {
      position: absolute;
      inset: 0;
      z-index: -2;
    }
    .cta::before {
      content: '';
      position: absolute;
      inset: 0;
      z-index: -1;
      background: linear-gradient(90deg, rgba(14, 29, 45, 0.95) 0%, rgba(20, 40, 61, 0.82) 55%, rgba(244, 123, 32, 0.55) 140%);
    }
    .cta__inner {
      display: grid;
      gap: 2rem;
      align-items: center;
      @include up($bp-lg) {
        grid-template-columns: 1.4fr 1fr;
      }
    }
    h2 {
      color: #fff;
      max-width: 640px;
    }
    p {
      color: rgba(255, 255, 255, 0.8);
      max-width: 560px;
      margin: 0;
    }
    .cta__actions {
      display: flex;
      flex-wrap: wrap;
      gap: 1rem;
      @include up($bp-lg) {
        justify-content: flex-end;
      }
    }
  `,
})
export class CtaBandComponent {
  heading = input("Have a Project in Mind? Let's Build It Together.");
  image = input<ResponsiveImage>(SECTORS[3].image);
}
