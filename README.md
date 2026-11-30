# Nidarshan Technoproject – Website, API & Admin Panel

| Folder       | What it is                                                                 |
|--------------|----------------------------------------------------------------------------|
| `websitend/` | Public website **and** the admin panel (Angular 18, prerendered/static)    |
| `ntpl-api/`  | Backend REST API (Lumen 8, runs on PHP 7.4 – 8.x) – contact form + admin endpoints |

The admin panel lives inside the Angular app under `websitend/src/app/admin/` (route `/admin`) so it
reuses the site's branding, build and hosting. All admin code is lazy-loaded and never downloaded by
public visitors.

---

## 1. Local setup (XAMPP on Windows)

Requirements: XAMPP (PHP 7.4 or newer, MariaDB/MySQL), Composer, Node.js 18+.

### 1.1 Database
Start **MySQL** from the XAMPP Control Panel, then:

```powershell
cd E:\Xampp\htdocs\nidarshana\ntpl-api
composer install
copy .env.example .env        # then edit DB_* / ADMIN_SEED_* values if needed
php artisan migrate           # creates/updates the tables
php artisan db:seed           # creates the default admin (safe to run again)
```

`.env` defaults: database `nidarshana_db`, user `root`, empty password (XAMPP default). Create the
database first if it does not exist:

```powershell
E:\Xampp\mysql\bin\mysql.exe -u root -e "CREATE DATABASE IF NOT EXISTS nidarshana_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
```

**Alternative without artisan:** import `ntpl-api/database/sql/nidarshana_db.sql` in phpMyAdmin
(creates the DB, all tables and the default admin).

### 1.2 Run the API

```powershell
cd E:\Xampp\htdocs\nidarshana
E:\Xampp\php\php.exe -S localhost:8000 -t ntpl-api/public
```

### 1.3 Run the website + admin panel

```powershell
cd E:\Xampp\htdocs\nidarshana\websitend
npm install
npm start
```

- Website: <http://localhost:4200>
- **Admin panel: <http://localhost:4200/admin>** (redirects to `/admin/login`)

`src/environments/environment.ts` points the site at `http://localhost:8000/`.

### 1.4 Default admin login (development only)

| Field    | Value               |
|----------|---------------------|
| User ID  | `admin`             |
| Password | `Admin@123`         |
| Name     | Administrator       |
| Email    | admin@example.com   |
| Phone    | 9999999999          |

Change these through `ADMIN_SEED_*` in `ntpl-api/.env` **before** running `db:seed`. The seeder only
creates the account when the username does not exist, so it never duplicates or resets it.
`Admin@123` is a development credential: in `APP_ENV=production` the seeder refuses to use it, and an
already seeded account must get a new password before go-live, for example:

```powershell
php -r "echo password_hash('NEW-STRONG-PASSWORD', PASSWORD_BCRYPT);"
# then: UPDATE admin_users SET password='<hash>' WHERE username='admin';
```

---

## 2. Production build & deployment

```powershell
cd websitend
npm run build          # output: dist/website/browser  (static, prerendered)
```

- Deploy `dist/website/browser/` as the web root. The bundled `.htaccess` serves prerendered pages
  and rewrites every `/admin/*` URL to the prerendered admin shell (`admin/login/index.html`).
- Serve `ntpl-api/public` under `/api/` (production `environment.prod.ts` uses `https://nidarshan.in/api/`).
  Admin endpoints are then `/api/admin/...`.
- In `ntpl-api/.env` set `APP_ENV=production`, `APP_DEBUG=false`, real DB credentials, and
  `CORS_ALLOWED_ORIGINS=https://www.nidarshan.in,https://nidarshan.in`.
- `.env` is git-ignored. Never commit it.

### PHP 7.4 hosting

The API targets **PHP 7.4** (`composer.json` → `config.platform.php = 7.4.33`), so Composer always
resolves package versions that run on 7.4, even when you run Composer on a newer PHP locally.
Required PHP extensions: `openssl`, `pdo_mysql`, `mbstring`, `json`, `tokenizer`, `ctype`.

If the host has no SSH/Composer, build the vendor folder locally and upload it:

```powershell
cd ntpl-api
composer install --no-dev --optimize-autoloader
```

Upload `ntpl-api/` including `vendor/` (but not `.env`, which you create on the server). Then run
`php artisan migrate --force` there, or import `database/sql/nidarshana_db.sql` through phpMyAdmin.
After deploying, re-run `composer install` (with dev packages) locally if you want to run the tests again.

> Note: PHP 7.4 and Lumen 8 no longer receive security updates. When the host offers PHP 8.1+,
> raise `config.platform.php` and the framework version (`laravel/lumen-framework` ^10) and run `composer update`.

---

## 3. Configuration (`ntpl-api/.env`)

