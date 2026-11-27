import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ProjectCategory } from '../../core/models';
import { SeoService } from '../../core/seo.service';
import { PROJECT_CATEGORIES, PROJECTS } from '../../data/projects';
import { SECTORS } from '../../data/sectors';
import { CtaBandComponent } from '../../shared/cta-band.component';
import { IconComponent } from '../../shared/icon.component';
import { PageBannerComponent } from '../../shared/page-banner.component';
import { ProjectCardComponent } from '../../shared/project-card.component';
import { RevealDirective } from '../../shared/reveal.directive';

type Filter = ProjectCategory | 'All';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [PageBannerComponent, ProjectCardComponent, IconComponent, RevealDirective, CtaBandComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-page-banner
      title="Our Projects"
      eyebrow="Portfolio"
      subtitle="Delivering landmark infrastructure across Odisha and beyond — for government, industrial and institutional clients."
      [crumbs]="[{ label: 'Projects' }]"
      [image]="bannerImage"
    />

    <section class="section section--ivory">
      <div class="container">
        <div class="cats" appReveal>
          @for (c of categories; track c.name) {
            <button type="button" class="cat" [class.is-active]="filter() === c.name" (click)="filter.set(c.name)" [attr.aria-pressed]="filter() === c.name">
              <app-icon [name]="c.icon" />
              <span class="cat__n">{{ c.count }}</span>
              <span class="cat__l">{{ c.name }}</span>
            </button>
          }
        </div>

        <div class="toolbar" appReveal>
          <div class="tabs" role="group" aria-label="Filter by category">
            @for (f of filters; track f) {
              <button type="button" [class.is-active]="filter() === f" [attr.aria-pressed]="filter() === f" (click)="filter.set(f)">
                {{ f === 'All' ? 'All Projects' : f }}
              </button>
            }
          </div>
          <label class="search">
            <span class="visually-hidden">Search projects</span>
            <app-icon name="search" />
            <input type="search" placeholder="Search by name, client or place" [value]="query()" (input)="query.set($any($event.target).value)" />
          </label>
        </div>

        <p class="result-count" aria-live="polite">
          Showing <strong>{{ visible().length }}</strong> of {{ total }} projects
        </p>

        @if (visible().length) {
          <div class="grid grid--3">
            @for (p of visible(); track p.slug; let i = $index) {
              <app-project-card [project]="p" class="fade-in" [style.animation-delay.ms]="(i % 6) * 60" />
            }
          </div>
        } @else {
          <div class="empty">
            <app-icon name="search" />
            <p>No projects match “{{ query() }}”.</p>
            <button type="button" class="btn btn--outline" (click)="clear()">Clear filters</button>
          </div>
        }
      </div>
    </section>

    <app-cta-band heading="Planning a similar project? Let's build it together." />
  `,
  styleUrl: './projects.component.scss',
})
export class ProjectsComponent {
  readonly bannerImage = SECTORS[4].image;
  readonly filters: Filter[] = ['All', ...PROJECT_CATEGORIES];
  readonly total = PROJECTS.length;
  readonly categories = [
    { name: 'Infrastructure' as Filter, icon: 'road' as const },
    { name: 'Healthcare & Education' as Filter, icon: 'building' as const },
    { name: 'Hospitality & Tourism' as Filter, icon: 'tree' as const },
  ].map((c) => ({ ...c, count: PROJECTS.filter((p) => p.category === c.name).length }));

  filter = signal<Filter>('All');
  query = signal('');

  visible = computed(() => {
    const f = this.filter();
    const q = this.query().trim().toLowerCase();
    return PROJECTS.filter(
      (p) =>
        (f === 'All' || p.category === f) &&
        (!q || [p.name, p.location, p.client ?? '', p.category].some((v) => v.toLowerCase().includes(q))),
    );
  });

  constructor() {
    inject(SeoService).set({
      title: 'Projects',
      description:
        'Project portfolio of Nidarshan Technoproject: beach and island development, effluent treatment plant, town hall, hospital renovation, school, hostel and resort projects across Odisha.',
      path: '/projects',
    });
  }

  clear(): void {
    this.query.set('');
    this.filter.set('All');
  }
}
