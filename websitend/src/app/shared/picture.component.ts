import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { ResponsiveImage } from '../core/models';

/**
 * Responsive <picture> with AVIF + WebP sources, intrinsic width/height (no layout shift)
 * and native lazy loading. Pass `priority` for above-the-fold images (LCP).
 */
@Component({
  selector: 'app-picture',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <picture>
      <source type="image/avif" [attr.srcset]="srcset('avif')" [attr.sizes]="sizes()" />
      <img
        [src]="fallback()"
        [attr.srcset]="srcset('webp')"
        [attr.sizes]="sizes()"
        [alt]="alt() ?? image().alt"
        [attr.width]="w()"
        [attr.height]="h()"
        [attr.loading]="priority() ? 'eager' : 'lazy'"
        [attr.fetchpriority]="priority() ? 'high' : null"
        decoding="async"
      />
    </picture>
  `,
  styles: `
    :host,
    picture {
      display: block;
      width: 100%;
      height: 100%;
    }
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  `,
})
export class PictureComponent {
  image = input.required<ResponsiveImage>();
  sizes = input('100vw');
  priority = input(false);
  alt = input<string>();

  private largest = computed(() => Math.max(...this.image().widths));
  w = computed(() => this.largest());
  h = computed(() => Math.round(this.largest() / this.image().ratio));
  fallback = computed(() => `/images/${this.image().base}-${Math.min(...this.image().widths)}.webp`);

  srcset(fmt: 'avif' | 'webp'): string {
    const img = this.image();
    return img.widths.map((w) => `/images/${img.base}-${w}.${fmt} ${w}w`).join(', ');
  }
}
