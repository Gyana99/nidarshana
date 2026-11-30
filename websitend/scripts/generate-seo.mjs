// Generates prerender-routes.txt and public/sitemap.xml from the slugs in src/app/data.
// Runs automatically before `npm run build` (see "prebuild" in package.json).
import { readFileSync, writeFileSync } from 'node:fs';

const SITE = 'https://www.nidarshan.in';
const slugs = (file) =>
  [...readFileSync(new URL(`../src/app/data/${file}`, import.meta.url), 'utf8').matchAll(/slug: '([^']+)'/g)].map((m) => m[1]);

const pages = [
  ['/', '1.0', 'monthly'],
  ['/about-us', '0.8', 'yearly'],
  ['/services', '0.9', 'monthly'],
  ['/projects', '0.9', 'monthly'],
  ['/infrastructure', '0.7', 'yearly'],
  ['/contact-us', '0.8', 'yearly'],
  ['/privacy-policy', '0.3', 'yearly'],
  ...slugs('services.ts').map((s) => [`/services/${s}`, '0.7', 'yearly']),
  ...slugs('projects.ts').map((s) => [`/projects/${s}`, '0.6', 'yearly']),
];

// '/admin/login' is prerendered as the client-side admin shell (see public/.htaccess); it is not in the sitemap.
writeFileSync(
  new URL('../prerender-routes.txt', import.meta.url),
  [...pages.map(([p]) => p), '/404', '/admin/login'].join('\n') + '\n',
);

const today = new Date().toISOString().slice(0, 10);
const xml =
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  pages
    .map(([p, pr, f]) => `  <url><loc>${SITE}${p}</loc><lastmod>${today}</lastmod><changefreq>${f}</changefreq><priority>${pr}</priority></url>`)
    .join('\n') +
  '\n</urlset>\n';
writeFileSync(new URL('../public/sitemap.xml', import.meta.url), xml);
console.log(`SEO: ${pages.length} routes written to prerender-routes.txt and public/sitemap.xml`);
