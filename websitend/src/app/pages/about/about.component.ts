import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/seo.service';
import { ABOUT_COPY, COMPANY, DIRECTOR_MESSAGE } from '../../data/company';
import { SECTORS } from '../../data/sectors';
import { CtaBandComponent } from '../../shared/cta-band.component';
import { IconComponent } from '../../shared/icon.component';
import { PageBannerComponent } from '../../shared/page-banner.component';
import { PictureComponent } from '../../shared/picture.component';
import { ProcessTimelineComponent } from '../../shared/process-timeline.component';
import { RevealDirective } from '../../shared/reveal.directive';
import { StatsBandComponent } from '../../shared/stats-band.component';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [
    RouterLink,
    PageBannerComponent,
    PictureComponent,
    IconComponent,
    RevealDirective,
    StatsBandComponent,
    ProcessTimelineComponent,
    CtaBandComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-page-banner
      title="About Us"
      eyebrow="Who we are"
      subtitle="Smarter Construction. Safer Futures. A technology-driven construction company from Bhubaneswar, Odisha."
      [crumbs]="[{ label: 'About Us' }]"
      [image]="bannerImage"
    />

    <section class="section">
      <div class="container about">
        <div appReveal>
          <span class="eyebrow">Our story</span>
          <h2>Combining cutting-edge technology with innovative building practices.</h2>
          @for (p of about.whoWeAre; track $index) {
            <p [class.lead]="$first">{{ p }}</p>
          }
        </div>
        <aside class="about__side" appReveal [revealDelay]="150">
          <div class="about__img"><app-picture [image]="sideImage" sizes="(min-width: 992px) 460px, 100vw" /></div>
          <div class="facts">
            <div><span>Company</span><strong>{{ company.name }}</strong></div>
            <div><span>Incorporated</span><strong>{{ company.incorporated }}, Odisha</strong></div>
            <div><span>CIN</span><strong>{{ company.cin }}</strong></div>
            <div><span>Head office</span><strong>Bhubaneswar, Odisha</strong></div>
          </div>
        </aside>
      </div>
    </section>

    <section class="section section--ivory">
      <div class="container vm">
        <article class="vm__card vm__card--navy" appReveal>
          <span class="vm__ic"><app-icon name="compass" /></span>
          <h2>Our Vision</h2>
          @for (p of about.vision; track $index) {
            <p>{{ p }}</p>
          }
        </article>
        <article class="vm__card" appReveal [revealDelay]="120">
          <span class="vm__ic"><app-icon name="award" /></span>
          <h2>Our Mission</h2>
          @for (p of about.mission; track $index) {
            <p>{{ p }}</p>
          }
        </article>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head section-head--center" appReveal>
          <span class="eyebrow">What drives us</span>
          <h2>Our core commitments</h2>
        </div>
        <div class="grid grid--4 pillars">
          @for (p of pillarCards; track p.title; let i = $index) {
            <div class="pillar" appReveal [revealDelay]="i * 90">
              <app-icon [name]="p.icon" />
              <h3>{{ p.title }}</h3>
            </div>
          }
        </div>
      </div>
    </section>

    <app-stats-band />

    <section class="section section--concrete" id="leadership">
      <div class="container leaders">
        <div appReveal>
          <span class="eyebrow">Leadership</span>
          <h2>Led by engineers who believe in innovation</h2>
          <blockquote>“{{ director.paragraphs[1] }}”</blockquote>
          <a routerLink="/infrastructure" class="link-arrow">Meet our team &amp; capabilities <app-icon name="arrow" /></a>
        </div>
        <div class="leaders__cards">
          @for (d of company.directors; track d.name; let i = $index) {
            <div class="leader" appReveal [revealDelay]="i * 120">
              <span class="leader__avatar" aria-hidden="true">{{ initials(d.name) }}</span>
              <h3>{{ d.name }}</h3>
              <p>{{ d.role }}</p>
            </div>
          }
        </div>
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
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  readonly about = ABOUT_COPY;
  readonly company = COMPANY;
  readonly director = DIRECTOR_MESSAGE;
  readonly bannerImage = SECTORS[1].image;
  readonly sideImage = SECTORS[0].image;
  readonly pillarCards = [
    { icon: 'chip', title: ABOUT_COPY.pillars[0] },
    { icon: 'shield', title: ABOUT_COPY.pillars[1] },
    { icon: 'leaf', title: ABOUT_COPY.pillars[2] },
    { icon: 'clock', title: ABOUT_COPY.pillars[3] },
  ] as const;

  constructor() {
    inject(SeoService).set({
      title: 'About Us',
      description:
        'Learn about Nidarshan Technoproject Private Limited — a Bhubaneswar-based, technology-driven construction company. Our vision, mission, leadership and commitment to safety and sustainability.',
      path: '/about-us',
    });
  }

  initials(name: string): string {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('');
  }
}
