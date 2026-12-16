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
| `GET` | `{VITE_API_URL}/api/services` |
| `GET` | `{VITE_API_URL}/api/projects` |
| `GET` | `{VITE_API_URL}/api/skills` |
| `POST` | `{VITE_API_URL}/api/contact` |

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
  "fax_number": ""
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

## Founder portfolio

`https://sohagops.com/bd/` is a separate static app. It does not call this API. Its contact form still posts to the same-origin path `/api/contact` from the older portfolio build. Do not reuse that path on `sohagops.com` for the Laravel app; the Laravel routes live on `api.sohagops.com`.
