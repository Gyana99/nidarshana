import { Directive, ElementRef, OnDestroy, afterNextRender, inject, input } from '@angular/core';

/**
 * Animates a number from 0 to `appCountUp` when it scrolls into view.
 * The final value is rendered server-side, so crawlers and no-JS users see the real number.
 */
@Directive({ selector: '[appCountUp]', standalone: true })
export class CountUpDirective implements OnDestroy {
  appCountUp = input.required<number>();
  duration = input(1800);
  private el = inject<ElementRef<HTMLElement>>(ElementRef);
  private observer?: IntersectionObserver;
  private frame = 0;

  constructor() {
    afterNextRender(() => {
      const node = this.el.nativeElement;
      const target = this.appCountUp();
      if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      node.textContent = '0';
      this.observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          this.observer?.disconnect();
          const start = performance.now();
          const tick = (now: number) => {
            const p = Math.min((now - start) / this.duration(), 1);
            const eased = 1 - Math.pow(1 - p, 3);
            node.textContent = Math.round(target * eased).toLocaleString('en-IN');
            if (p < 1) this.frame = requestAnimationFrame(tick);
          };
          this.frame = requestAnimationFrame(tick);
        },
        { threshold: 0.4 },
      );
      this.observer.observe(node);
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    if (this.frame) cancelAnimationFrame(this.frame);
  }
}
