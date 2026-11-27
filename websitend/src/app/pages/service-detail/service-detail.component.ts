import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/seo.service';
import { COMPANY } from '../../data/company';
import { SECTORS } from '../../data/sectors';
import { SERVICES, findService } from '../../data/services';
import { CtaBandComponent } from '../../shared/cta-band.component';
import { IconComponent } from '../../shared/icon.component';
import { PageBannerComponent } from '../../shared/page-banner.component';
import { PictureComponent } from '../../shared/picture.component';
import { RevealDirective } from '../../shared/reveal.directive';
import { NotFoundComponent } from '../not-found/not-found.component';

@Component({
  selector: 'app-service-detail',
  standalone: true,
  imports: [RouterLink, PageBannerComponent, PictureComponent, IconComponent, RevealDirective, CtaBandComponent, NotFoundComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './service-detail.component.html',
  styleUrl: './service-detail.component.scss',
})
export class ServiceDetailComponent {
  /** Bound from the `:slug` route param (withComponentInputBinding). */
  slug = input<string>('');

  readonly all = SERVICES;
  readonly company = COMPANY;
  service = computed(() => findService(this.slug()));
  sectors = computed(() => SECTORS.filter((s) => this.service()?.relatedSectors.includes(s.slug)));
  banner = computed(() => this.sectors()[0]?.image ?? SECTORS[0].image);
  index = computed(() => SERVICES.findIndex((s) => s.slug === this.slug()));
  next = computed(() => SERVICES[(this.index() + 1) % SERVICES.length]);

  private seo = inject(SeoService);

  constructor() {
    effect(() => {
      const s = this.service();
      if (!s) return;
      this.seo.set({
        title: s.title,
        description: `${s.title} by Nidarshan Technoproject, Bhubaneswar — ${s.highlights.join(', ').toLowerCase()}. ${s.short}`,
        path: `/services/${s.slug}`,
        image: `/images/${this.banner().base}-1600.webp`,
      });
    });
  }
}
