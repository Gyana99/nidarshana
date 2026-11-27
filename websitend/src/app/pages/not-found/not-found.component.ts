import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/seo.service';
import { IconComponent } from '../../shared/icon.component';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="nf blueprint-bg">
      <div class="container">
        <p class="nf__code">404</p>
        <h1>Page not found</h1>
        <p>The page you're looking for may have moved or no longer exists.</p>
        <div class="nf__actions">
          <a routerLink="/" class="btn">Back to Home <app-icon name="arrow" /></a>
          <a routerLink="/projects" class="btn btn--light">View Projects</a>
        </div>
      </div>
    </section>
  `,
  styles: `
    .nf {
      background-color: var(--navy);
      color: rgba(255, 255, 255, 0.8);
      text-align: center;
      padding: calc(var(--header-h) + 5rem) 0 6rem;
      min-height: 70vh;
      display: grid;
      align-items: center;
    }
    .nf__code {
      font-family: 'Archivo', sans-serif;
      font-weight: 800;
      font-size: clamp(5rem, 16vw, 9rem);
      line-height: 1;
      margin: 0;
      color: var(--orange);
    }
    h1 {
      color: #fff;
      font-size: clamp(1.8rem, 4vw, 2.6rem);
    }
    .nf__actions {
      display: flex;
      flex-wrap: wrap;
      gap: 1rem;
      justify-content: center;
      margin-top: 2rem;
    }
  `,
})
export class NotFoundComponent {
  constructor() {
    inject(SeoService).set({ title: 'Page Not Found', description: 'The requested page could not be found.', path: '/404' });
    inject(Meta).updateTag({ name: 'robots', content: 'noindex' });
  }
}