| Key | Default | Purpose |
|-----|---------|---------|
| `DB_*` | `nidarshana_db`, root | Database connection |
| `APP_TIMEZONE` / `DB_TIMEZONE` | `Asia/Kolkata` / `+05:30` | Keep in sync so timestamps are stored correctly |
| `CORS_ALLOWED_ORIGINS` | `http://localhost:4200` | Comma separated list or `*` |
| `CONTACT_PAYLOAD_KEY` | existing key | AES key shared with the website (`environment.key`) |
| `CONTACT_RATE_LIMIT` / `CONTACT_RATE_WINDOW_MINUTES` | 5 / 10 | Max enquiries per IP per window |
| `CONTACT_DUPLICATE_WINDOW_MINUTES` | 10 | Identical enquiries inside this window are stored once |
| `ADMIN_TOKEN_TTL_MINUTES` | 480 | Admin session lifetime |
| `ADMIN_LOGIN_MAX_ATTEMPTS` / `ADMIN_LOGIN_DECAY_MINUTES` | 5 / 15 | Login rate limiting |
| `ADMIN_SEED_*` | see §1.4 | Default admin created by the seeder |

---

## 4. Database

| Table | Notes |
|-------|-------|
| `contact_us` | Existing enquiry table (reused). Added `service` ("Service Interested In", shown as *Subject*) and `location` ("Project Location") columns + `created_at` index. Columns: `id, full_name, mobile_no, email, service, location, message, created_at, updated_at`. |
| `admin_users` | `id, name, username (unique), email (unique), phone, password (bcrypt), status (1 active / 0 inactive), last_login_at, created_at, updated_at` |
| `admin_access_tokens` | Admin sessions: only the SHA-256 hash of each bearer token is stored, with expiry; deleted on logout. |

Migrations: `ntpl-api/database/migrations/`. Seeder: `ntpl-api/database/seeders/AdminUserSeeder.php`.

---

## 5. API reference

Base URL: `http://localhost:8000/` locally, `https://nidarshan.in/api/` in production.
All responses are JSON `{ "status": true|false, "message": ..., "data": ... }`.

| Method | Endpoint | Auth | Purpose |
|--------|----------|------|---------|
| POST | `contact-us` | – | Submit the Contact Us form (existing endpoint, reused) |
| POST | `admin/login` | – | Admin login → bearer token |
| POST | `admin/logout` | Bearer | Revoke current token |
| GET | `admin/profile` | Bearer | Logged-in admin details |
| GET | `admin/contacts` | Bearer | List enquiries (search, date range, pagination) |
| GET | `admin/contacts/{id}` | Bearer | Full enquiry details |
| GET | `logs` | Bearer | Server log viewer (HTML). Optional `?date=YYYY-MM-DD&search=` |

**POST `contact-us`**: body `{ "data": "<base64 AES-128-ECB of JSON>" }`, where the JSON is
`{ full_name, mobile_no, email, service?, location?, message }`.
Responses: `201` saved · `422` validation errors · `429` rate-limited · `400` bad payload.

**POST `admin/login`**: body `{ "username": "admin", "password": "..." }`.
`200` → `data: { token, token_type: "Bearer", expires_at, admin }` · `401` invalid credentials ·
`403` inactive account · `422` missing fields · `429` too many attempts.
Send the token as `Authorization: Bearer <token>`.

**GET `logs`**: the log viewer requires an admin token. A plain browser visit returns `401`, because
browsers don't send the header on navigation. Use an API client or curl, e.g.:

```powershell
curl.exe -H "Authorization: Bearer <token>" "http://localhost:8000/logs?date=2026-11-30" -o logs.html
```

**GET `admin/contacts`**: query `search` (name / email / phone / subject), `from`, `to`
(`YYYY-MM-DD`, inclusive), `page`, `per_page` (10 | 25 | 50 | 100). Latest first.
Returns `data[]` (with a truncated `message_preview`) and
`meta: { total, overall_total, page, per_page, last_page, from, to }`.

---

## 6. Security summary

- Passwords hashed with bcrypt; password hashes and token hashes are never returned by the API.
- Admin auth: random 256-bit bearer tokens, stored hashed, expiring, revoked on logout; checked by
  `AdminAuthenticate` middleware on every admin endpoint. Inactive admins are rejected.
  Because tokens are sent in a header (not cookies), the API is not exposed to CSRF.
- Login rate limiting per User ID + IP (and per IP), with uniform error messages and constant-time checks.
- Contact form: server-side validation, honeypot, per-IP rate limit, duplicate suppression,
  control-character stripping.
- SQL injection: Eloquent/query builder with bound parameters only (LIKE wildcards escaped).
- XSS: values are stored as typed and rendered with Angular's automatic escaping. No `innerHTML` is used for data.
- Admin pages: client-side route guards + server-side authorisation, `noindex` meta, `robots.txt` disallow,
  `Cache-Control: no-store` on admin API responses.

---

## 7. Adding the Job module later

`/admin/job-details` is a protected placeholder. To build the module, add child routes in
`websitend/src/app/admin/admin.routes.ts`, menu items in `AdminLayoutComponent.nav`, and API routes in
the `admin` group of `ntpl-api/routes/web.php` (behind `admin.auth`).
