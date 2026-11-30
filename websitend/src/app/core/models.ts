/** Shared content models. Data lives in `src/app/data/*` and can later be served by an API. */

export type IconName =
  | 'crane'
  | 'blueprint'
  | 'road'
  | 'cube'
  | 'renovate'
  | 'chip'
  | 'compass'
  | 'shield'
  | 'leaf'
  | 'clock'
  | 'users'
  | 'award'
  | 'phone'
  | 'mail'
  | 'pin'
  | 'globe'
  | 'arrow'
  | 'whatsapp'
  | 'building'
  | 'hardhat'
  | 'water'
  | 'wave'
  | 'tree'
  | 'search'
  | 'check'
  | 'calendar'
  | 'briefcase'
  // admin panel
  | 'menu'
  | 'logout'
  | 'user'
  | 'eye'
  | 'eyeOff'
  | 'close'
  | 'chevronLeft'
  | 'chevronRight'
  | 'alert'
  | 'inbox'
  | 'lock';

/** Responsive image generated into /public/images as `<base>-<width>.{avif,webp}`. */
export interface ResponsiveImage {
  base: string;
  widths: number[];
  /** Intrinsic aspect ratio of the largest width (w / h). */
  ratio: number;
  alt: string;
}

export interface Service {
  slug: string;
  title: string;
  short: string;
  icon: IconName;
  /** Bullet points exactly as published on the existing website. */
  highlights: string[];
  /** Longer copy for the service detail page. */
  overview: string[];
  relatedSectors: string[];
}

export interface Sector {
  slug: string;
  title: string;
  client?: string;
  icon: IconName;
  image: ResponsiveImage;
  split: ResponsiveImage;
}

export type ProjectCategory = 'Infrastructure' | 'Healthcare & Education' | 'Hospitality & Tourism';

export interface Project {
  slug: string;
  name: string;
  category: ProjectCategory;
  location: string;
  client?: string;
  summary: string;
  /** Sector visual. Only set where the company's own portfolio imagery matches the project type. */
  image?: ResponsiveImage;
  icon: IconName;
  featured?: boolean;
}

export interface Stat {
  value: number;
  suffix?: string;
  label: string;
  note?: string;
}

export interface Breadcrumb {
  label: string;
  url?: string;
}
