import { ChangeDetectionStrategy, Component, ElementRef, inject, input, signal } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { COMPANY } from '../data/company';
import { ContactFormComponent } from './contact-form/contact-form.component';
import { IconComponent } from './icon.component';
import { RevealDirective } from './reveal.directive';

@Component({
  selector: 'app-contact-block',
  standalone: true,
  imports: [ContactFormComponent, IconComponent, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="cb">
      <aside class="cb__info" appReveal>
        <span class="eyebrow">Contact details</span>
        <h3>Reach our Bhubaneswar team</h3>
        <ul class="cb__list">
          @for (a of company.addresses; track a.label; let i = $index) {
            <li>
              <span class="cb__ic"><app-icon name="pin" /></span>
              <div>
                <strong>{{ a.label }}</strong>
                <address>
                  @for (l of a.lines; track l) {
                    {{ l }}<br />
                  }
                </address>
                @if (showMap()) {
                  <button type="button" class="cb__maplink" (click)="showOffice(i, true)">
                    View on map <app-icon name="arrow" />
                  </button>
                }
              </div>
            </li>
          }
          <li>
            <span class="cb__ic"><app-icon name="phone" /></span>
            <div>
              <strong>Phone</strong>
              @for (p of company.phones; track p.href) {
                <a [href]="p.href">{{ p.display }} <small>({{ p.label }})</small></a>
              }
            </div>
          </li>
          <li>
            <span class="cb__ic"><app-icon name="mail" /></span>
            <div>
              <strong>Email</strong>
              @for (e of company.emails; track e) {
                <a [href]="'mailto:' + e">{{ e }}</a>
              }
            </div>
          </li>
        </ul>
        @if (company.whatsapp) {
          <a class="cb__wa" [href]="'https://wa.me/' + company.whatsapp" target="_blank" rel="noopener">
            <app-icon name="whatsapp" /> Chat with us on WhatsApp
          </a>
        }
      </aside>

      <div class="cb__form" id="enquiry" appReveal [revealDelay]="120">
        <span class="eyebrow">Project enquiry</span>
        <h3>{{ formTitle() }}</h3>
        <p class="cb__lead">Share a few details and our team will get back to you.</p>
        <app-contact-form />
      </div>
    </div>

    @if (showMap()) {
      <div class="cb__map" id="office-map" appReveal>
        <div class="cb__map-tabs" role="tablist" aria-label="Choose office on map">
          @for (a of company.addresses; track a.label; let i = $index) {
            <button
              type="button"
              role="tab"
              [attr.aria-selected]="i === office()"
              [class.is-active]="i === office()"
              (click)="showOffice(i)"
            >
              <app-icon name="pin" /> {{ a.label }}
            </button>
          }
        </div>
        <div class="cb__map-frame">
          @for (a of company.addresses; track a.label; let i = $index) {
            @if (i === office()) {
              <iframe
                [src]="mapUrls[i]"
                [title]="'Map showing the Nidarshan Technoproject ' + a.label.toLowerCase() + ' in Bhubaneswar'"
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                allowfullscreen
              ></iframe>
              <div class="cb__map-card">
                <strong>{{ a.label }}</strong>
                <address>{{ a.lines.join(', ') }}</address>
                <a [href]="directions[i]" target="_blank" rel="noopener" class="cb__dir">
                  <app-icon name="pin" /> Get directions
                </a>
              </div>
            }
          }
        </div>
      </div>
    }
  `,
  styles: `
    @use 'tokens' as *;
    .cb {
      display: grid;
      gap: 1.75rem;
      @include up($bp-lg) {
        grid-template-columns: 0.85fr 1.4fr;
        align-items: start;
      }
    }
    .cb__info {
      background: var(--navy);
      color: rgba(255, 255, 255, 0.82);
      border-radius: $radius-lg;
      padding: 2.25rem 2rem;
      position: relative;
      overflow: hidden;
      &::after {
        content: '';
        position: absolute;
        right: -60px;
        bottom: -60px;
        width: 200px;
        height: 200px;
        border: 28px solid rgba(244, 123, 32, 0.18);
        border-radius: 50%;
      }
      h3 {
        color: #fff;
        font-size: 1.5rem;
      }
    }
    .cb__list {
      list-style: none;
      display: grid;
      gap: 1.4rem;
      margin: 1.5rem 0 1.75rem;
      li {
        display: flex;
        gap: 1rem;
      }
      strong {
        display: block;
        color: #fff;
        font-family: $font-display;
        margin-bottom: 0.15rem;
      }
      address {
        font-style: normal;
        font-size: 0.93rem;
      }
      a {
        display: block;
        font-size: 0.95rem;
        &:hover {
          color: var(--orange);
        }
      }
      small {
        opacity: 0.6;
      }
    }
    .cb__ic {
      flex-shrink: 0;
      width: 44px;
      height: 44px;
      display: grid;
      place-items: center;
      border-radius: $radius-sm;
      background: rgba(244, 123, 32, 0.15);
      color: var(--orange);
    }
    .cb__wa {
      position: relative;
      z-index: 1;
      display: inline-flex;
      align-items: center;
      gap: 0.6rem;
      padding: 0.75rem 1.2rem;
      border-radius: 100px;
      background: #1faa53;
      color: #fff;
      font-weight: 800;
      font-size: 0.9rem;
      transition: background 0.25s;
      app-icon {
        width: 22px;
        height: 22px;
      }
      &:hover {
        background: #178d44;
      }
    }
    .cb__form {
      background: #fff;
      border-radius: $radius-lg;
      padding: 2.25rem 1.5rem;
      box-shadow: var(--shadow);
      border: 1px solid rgba(20, 40, 61, 0.06);
      @include up($bp-md) {
        padding: 2.5rem 2.5rem;
      }
      h3 {
        font-size: 1.6rem;
        margin-bottom: 0.25rem;
      }
    }
    .cb__lead {
      color: var(--muted);
      margin-bottom: 1.75rem;
    }
    .cb__maplink {
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      min-height: 36px;
      margin-top: 0.25rem;
      padding: 0;
      border: 0;
      background: none;
      color: var(--orange);
      font-family: $font-display;
      font-weight: 700;
      font-size: 0.85rem;
      cursor: pointer;
      app-icon {
        width: 15px;
        height: 15px;
        transition: transform 0.25s var(--ease);
      }
      &:hover app-icon {
        transform: translateX(4px);
      }
    }
    .cb__map {
      margin-top: 1.75rem;
      border-radius: $radius-lg;
      overflow: hidden;
      box-shadow: var(--shadow-sm);
      background: #fff;
      scroll-margin-top: calc(var(--header-h) + 1rem);
    }
    .cb__map-tabs {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 0.5rem;
      padding: 0.6rem;
      background: var(--navy);
      @include up($bp-md) {
        display: flex;
      }
      button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 0.45rem;
        min-height: 44px;
        padding: 0.5rem 1.1rem;
        border: 1px solid rgba(255, 255, 255, 0.18);
        border-radius: $radius-sm;
        background: transparent;
        color: rgba(255, 255, 255, 0.85);
        font-family: $font-display;
        font-weight: 700;
        font-size: 0.88rem;
        cursor: pointer;
        transition: all 0.25s var(--ease);
        app-icon {
          color: var(--orange);
        }
        &:hover {
          border-color: rgba(255, 255, 255, 0.5);
          color: #fff;
        }
        &.is-active {
          background: var(--orange);
          border-color: var(--orange);
          color: #fff;
          app-icon {
            color: #fff;
          }
        }
      }
    }
    .cb__map-frame {
      position: relative;
      height: 420px;
      background: var(--concrete);
      iframe {
        width: 100%;
        height: 100%;
        border: 0;
        display: block;
      }
      @include down($bp-md) {
        height: auto;
        iframe {
          height: 320px;
        }
      }
    }
    .cb__map-card {
      position: absolute;
      right: 1rem;
      bottom: 1.5rem;
      max-width: 300px;
      padding: 1.1rem 1.25rem;
      background: #fff;
      border-radius: $radius;
      border-left: 4px solid var(--orange);
      box-shadow: var(--shadow);
      strong {
        display: block;
        font-family: $font-display;
        color: var(--navy);
      }
      address {
        font-style: normal;
        font-size: 0.88rem;
        color: var(--muted);
        line-height: 1.5;
        margin: 0.25rem 0 0.6rem;
      }
      @include down($bp-md) {
        position: static;
        max-width: none;
        border-radius: 0;
        box-shadow: none;
      }
    }
    .cb__dir {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      min-height: 40px;
      padding: 0.45rem 1rem;
      border-radius: $radius-sm;
      background: var(--navy);
      color: #fff;
      font-family: $font-display;
      font-weight: 700;
      font-size: 0.85rem;
      transition: background 0.25s;
      app-icon {
        color: var(--orange);
      }
      &:hover {
        background: var(--orange);
        app-icon {
          color: #fff;
        }
      }
    }
  `,
})
export class ContactBlockComponent {
  readonly company = COMPANY;
  formTitle = input('Tell us about your project');
  showMap = input(true);
  /** Index into COMPANY.addresses of the office pinned on the map (Registered Office first). */
  office = signal(0);
  private host = inject<ElementRef<HTMLElement>>(ElementRef);
  private sanitizer = inject(DomSanitizer);

  // Built from constant, developer-controlled addresses — safe to trust.
  readonly mapUrls = COMPANY.addresses.map((a) =>
    this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://maps.google.com/maps?q=${encodeURIComponent(a.mapQuery)}&z=16&output=embed`,
    ),
  );
  readonly directions = COMPANY.addresses.map(
    (a) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(a.mapQuery)}`,
  );

  showOffice(i: number, scroll = false): void {
    this.office.set(i);
    if (scroll) {
      this.host.nativeElement.querySelector('#office-map')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}
