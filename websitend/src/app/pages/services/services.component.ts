import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/seo.service';
import { COMPANY } from '../../data/company';
import { SECTORS } from '../../data/sectors';
import { SERVICES } from '../../data/services';
import { CtaBandComponent } from '../../shared/cta-band.component';
import { IconComponent } from '../../shared/icon.component';
import { PageBannerComponent } from '../../shared/page-banner.component';
import { ProcessTimelineComponent } from '../../shared/process-timeline.component';
import { RevealDirective } from '../../shared/reveal.directive';
import { SectorsShowcaseComponent } from '../../shared/sectors-showcase.component';
import { ServiceCardComponent } from '../../shared/service-card.component';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [
    RouterLink,
    PageBannerComponent,
    ServiceCardComponent,
    SectorsShowcaseComponent,
    ProcessTimelineComponent,
    CtaBandComponent,
    IconComponent,
    RevealDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-page-banner
      title="Our Services"
      eyebrow="What we do"
      subtitle="Smart engineering solutions for modern infrastructure — from feasibility and design to construction and retrofitting."
      [crumbs]="[{ label: 'Our Services' }]"
      [image]="bannerImage"
    />

    <section class="section section--ivory">
      <div class="container">
        <div class="section-head section-head--split" appReveal>
          <div>
            <span class="eyebrow">Capabilities</span>
            <h2>Seven integrated services, one accountable team.</h2>
            <p>
              We integrate advanced tools such as {{ company.tools.slice(0, 3).join(', ') }} with disciplined project
              management to deliver smarter, faster and more sustainable construction.
            </p>
          </div>
        </div>
        <div class="grid grid--3">
          @for (s of services; track s.slug; let i = $index) {
            <app-service-card [service]="s" [index]="i" appReveal [revealDelay]="(i % 3) * 90" />
          }
          <div class="svc-cta" appReveal>
            <h3>Need a combination of services?</h3>
            <p>Most of our projects bring together planning, design, BIM and execution. Tell us what you need.</p>
            <a routerLink="/contact-us" fragment="enquiry" class="btn">Request a Quote <app-icon name="arrow" /></a>
          </div>
        </div>
      </div>
    </section>

    <section class="section section--navy blueprint-bg">
      <div class="container">
        <div class="section-head" appReveal>
          <span class="eyebrow">Sectors</span>
          <h2>Where our services come together</h2>
          <p>Our concept sketches next to the finished work, across five specialist sectors.</p>
        </div>
        <app-sectors-showcase />
      </div>
    </section>

    <section class="section section--ivory">
      <div class="container">
        <div class="section-head section-head--center" appReveal>
          <span class="eyebrow">How we work</span>
          <h2>Our process</h2>
        </div>
        <app-process-timeline />
      </div>
    </section>

    <app-cta-band />
  `,
  styles: `
    @use 'tokens' as *;
    .svc-cta {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      justify-content: center;
      padding: 2.25rem 2rem;
      border-radius: $radius;
      background: var(--navy);
      color: rgba(255, 255, 255, 0.8);
      border-top: 4px solid var(--orange);
      h3 {
        color: #fff;
      }
      @include up($bp-lg) {
        grid-column: span 2;
      }
    }
  `,
})
export class ServicesComponent {
  readonly services = SERVICES;
  readonly company = COMPANY;
  readonly bannerImage = SECTORS[2].image;

  constructor() {
    inject(SeoService).set({
      title: 'Our Services',
      description:
        'Construction management, design & build, infrastructure development, BIM, renovation & retrofitting, smart construction and consulting services by Nidarshan Technoproject, Bhubaneswar.',
      path: '/services',
    });
  }
}
