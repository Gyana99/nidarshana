import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/seo.service';
import { COMPANY } from '../../data/company';
import { PageBannerComponent } from '../../shared/page-banner.component';

/**
 * Privacy policy describing what this website actually does. Have it reviewed by the
 * company's legal adviser before publication.
 */
@Component({
  selector: 'app-privacy',
  standalone: true,
  imports: [PageBannerComponent, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-page-banner title="Privacy Policy" subtitle="How we handle information you share through this website." [crumbs]="[{ label: 'Privacy Policy' }]" />

    <section class="section">
      <div class="container prose">
        <p class="updated">Last updated: {{ updated }}</p>

        <p>
          This policy explains how {{ company.name }} ("{{ company.abbr }}", "we", "us") collects and uses personal
          information when you visit {{ company.website.replace('https://', '') }} or contact us through it.
        </p>

        <h2>1. Information we collect</h2>
        <p>When you submit our enquiry form we collect the details you provide:</p>
        <ul>
          <li>Full name, email address and phone number</li>
          <li>The service you are interested in and your project location (optional)</li>
          <li>The message you write to us</li>
        </ul>
        <p>
          We do not ask for financial, government ID or other sensitive personal information through this website. Please
          do not include such information in your message.
        </p>

        <h2>2. How we use your information</h2>
        <ul>
          <li>To respond to your enquiry and discuss your project</li>
          <li>To keep a record of our communication with you</li>
          <li>To meet legal, accounting or regulatory obligations</li>
        </ul>
        <p>We do not sell or rent your personal information, and we do not use it for unrelated marketing.</p>

        <h2>3. Storage and security</h2>
        <p>
          Enquiry details are transmitted to our own server and stored in our database. We take reasonable technical and
          organisational measures to protect them and retain them only as long as needed for the purposes above.
        </p>

        <h2>4. Third-party services</h2>
        <p>This website uses a small number of third-party services that may receive technical data (such as your IP address) when used:</p>
        <ul>
          <li><strong>Google Maps</strong> — the embedded office map is provided by Google.</li>
          <li><strong>Google Fonts</strong> — website typefaces are loaded from Google's servers.</li>
          <li><strong>WhatsApp</strong> — the WhatsApp button opens WhatsApp, operated by Meta, if you choose to use it.</li>
        </ul>
        <p>These providers process data under their own privacy policies.</p>

        <h2>5. Cookies</h2>
        <p>
          This website does not set its own advertising or tracking cookies. Embedded third-party services such as Google
          Maps may set their own cookies.
        </p>

        <h2>6. Your choices and rights</h2>
        <p>
          You may ask us to access, correct or delete the personal information you have submitted, subject to applicable law
          including the Digital Personal Data Protection Act, 2023. To make a request, contact us using the details below.
        </p>

        <h2>7. Contact</h2>
        <p>
          {{ company.name }}<br />
          {{ company.addresses[0].lines.join(', ') }}<br />
          Email:
          @for (e of company.emails; track e; let last = $last) {
            <a [href]="'mailto:' + e">{{ e }}</a>{{ last ? '' : ', ' }}
          }
          <br />
          Phone: <a [href]="company.phones[0].href">{{ company.phones[0].display }}</a>
        </p>

        <h2>8. Changes to this policy</h2>
        <p>We may update this policy from time to time. The latest version will always be available on this page.</p>

        <p><a routerLink="/contact-us" class="link-arrow">Contact us with a question</a></p>
      </div>
    </section>
  `,
  styles: `
    .prose {
      max-width: 820px;
      h2 {
        font-size: 1.4rem;
        margin-top: 2.25rem;
      }
      ul {
        padding-left: 1.25rem;
        margin-bottom: 1em;
        li {
          margin-bottom: 0.35rem;
        }
      }
      a:not(.link-arrow) {
        color: var(--orange-600);
        font-weight: 700;
      }
    }
    .updated {
      font-size: 0.85rem;
      color: var(--muted);
      font-weight: 700;
    }
  `,
})
export class PrivacyComponent {
  readonly company = COMPANY;
  readonly updated = 'November 2026';

  constructor() {
    inject(SeoService).set({
      title: 'Privacy Policy',
      description: 'Privacy policy of Nidarshan Technoproject Private Limited — how enquiry information submitted through this website is collected and used.',
      path: '/privacy-policy',
    });
  }
}
