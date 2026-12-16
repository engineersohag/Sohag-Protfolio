# SohagOps API contract

The marketing site at `https://sohagops.com/` can load **services**, **projects**, and **skills** from a Laravel JSON API, and can post the contact form to the same API. Until that API exists, the site uses the bundled copy in `landing/src/content.js` and the contact form opens `mailto:hello@sohagops.com`.

This document is the contract the Laravel app should implement. The frontend already accepts the shapes below.

## Base URL

Build-time environment variable, **origin only** (no path, no trailing slash):

```bash
VITE_API_URL=https://api.sohagops.com
```

Leave it empty to disable network calls. GitHub Actions reads the repository variable `VITE_API_URL` during the cPanel deploy (`deploy-cpanel.yml`). Set that variable and push to `main` when the API is ready. An empty or unreachable API never blanks the page: each section falls back to the bundled content.

Requests are:

| Method | URL |
| --- | --- |
| `GET` | `{VITE_API_URL}/api/services?site=main` |
| `GET` | `{VITE_API_URL}/api/projects?site=main` |
| `GET` | `{VITE_API_URL}/api/skills?site=main` |
| `GET` | `{VITE_API_URL}/api/projects/{slug}?site=main` |
| `POST` | `{VITE_API_URL}/api/contact` with `"site": "main"` |

`site` is `main` (sohagops.com) or `bd` (sohagops.com/bd). If the query is omitted, treat it as `main`. The two sites do not share rows.

Suggested Laravel routes:

```php
Route::prefix('api')->group(function () {
    Route::get('/services', [ServiceController::class, 'index']);
    Route::get('/projects', [ProjectController::class, 'index']);
    Route::get('/skills', [SkillController::class, 'index']);
    Route::post('/contact', [ContactController::class, 'store']);
});
```

These endpoints are public. No bearer token. Rate-limit `POST /api/contact`.

## CORS

Allow the marketing origins and the preflight headers the browser sends.

- Origins: `https://sohagops.com`, `https://www.sohagops.com`
- Methods: `GET`, `POST`, `OPTIONS`
- Headers: `Accept`, `Content-Type`
- `Accept` and `Content-Type` are `application/json`

Local development also calls the API from `http://localhost:5174` when `VITE_API_URL` is set. Add that origin only in local or staging CORS config.

## Response envelope

Prefer a Laravel API resource envelope. A bare JSON array is also accepted.

```json
{ "data": [] }
```

Laravel pagination (`data`, `links`, `meta`) works: the site reads `data` and ignores the rest.

Records are ordered by `sort_order` ascending when that field is present. Records without it keep their original order, after the numbered ones.

An empty list, a non-JSON body, or any network/HTTP failure keeps the bundled content for that section. A successful list replaces the bundled list entirely.

## GET /api/services

```json
{
  "data": [
    {
      "id": 1,
      "slug": "workflow-integration",
      "number": "01",
      "title": "Workflow Integration",
      "summary": "Connect the CRM, project tools, forms, and inboxes the agency already uses.",
      "items": [
        { "label": "CRM and project management integration", "future": false },
        "Lead-to-client handoff"
      ],
      "sort_order": 1
    }
  ]
}
```

| Field | Rules |
| --- | --- |
| `id` | Optional integer. |
| `slug` | Optional string. Used as the contact form value. Falls back to `id`. |
| `number` | Optional. Display label such as `"01"`. Falls back to the position. |
| `title` | Required string. Records without a title are dropped. |
| `summary` | Optional string. |
| `items` | Optional array. Each entry is a string, or `{ "label": "...", "future": false }`. `future: true` shows a "Future" tag (use this for Custom AI Business Agents). |
| `sort_order` | Optional number. |

## GET /api/projects

```json
{
  "data": [
    {
      "id": 1,
      "slug": "hi-tech-it-institute",
      "title": "Hi-Tech IT Institute",
      "summary": "Admissions, certificate verification, and student and staff portals.",
      "tags": ["Custom software", "Operations"],
      "href": "/bd/projects/hi-tech-it-institute",
      "external_url": "https://hi-techit.institute/",
      "sort_order": 1
    }
  ]
}
```

| Field | Rules |
| --- | --- |
| `title` | Required string. |
| `summary` | Required string. `description` is accepted as an alias. |
| `slug` | Optional string. |
| `tags` | Optional array of strings. |
| `href` | Optional path or URL the card links to. `portfolio_path` is an alias. Defaults to `/bd/projects`. |
| `external_url` | Optional. Reserved for a live-site link. The current card uses `href`. |
| `sort_order` | Optional number. |

