import { Service } from '../core/models';

/**
 * Services offered — titles and highlight bullets are exactly those on the existing
 * nidarshan.in Services page. Overview paragraphs expand on those bullets only.
 */
export const SERVICES: Service[] = [
  {
    slug: 'construction-management',
    title: 'Construction Management',
    short: 'End-to-end planning, cost estimation and quality control.',
    icon: 'crane',
    highlights: ['End-to-end project planning', 'Cost estimation', 'Quality control & safety'],
    overview: [
      'We manage construction projects from first plan to final handover. Our team coordinates scheduling, resources, contractors and site activity so that work progresses in the right sequence and within the agreed budget.',
      'Cost estimation, quality control and site safety are built into every stage — supported by digital project management tools that keep clients informed and decisions grounded in data.',
    ],
    relatedSectors: ['residential-commercial', 'water-treatment-plants'],
  },
  {
    slug: 'design-and-build',
    title: 'Design & Build Solutions',
    short: 'Integrated design and construction with customized execution.',
    icon: 'blueprint',
    highlights: ['Integrated services', 'Customized solutions', 'Stakeholder collaboration'],
    overview: [
      'Our design & build approach brings design and construction under one team, giving clients a single point of responsibility from concept to completion.',
      'Every solution is customized to the site, purpose and budget, with close collaboration between clients, designers, engineers and stakeholders throughout.',
    ],
    relatedSectors: ['resorts-tech-themed', 'pre-engineered-ferro-cement'],
  },
  {
    slug: 'infrastructure-development',
    title: 'Infrastructure Development',
    short: 'Roads, bridges, utilities and urban projects.',
    icon: 'road',
    highlights: ['Roads, bridges, utilities', 'Urban projects', 'Sustainable practices'],
    overview: [
      'We deliver infrastructure that communities rely on — roads, bridges, utilities and urban development works — engineered for durability and executed with sustainable practices.',
      'Our infrastructure portfolio includes coastal and island development, beach development and effluent treatment works across Odisha.',
    ],
    relatedSectors: ['beach-lakefront', 'water-treatment-plants'],
  },
  {
    slug: 'bim-solutions',
    title: 'Building Information Modeling (BIM)',
    short: '3D simulation, data-driven insights and risk reduction.',
    icon: 'cube',
    highlights: ['3D simulation', 'Data-driven insights', 'Risk reduction'],
    overview: [
      'BIM sits at the heart of how we work. Using BIM, AutoCAD and Revit automation, we build accurate digital models of a project before construction begins.',
      '3D simulation lets clients visualise the outcome, detect clashes early and make data-driven decisions — reducing risk, rework and waste on site.',
    ],
    relatedSectors: ['residential-commercial', 'resorts-tech-themed'],
  },
  {
    slug: 'renovation-retrofitting',
    title: 'Renovation & Retrofitting',
    short: 'Structural upgrades and compliance for existing buildings.',
    icon: 'renovate',
    highlights: ['Structural upgrades', 'Compliance'],
    overview: [
      'We extend the life and performance of existing buildings through renovation, interior refurbishment and structural upgrades.',
      'Retrofitting work is planned to bring facilities in line with current codes and compliance requirements while keeping disruption to occupants to a minimum.',
    ],
    relatedSectors: ['residential-commercial'],
  },
  {
    slug: 'smart-construction',
    title: 'Smart Construction Solutions',
    short: 'IoT monitoring and AI-driven analytics.',
    icon: 'chip',
    highlights: ['IoT monitoring', 'AI analytics'],
    overview: [
      'Smart construction applies technology on site: IoT-based monitoring and AI-driven analytics that give real-time visibility of progress, resources and safety.',
      'The result is faster decisions, better resource utilization and safer worksites — in line with our vision of technology driving every construction process.',
    ],
    relatedSectors: ['pre-engineered-ferro-cement'],
  },
  {
    slug: 'consulting-advisory',
    title: 'Consulting & Advisory',
    short: 'Feasibility studies, regulatory planning and technology adoption.',
    icon: 'compass',
    highlights: ['Feasibility studies', 'Regulatory planning', 'Technology adoption'],
    overview: [
      'Before a project breaks ground, our consulting team helps clients answer the critical questions: is it feasible, what approvals are needed, and how should it be delivered?',
      'We provide feasibility studies, regulatory planning and guidance on adopting construction technologies such as BIM for better project outcomes.',
    ],
    relatedSectors: ['beach-lakefront'],
  },
];

export const findService = (slug: string) => SERVICES.find((s) => s.slug === slug);
