# Nepal Yoga — Project Plan

Implementation architecture, development phases and future backend integration strategy for the Nepal Yoga website.

## Implementation architecture

### Core principles
- **Reference-first**: the approved homepage HTML is the master visual reference; all frontend output must match it visually and behaviourally before any new page is added.
- **No build tooling**: plain HTML5 + CSS3 + vanilla ES6+ JavaScript served statically. No Node.js, npm, Tailwind, or framework required at runtime.
- **Progressive data layer**: content lives in JSON (`window.NYDATA`) behind a small service layer (`NY.api`). The same layer is designed to be swapped for a REST API later without touching UI components.
- **Accessibility by default**: skip link, `aria-expanded`/`aria-controls`, focus-visible outline, reduced-motion respect, semantic sectioning, keyboard-trappable modal/lightbox.
- **Mobile-first responsive**: breakpoints at 640px / 960px / 1100px; sticky header becomes a horizontally scrollable bar on small screens; WhatsApp FAB becomes a full-width bottom bar.

### File responsibilities (planned)

| File | Responsibility |
|------|----------------|
| `assets/css/base.css` | CSS custom properties, reset, typography, grid utilities |
| `assets/css/components.css` | Buttons, cards, modal, lightbox, header, nav, FAB, totop |
| `assets/css/sections.css` | Per-section layout (hero, about, services, retreats, etc.) |
| `assets/js/config.js` | `NY.CONFIG` (WhatsApp number, slide interval, API base, site name) |
| `assets/js/data.js` | `window.NYDATA` JSON content (retreats, programs, teachers, testimonials, settings) |
| `assets/js/api.js` | `NY.api` service layer — today returns JSON; tomorrow `fetch()` from REST |
| `assets/js/nav.js` | Sticky header, hamburger menu, dropdowns, active-state scroll spy, Escape close |
| `assets/js/slider.js` | Hero slideshow, autoplay, dots, prev/next, pause on hover/focus |
| `assets/js/booking.js` | WhatsApp enquiry modal, form validation, message preview, copy, `wa.me` deep link |
| `assets/js/retreats.js` | Render retreat/program/teacher/testimonial markup from JSON |
| `assets/js/gallery.js` | Masonry lightbox with keyboard navigation |
| `assets/js/animations.js` | IntersectionObserver reveal, back-to-top, parallax |
| `assets/js/main.js` | `DOMContentLoaded` bootstrap |

### Naming conventions
- CSS: BEM-flavoured utility/component classes matching the reference (`.card`, `.rc`, `.reveal`, `.btn`, `.wa`, `.ghost`, `.dark`, `.gold`).
- JS: `NY.*` namespace modules; data attributes `data-book`, `data-f`, `data-lb`, `data-close`, `data-lbc`, `data-program`.
- IDs follow section anchors: `#home`, `#about`, `#services`, `#retreats`, `#why`, `#training`, `#explore`, `#teachers`, `#testimonials`, `#gallery`, `#journal`, `#faq`, `#contact`.

## Development phases

### Phase 0 — Analysis & Documentation (complete)
- Read and analyse the reference homepage.
- Produce `README.md`, `PROJECT_PLAN.md`, `DESIGN_SYSTEM.md`, `DEVELOPMENT_STATUS.md`.
- Record baseline screenshot plan (blocked: no browser tool in this environment — recommended next step).

### Phase 1 — Scaffold & reconstruct homepage
1. Create repo structure above; add `AGENTS.md` with lint/test commands.
2. Export reference assets (hero photography, logo SVG variants, social icons) from base64 in the reference into `assets/images/` and `assets/icons/`.
3. Reconstruct `index.html` mirroring the reference section-for-section.
4. Port embedded CSS into `assets/css/*` preserving the refinement-pass overrides.
5. Port vanilla JS into `assets/js/*` preserving behaviour (slider, booking, filters, lightbox, reveal, FAQ accordion).
6. Move sample content into `assets/js/data.js` as JSON.
7. Serve locally (`python3 -m http.server` or similar) and verify at desktop/tablet/mobile against the reference.

Exit criteria: homepage renders identically to the reference; all interactive features work; no console errors.

### Phase 2 — Inner pages
Create `pages/*.html` sharing the same CSS/JS:
- Retreats listing + detail
- Teacher training (100/200/300-hour)
- Gallery (masonry + lightbox)
- Journal / blog
- Contact
- 404

Each page reuses `assets/js/api.js` for content and keeps the shared header/footer/FAB.

### Phase 3 — REST API & CMS preparation
- Replace `NY.api.get()` JSON lookups with `fetch()` calls to `/api/:resource` endpoints.
- Define API contracts: `GET /api/retreats`, `/api/programs`, `/api/teachers`, `/api/testimonials`, `/api/settings`.
- Add query params: `?category=`, `?search=`, `?page=`, `?limit=`.
- Design admin CMS entry points (auth, create/update/delete retreats, programs, teachers, blog posts, settings).
- WhatsApp booking: keep `wa.me` deep link for MVP; later replace with API-backed enquiry submission + email confirmation.

## Future backend integration strategy

### Data service layer (already isolated)
`NY.api` in `assets/js/api.js` is the single integration seam. Components call `NY.api.retreats()` etc. Swapping the implementation to `fetch(NY.CONFIG.API_BASE + '/retreats')` requires no component changes.

### Endpoint contract (planned)
```
GET    /api/settings           # site name, WhatsApp number, contact, social
GET    /api/retreats           # list, supports ?category=&search=
GET    /api/retreats/:id       # detail
GET    /api/programs           # teacher training programs
GET    /api/teachers           # team
GET    /api/testimonials       # guest voices
GET    /api/gallery            # image list
POST   /api/enquiries          # booking enquiry (replaces wa.me deep link later)
```

### CMS
- Headless or custom admin panel under `/admin/` (future phase).
- Auth-protected; manages retreats, programs, teachers, testimonials, gallery, settings.
- Media upload for retreat/teacher/gallery images (replaces base64 placeholders).

### Deployment
- Static site hostable on any CDN / static host (Netlify, Vercel, GitHub Pages, S3+CloudFront).
- API layer can be added independently without changing the frontend build.

## Risks & assumptions
- Reference photography is embedded as base64; Phase 1 must export and optimise real images.
- WhatsApp number `9779841380624` is a placeholder in the reference; confirm before production.
- All retreat/training content in the reference is marked illustrative/sample; content must be confirmed by the company before launch.
- No backend exists yet; Phase 3 assumes a REST API will be provided or built separately.
