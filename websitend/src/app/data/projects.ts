import { Project, ProjectCategory } from '../core/models';
import { SECTORS } from './sectors';

const sectorImage = (slug: string) => SECTORS.find((s) => s.slug === slug)!.image;

/**
 * Project portfolio — names and categories exactly as listed on the existing
 * nidarshan.in Projects page. Locations are taken from the project names; where a
 * name does not state a place, the location is given only as "Odisha".
 *
 * Images: only projects whose type matches one of the company's own sector visuals
 * carry an image; others render a branded blueprint tile. Replace / add real site
 * photographs per project when available (generate `<base>-800/1600.{webp,avif}`
 * into /public/images and set `image`).
 */
export const PROJECTS: Project[] = [
  // ---------- Infrastructure ----------
  {
    slug: 'kalijai-island-iczmp',
    name: 'Kalijai Island – ICZMP',
    category: 'Infrastructure',
    location: 'Kalijai Island, Chilika, Odisha',
    summary: 'Island development works under the Integrated Coastal Zone Management Project (ICZMP).',
    icon: 'wave',
    featured: true,
  },
  {
    slug: 'chandrabhaga-beach-development',
    name: 'Chandrabhaga Puri – Beach Development',
    category: 'Infrastructure',
    location: 'Chandrabhaga, Puri, Odisha',
    summary: 'Beach development works at Chandrabhaga in Puri district.',
    image: sectorImage('beach-lakefront'),
    icon: 'wave',
    featured: true,
  },
  {
    slug: 'blue-flag-beach-sunapur',
    name: 'Blue Flag Beach – Sunapur',
    category: 'Infrastructure',
    location: 'Sunapur, Odisha',
    summary: 'Beach development works at Sunapur.',
    icon: 'wave',
  },
  {
    slug: 'etp-sukinda-imfa',
    name: '250 LPS ETP at Sukinda for IMFA',
    category: 'Infrastructure',
    location: 'Sukinda, Odisha',
    client: 'IMFA',
    summary: 'A 250 litres-per-second effluent treatment plant (ETP) at Sukinda for IMFA.',
    image: sectorImage('water-treatment-plants'),
    icon: 'water',
    featured: true,
  },
  {
    slug: 'town-hall-jajpur-bipf',
    name: 'Town Hall at Jajpur for BIPF',
    category: 'Infrastructure',
    location: 'Jajpur, Odisha',
    client: 'BIPF',
    summary: 'Construction of a town hall at Jajpur for BIPF.',
    icon: 'building',
    featured: true,
  },
  {
    slug: 'garhmadhupur-baulapurpatna-epil',
    name: 'Garhmadhupur & Baulapurpatna – EPIL',
    category: 'Infrastructure',
    location: 'Odisha',
    client: 'EPIL',
    summary: 'Infrastructure works at Garhmadhupur and Baulapurpatna for EPIL.',
    icon: 'road',
  },

  // ---------- Healthcare & Education ----------
  {
    slug: 'ama-hospital-renovation',
    name: 'AMA Hospital Renovation',
    category: 'Healthcare & Education',
    location: 'Odisha',
    summary: 'Renovation of AMA Hospital.',
    icon: 'renovate',
  },
  {
    slug: 'activity-centre-buxi-jagabandhu-school',
    name: 'Activity Centre – Buxi Jagabandhu School',
    category: 'Healthcare & Education',
    location: 'Odisha',
    summary: 'Construction of an activity centre for Buxi Jagabandhu School.',
    icon: 'building',
  },
  {
    slug: 'dav-school-library-interior',
    name: 'DAV School Library Interior',
    category: 'Healthcare & Education',
    location: 'Odisha',
    summary: 'Interior fit-out of the DAV School library.',
    icon: 'blueprint',
  },
  {
    slug: 'imfa-hostel',
    name: 'IMFA Hostel',
    category: 'Healthcare & Education',
    location: 'Odisha',
    client: 'IMFA',
    summary: 'Hostel building for IMFA.',
    image: sectorImage('residential-commercial'),
    icon: 'building',
    featured: true,
  },

  // ---------- Hospitality & Tourism ----------
  {
    slug: 'odisha-govt-resorts-sunapur',
    name: 'Odisha Govt Resorts – Sunapur',
    category: 'Hospitality & Tourism',
    location: 'Sunapur, Odisha',
    client: 'Govt. of Odisha',
    summary: 'Resort development at Sunapur for the Government of Odisha.',
    image: sectorImage('resorts-tech-themed'),
    icon: 'tree',
    featured: true,
  },
  {
    slug: 'dangamala-resort',
    name: 'Dangamala Resort',
    category: 'Hospitality & Tourism',
    location: 'Dangamala, Odisha',
    summary: 'Resort development at Dangamala.',
    icon: 'tree',
  },
  {
    slug: 'debrigarh-resort',
    name: 'Debrigarh Resort',
    category: 'Hospitality & Tourism',
    location: 'Debrigarh, Odisha',
    summary: 'Resort development at Debrigarh.',
    icon: 'tree',
  },
  {
    slug: 'daringbadi-resort-museum',
    name: 'Daringbadi Resort & Museum',
    category: 'Hospitality & Tourism',
    location: 'Daringbadi, Odisha',
    summary: 'Resort and museum development at Daringbadi.',
    icon: 'building',
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = ['Infrastructure', 'Healthcare & Education', 'Hospitality & Tourism'];

export const findProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);
