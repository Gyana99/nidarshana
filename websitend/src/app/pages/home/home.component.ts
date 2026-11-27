import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProjectCategory } from '../../core/models';
import { ORGANIZATION_LD, SeoService } from '../../core/seo.service';
import { ABOUT_COPY, COMPANY, DIRECTOR_MESSAGE, TESTIMONIALS, WHY_US } from '../../data/company';
import { PROJECT_CATEGORIES, PROJECTS } from '../../data/projects';
import { SECTORS } from '../../data/sectors';
import { SERVICES } from '../../data/services';
import { ContactBlockComponent } from '../../shared/contact-block.component';
import { CtaBandComponent } from '../../shared/cta-band.component';
import { IconComponent } from '../../shared/icon.component';
import { PictureComponent } from '../../shared/picture.component';
import { ProcessTimelineComponent } from '../../shared/process-timeline.component';
import { ProjectCardComponent } from '../../shared/project-card.component';
import { RevealDirective } from '../../shared/reveal.directive';
import { SectorsShowcaseComponent } from '../../shared/sectors-showcase.component';
import { ServiceCardComponent } from '../../shared/service-card.component';
import { StatsBandComponent } from '../../shared/stats-band.component';
import { HeroComponent } from './hero.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    RouterLink,
    HeroComponent,
    IconComponent,
    PictureComponent,
    RevealDirective,
    StatsBandComponent,
    ServiceCardComponent,
    SectorsShowcaseComponent,
    ProjectCardComponent,
    ProcessTimelineComponent,
    CtaBandComponent,
    ContactBlockComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  readonly company = COMPANY;
  readonly about = ABOUT_COPY;
  readonly director = DIRECTOR_MESSAGE;
  readonly services = SERVICES;
  readonly whyUs = WHY_US;
  readonly testimonials = TESTIMONIALS;
  readonly categories = PROJECT_CATEGORIES;
  readonly introImage = SECTORS[0].image;
  readonly introImage2 = SECTORS[2].image;

  filter = signal<ProjectCategory | 'All'>('All');
  visibleProjects = computed(() => {
    const f = this.filter();
    const list = f === 'All' ? PROJECTS.filter((p) => p.featured) : PROJECTS.filter((p) => p.category === f);
    return list.slice(0, 6);
  });

  constructor() {
    inject(SeoService).set({
      title: 'Nidarshan Technoproject | Construction & Infrastructure Company in Bhubaneswar, Odisha',
      description:
        'Nidarshan Technoproject Private Limited (NTPL) is a technology-driven construction company in Bhubaneswar, Odisha — construction management, design & build, infrastructure development and BIM solutions.',
      path: '/',
      jsonLd: ORGANIZATION_LD,
    });
  }

  count(c: ProjectCategory): number {
    return PROJECTS.filter((p) => p.category === c).length;
  }
}
