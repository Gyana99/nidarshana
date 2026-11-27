import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Breadcrumb, ResponsiveImage } from '../core/models';
import { PictureComponent } from './picture.component';

/** Inner-page hero: background image, title, intro and breadcrumb trail (with BreadcrumbList semantics). */
@Component({
  selector: 'app-page-banner',
  standalone: true,
  imports: [RouterLink, PictureComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="banner">
      @if (image(); as img) {
        <app-picture class="banner__bg" [image]="img" [priority]="true" alt="" />
      }
      <div class="banner__shade blueprint-bg"></div>
      <div class="container banner__inner">
        <nav aria-label="Breadcrumb">
          <ol class="crumbs" itemscope itemtype="https://schema.org/BreadcrumbList">
            <li itemprop="itemListElement" itemscope itemtype="https://schema.org/ListItem">
              <a routerLink="/" itemprop="item"><span itemprop="name">Home</span></a>
              <meta itemprop="position" content="1" />
            </li>
            @for (c of crumbs(); track c.label; let i = $index; let last = $last) {
              <li itemprop="itemListElement" itemscope itemtype="https://schema.org/ListItem">
                @if (c.url && !last) {
                  <a [routerLink]="c.url" itemprop="item"><span itemprop="name">{{ c.label }}</span></a>
                } @else {
                  <span itemprop="name" aria-current="page">{{ c.label }}</span>
                }
                <meta itemprop="position" [attr.content]="i + 2" />
              </li>
            }
          </ol>
        </nav>
        @if (eyebrow()) {
          <span class="eyebrow">{{ eyebrow() }}</span>
        }
        <h1>{{ title() }}</h1>
        @if (subtitle()) {
          <p>{{ subtitle() }}</p>
        }
        <ng-content />
      </div>
    </section>
  `,
  styles: `
    @use 'tokens' as *;
    .banner {
      position: relative;
      isolation: isolate;
      overflow: hidden;
      background: var(--navy);
      color: #fff;
      padding: calc(var(--header-h) + 4rem) 0 4.5rem;
      @include up($bp-lg) {
        padding: calc(var(--header-h) + 38px + 5rem) 0 5.5rem;
      }
    }
    .banner__bg {
      position: absolute;
      inset: 0;
      z-index: -2;
      animation: banner-zoom 14s var(--ease) both;
    }
    .banner__shade {
      position: absolute;
      inset: 0;
      z-index: -1;
      background-color: transparent;
      background-image:
        linear-gradient(100deg, rgba(14, 29, 45, 0.96) 0%, rgba(20, 40, 61, 0.86) 45%, rgba(20, 40, 61, 0.45) 100%),
        linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px);
      background-size:
        auto,
        44px 44px,
        44px 44px;
    }
    .banner__inner {
      position: relative;
      max-width: $container;
    }
    .banner__inner::after {
      content: '';
      position: absolute;
      left: 2rem;
      bottom: -5.5rem;
      width: 120px;
      height: 6px;
      background: var(--orange);
    }
    h1 {
      color: #fff;
      max-width: 820px;
      font-size: clamp(2.2rem, 4.6vw, 3.8rem);
      margin-bottom: 0.35em;
    }
    p {
      max-width: 640px;
      font-size: 1.12rem;
      color: rgba(255, 255, 255, 0.8);
      margin: 0;
    }
    .crumbs {
      list-style: none;
      display: flex;
      flex-wrap: wrap;
      gap: 0.4rem;
      padding: 0;
      margin: 0 0 1.6rem;
      font-size: 0.85rem;
      font-weight: 600;
      color: rgba(255, 255, 255, 0.65);
      li + li::before {
        content: '/';
        margin-right: 0.4rem;
        color: var(--orange);
      }
      a:hover {
        color: var(--orange);
      }
      [aria-current] {
        color: #fff;
      }
    }
    @keyframes banner-zoom {
      from {
        transform: scale(1.08);
      }
    }
  `,
})
export class PageBannerComponent {
  title = input.required<string>();
  subtitle = input<string>();
  eyebrow = input<string>();
  crumbs = input<Breadcrumb[]>([]);
  image = input<ResponsiveImage>();
}
