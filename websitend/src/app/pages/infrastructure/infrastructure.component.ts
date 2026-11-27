import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SeoService } from '../../core/seo.service';
import { COMPANY, WORKFORCE } from '../../data/company';
import { SECTORS } from '../../data/sectors';
import { CtaBandComponent } from '../../shared/cta-band.component';
import { IconComponent } from '../../shared/icon.component';
import { PageBannerComponent } from '../../shared/page-banner.component';
import { PictureComponent } from '../../shared/picture.component';
import { RevealDirective } from '../../shared/reveal.directive';
import { StatsBandComponent } from '../../shared/stats-band.component';

@Component({
  selector: 'app-infrastructure',
  standalone: true,
  imports: [PageBannerComponent, PictureComponent, IconComponent, RevealDirective, StatsBandComponent, CtaBandComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './infrastructure.component.html',
  styleUrl: './infrastructure.component.scss',
})
export class InfrastructureComponent {
  readonly company = COMPANY;
  readonly bannerImage = SECTORS[3].image;
  readonly techImage = SECTORS[2].image;
  readonly groups = WORKFORCE.map((g) => {
    const total = g.rows.reduce((sum, [, n]) => sum + n, 0);
    const max = Math.max(...g.rows.map(([, n]) => n));
    return { ...g, total, rows: g.rows.map(([label, n]) => ({ label, n, pct: Math.round((n / max) * 100) })) };
  });
  readonly grandTotal = this.groups.reduce((s, g) => s + g.total, 0);

  /** Technologies named on the existing website (welcome message + services). */
  readonly tech = [
    { icon: 'cube', title: 'Building Information Modeling', text: '3D simulation, clash detection and data-driven insights before work begins.' },
    { icon: 'blueprint', title: 'AutoCAD & Revit Automation', text: 'Accurate drawings and automated modelling workflows for faster design cycles.' },
    { icon: 'chip', title: 'IoT Monitoring', text: 'Smart construction solutions for real-time visibility on site.' },
    { icon: 'search', title: 'AI & Data Analytics', text: 'Analytics that support better planning, resource use and decision-making.' },
    { icon: 'calendar', title: 'Digital Project Management', text: 'Digital tools to plan, schedule and track every stage of delivery.' },
    { icon: 'shield', title: 'Smart Safety Systems', text: 'Proactive risk assessment, continuous training and strict compliance.' },
  ] as const;

  constructor() {
    inject(SeoService).set({
      title: 'Infrastructure & Team',
      description:
        'The people, workforce and construction technology behind Nidarshan Technoproject — leadership, core team, specialists, labour force and BIM-driven tools.',
      path: '/infrastructure',
    });
  }

  initials(name: string): string {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('');
  }
}
