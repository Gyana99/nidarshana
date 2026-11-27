import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/seo.service';
import { COMPANY } from '../../data/company';
import { PROJECTS, findProject } from '../../data/projects';
import { SERVICES } from '../../data/services';
import { CtaBandComponent } from '../../shared/cta-band.component';
import { IconComponent } from '../../shared/icon.component';
import { PageBannerComponent } from '../../shared/page-banner.component';
import { PictureComponent } from '../../shared/picture.component';
import { ProjectCardComponent } from '../../shared/project-card.component';
import { RevealDirective } from '../../shared/reveal.directive';
import { NotFoundComponent } from '../not-found/not-found.component';

/** Which services typically apply to each category (links only; no claims about scope). */
const CATEGORY_SERVICES: Record<string, string[]> = {
  Infrastructure: ['infrastructure-development', 'construction-management', 'consulting-advisory'],
  'Healthcare & Education': ['construction-management', 'renovation-retrofitting', 'design-and-build'],
  'Hospitality & Tourism': ['design-and-build', 'bim-solutions', 'construction-management'],
};

@Component({
  selector: 'app-project-detail',
  standalone: true,
  imports: [
    RouterLink,
    PageBannerComponent,
    PictureComponent,
    IconComponent,
    RevealDirective,
    ProjectCardComponent,
    CtaBandComponent,
    NotFoundComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './project-detail.component.html',
  styleUrl: './project-detail.component.scss',
})
export class ProjectDetailComponent {
  slug = input<string>('');
  readonly company = COMPANY;

  project = computed(() => findProject(this.slug()));
  /** No photo for this project → plain blueprint banner rather than repeating an unrelated image. */
  banner = computed(() => this.project()?.image);
  related = computed(() => {
    const p = this.project();
    return p ? PROJECTS.filter((o) => o.category === p.category && o.slug !== p.slug).slice(0, 3) : [];
  });
  services = computed(() => {
    const p = this.project();
    return p ? SERVICES.filter((s) => CATEGORY_SERVICES[p.category]?.includes(s.slug)) : [];
  });
  position = computed(() => PROJECTS.findIndex((p) => p.slug === this.slug()));
  prev = computed(() => PROJECTS[(this.position() - 1 + PROJECTS.length) % PROJECTS.length]);
  next = computed(() => PROJECTS[(this.position() + 1) % PROJECTS.length]);

  private seo = inject(SeoService);

  constructor() {
    effect(() => {
      const p = this.project();
      if (!p) return;
      this.seo.set({
        title: p.name,
        description: `${p.summary} ${p.category} project by Nidarshan Technoproject${p.client ? ' for ' + p.client : ''} — ${p.location}.`,
        path: `/projects/${p.slug}`,
        image: p.image ? `/images/${p.image.base}-1600.webp` : undefined,
        type: 'article',
      });
    });
  }
}
