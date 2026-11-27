import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { COMPANY } from '../../data/company';
import { SERVICES } from '../../data/services';
import { NAV_LINKS } from '../header/header.component';
import { IconComponent } from '../icon.component';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="footer blueprint-bg">
      <div class="container footer__grid">
        <div class="footer__brand">
          <a routerLink="/" class="brand" aria-label="Nidarshan Technoproject — home">
            <img src="/images/logo-96.webp" width="96" height="96" alt="" loading="lazy" />
            <span><strong>NIDARSHAN</strong><small>Technoproject Pvt. Ltd.</small></span>
          </a>
          <p>
            A technology-driven construction company delivering intelligent infrastructure, project management and
            BIM-based solutions from Bhubaneswar, Odisha.
          </p>
          <p class="footer__cin">CIN: {{ company.cin }}</p>
          @if (company.social.length) {
            <ul class="footer__social" aria-label="Social media">
              @for (s of company.social; track s.url) {
                <li><a [href]="s.url" target="_blank" rel="noopener">{{ s.label }}</a></li>
              }
            </ul>
          }
        </div>

        <nav aria-label="Footer">
          <h2 class="footer__title">Quick Links</h2>
          <ul class="footer__list">
            @for (l of links; track l.url) {
              <li><a [routerLink]="l.url">{{ l.label }}</a></li>
            }
            <li><a routerLink="/privacy-policy">Privacy Policy</a></li>
          </ul>
        </nav>

        <div>
          <h2 class="footer__title">Our Services</h2>
          <ul class="footer__list">
            @for (s of services; track s.slug) {
              <li><a [routerLink]="['/services', s.slug]">{{ s.title }}</a></li>
            }
          </ul>
        </div>

        <div>
          <h2 class="footer__title">Get in Touch</h2>
          <ul class="footer__contact">
            <li>
              <app-icon name="pin" />
              <span>{{ company.addresses[1].lines.join(', ') }}</span>
            </li>
            @for (p of company.phones; track p.href) {
              <li>
                <app-icon name="phone" /><a [href]="p.href">{{ p.display }}</a>
              </li>
            }
            @for (e of company.emails; track e) {
              <li>
                <app-icon name="mail" /><a [href]="'mailto:' + e">{{ e }}</a>
              </li>
            }
            @if (company.whatsapp) {
              <li>
                <app-icon name="whatsapp" /><a [href]="'https://wa.me/' + company.whatsapp" target="_blank" rel="noopener"
                  >Chat on WhatsApp</a
                >
              </li>
            }
          </ul>
        </div>
      </div>

      <div class="footer__bottom">
        <div class="container footer__bottom-inner">
          <p>© {{ year }} {{ company.name }}. All rights reserved.</p>
          <p><a routerLink="/privacy-policy">Privacy Policy</a></p>
        </div>
      </div>
    </footer>
  `,
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  readonly company = COMPANY;
  readonly services = SERVICES;
  readonly links = NAV_LINKS;
  readonly year = new Date().getFullYear();
}