Records missing `title` or `summary` are dropped. If every record is dropped, the bundled projects stay.

## GET /api/skills

```json
{
  "data": [
    {
      "id": 1,
      "slug": "crm-integration",
      "name": "CRM integration",
      "summary": "HubSpot and GoHighLevel connected to the rest of the client journey.",
      "sort_order": 1
    }
  ]
}
```

| Field | Rules |
| --- | --- |
| `name` | Required string. `title` is an alias. |
| `summary` | Required string. |
| `slug` | Optional string. |
| `sort_order` | Optional number. |

## POST /api/contact

`Content-Type: application/json`

```json
{
  "name": "Jane Smith",
  "email": "jane@agency.co.uk",
  "company": "Northwind Digital",
  "role": "Founder / Co-founder",
  "service": "workflow-integration",
  "message": "HubSpot leads never become ClickUp tasks, and the account manager retypes them.",
  "fax_number": "",
  "site": "main"
}
```

| Field | Rules |
| --- | --- |
| `name` | Required string, 2–120 characters. |
| `email` | Required email, max 180. |
| `company` | Optional string, max 160. The agency name. |
| `role` | Optional string, max 120. One of the roles the form offers, or free text. |
| `service` | Optional string, max 80. A service `slug`. Empty when the visitor chose "Not sure yet". |
| `message` | Required string, 20–5000 characters. |
| `fax_number` | Honeypot. Must be empty. If it is not empty, drop the submission and still return success so the bot is not told it failed. |
| `site` | Required for new clients. `main` or `bd`. Defaults to `main` when missing. |

### Success — `200` or `201`

```json
{
  "ok": true,
  "message": "Thanks. We will reply shortly."
}
```

`message` is shown on the thank-you panel. A body without `ok` is still treated as success when the HTTP status is 2xx.

### Validation error — `422`

```json
{
  "ok": false,
  "message": "Please check the form.",
  "errors": {
    "email": ["Enter a valid email address."],
    "message": ["Add a short note, at least a sentence."]
  }
}
```

