import { ResponsiveImage, Sector } from '../core/models';

const img = (base: string, ratio: number, alt: string, widths = [800, 1600]): ResponsiveImage => ({
  base,
  widths,
  ratio,
  alt,
});

/**
 * Specialist sectors. Titles, client names and imagery come from the company's own
 * "concept to reality" portfolio visuals on the existing website (formerly slider1-5.jpg).
 */
export const SECTORS: Sector[] = [
  {
    slug: 'residential-commercial',
    title: 'Residential & Commercial Buildings',
    client: 'IMFA',
    icon: 'building',
    image: img('residential', 1600 / 1173, 'Multi-storey residential building for client IMFA'),
    split: img('residential-split', 1600 / 587, 'Residential building — from architectural sketch to completed design'),
  },
  {
    slug: 'resorts-tech-themed',
    title: 'Resorts & Tech-themed Buildings',
    client: 'Govt. of Odisha',
    icon: 'tree',
    image: img('resort', 1600 / 1306, 'Resort cottage with sloped roof and verandah for the Government of Odisha'),
    split: img('resort-split', 1600 / 627, 'Resort cottage — from sketch to built form'),
  },
  {
    slug: 'pre-engineered-ferro-cement',
    title: 'Pre-engineered & Ferro-cement Buildings',
    icon: 'cube',
    image: img('ferrocement', 1600 / 1459, 'Aerial view of ferro-cement dome structures set among forest landscaping'),
    split: img('ferrocement-split', 1600 / 729, 'Ferro-cement dome cluster — from concept sketch to design'),
  },
  {
    slug: 'water-treatment-plants',
    title: 'Water Treatment Plants',
    client: 'IMFA',
    icon: 'water',
    image: img('wtp', 1600 / 1248, 'Circular clarifier tank with steel bridge at a water treatment plant for IMFA'),
    split: img('wtp-split', 1600 / 624, 'Water treatment plant — from sketch to commissioned facility'),
  },
  {
    slug: 'beach-lakefront',
    title: 'Beach & Lakefront Developments',
    icon: 'wave',
    image: img('beach', 1600 / 1459, 'Landscaped beachfront promenade with watchtower and thatched shelter'),
    split: img('beach-split', 1600 / 729, 'Beachfront development — from sketch to completed promenade'),
  },
];

export const HERO_SLIDES: { image: ResponsiveImage; caption: string; client?: string }[] = [
  { image: img('beach-hero', 1920 / 1080, 'Completed beachfront promenade on the Odisha coast', [960, 1920]), caption: 'Beach & Lakefront Developments' },
  { image: img('ferrocement-hero', 1920 / 1080, 'Ferro-cement dome buildings among trees', [960, 1920]), caption: 'Pre-engineered & Ferro-cement Buildings' },
  { image: img('resort-hero', 1920 / 1080, 'Resort cottage overlooking water', [960, 1920]), caption: 'Resorts & Tech-themed Buildings', client: 'Govt. of Odisha' },
  { image: img('wtp-hero', 1920 / 1080, 'Water treatment plant clarifier', [960, 1920]), caption: 'Water Treatment Plants', client: 'IMFA' },
  { image: img('residential-hero', 1920 / 1080, 'Residential apartment blocks', [960, 1920]), caption: 'Residential & Commercial Buildings', client: 'IMFA' },
];

export const findSector = (slug: string) => SECTORS.find((s) => s.slug === slug);
