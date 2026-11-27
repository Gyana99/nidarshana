# Nidarshan Technoproject — Website (Angular 18)

Corporate website for **Nidarshan Technoproject Private Limited (NTPL)**, Bhubaneswar.
Standalone Angular 18 components, custom SCSS design system, lazy-loaded routes and
**static prerendering** of every page for SEO and fast first paint.

## Quick start

```bash
npm install
npm start            # dev server → http://localhost:4200
npm run build        # production build → dist/website/browser
```

Requires Node.js 18.19+ (tested on Node 20).

## Pages

| Route | Page |
|---|---|
| `/` | Home (hero, intro, stats, services, sectors, projects, why us, process, director's message, CTA, contact) |
| `/about-us` | About, vision & mission, leadership |
| `/services`, `/services/:slug` | Services list + 7 service detail pages |
| `/projects`, `/projects/:slug` | Filterable/searchable portfolio + 14 project pages |
| `/infrastructure` | Infrastructure & team (directors, workforce, technology) |
| `/contact-us` | Contact details, enquiry form, Google Map, WhatsApp |
| `/privacy-policy` | Privacy policy |
| `/404` (and any unknown URL) | Not-found page (`noindex`) |

## Where to edit content

All copy lives in typed data files — no template edits needed for routine updates:

| File | Contents |
|---|---|
| `src/app/data/company.ts` | Name, CIN, phones, email, WhatsApp, addresses, directors, about/vision/mission copy, **homepage stats**, why-us, process, workforce, **testimonials** |
| `src/app/data/services.ts` | Services (slug, title, highlights, overview) |
| `src/app/data/projects.ts` | Projects (name, category, location, client, summary, image) |
| `src/app/data/sectors.ts` | Specialist sectors and hero slides |

After adding/removing a service or project, `npm run build` regenerates the prerender route
list and `public/sitemap.xml` automatically (`scripts/generate-seo.mjs`).

### Content rules followed (please keep)
* All company facts come from the previous nidarshan.in content. Nothing was invented.
* **Stats** are derived from published facts (14 named projects, workforce table, 5 sectors).
  The old site's "120+ projects / 15+ years / 20+ ongoing" conflicts with the 2022
  incorporation date, so it is **not shown** until the business confirms it — edit `STATS`.
* **Testimonials** section is hidden until real, client-approved quotes are added to `TESTIMONIALS`.
* Projects without a real photo show a branded blueprint tile instead of stock imagery.
* **Social links** render in the footer only when added to `COMPANY.social`.
* **WhatsApp** uses the published mobile number; set `COMPANY.whatsapp = ''` to hide it if
  that number is not on WhatsApp.

## Images

Optimized AVIF + WebP files live in `public/images/` (served with `srcset`, intrinsic sizes
and lazy loading). They are generated from the originals in `design-source/`:

```bash
pip install Pillow
python scripts/optimize-images.py
```

To add a real photo for a project, see the instructions at the top of that script.

## Contact form / backend

The form posts to the existing Lumen API in `../ntpl-api` (`POST {apiurl}contact-us`), using
the same AES payload format as before (`src/app/core/enquiry.service.ts`).

* API base URL: `src/environments/environment.ts` (dev, `http://localhost:8000/`) and
  `environment.prod.ts` (prod, `https://nidarshan.in/api/`).
* The API stores `full_name, mobile_no, email, message`. The new **Service** and
  **Project location** fields are prepended to `message` (e.g.
  `[Service: BIM | Project location: Puri]`) so nothing is lost. To store them in their own
  columns, add them to the migration, `ContactUs::$fillable` and the controller validator, then
  send them as separate fields from `EnquiryService.submit()`.
* The form shows a real success message only when the API returns `status: true`; network or
  validation failures show an error with the phone/email fallback. A hidden honeypot field
  filters basic spam bots.
* Run the API locally: `cd ../ntpl-api && php -S localhost:8000 -t public` (with its `.env`
  database configured).

> Note: the AES key is shipped to the browser, so it obscures but does not secure the payload.
> HTTPS is what protects the data in transit. Consider adding server-side rate limiting.

## Deployment (Apache / XAMPP / shared hosting)

1. `npm run build`
2. Upload the **contents** of `dist/website/browser/` to the web root (e.g. `public_html/`).
   It includes `.htaccess`, which:
   * serves prerendered pages at clean URLs (`/about-us` → `about-us/index.html`),
   * returns a real 404 status with the prerendered not-found page,
   * leaves `/api/` untouched for the backend,
   * sets long-term caching for hashed assets/images and gzip compression.
3. Requires `mod_rewrite` (and ideally `mod_expires`, `mod_deflate`) with `AllowOverride All`.

For Nginx, use the equivalent: `try_files $uri $uri/index.html =404; error_page 404 /404/index.html;`.

To deploy under a sub-folder instead of the domain root, build with
`npx ng build --base-href /subfolder/` and adjust the `ErrorDocument` path in `.htaccess`.

## SEO

* Unique `<title>`, meta description, canonical, Open Graph and Twitter tags per page
  (`src/app/core/seo.service.ts`); `GeneralContractor` JSON-LD on the home page;
  breadcrumb microdata on inner pages.
* `public/robots.txt` and auto-generated `public/sitemap.xml`
  (update `SITE` in `scripts/generate-seo.mjs` if the domain changes).
* Every route is prerendered to static HTML, so crawlers get full content without JavaScript.

## Project structure

```
src/app/
  core/        models, SEO service, enquiry (API) service
  data/        all site content
  shared/      header, footer, page banner, cards, contact form/block, CTA, stats,
               sector showcase, process timeline, icon set, <picture>, reveal & count-up directives
  pages/       one lazy-loaded standalone component per route
src/styles.scss         global design system (buttons, sections, forms, animations)
src/styles/_tokens.scss brand colours, fonts, breakpoints, mixins
```

Brand palette: Navy `#14283D`, Charcoal `#20272D`, Orange `#F47B20`, Concrete `#E8EAEC`,
Ivory `#F7F5F0`, White. Fonts: Archivo (headings) + Manrope (body).