`errors` values may be a string or an array of strings (Laravel's default). The form shows these and does **not** fall back to email, because the API is up.

### Unavailable — `404`, `5xx`, network error, or `VITE_API_URL` unset

The form opens the visitor's mail client with a `mailto:hello@sohagops.com` link that already contains their answers, and shows the same link on the page. Do not return `ok: true` unless the message was actually stored or sent.

## What the frontend will not send

No files, no authentication headers, and no fields other than the JSON object above. Store and notify from Laravel (database row plus mail to `hello@sohagops.com`). The marketing site has no SMTP credentials.

## Site switcher

The Laravel admin (separate repo) has two content sets:

| `site` | Public site | Frontend |
| --- | --- | --- |
| `main` | https://sohagops.com/ | `landing/` sends `?site=main` and `"site": "main"` |
| `bd` | https://sohagops.com/bd/ | the portfolio sends `?site=bd` and `"site": "bd"` |

Same routes. Filter every query by `site`. Do not return `main` rows to `/bd` or the reverse.

Bangla copy for `bd` is stored in the admin. The portfolio falls back to its bundled Bangla content when `VITE_API_URL` is empty or the request fails. The English landing falls back to `landing/src/content.js`.

## GET /api/services?site=bd

Richer than the marketing cards. `project_type` stays one of the English contact-form values so "discuss this service" can pre-select it.

```json
{
  "data": [
    {
      "id": 1,
      "slug": "business-websites",
      "icon": "website",
      "title": "বিজনেস ওয়েবসাইট ডেভেলপমেন্ট",
      "summary": "দ্রুত ও বিশ্বাসযোগ্য ওয়েবসাইট।",
      "solves": ["পুরনো বা ধীর সাইট"],
      "benefits": ["মোবাইল-ফার্স্ট"],
      "tech": ["React", "Laravel"],
      "project_type": "Business Website Development",
      "sort_order": 1
    }
  ]
}
```

`icon` is one of `website`, `redesign`, `app`, `ai`, `chat`, `whatsapp`, `workflow`, `crm`, `cart`, `api`, `maintenance`.

## GET /api/skills?site=bd

Categories, not the flat marketing list. `slug` should match a known category when possible (`frontend`, `backend`, `database`, `ai`, `automation`, `devops`) so the page can keep its icons.

```json
{
  "data": [
    {
      "id": 1,
      "slug": "frontend",
      "name": "ফ্রন্টএন্ড ডেভেলপমেন্ট",
      "short_name": "ফ্রন্টএন্ড",
      "summary": "আধুনিক ইন্টারফেস।",
      "skills": [
        { "title": "React.js", "tag": "UI লাইব্রেরি" }
      ],
      "sort_order": 1
    }
  ]
}
```

## GET /api/projects?site=bd

One list for the grid. `kind` is `real` (modal), `case` (page at `/bd/projects/{slug}`) or `concept` (page at `/bd/concepts/{slug}`).

```json
{
  "data": [
    {
      "id": 1,
      "kind": "real",
      "title": "As Above Funding — AI-চালিত ট্রেডিং ও প্রপ ফার্ম প্ল্যাটফর্ম",
      "description": "চ্যালেঞ্জ কেনা থেকে payout পর্যন্ত এক প্ল্যাটফর্ম।",
      "technologies": ["Laravel", "React.js"],
      "image": "/project/aaf.png",
      "live_link": "https://app.asabovefunding.com/",
      "app_link": null,
      "challenges": ["Rithmic, WealthCharts ও Volumetrica Trading যুক্ত।"],
      "groups": ["fintech", "ai", "web"],
      "sort_order": 1
    },
    {
      "kind": "case",
      "slug": "hi-tech-it-institute",
      "name": "Hi-Tech IT Institute",
      "title": "মাল্টি-ব্রাঞ্চ এডুকেশন ম্যানেজমেন্ট প্ল্যাটফর্ম",
      "category": "শিক্ষা",
      "groups": ["education", "web"],
      "summary": "অনলাইন ভর্তি ও সার্টিফিকেট যাচাই।",
      "image": "/project/hitech/home.webp",
      "url": "https://hi-techit.institute/",
      "sort_order": 2
    },
    {
      "kind": "concept",
      "slug": "propertypulse-real-estate-leads",
      "name": "PropertyPulse",
      "title": "রিয়েল এস্টেট লিড সংগ্রহ ও সম্পত্তি জিজ্ঞাসার প্ল্যাটফর্ম",
      "category": "রিয়েল এস্টেট",
      "groups": ["web"],
      "tagline": "ব্রাউজারকে যোগ্য জিজ্ঞাসায় রূপ দিন।",
      "visual": "listings",
      "palette": { "primary": "#1d4ed8", "secondary": "#f59e0b", "surface": "#eff6ff" },
      "sort_order": 3
    }
  ]
}
```

`groups` use the filter ids: `web`, `fintech`, `ai`, `social`, `ecommerce`, `education`.

## GET /api/projects/{slug}?site=bd

Full case study or concept. Same fields as the list item, plus the body the page renders.

Case study (`kind: "case"`):

| Field | Use |
| --- | --- |
| `tagline`, `overview`, `problem`, `solution`, `role` | Prose |
| `gallery` | `[{ "src": "/project/hitech/home.webp", "alt": "…" }]` |
| `live`, `platform`, `planned` | String arrays. `planned` is roadmap, not live. |
| `tech` | String array |
| `related_service` | English contact-form project type |

Concept (`kind: "concept"`):

| Field | Use |
| --- | --- |
| `problem`, `solution`, `tagline`, `ux`, `experience_note` | Prose |
| `features`, `value`, `architecture` | String arrays |
| `tech` | String array, product names may stay in English |
| `visual` | Illustration key already in the frontend (`listings`, `tradeReview`, …) |
| `palette` | `{ "primary", "secondary", "surface", "dark"? }` |
| `related_service` | English contact-form project type |

Image paths are root-relative and the portfolio prefixes `/bd` itself. Do not prefix them in the API.

## POST /api/contact from /bd

The portfolio form sends the older field names plus `site`:

```json
{
  "site": "bd",
  "name": "রহিম আহমেদ",
  "email": "rahim@example.com",
  "company": "উদাহরণ লিমিটেড",
  "projectType": "Business Website Development",
  "budget": "$1,000 – $3,000",
  "message": "আমাদের ভর্তি প্রক্রিয়া এখনো স্প্রেডশিটে চলে।",
  "website": ""
}
```

`projectType` and `budget` are the English option values, not the Bangla labels. `website` is the honeypot and must be empty. Validate `name`, `email`, `projectType` and `message` (at least 20 characters). Store the row with `site = bd` and notify `sohag.devmail@gmail.com`. The marketing form (`site = main`) still uses `service` and `role` and notifies `hello@sohagops.com`.

If `VITE_API_URL` is unset, `/bd` tries the same-origin Netlify function at `/api/contact` and, if that is unavailable, opens a `mailto:` to `sohag.devmail@gmail.com`.
