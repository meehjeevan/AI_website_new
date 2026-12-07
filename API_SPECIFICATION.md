# Nepal Yoga — API Specification

This document describes the proposed future backend API and how the frontend can connect to it without rebuilding the visual interface.

## Overview

The frontend data layer (`js/api.js`) abstracts data access behind a single `NY.api` object. It currently operates in **local mode**, fetching static JSON files from `data/`. Switching to **remote mode** requires changing one config value (`API_MODE: "remote"`) in `js/config.js`. No UI code needs to change.

## Configuration (`js/config.js`)

```js
window.NY.CONFIG = {
  API_MODE: "local",   // "local" | "remote"
  API_BASE: "data/",   // base path for local JSON files
  API_ENDPOINTS: { ... } // local JSON filename per collection
};
```

To switch to remote mode, set `API_MODE: "remote"`. The data service will then call `/api/<collection>` endpoints instead of local JSON files.

## Frontend Data Functions

All functions return Promises and are defined on `NY.api`:

| Function | Returns | Local Source | Remote Endpoint |
|---|---|---|---|
| `getSettings()` | Object | `settings.json` | `GET /api/settings` |
| `getServices()` | Array | `services.json` | `GET /api/services` |
| `getServiceBySlug(slug)` | Object\|null | `services.json` | `GET /api/services/:slug` |
| `getRetreats()` | Array | `retreats.json` | `GET /api/retreats` |
| `getRetreatBySlug(slug)` | Object\|null | `retreats.json` | `GET /api/retreats/:slug` |
| `getFeaturedRetreats()` | Array | `retreats.json` (filtered) | `GET /api/retreats?featured=true` |
| `getTrainingPrograms()` | Array | `training.json` | `GET /api/training` |
| `getTeachers()` | Array | `teachers.json` | `GET /api/teachers` |
| `getBlogPosts()` | Array | `blog.json` | `GET /api/blog` |
| `getBlogPostBySlug(slug)` | Object\|null | `blog.json` | `GET /api/blog/:slug` |
| `getGallery()` | Array | `gallery.json` | `GET /api/gallery` |
| `getFAQs()` | Array | `faqs.json` | `GET /api/faqs` |
| `getNavigation()` | Array | `navigation.json` | `GET /api/navigation` |
| `getHomepage()` | Object | `homepage.json` | `GET /api/homepage` |
| `getTestimonials()` | Array | `testimonials.json` | `GET /api/testimonials` |

Error handling: if a file or endpoint is unavailable, the function returns `null` (singletons) or `[]` (collections) and logs a warning to the console. The UI degrades gracefully.

## Proposed REST API Endpoints

### Collection endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/settings` | Site settings (singleton) |
| GET | `/api/navigation` | Navigation menu structure |
| GET | `/api/homepage` | Homepage content blocks |
| GET | `/api/services` | All services |
| GET | `/api/services/:slug` | Single service by slug |
| GET | `/api/retreats` | All retreats (supports `?featured=true`, `?category=:cat`) |
| GET | `/api/retreats/:slug` | Single retreat by slug |
| GET | `/api/training` | All training programs |
| GET | `/api/teachers` | All teachers |
| GET | `/api/blog` | All blog posts (supports `?featured=true`) |
| GET | `/api/blog/:slug` | Single blog post by slug |
| GET | `/api/gallery` | All gallery items |
| GET | `/api/faqs` | All FAQs |
| GET | `/api/testimonials` | All testimonials |

### Response format

All endpoints return JSON. Collections return an array of objects. Singleton endpoints return a single object. Individual item endpoints return an object or `null`/404 if not found.

## Proposed Database Entities

| Entity | Key Fields | Notes |
|---|---|---|
| `settings` | id, siteName, tagline, location, email, phone, whatsapp, social, currency, status | Singleton site configuration |
| `navigation` | id, slug, title, category, image, imageAlt, featured, displayOrder, status, seoTitle, seoDescription, children (JSON) | Hierarchical menu structure |
| `homepage` | id, slug, title, description, shortDescription, category, image, imageAlt, featured, displayOrder, status, seoTitle, seoDescription, hero (JSON), about (JSON), services (JSON), retreats (JSON), why (JSON), training (JSON), destinations (JSON), journal (JSON) | Homepage content blocks |
| `services` | id, slug, title, description, shortDescription, category, image, imageAlt, gallery (JSON), location, duration, price, currency, featured, displayOrder, status, seoTitle, seoDescription | Service offerings |
| `retreats` | id, slug, title, description, shortDescription, category, image, imageAlt, gallery (JSON), location, duration, price, currency, featured, displayOrder, status, seoTitle, seoDescription | Retreat packages |
| `training` | id, slug, title, description, shortDescription, category, image, imageAlt, gallery (JSON), location, duration, price, currency, featured, displayOrder, status, seoTitle, seoDescription | Teacher training programs |
| `teachers` | id, slug, title, description, shortDescription, category, image, imageAlt, gallery (JSON), location, duration, price, currency, featured, displayOrder, status, seoTitle, seoDescription, focus, biography | Instructor profiles |
| `destinations` | id, slug, title, description, shortDescription, category, image, imageAlt, gallery (JSON), location, duration, price, currency, featured, displayOrder, status, seoTitle, seoDescription | Destination guides |
| `testimonials` | id, slug, title, description, shortDescription, category, image, imageAlt, gallery (JSON), location, duration, price, currency, featured, displayOrder, status, seoTitle, seoDescription, quote, name, country | Guest reviews |
| `gallery` | id, slug, title, description, shortDescription, category, image, imageAlt, gallery (JSON), location, duration, price, currency, featured, displayOrder, status, seoTitle, seoDescription | Gallery images |
| `blog` | id, slug, title, description, shortDescription, category, image, imageAlt, gallery (JSON), location, duration, price, currency, featured, displayOrder, status, seoTitle, seoDescription | Blog posts |
| `faqs` | id, slug, title, description, shortDescription, category, image, imageAlt, gallery (JSON), location, duration, price, currency, featured, displayOrder, status, seoTitle, seoDescription | FAQ entries |

## Connecting a Backend (PHP, Node.js, etc.)

The frontend is backend-agnostic. To connect:

1. **Set `API_MODE: "remote"`** in `js/config.js`.
2. **Implement the endpoints** listed above on your backend. Return JSON matching the field structure in `data/*.json`.
3. **No changes to HTML, CSS, or UI JavaScript** are needed. The `NY.api` functions and DOM rendering modules work identically.

### Example (Node.js/Express)

```js
app.get("/api/retreats", async (req, res) => {
  const retreats = await db.retreats.findAll({ featured: req.query.featured });
  res.json(retreats);
});

app.get("/api/retreats/:slug", async (req, res) => {
  const retreat = await db.retreats.findBySlug(req.params.slug);
  res.json(retreat || null);
});
```

### Example (PHP)

```php
// api/retreats.php
header('Content-Type: application/json');
$retreats = $db->query("SELECT * FROM retreats WHERE featured = 1");
echo json_encode($retreats);
```

## Safe DOM Rendering

The data service returns raw data only. UI rendering modules must use safe DOM methods:

- Use `element.textContent` for text (never `innerHTML` with untrusted data)
- Use `document.createElement()` and `appendChild()` for building structures
- Escape any user-generated content before display

## Local-First Development

Static JSON files in `data/` serve as both the development data source and the contract for backend implementation. Keep them in sync with the API response schema.
