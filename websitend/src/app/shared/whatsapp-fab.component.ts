import { ChangeDetectionStrategy, Component } from '@angular/core';
import { COMPANY } from '../data/company';
import { IconComponent } from './icon.component';

@Component({
  selector: 'app-whatsapp-fab',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (number) {
      <a
        class="fab"
        [href]="'https://wa.me/' + number + '?text=' + text"
        target="_blank"
        rel="noopener"
        aria-label="Chat with Nidarshan on WhatsApp (opens in a new tab)"
      >
        <app-icon name="whatsapp" [stroke]="1.9" />
        <span class="fab__label">WhatsApp</span>
      </a>
    }
  `,
  styles: `
    .fab {
      position: fixed;
      right: 1.1rem;
      bottom: 1.1rem;
      z-index: 900;
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      height: 56px;
      padding: 0 1.1rem 0 1rem;
      border-radius: 100px;
      background: #1faa53;
      color: #fff;
      font-weight: 800;
      font-size: 0.9rem;
      box-shadow: 0 14px 30px -10px rgba(0, 0, 0, 0.45);
      transition:
        transform 0.3s var(--ease),
        background 0.3s;
      app-icon {
        width: 26px;
        height: 26px;
      }
      &:hover {
        transform: translateY(-3px);
        background: #178d44;
      }
    }
    @media (max-width: 575.98px) {
      .fab {
        width: 56px;
        padding: 0;
        justify-content: center;
      }
      .fab__label {
        display: none;
      }
    }
  `,
})
export class WhatsappFabComponent {
  readonly number = COMPANY.whatsapp;
  readonly text = encodeURIComponent('Hello Nidarshan Technoproject, I would like to discuss a project.');
}
