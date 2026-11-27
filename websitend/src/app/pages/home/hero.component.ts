import { ChangeDetectionStrategy, Component, NgZone, OnDestroy, afterNextRender, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HERO_SLIDES } from '../../data/sectors';
import { IconComponent } from '../../shared/icon.component';
import { PictureComponent } from '../../shared/picture.component';

const INTERVAL = 6500;

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [RouterLink, IconComponent, PictureComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="hero" aria-label="Introduction">
      <div class="hero__slides">
        @for (s of slides; track s.image.base; let i = $index) {
          <div class="hero__slide" [class.is-active]="i === active()" [attr.aria-hidden]="i !== active()">
            <app-picture [image]="s.image" [priority]="i === 0" [alt]="s.image.alt" />
          </div>
        }
      </div>
      <div class="hero__shade"></div>

      <div class="container hero__content">
        <span class="hero__kicker">Engineering <i></i> Construction <i></i> Technology</span>
        <h1>
          Building Tomorrow.<br />
          <span>Engineering Excellence Today.</span>
        </h1>
        <p>
          Delivering quality-driven construction and infrastructure solutions through innovation, expertise, and an
          unwavering commitment to excellence.
        </p>
        <div class="hero__actions">
          <a routerLink="/projects" class="btn">Explore Our Projects <app-icon name="arrow" /></a>
          <a routerLink="/contact-us" fragment="enquiry" class="btn btn--light">Get in Touch</a>
        </div>
      </div>

      <div class="hero__bar">
        <div class="container hero__bar-inner">
          <p class="hero__caption" aria-live="polite">
            <span class="hero__count">{{ pad(active() + 1) }} / {{ pad(slides.length) }}</span>
            <strong>{{ slides[active()].caption }}</strong>
            @if (slides[active()].client; as c) {
              <span class="hero__client">Client: {{ c }}</span>
            }
          </p>
          <div class="hero__dots" role="group" aria-label="Choose slide">
            @for (s of slides; track s.image.base; let i = $index) {
              <button
                type="button"
                [class.is-active]="i === active()"
                [attr.aria-label]="'Show slide ' + (i + 1) + ': ' + s.caption"
                [attr.aria-pressed]="i === active()"
                (click)="go(i)"
              ></button>
            }
          </div>
        </div>
      </div>
    </section>
  `,
  styleUrl: './hero.component.scss',
})
export class HeroComponent implements OnDestroy {
  readonly slides = HERO_SLIDES;
  active = signal(0);
  private timer?: ReturnType<typeof setInterval>;
  private zone = inject(NgZone);

  constructor() {
    afterNextRender(() => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      this.start();
    });
  }

  go(i: number): void {
    this.active.set(i);
    this.start();
  }

  pad(n: number): string {
    return n.toString().padStart(2, '0');
  }

  private start(): void {
    clearInterval(this.timer);
    // Run the timer outside Angular; signals still trigger change detection for this OnPush view.
    this.zone.runOutsideAngular(() => {
      this.timer = setInterval(() => this.zone.run(() => this.active.update((a) => (a + 1) % this.slides.length)), INTERVAL);
    });
  }

  ngOnDestroy(): void {
    clearInterval(this.timer);
  }
}
