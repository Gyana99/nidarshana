import { Directive, ElementRef, OnDestroy, afterNextRender, inject, input } from '@angular/core';

/**
 * Adds a fade-up entrance when the element scrolls into view.
 * Usage: <div appReveal [revealDelay]="120">. Browser-only; prerendered HTML stays visible
 * if JavaScript never runs (see `html:not(.js) .reveal` in styles.scss).
 */
@Directive({
  selector: '[appReveal]',
  standalone: true,
  host: { class: 'reveal', '[style.--reveal-delay.ms]': 'revealDelay()' },
})
export class RevealDirective implements OnDestroy {
  revealDelay = input(0);
  private el = inject<ElementRef<HTMLElement>>(ElementRef);
  private observer?: IntersectionObserver;

  constructor() {
    afterNextRender(() => {
      const node = this.el.nativeElement;
      if (!('IntersectionObserver' in window)) {
        node.classList.add('is-visible');
        return;
      }
      this.observer = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              node.classList.add('is-visible');
              this.observer?.disconnect();
            }
          }
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
      );
      this.observer.observe(node);
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
