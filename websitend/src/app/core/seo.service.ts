import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { COMPANY } from '../data/company';

export interface SeoData {
  title: string;
  description: string;
  /** Path beginning with "/" — used for canonical + og:url. */
  path: string;
  image?: string;
  type?: 'website' | 'article';
  jsonLd?: Record<string, unknown>;
}

const SITE = COMPANY.website;
const DEFAULT_IMAGE = '/images/og-cover.jpg';

/** Sets title, description, canonical, Open Graph / Twitter tags and optional JSON-LD. */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private title = inject(Title);
  private meta = inject(Meta);
  private doc = inject(DOCUMENT);

  set(data: SeoData): void {
    const fullTitle = data.path === '/' ? data.title : `${data.title} | ${COMPANY.shortName} Technoproject`;
    const url = SITE + (data.path === '/' ? '/' : data.path);
    const image = SITE + (data.image ?? DEFAULT_IMAGE);

    this.title.setTitle(fullTitle);
    this.meta.removeTag('name="robots"');
    const tags: Record<string, string> = {
      description: data.description,
      'og:title': fullTitle,
      'og:description': data.description,
      'og:url': url,
      'og:image': image,
      'og:type': data.type ?? 'website',
      'og:site_name': COMPANY.name,
      'og:locale': 'en_IN',
      'twitter:card': 'summary_large_image',
      'twitter:title': fullTitle,
      'twitter:description': data.description,
      'twitter:image': image,
    };
    for (const [key, content] of Object.entries(tags)) {
      const attr = key.startsWith('og:') ? 'property' : 'name';
      this.meta.updateTag({ [attr]: key, content }, `${attr}="${key}"`);
    }

    this.setCanonical(url);
    this.setJsonLd(data.jsonLd);
  }

  private setCanonical(url: string): void {
    let link = this.doc.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.doc.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.doc.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }

  private setJsonLd(data?: Record<string, unknown>): void {
    this.doc.head.querySelector('script[data-seo="page"]')?.remove();
    if (!data) return;
    const script = this.doc.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-seo', 'page');
    script.textContent = JSON.stringify(data);
    this.doc.head.appendChild(script);
  }
}

export const ORGANIZATION_LD = {
  '@context': 'https://schema.org',
  '@type': 'GeneralContractor',
  name: COMPANY.name,
  alternateName: COMPANY.abbr,
  url: SITE,
  logo: `${SITE}/images/logo-512.png`,
  image: `${SITE}${DEFAULT_IMAGE}`,
  email: COMPANY.email,
  telephone: COMPANY.phones.map((p) => p.href.replace('tel:', '')),
  foundingDate: String(COMPANY.incorporated),
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Flat 01, First Floor, Plot No-665, K-7, Kalinganagar',
    addressLocality: 'Bhubaneswar',
    addressRegion: 'Odisha',
    postalCode: '751003',
    addressCountry: 'IN',
  },
  areaServed: 'Odisha, India',
};
