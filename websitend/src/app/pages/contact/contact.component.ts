import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SeoService } from '../../core/seo.service';
import { COMPANY } from '../../data/company';
import { ContactBlockComponent } from '../../shared/contact-block.component';
import { IconComponent } from '../../shared/icon.component';
import { PageBannerComponent } from '../../shared/page-banner.component';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [PageBannerComponent, ContactBlockComponent, IconComponent, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-page-banner
      title="Contact Us"
      eyebrow="We're here to help"
      subtitle="Tell us about your project. Call, email, message us on WhatsApp or send an enquiry using the form below."
      [crumbs]="[{ label: 'Contact Us' }]"
    />

    <section class="quick">
      <div class="container quick__grid">
        <a class="qc" [href]="company.phones[0].href" appReveal>
          <app-icon name="phone" />
          <span><small>Call us</small>{{ company.phones[0].display }}</span>
        </a>
        <div class="qc" appReveal [revealDelay]="90">
          <app-icon name="mail" />
          <span>
            <small>Email us</small>
            @for (e of company.emails; track e) {
              <a [href]="'mailto:' + e" class="qc__mail">{{ e }}</a>
            }
          </span>
        </div>
        @if (company.whatsapp) {
          <a class="qc" [href]="'https://wa.me/' + company.whatsapp" target="_blank" rel="noopener" appReveal [revealDelay]="180">
            <app-icon name="whatsapp" />
            <span><small>WhatsApp</small>Chat with our team</span>
          </a>
        }
      </div>
    </section>

    <section class="section section--ivory">
      <div class="container">
        <app-contact-block formTitle="Send us an enquiry" />
      </div>
    </section>
  `,
  styles: `
    @use 'tokens' as *;
    .quick {
      position: relative;
      z-index: 2;
      margin-top: -2.5rem;
    }
    .quick__grid {
      display: grid;
      gap: 1rem;
      @include up($bp-md) {
        grid-template-columns: repeat(3, 1fr);
      }
    }
    .qc {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 1.4rem 1.5rem;
      background: #fff;
      border-radius: $radius;
      box-shadow: var(--shadow);
      font-family: $font-display;
      font-weight: 700;
      color: var(--navy);
      word-break: break-word;
      transition:
        transform 0.3s var(--ease),
        box-shadow 0.3s;
      app-icon {
        width: 52px;
        height: 52px;
        padding: 13px;
        border-radius: 50%;
        background: var(--orange);
        color: #fff;
      }
      span {
        min-width: 0;
        overflow-wrap: anywhere;
      }
      .qc__mail {
        display: block;
        font-size: 0.95rem;
        &:hover {
          color: var(--orange);
        }
      }
      small {
        display: block;
        font-family: $font-body;
        font-weight: 600;
        font-size: 0.75rem;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        color: var(--muted);
      }
      &:hover {
        transform: translateY(-4px);
        box-shadow: var(--shadow-lg);
      }
    }
  `,
})
export class ContactComponent {
  readonly company = COMPANY;

  constructor() {
    inject(SeoService).set({
      title: 'Contact Us',
      description:
        'Contact Nidarshan Technoproject, Bhubaneswar: +91 91789 99416, 0674-3556074, director@nidarshan.in, director.ntpl@gmail.com. Registered office in Kalinganagar; corporate office near SUM Hospital, Sampur.',
      path: '/contact-us',
    });
  }
}
